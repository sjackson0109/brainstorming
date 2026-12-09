#!/usr/bin/env python3
"""
Validate the packaged brainstorming skill file.

Nothing here depends on how many references exist. The package is checked for
internal consistency instead:
  - SKILL.md is present and has YAML frontmatter with name and description;
  - every reference that SKILL.md routes to is in the package;
  - every reference in the package is routed from SKILL.md (no orphans);
  - every reference links only to references that exist;
  - every reference follows the template (H1 title and a "Load when" header);
  - if the source folder is available, the package matches it file for file.
"""
import argparse
import os
import re
import sys
import zipfile

REF_LINK = re.compile(r"`([a-z0-9-]+\.md)`")


def check(ok, message, errors):
    if not ok:
        errors.append(message)
    return ok


def validate_skill_package(skill_file_path, source_dir=None):
    errors = []
    if not os.path.exists(skill_file_path):
        print(f"[ERROR] Skill file not found: {skill_file_path}")
        return False

    try:
        zf = zipfile.ZipFile(skill_file_path, "r")
    except zipfile.BadZipFile:
        print(f"[ERROR] Invalid zip file: {skill_file_path}")
        return False

    with zf:
        files = set(zf.namelist())
        print(f"[VALIDATE] {skill_file_path}: {len(files)} files")

        if "SKILL.md" not in files:
            print("[ERROR] SKILL.md not found in package")
            return False
        skill = zf.read("SKILL.md").decode("utf-8").replace("\r\n", "\n")

        fm = re.match(r"^---\n(.*?)\n---\n", skill, re.S)
        if check(fm is not None, "SKILL.md has no YAML frontmatter", errors):
            for key in ("name", "description"):
                check(re.search(rf"^{key}:", fm.group(1), re.M) is not None,
                      f"SKILL.md frontmatter is missing '{key}'", errors)

        refs = {f[len("references/"):] for f in files
                if f.startswith("references/") and f.endswith(".md")}
        check(len(refs) > 0, "package contains no reference files", errors)

        routed = set(REF_LINK.findall(skill))
        for name in sorted(routed - refs):
            errors.append(f"SKILL.md routes to missing reference: {name}")
        for name in sorted(refs - routed):
            errors.append(f"reference is not routed from SKILL.md: {name}")

        for name in sorted(refs):
            text = zf.read(f"references/{name}").decode("utf-8").replace("\r\n", "\n")
            check(text.startswith("# "), f"{name}: first line is not an H1 title", errors)
            check("**Load when:**" in text, f"{name}: missing the '**Load when:**' header", errors)
            for target in sorted(set(REF_LINK.findall(text)) - refs):
                errors.append(f"{name}: links to missing reference {target}")

        if source_dir:
            src_refs_dir = os.path.join(source_dir, "references")
            if os.path.isdir(src_refs_dir):
                src = {f for f in os.listdir(src_refs_dir) if f.endswith(".md")}
                for name in sorted(src - refs):
                    errors.append(f"in source but not packaged (rebuild the package): {name}")
                for name in sorted(refs - src):
                    errors.append(f"packaged but not in source (stale package): {name}")

    if errors:
        for e in errors:
            print(f"[ERROR] {e}")
        print(f"[FAIL] {len(errors)} problem(s) found")
        return False

    print(f"[OK] {len(refs)} references, all routed, all links resolve, all follow the template")
    print("[OK] Skill package validation successful")
    return True


def main():
    parser = argparse.ArgumentParser(description="Validate brainstorming skill package")
    parser.add_argument("-file", default="brainstorming.skill",
                        help="Path to the .skill file to validate")
    parser.add_argument("-source", default="brainstorming",
                        help="Source skill folder to compare against (skipped if absent)")
    args = parser.parse_args()
    sys.exit(0 if validate_skill_package(args.file, args.source) else 1)


if __name__ == "__main__":
    main()
