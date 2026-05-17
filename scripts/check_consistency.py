"""
Adapter Consistency Checker for CAD Automation Skill.

Compares the master SKILL.md with all adapter files to detect
inconsistencies in feature descriptions, code patterns, and tool references.

Usage:
    python check_consistency.py [--skill-path PATH] [--adapters-dir DIR]
"""

import os
import re
import sys
import argparse
from collections import defaultdict

# Key patterns to check across all files (includes Chinese equivalents)
CHECK_PATTERNS = [
    ("ODA FileConverter", r"ODA\s*FileConverter"),
    ("FreeCAD", r"FreeCAD"),
    ("LibreCAD", r"LibreCAD"),
    ("ezdxf", r"ezdxf"),
    ("cadquery", r"cadquery"),
    ("OpenCV", r"(OpenCV|cv2)"),
    ("BOM", r"\bBOM\b|物料清单|零件表"),
    ("GD&T", r"GD&T|GDT|形位公差|公差标注"),
    ("Parametric Template", r"[Pp]arametric\s*[Tt]emplate|参数化模板|标准件"),
    ("Auto-Dimension", r"[Aa]uto[Dd]imension|自动标注|尺寸标注"),
    ("Image-to-CAD", r"[Ii]mage.to.CAD|[Ss]ketch.*[Vv]ector|图片转.?CAD|草图识别|图片输入"),
    ("Text-to-CAD", r"[Tt]ext.to.CAD|[Dd]escription.*[Dd]rawing|文字生成图纸|文字转.?CAD|文字描述"),
    ("DWG", r"\bDWG\b"),
    ("DXF", r"\bDXF\b"),
    ("STEP", r"\bSTEP\b"),
    ("STL", r"\bSTL\b"),
    ("watertight", r"watertight|manifold|水密性"),
    ("Quality Checklist", r"[Qq]uality\s*[Cc]hecklist|质量检查|检查清单"),
    ("Limitations", r"[Ll]imitations|[Rr]isk|限制|局限性"),
    ("Interaction", r"[Ii]nteraction|[Cc]larif|交互流程|澄清|unclear|ask.*round"),
]


def extract_feature_mentions(filepath):
    """Extract all feature mentions from a file."""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    mentions = {}
    for name, pattern in CHECK_PATTERNS:
        matches = re.findall(pattern, content, re.IGNORECASE)
        mentions[name] = len(matches)
    return mentions


def check_code_blocks(filepath):
    """Count code blocks in a file."""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    python_blocks = len(re.findall(r"```python", content))
    total_blocks = len(re.findall(r"```", content)) // 2
    return {"python_blocks": python_blocks, "total_blocks": total_blocks}


def check_input_routing(filepath):
    """Check if input routing keywords are present."""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    routing_keywords = ["draw", "3D", "dimension", "convert", "template", "BOM", "tolerance"]
    found = [kw for kw in routing_keywords if kw.lower() in content.lower()]
    return found


def main():
    parser = argparse.ArgumentParser(description="Check consistency between SKILL.md and adapters")
    parser.add_argument("--skill-path", default="SKILL.md", help="Path to master SKILL.md")
    parser.add_argument("--adapters-dir", default="adapters", help="Path to adapters directory")
    args = parser.parse_args()

    # Collect all files to check
    files_to_check = {}
    if os.path.isfile(args.skill_path):
        files_to_check["SKILL.md (master)"] = args.skill_path

    # Only check actual adapter files, not test scripts, docs, or JSON results
    ADAPTER_EXTENSIONS = {".md", ".txt", ".mdc"}
    EXCLUDE_FILES = {"test_adapters.py", "cad_unified.py", "adapter_test_results.json",
                     "ADAPTER_DOCS.md", "COMPATIBILITY_REPORT.md"}

    if os.path.isdir(args.adapters_dir):
        for fname in sorted(os.listdir(args.adapters_dir)):
            fpath = os.path.join(args.adapters_dir, fname)
            if os.path.isfile(fpath) and fname not in EXCLUDE_FILES:
                ext = os.path.splitext(fname)[1].lower()
                if ext in ADAPTER_EXTENSIONS:
                    files_to_check[f"adapters/{fname}"] = fpath

    if not files_to_check:
        print("ERROR: No files found to check.")
        sys.exit(1)

    print("=" * 70)
    print("CAD Automation Skill — Adapter Consistency Report")
    print("=" * 70)

    # 1. Feature mention comparison
    print("\n--- Feature Mentions Count ---")
    print(f"{'Feature':<25} {' | '.join(f[:20] for f in files_to_check.keys())}")
    print("-" * 70)

    master_mentions = None
    all_mentions = {}
    for label, fpath in files_to_check.items():
        mentions = extract_feature_mentions(fpath)
        all_mentions[label] = mentions
        if "master" in label.lower():
            master_mentions = mentions

    for feature_name, _ in CHECK_PATTERNS:
        row = [feature_name]
        for label in files_to_check.keys():
            count = all_mentions[label].get(feature_name, 0)
            row.append(str(count))
        print(f"{row[0]:<25} {' | '.join(f'{v:>5}' for v in row[1:])}")

    # 2. Code block comparison
    print("\n--- Code Blocks ---")
    print(f"{'File':<30} {'Python Blocks':>15} {'Total Blocks':>15}")
    print("-" * 70)
    for label, fpath in files_to_check.items():
        blocks = check_code_blocks(fpath)
        print(f"{label:<30} {blocks['python_blocks']:>15} {blocks['total_blocks']:>15}")

    # 3. Input routing completeness
    print("\n--- Input Routing Keywords ---")
    routing_keywords = ["draw", "3D", "dimension", "convert", "template", "BOM", "tolerance"]
    print(f"{'Keyword':<15} {' | '.join(f[:20] for f in files_to_check.keys())}")
    print("-" * 70)
    for kw in routing_keywords:
        row = [kw]
        for label, fpath in files_to_check.items():
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()
            present = "YES" if kw.lower() in content.lower() else "NO "
            row.append(present)
        print(f"{row[0]:<15} {' | '.join(f'{v:>5}' for v in row[1:])}")

    # 4. Inconsistency alerts
    print("\n--- Inconsistency Alerts ---")
    warnings = []
    notes = []
    if master_mentions:
        for feature_name, _ in CHECK_PATTERNS:
            master_count = master_mentions.get(feature_name, 0)
            for label, mentions in all_mentions.items():
                if "master" in label.lower():
                    continue
                adapter_count = mentions.get(feature_name, 0)
                if master_count > 0 and adapter_count == 0:
                    warnings.append(f"WARNING: '{feature_name}' present in SKILL.md ({master_count} mentions) "
                                    f"but MISSING in {label}")
                elif master_count > 0 and adapter_count > 0:
                    ratio = adapter_count / master_count
                    if ratio < 0.15:
                        notes.append(f"NOTE: '{feature_name}' reduced in {label} "
                                     f"({adapter_count} vs {master_count} in master)")

    all_alerts = warnings + notes
    if all_alerts:
        for alert in warnings:
            print(f"  {alert}")
        if notes:
            print(f"\n  ({len(notes)} informational notes omitted for brevity)")
    else:
        print("  No inconsistencies detected. All adapters are consistent with SKILL.md.")

    # 5. Summary
    print("\n--- Summary ---")
    print(f"  Files checked: {len(files_to_check)}")
    print(f"  Warnings: {len(warnings)}")
    print(f"  Notes: {len(notes)}")
    if len(warnings) == 0:
        print("  Status: PASS - All adapters consistent with master")
    elif len(warnings) <= 3:
        print("  Status: WARN - Minor inconsistencies found")
    else:
        print("  Status: FAIL - Significant inconsistencies detected")

    return 0 if len(warnings) == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
