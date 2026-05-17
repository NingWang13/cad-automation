# CAD Automation — Cross-Platform Adapter Documentation

## 1. Platform Overview

This document covers the cross-platform adapter solution for the CAD Automation Skills module. The system supports 8 AI platforms with unified core functionality and platform-specific optimizations.

### Supported Platforms

| Platform | Adapter File | Type | Primary Use Case |
|----------|-------------|------|-----------------|
| OpenAI GPT / ChatGPT | `openai-gpt.md` | Full Adapter | Web-based chat, API integration |
| Cursor IDE | `cursor.mdc` | IDE Plugin | Code-first CAD scripting in IDE |
| Universal System Prompt | `system-prompt.txt` | Base Adapter | Fallback for any AI platform |
| Google Gemini | `gemini.md` | Full Adapter | Large context analysis, image input |
| GitHub Copilot | `github-copilot.md` | Full Adapter | IDE-integrated code generation |
| Claude AI | `claude.md` | Full Adapter | Complex analysis, file upload |
| 通义千问 (Qwen) | `qwen.md` | Full Adapter | Chinese-language interaction |
| Windsurf / Codeium | `windsurf.md` | Full Adapter | Agentic IDE with terminal access |

---

## 2. Unified Interface Layer

### Architecture

The unified interface layer ([cad_unified.py](file:///c:/Users/Administrator/Desktop/CAD%20skills/.trae/skills/cad-automation/adapters/cad_unified.py)) provides a platform-agnostic API that all adapters call. This ensures consistent behavior regardless of which AI platform is used.

```
User Input → Intent Classifier → CADRequest → Handler → CADResponse → Output Files
```

### Core Components

**Intent Classification**
- 8 intent types: text_to_cad, image_to_cad, model_3d, auto_dimension, format_convert, parametric_template, bom_generator, gdt_annotation
- Keyword-based matching with priority ordering (specific intents checked before general ones)
- Supports both English and Chinese keywords

**Request/Response Model**
- `CADRequest`: Unified input with intent, user_input, image_path, output_format, target_platform, units, parameters
- `CADResponse`: Standardized output with success flag, output_files, message, metadata, errors

**Handler Functions**
Each intent type maps to a dedicated handler:
- `_handle_text_to_cad`: ezdxf-based 2D drawing generation
- `_handle_image_to_cad`: OpenCV edge detection + ezdxf vectorization
- `_handle_model_3d`: CadQuery-based 3D model generation (STEP/STL)
- `_handle_auto_dimension`: ezdxf dimension annotation
- `_handle_format_convert`: ODA FileConverter integration
- `_handle_parametric_template`: Parametric part generation
- `_handle_bom_generator`: Assembly BOM extraction
- `_handle_gdt_annotation`: GD&T tolerance annotation

---

## 3. Platform-Specific Adaptations

### 3.1 Google Gemini (`gemini.md`)

**Platform Characteristics:**
- 1M token context window — suitable for large DXF file analysis
- Native image input support — enables sketch-to-CAD workflows
- Python code execution in some environments
- Markdown table output preferred

**Adaptation Strategy:**
- Leverage large context for full DXF file analysis in single prompt
- Use image input for blueprint/sketch processing
- Provide runnable Python code blocks for direct execution
- Output BOM data as Markdown tables

**Key Differences from Base:**
- Adds Gemini-specific model selection (gemini-2.0-flash, gemini-2.5-pro)
- Image input routing uses Gemini's native vision capabilities
- Code execution guidance for environments that support it

### 3.2 GitHub Copilot (`github-copilot.md`)

**Platform Characteristics:**
- Works in Copilot Chat, Inline Chat, and Copilot Edits modes
- Leverages open files and workspace context
- Can suggest file names and paths for generated scripts
- Default language: Python

**Adaptation Strategy:**
- Reference existing CAD files in workspace for context
- Generate complete Python scripts ready to save and run
- Use `@workspace` context for project-aware generation
- Provide file creation suggestions with proper naming

**Key Differences from Base:**
- Adds Copilot-specific interaction modes
- Workspace context utilization
- File creation and naming conventions

### 3.3 Claude AI (`claude.md`)

**Platform Characteristics:**
- 200K token context window
- File upload support up to 10MB (DXF/STEP processing)
- Claude Vision API for image analysis
- No code execution — requires copy-paste-ready scripts

**Adaptation Strategy:**
- Use claude-sonnet-4 for code generation, claude-opus-4 for complex analysis
- Process uploaded DXF/STEP files directly within context
- Provide complete, self-contained scripts (no partial code)
- Use structured output format with clear headings

**Key Differences from Base:**
- Model selection guidance for different task complexity
- File upload handling for CAD files
- Copy-paste-ready code output requirement

### 3.4 通义千问 (`qwen.md`)

**Platform Characteristics:**
- 32K token context window
- Image understanding support
- No code execution
- Chinese-language interaction preferred

**Adaptation Strategy:**
- All prompts and responses in Chinese
- Code comments in English for compatibility
- Use qwen-max or qwen-plus models
- Structured output with Chinese headings

**Key Differences from Base:**
- Full Chinese localization
- Chinese keyword-based intent classification
- Localized interaction flow

### 3.5 Windsurf / Codeium (`windsurf.md`)

**Platform Characteristics:**
- Cascade agentic mode for autonomous file operations
- Full workspace awareness
- Integrated terminal access
- Can create and modify files directly

**Adaptation Strategy:**
- Use Cascade mode for multi-step workflows
- Leverage workspace context for project integration
- Run commands in integrated terminal for validation
- Direct file creation and modification

**Key Differences from Base:**
- Cascade mode utilization for agentic workflows
- Terminal command execution guidance
- Direct file manipulation capabilities

---

## 4. Compatibility Matrix

### Platform Capability Comparison

| Feature | GPT | Gemini | Claude | Copilot | Qwen | Windsurf | Cursor |
|---------|-----|--------|--------|---------|------|----------|--------|
| Text Input | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Image Input | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ |
| File Upload | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ |
| Code Execution | ❌ | ⚠️ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Workspace Context | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ |
| Terminal Access | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Large Context | 128K | 1M | 200K | N/A | 32K | N/A | N/A |

### Output Format Support

| Format | Generation Method | Platform Support |
|--------|------------------|-----------------|
| DXF | ezdxf | All platforms |
| DWG | ODA FileConverter | All platforms (requires local tool) |
| STEP | CadQuery / FreeCAD | All platforms |
| STL | CadQuery | All platforms |
| SVG | ezdxf export | All platforms |
| BOM (CSV/XLSX) | ezdxf + csv/xlsx | All platforms |

---

## 5. Adapter Testing

### Test Matrix

The automated test suite ([test_adapters.py](file:///c:/Users/Administrator/Desktop/CAD%20skills/.trae/skills/cad-automation/adapters/test_adapters.py)) covers:

1. **File Existence** — All 8 adapter files present
2. **Content Completeness** — 13 required sections in each adapter
3. **Code Pattern Presence** — 10 essential code patterns in full adapters
4. **Intent Routing Consistency** — All adapters use consistent intent classification
5. **Platform-Specific Configuration** — Each platform adapter has unique optimizations
6. **Unified Interface Layer** — Core routing and handlers work correctly

### Running Tests

```bash
cd .trae/skills/cad-automation/adapters
python test_adapters.py
```

### Test Results

Current test results are saved to `adapter_test_results.json`. The latest run achieved **100% pass rate** across all 24 test cases.

---

## 6. FAQ

### Q: Which adapter should I use?

- **Web chat interface**: Use `openai-gpt.md` or `gemini.md`
- **IDE integration**: Use `cursor.mdc`, `github-copilot.md`, or `windsurf.md`
- **Chinese interaction**: Use `qwen.md`
- **Complex file analysis**: Use `claude.md` (200K context + file upload)
- **Fallback**: Use `system-prompt.txt` for any platform

### Q: How do I add a new platform adapter?

1. Create a new `.md` file in the `adapters/` directory
2. Include all 13 required sections (see `openai-gpt.md` as template)
3. Add platform-specific configuration section
4. Include all 10 required code patterns
5. Run `test_adapters.py` to verify compatibility

### Q: What happens if an adapter is missing a section?

The test suite will flag it as a failure. Missing sections mean the adapter may not provide complete functionality on that platform. Always ensure all 13 required sections are present.

### Q: Can I use multiple adapters simultaneously?

No. Each AI platform session uses one adapter. The unified interface layer ensures the core functionality is the same regardless of which adapter is active.

### Q: How does intent classification work across languages?

The intent classifier uses keyword matching with both English and Chinese keywords. Priority ordering ensures specific intents (like dimension, GDT, BOM) are matched before general intents (like text_to_cad). This prevents false matches like "drawing" being classified as text_to_cad when the user actually wants dimension annotation.

### Q: What dependencies are required for the unified interface?

- `ezdxf` — DXF file generation and analysis
- `cadquery` — 3D model generation (STEP/STL)
- `opencv-python` — Image-to-CAD conversion
- `numpy` — Image processing support

Install with: `pip install ezdxf cadquery opencv-python numpy`

---

## 7. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-05-17 | Initial release with 8 platform adapters, unified interface, and test suite |
