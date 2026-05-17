# CAD Automation Skill

CAD 自动化技能包，支持 AutoCAD、SolidWorks、FreeCAD 等主流 CAD 软件的自动化工作流。通过文字描述、图片上传或文件上传，自动生成 DXF/DWG 图纸、STEP/STL 三维模型，并提供 BOM 表生成、GD&T 标注、参数化模板等增强功能。

## 功能概览

| 功能模块 | 说明 |
|---------|------|
| 文字→图纸 | 用自然语言描述零件，自动生成 DXF 图纸 |
| 图片→CAD | 上传手绘草图或蓝图照片，自动识别并生成矢量图 |
| 3D 模型生成 | 根据描述生成 STEP/STL 三维模型 |
| 自动标注 | 为已有图纸自动添加尺寸标注 |
| DWG↔DXF 转换 | 通过 ODA FileConverter 批量转换 DWG 和 DXF |
| 3D 模型分析 | 通过 FreeCAD 分析体积、表面积、水密性等 |
| DXF 查看编辑 | 通过 LibreCAD/ezdxf 分析图层、实体、边界框 |
| 参数化模板 | 螺栓、齿轮、轴、支架等标准件一键生成 |
| BOM 自动生成 | 从装配图中提取零件清单，输出 Excel/CSV |
| GD&T 标注 | 自动添加形位公差标注（ISO 1101 + ASME Y14.5） |

## 目录结构

```
cad-automation/
├── SKILL.md                    ← 主技能文件（Trae IDE 使用）
├── README.md                   ← 安装指南（本文件）
├── adapters/
│   ├── openai-gpt.md           ← OpenAI GPT / ChatGPT 适配器
│   ├── cursor.mdc              ← Cursor IDE Rules 适配器
│   ├── system-prompt.txt       ← 通用系统提示词（Fallback）
│   ├── gemini.md               ← Google Gemini 适配器
│   ├── github-copilot.md       ← GitHub Copilot 适配器
│   ├── claude.md               ← Claude AI (Anthropic) 适配器
│   ├── qwen.md                 ← 通义千问 (Alibaba) 适配器
│   ├── windsurf.md             ← Windsurf / Codeium 适配器
│   ├── cad_unified.py          ← 统一接口调用标准（核心路由层）
│   ├── test_adapters.py        ← 自动化适配测试脚本
│   ├── ADAPTER_DOCS.md         ← 适配文档：平台特性分析 + FAQ
│   └── COMPATIBILITY_REPORT.md ← 兼容性测试报告
└── scripts/
    ├── setup_conda_env.bat     ← Windows 环境安装脚本
    ├── setup_conda_env.sh      ← Linux/Mac 环境安装脚本
    └── check_consistency.py    ← 一致性检查脚本
```

## 安装指南

根据你的使用场景，选择对应的安装方式。

---

### 方式一：Trae IDE（原生支持）

**适用人群：** 使用 Trae IDE 的开发者

1. 将整个 `cad-automation/` 文件夹复制到你的项目目录中
2. 确保路径为：`你的项目/.trae/skills/cad-automation/`
3. 重启 Trae IDE
4. 在对话中输入 CAD 相关需求时，Skill 会自动激活

**验证方法：** 在 Trae 对话中输入 "画一个 100x50mm 的安装板，带 4 个 M6 孔"，如果 AI 开始生成 DXF 代码，说明安装成功。

---

### 方式二：Cursor IDE

**适用人群：** 使用 Cursor 编辑器的开发者

1. 找到 `adapters/cursor.mdc` 文件
2. 将 `cursor.mdc` 复制到你项目的 `.cursor/rules/` 目录下
3. 如果没有 `.cursor/rules/` 目录，手动创建
4. 重新打开 Cursor

**验证方法：** 在 Cursor 中打开一个 `.dxf` 或 `.step` 文件，AI 会自动识别并激活 CAD 辅助模式。你也可以直接在 Chat 中输入 CAD 相关需求。

**触发条件：** 当打开 `.dxf`、`.dwg`、`.step`、`.stp`、`.stl`、`.iges`、`.igs`、`.lsp`、`.scr` 文件时自动激活。

---

### 方式三：ChatGPT Custom GPT

**适用人群：** 使用 ChatGPT 的用户

1. 打开 [chatgpt.com](https://chatgpt.com)
2. 点击左侧 "Explore GPTs" → "Create a GPT"
3. 在 "Instructions" 区域，粘贴 `adapters/openai-gpt.md` 的**全部内容**
4. 在 "Name" 区域填写：CAD Automation Assistant
5. 在 "Description" 区域填写：CAD 自动化助手，支持图纸生成、3D 建模、格式转换、BOM 生成
6. 点击 "Save"

**使用方式：** 直接在对话中描述你的 CAD 需求，或上传草图图片、CAD 文件。

**分享方式：** 保存后可以选择 "Share" 生成链接，或发布到 GPT Store 让其他人使用。

---

### 方式四：Google Gemini

**适用人群：** 使用 Google Gemini 的用户

1. 打开 gemini.google.com
2. 进入 Settings → Custom Instructions
3. 将 `adapters/gemini.md` 的**全部内容**粘贴进去
4. 保存设置

**特性：** Gemini 支持 1M token 上下文窗口，可直接分析大型 DXF 文件。原生支持图片输入，适合草图转 CAD 工作流。

---

### 方式五：GitHub Copilot

**适用人群：** 使用 VS Code + GitHub Copilot 的开发者

1. 打开 VS Code
2. 进入 Copilot Chat → Settings → System Prompt
3. 将 `adapters/github-copilot.md` 的**全部内容**粘贴进去
4. 保存设置

**特性：** 利用 `@workspace` 上下文感知，可引用项目中已有的 CAD 文件。生成的 Python 脚本可直接保存并运行。

---

### 方式六：Claude AI

**适用人群：** 使用 Claude (claude.ai) 的用户

1. 打开 claude.ai
2. 进入 Settings → Custom Instructions
3. 将 `adapters/claude.md` 的**全部内容**粘贴进去
4. 保存设置

**特性：** 支持 200K token 上下文和文件上传（最大 10MB），可直接处理 DXF/STEP 文件。建议使用 claude-sonnet-4 进行代码生成。

---

### 方式七：通义千问

**适用人群：** 使用通义千问/阿里云的用户

1. 打开对应平台
2. 找到 Custom Instructions 或系统提示词设置
3. 将 `adapters/qwen.md` 的**全部内容**粘贴进去
4. 保存设置

**特性：** 全中文交互，代码注释使用英文保证兼容性。支持图片理解，适合中文用户。

---

### 方式八：Windsurf / Codeium

**适用人群：** 使用 Windsurf IDE 的开发者

1. 打开 Windsurf IDE
2. 在 `.windsurf/rules/` 目录下创建规则文件
3. 将 `adapters/windsurf.md` 的**全部内容**粘贴进去
4. 保存设置

**特性：** 支持 Cascade 智能体模式，可直接创建和修改文件。集成终端访问，可运行验证命令。

---

### 方式九：其他通用 LLM（Fallback）

**适用人群：** 使用其他 AI 平台的用户

1. 打开对应平台的设置页面
2. 找到 "System Prompt"、"Custom Instructions" 或 "系统提示词" 设置项
3. 将 `adapters/system-prompt.txt` 的**全部内容**粘贴进去
4. 保存设置

**各平台路径参考：**

| 平台 | 设置路径 |
|------|---------|
| Amazon Q | Q Developer → Settings → Custom Instructions |
| JetBrains AI | Settings → Tools → AI Assistant → System Prompt |
| Continue.dev | .continue/config.json 中配置 systemPrompt |

---

## 环境要求

### Python 依赖（用于执行生成的代码）

```bash
pip install ezdxf cadquery opencv-python numpy numpy-stl trimesh openpyxl
```

### 可选工具

| 工具 | 用途 | 下载地址 |
|------|------|---------|
| ODA FileConverter | DWG ↔ DXF 转换 | [opendesign.com](https://www.opendesign.com/guestfiles/odaFileConverter) |
| FreeCAD | 3D 模型查看与分析 | [freecad.org](https://www.freecad.org) |
| LibreCAD | 2D DXF 查看与编辑 | [librecad.org](https://librecad.org) |
| OpenSCAD | 程序化 3D 建模 | [openscad.org](https://www.openscad.org) |

**注意：** ODA FileConverter 和 FreeCAD 需要单独安装。安装后如果路径不是默认路径，需要在代码中修改对应的路径变量。

---

## 快速开始

安装完成后，你可以用以下方式测试：

### 测试 1：文字生成图纸

```
画一个 100x50mm 的矩形安装板，四角各有一个直径 6mm 的孔
```

预期输出：AI 会生成一段 Python 代码（使用 ezdxf 库），运行后生成 `output.dxf` 文件。

### 测试 2：图片转 CAD

上传一张手绘草图或蓝图照片，说：

```
把这张图转成 CAD 图纸
```

预期输出：AI 会生成 OpenCV + ezdxf 的 Python 代码，将图片中的轮廓提取为 DXF 矢量图。

### 测试 3：3D 模型生成

```
创建一个阶梯轴：第一段直径 30mm 长 50mm，第二段直径 40mm 长 30mm，第三段直径 25mm 长 40mm
```

预期输出：AI 会生成 cadquery 代码，输出 `output.step` 和 `output.stl` 文件。

### 测试 4：DWG 转换

上传一个 `.dwg` 文件，说：

```
把这个 DWG 转成 DXF
```

预期输出：AI 会调用 ODA FileConverter 进行转换，生成对应的 `.dxf` 文件。

### 测试 5：BOM 生成

上传一个装配图 DXF 文件，说：

```
生成这个装配图的 BOM 表
```

预期输出：AI 会分析 DXF 中的块引用和文本标签，生成 Excel 或 CSV 格式的零件清单。

---

## 常见问题

**Q: 生成的 DXF 文件在 AutoCAD 中打开后显示异常？**
A: AI 生成的几何体可能需要手动微调。建议在 CAD 软件中打开后检查尺寸和位置，如有偏差可以告诉 AI 需要修改的地方，AI 会重新生成。

**Q: 图片转 CAD 的效果不好怎么办？**
A: 图片质量直接影响转换效果。建议使用清晰、高对比度的图片。手绘草图尽量用黑色笔在白纸上绘制，线条尽量清晰。

**Q: FreeCAD 脚本运行报错？**
A: FreeCAD 的 Python API 必须在 FreeCAD 内置的 Python 控制台中运行，不能使用系统安装的 Python 直接运行。请在 FreeCAD 中打开 Python 控制台后粘贴代码。

**Q: ODA FileConverter 找不到？**
A: 确认已安装 ODA FileConverter，并检查安装路径是否为 `C:\Program Files\ODA\ODAFileConverter\ODAFileConverter.exe`。如果路径不同，修改代码中的 `ODA_PATH` 变量。

**Q: 可以在 Mac/Linux 上使用吗？**
A: 可以。Python 代码部分（ezdxf、cadquery、OpenCV）跨平台兼容。ODA FileConverter 也有 macOS 和 Linux 版本，路径需要相应调整。

---

## 版本信息

| 版本 | 日期 | 说明 |
|------|------|------|
| 1.0.0 | 2026-05-17 | 初始版本，包含全部核心功能和跨平台适配器 |

## 许可

本 Skill 基于开源精神开发，可自由使用和修改。