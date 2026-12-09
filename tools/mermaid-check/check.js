#!/usr/bin/env node
// Render every ```mermaid block in the repository's Markdown and fail on any
// diagram Mermaid cannot parse or render. PNGs of every diagram are written to
// the output folder so a person can review layout (CI uploads them).
//
// Usage: node tools/mermaid-check/check.js [--out DIR] [paths...]
// Defaults: scans brainstorming/ and docs/, writes to mermaid-renders/.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
let outDir = 'mermaid-renders';
const roots = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outDir = args[++i];
  else roots.push(args[i]);
}
if (roots.length === 0) roots.push('brainstorming', 'docs');

function markdownFiles(p) {
  const st = fs.statSync(p);
  if (st.isFile()) return p.endsWith('.md') ? [p] : [];
  return fs.readdirSync(p).sort().flatMap((n) =>
    n === 'node_modules' || n.startsWith('.') ? [] : markdownFiles(path.join(p, n)));
}

// Only top-level ```mermaid fences count: a fence quoted inside a longer
// (````) or ~~~ fence is an example of syntax, not a diagram.
function extractBlocks(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const blocks = [];
  let outer = null;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*)(`{3,}|~{3,})(.*)$/);
    if (!m) continue;
    const [, , fence, info] = m;
    if (outer === null) {
      if (fence === '```' && info.trim() === 'mermaid') {
        const start = i;
        const body = [];
        for (i = i + 1; i < lines.length && !/^\s*```\s*$/.test(lines[i]); i++) body.push(lines[i]);
        blocks.push({ file, line: start + 1, code: body.join('\n') });
      } else {
        outer = fence;
      }
    } else if (fence === outer && info.trim() === '') {
      outer = null;
    }
  }
  return blocks;
}

(async () => {
  const files = roots.flatMap(markdownFiles);
  const blocks = files.flatMap(extractBlocks);
  if (blocks.length === 0) {
    console.log('No Mermaid diagrams found.');
    return;
  }
  fs.mkdirSync(outDir, { recursive: true });

  const lib = fs.readFileSync(require.resolve('mermaid/dist/mermaid.min.js'), 'utf8');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2 });
  await page.setContent('<html><body style="background:#fff;margin:0"><div id="out" style="display:inline-block;padding:16px"></div></body></html>');
  await page.addScriptTag({ content: lib });
  await page.evaluate(() => mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' }));

  let failures = 0;
  for (const [n, b] of blocks.entries()) {
    const id = `${path.basename(b.file, '.md')}-L${b.line}`;
    const r = await page.evaluate(async ({ code, n }) => {
      const out = document.getElementById('out');
      out.innerHTML = '';
      try {
        await mermaid.parse(code);
        const { svg } = await mermaid.render(`d${n}`, code);
        out.innerHTML = svg;
        const s = out.querySelector('svg');
        // Render at natural size rather than squeezed to the container.
        const vb = s.viewBox.baseVal;
        s.style.maxWidth = 'none';
        if (vb && vb.width) { s.setAttribute('width', vb.width); s.setAttribute('height', vb.height); }
        if (/Syntax error in text/i.test(s.textContent || '')) return { ok: false, error: 'rendered an error diagram' };
        return { ok: true };
      } catch (e) {
        return { ok: false, error: String((e && e.message) || e).split('\n').slice(0, 4).join(' ') };
      }
    }, { code: b.code, n });
    if (r.ok) {
      await page.locator('#out').screenshot({ path: path.join(outDir, `${id}.png`) });
      console.log(`ok    ${b.file}:${b.line}`);
    } else {
      failures++;
      console.log(`FAIL  ${b.file}:${b.line}  ${r.error}`);
      if (process.env.GITHUB_ACTIONS) console.log(`::error file=${b.file},line=${b.line}::Mermaid: ${r.error}`);
    }
  }
  await browser.close();
  console.log(`\n${blocks.length - failures}/${blocks.length} diagrams rendered; PNGs in ${outDir}/`);
  if (failures) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });
