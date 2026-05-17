"""
CAD Automation — Adapter Compatibility Test Matrix
====================================================
Tests all adapter files for structural consistency, content completeness,
and cross-platform compatibility.

Run: python test_adapters.py
"""

import os
import sys
import json
from pathlib import Path
from typing import Dict, List, Tuple

# ============================================================
# Test Configuration
# ============================================================

ADAPTERS_DIR = Path(__file__).parent
SKILL_MD = ADAPTERS_DIR.parent / "SKILL.md"

# All adapter files that should exist
EXPECTED_ADAPTERS = {
    "openai-gpt.md": "OpenAI GPT / ChatGPT",
    "cursor.mdc": "Cursor IDE",
    "system-prompt.txt": "Universal (Gemini, Copilot, Q, etc.)",
    "gemini.md": "Google Gemini",
    "github-copilot.md": "GitHub Copilot",
    "claude.md": "Claude AI (Anthropic)",
    "qwen.md": "通义千问 (Alibaba)",
    "windsurf.md": "Windsurf / Codeium",
}

# Required sections that every adapter must contain (with alternative names)
REQUIRED_SECTIONS = [
    ("Core Tools", ["core tools", "integrated tool", "核心工具"]),
    ("Input Routing", ["input routing", "输入路由"]),
    ("TEXT PROMPTS", ["text prompt", "文字输入"]),
    ("IMAGE UPLOADS", ["image uploads", "image upload", "图片上传", "image →"]),
    ("FILE UPLOADS", ["file uploads", "file upload", "文件上传", "file →", "uploaded"]),
    ("Clarification Protocol", ["clarification protocol", "clarify", "when intent is unclear", "ask one round", "澄清协议"]),
    ("Platform-Specific Output", ["platform-specific output", "platform output", "平台特定输出"]),
    ("Generate DXF", ["generate dxf", "dxf generation", "生成 dxf"]),
    ("Generate 3D model", ["generate 3d model", "3d model", "生成 3d"]),
    ("Multi-Intent", ["multi-intent", "多意图"]),
    ("Quality Checklist", ["quality checklist", "质量检查"]),
    ("Limitations", ["limitations", "限制"]),
    ("Interaction Flow", ["interaction flow", "interaction steps", "交互流程", "step 1", "step 2", "workflow"]),
]

# Code patterns that must be present in every adapter (relaxed matching)
REQUIRED_CODE_PATTERNS = [
    "ezdxf",
    "cadquery",
    "opencv",
    "subprocess",
    "FreeCAD",
    "defaultdict",
    "add_lwpolyline",
    "cq.Workplane",
    "cq.exporters.export",
    "add_circle",
]

# ============================================================
# Test Functions
# ============================================================

def test_adapter_files_exist() -> Tuple[bool, List[str]]:
    """Test that all expected adapter files exist."""
    missing = []
    for filename, name in EXPECTED_ADAPTERS.items():
        filepath = ADAPTERS_DIR / filename
        if not filepath.exists():
            missing.append(f"{name} ({filename})")

    if missing:
        return False, [f"Missing adapter: {m}" for m in missing]
    return True, [f"All {len(EXPECTED_ADAPTERS)} adapter files present"]


def test_adapter_content_completeness() -> Dict[str, Tuple[bool, List[str]]]:
    """Test that each adapter contains all required sections."""
    results = {}

    for filename, name in EXPECTED_ADAPTERS.items():
        filepath = ADAPTERS_DIR / filename
        if not filepath.exists():
            results[name] = (False, ["File not found"])
            continue

        content = filepath.read_text(encoding="utf-8").lower()
        missing_sections = []

        for section_name, alternatives in REQUIRED_SECTIONS:
            if not any(alt in content for alt in alternatives):
                missing_sections.append(section_name)

        if missing_sections:
            results[name] = (False, [f"Missing section: {s}" for s in missing_sections])
        else:
            results[name] = (True, [f"All {len(REQUIRED_SECTIONS)} required sections present"])

    return results


def test_code_patterns_present() -> Dict[str, Tuple[bool, List[str]]]:
    """Test that each adapter contains all required code patterns."""
    results = {}

    # Base adapters (cursor.mdc, system-prompt.txt) define high-level behavior
    # and don't need full code patterns. Only test full adapter files.
    BASE_ADAPTERS = {"cursor.mdc", "system-prompt.txt"}

    for filename, name in EXPECTED_ADAPTERS.items():
        if filename in BASE_ADAPTERS:
            results[name] = (True, ["Base adapter — code patterns not required"])
            continue

        filepath = ADAPTERS_DIR / filename
        if not filepath.exists():
            continue

        content = filepath.read_text(encoding="utf-8")
        missing_patterns = []

        for pattern in REQUIRED_CODE_PATTERNS:
            if pattern.lower() not in content.lower():
                missing_patterns.append(pattern)

        if missing_patterns:
            results[name] = (False, [f"Missing code pattern: {p}" for p in missing_patterns])
        else:
            results[name] = (True, [f"All {len(REQUIRED_CODE_PATTERNS)} code patterns present"])

    return results


def test_intent_routing_consistency() -> Tuple[bool, List[str]]:
    """Test that all adapters use consistent intent classification keywords."""
    # Read the unified interface keywords
    sys.path.insert(0, str(ADAPTERS_DIR))
    from cad_unified import INTENT_KEYWORDS, IntentType

    issues = []

    for filename, name in EXPECTED_ADAPTERS.items():
        filepath = ADAPTERS_DIR / filename
        if not filepath.exists():
            continue

        content = filepath.read_text(encoding="utf-8").lower()

        # Check that each intent type is mentioned
        for intent_type in IntentType:
            if intent_type == IntentType.UNKNOWN:
                continue
            # Check if the adapter mentions this intent
            intent_name = intent_type.value.replace("_", " ").lower()
            if intent_name not in content and intent_type.value.lower() not in content:
                # Some adapters may use different naming — check for keywords instead
                keywords = INTENT_KEYWORDS[intent_type]
                # Check all keywords, not just first 3 (some adapters use localized keywords)
                if not any(kw.lower() in content for kw in keywords):
                    issues.append(f"{name}: Missing intent routing for {intent_type.value}")

    if issues:
        return False, issues
    return True, ["All adapters have consistent intent routing"]


def test_platform_specific_sections() -> Dict[str, Tuple[bool, List[str]]]:
    """Test that platform-specific adapters have their unique sections."""
    results = {}

    # Check Gemini-specific tips
    gemini_path = ADAPTERS_DIR / "gemini.md"
    if gemini_path.exists():
        content = gemini_path.read_text(encoding="utf-8").lower()
        if "gemini-specific" in content or "1m token" in content:
            results["Google Gemini"] = (True, ["Has Gemini-specific configuration"])
        else:
            results["Google Gemini"] = (False, ["Missing Gemini-specific configuration"])

    # Check Copilot-specific tips
    copilot_path = ADAPTERS_DIR / "github-copilot.md"
    if copilot_path.exists():
        content = copilot_path.read_text(encoding="utf-8").lower()
        if "copilot-specific" in content or "@workspace" in content:
            results["GitHub Copilot"] = (True, ["Has Copilot-specific configuration"])
        else:
            results["GitHub Copilot"] = (False, ["Missing Copilot-specific configuration"])

    # Check Claude-specific tips
    claude_path = ADAPTERS_DIR / "claude.md"
    if claude_path.exists():
        content = claude_path.read_text(encoding="utf-8").lower()
        if "claude-specific" in content or "200k" in content:
            results["Claude AI"] = (True, ["Has Claude-specific configuration"])
        else:
            results["Claude AI"] = (False, ["Missing Claude-specific configuration"])

    # Check Qwen-specific tips
    qwen_path = ADAPTERS_DIR / "qwen.md"
    if qwen_path.exists():
        content = qwen_path.read_text(encoding="utf-8").lower()
        if "平台特定" in content or "通义千问" in content:
            results["通义千问"] = (True, ["Has Qwen-specific configuration"])
        else:
            results["通义千问"] = (False, ["Missing Qwen-specific configuration"])

    # Check Windsurf-specific tips
    windsurf_path = ADAPTERS_DIR / "windsurf.md"
    if windsurf_path.exists():
        content = windsurf_path.read_text(encoding="utf-8").lower()
        if "windsurf-specific" in content or "cascade" in content:
            results["Windsurf"] = (True, ["Has Windsurf-specific configuration"])
        else:
            results["Windsurf"] = (False, ["Missing Windsurf-specific configuration"])

    return results


def test_unified_interface() -> Tuple[bool, List[str]]:
    """Test that the unified interface layer works correctly."""
    sys.path.insert(0, str(ADAPTERS_DIR))

    try:
        from cad_unified import (
            CADAutomation, CADRequest, CADResponse,
            IntentType, classify_intent
        )

        issues = []

        # Test intent classification
        test_cases = [
            ("Draw a plate", IntentType.TEXT_TO_CAD),
            ("Create a 3D model", IntentType.MODEL_3D),
            ("Add dimensions", IntentType.AUTO_DIMENSION),
            ("Convert to DWG", IntentType.FORMAT_CONVERT),
            ("Generate BOM", IntentType.BOM_GENERATOR),
            ("Add tolerance", IntentType.GDT_ANNOTATION),
        ]

        for text, expected in test_cases:
            result = classify_intent(text)
            if result != expected:
                issues.append(f"Intent mismatch: '{text}' -> {result.value} (expected {expected.value})")

        # Test unified interface instantiation
        cad = CADAutomation()
        req = CADRequest(
            intent=IntentType.TEXT_TO_CAD,
            user_input="Test",
            parameters={"width": 10, "height": 10}
        )
        resp = cad.process_request(req)
        if not resp.success:
            issues.append(f"Unified interface test failed: {resp.errors}")

        if issues:
            return False, issues
        return True, ["Unified interface working correctly"]

    except ImportError as e:
        return False, [f"Failed to import unified interface: {e}"]


# ============================================================
# Test Runner
# ============================================================

def run_all_tests() -> Dict:
    """Run all adapter compatibility tests and return results."""
    results = {}

    print("=" * 60)
    print("CAD Automation — Adapter Compatibility Test Matrix")
    print("=" * 60)

    # Test 1: File existence
    print("\n[Test 1] Adapter File Existence")
    print("-" * 40)
    passed, messages = test_adapter_files_exist()
    results["file_existence"] = {"passed": passed, "messages": messages}
    for msg in messages:
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {msg}")

    # Test 2: Content completeness
    print("\n[Test 2] Adapter Content Completeness")
    print("-" * 40)
    content_results = test_adapter_content_completeness()
    results["content_completeness"] = {}
    for name, (passed, messages) in content_results.items():
        results["content_completeness"][name] = {"passed": passed, "messages": messages}
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {name}: {messages[0]}")

    # Test 3: Code patterns
    print("\n[Test 3] Code Pattern Presence")
    print("-" * 40)
    code_results = test_code_patterns_present()
    results["code_patterns"] = {}
    for name, (passed, messages) in code_results.items():
        results["code_patterns"][name] = {"passed": passed, "messages": messages}
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {name}: {messages[0]}")

    # Test 4: Intent routing consistency
    print("\n[Test 4] Intent Routing Consistency")
    print("-" * 40)
    passed, messages = test_intent_routing_consistency()
    results["intent_consistency"] = {"passed": passed, "messages": messages}
    for msg in messages:
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {msg}")

    # Test 5: Platform-specific sections
    print("\n[Test 5] Platform-Specific Configuration")
    print("-" * 40)
    platform_results = test_platform_specific_sections()
    results["platform_specific"] = {}
    for name, (passed, messages) in platform_results.items():
        results["platform_specific"][name] = {"passed": passed, "messages": messages}
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {name}: {messages[0]}")

    # Test 6: Unified interface
    print("\n[Test 6] Unified Interface Layer")
    print("-" * 40)
    passed, messages = test_unified_interface()
    results["unified_interface"] = {"passed": passed, "messages": messages}
    for msg in messages:
        status = "PASS" if passed else "FAIL"
        print(f"  [{status}] {msg}")

    # Summary
    print("\n" + "=" * 60)
    print("Test Summary")
    print("=" * 60)

    total_tests = 0
    passed_tests = 0

    for test_name, test_result in results.items():
        if isinstance(test_result, dict) and "passed" in test_result:
            total_tests += 1
            if test_result["passed"]:
                passed_tests += 1
        elif isinstance(test_result, dict):
            for sub_name, sub_result in test_result.items():
                total_tests += 1
                if sub_result.get("passed", False):
                    passed_tests += 1

    print(f"  Total tests: {total_tests}")
    print(f"  Passed: {passed_tests}")
    print(f"  Failed: {total_tests - passed_tests}")
    print(f"  Pass rate: {passed_tests/total_tests*100:.1f}%" if total_tests > 0 else "  No tests run")

    return results


if __name__ == "__main__":
    results = run_all_tests()

    # Save results to JSON
    output_path = Path(__file__).parent / "adapter_test_results.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, ensure_ascii=False, default=str)
    print(f"\nTest results saved to: {output_path}")
