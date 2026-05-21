import { useState, useCallback, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'
import { CADShape } from '../types/canvas'
import { track } from '../utils/analytics'
import { showSuccess, showError } from './Toast'

interface Template {
  id: string
  name: string
  description: string
  icon: string
  shapes: Partial<CADShape>[]
  category: string
  isBuiltIn: boolean
  createdAt?: string
}

const BUILTIN_TEMPLATES: Template[] = [
  {
    id: 'basic-shapes',
    name: '基础图形练习',
    description: '包含直线、矩形、圆等基础图形，适合新手熟悉绘图工具',
    icon: '▭',
    category: '练习',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 100, y: 100 }, { x: 300, y: 250 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'circle', points: [{ x: 450, y: 175 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 75 } },
      { type: 'line', points: [{ x: 100, y: 350 }, { x: 500, y: 350 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'ellipse', points: [{ x: 300, y: 450 }], properties: { color: '#e8e6f0', strokeWidth: 2, radiusX: 100, radiusY: 50 } },
    ],
  },
  {
    id: 'mechanical-part',
    name: '简单机械零件',
    description: '一个带有圆孔的矩形零件，模拟机械制图场景',
    icon: '⚙',
    category: '机械',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 150, y: 100 }, { x: 450, y: 350 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'circle', points: [{ x: 220, y: 170 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 20 } },
      { type: 'circle', points: [{ x: 380, y: 170 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 20 } },
      { type: 'circle', points: [{ x: 220, y: 280 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 20 } },
      { type: 'circle', points: [{ x: 380, y: 280 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 20 } },
    ],
  },
  {
    id: 'floor-plan',
    name: '简易平面图',
    description: '一个简单的房间平面布局，包含墙体和门窗示意',
    icon: '⌂',
    category: '建筑',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 100, y: 100 }, { x: 500, y: 400 }], properties: { color: '#e8e6f0', strokeWidth: 3 } },
      { type: 'line', points: [{ x: 300, y: 100 }, { x: 300, y: 400 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 100, y: 250 }, { x: 500, y: 250 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'rectangle', points: [{ x: 260, y: 100 }, { x: 340, y: 140 }], properties: { color: '#60a5fa', strokeWidth: 1, fill: 'rgba(96,165,250,0.2)' } },
    ],
  },
  {
    id: 'title-block-a4',
    name: 'A4 标题栏',
    description: '标准 A4 图纸标题栏，包含项目名称、日期、比例等信息区域',
    icon: '📋',
    category: '图框',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 0, y: 0 }, { x: 297, y: 210 }], properties: { color: '#e8e6f0', strokeWidth: 1 } },
      { type: 'rectangle', points: [{ x: 5, y: 5 }, { x: 292, y: 205 }], properties: { color: '#e8e6f0', strokeWidth: 0.5 } },
      { type: 'rectangle', points: [{ x: 197, y: 175 }, { x: 292, y: 205 }], properties: { color: '#e8e6f0', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 197, y: 185 }, { x: 292, y: 185 }], properties: { color: '#e8e6f0', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 197, y: 195 }, { x: 292, y: 195 }], properties: { color: '#e8e6f0', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 245, y: 175 }, { x: 245, y: 205 }], properties: { color: '#e8e6f0', strokeWidth: 0.5 } },
    ],
  },
  {
    id: 'gear-drawing',
    name: '齿轮示意图',
    description: '标准齿轮二维示意图，包含齿顶圆、分度圆、齿根圆',
    icon: '⚙',
    category: '机械',
    isBuiltIn: true,
    shapes: [
      { type: 'circle', points: [{ x: 200, y: 200 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 80 } },
      { type: 'circle', points: [{ x: 200, y: 200 }], properties: { color: '#ef4444', strokeWidth: 1, radius: 70 } },
      { type: 'circle', points: [{ x: 200, y: 200 }], properties: { color: '#9896a8', strokeWidth: 1, radius: 60 } },
      { type: 'circle', points: [{ x: 200, y: 200 }], properties: { color: '#e8e6f0', strokeWidth: 1, radius: 20 } },
      { type: 'line', points: [{ x: 200, y: 120 }, { x: 200, y: 280 }], properties: { color: '#ef4444', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 120, y: 200 }, { x: 280, y: 200 }], properties: { color: '#ef4444', strokeWidth: 0.5 } },
    ],
  },
  {
    id: 'electrical-symbol',
    name: '电气符号集',
    description: '常用电气元件符号，包含电阻、电容、电感、电源等',
    icon: '⚡',
    category: '电气',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 50, y: 100 }, { x: 150, y: 130 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 0, y: 115 }, { x: 50, y: 115 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 150, y: 115 }, { x: 200, y: 115 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 250, y: 110 }, { x: 250, y: 120 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 270, y: 110 }, { x: 270, y: 120 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 200, y: 115 }, { x: 250, y: 115 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 270, y: 115 }, { x: 320, y: 115 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
    ],
  },
  {
    id: 'dimension-practice',
    name: '标注练习模板',
    description: '带有预设标注位置的零件图，练习尺寸标注功能',
    icon: '📏',
    category: '练习',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 100, y: 150 }, { x: 400, y: 300 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'circle', points: [{ x: 250, y: 225 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 40 } },
      { type: 'line', points: [{ x: 100, y: 150 }, { x: 100, y: 100 }], properties: { color: '#22c55e', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 400, y: 150 }, { x: 400, y: 100 }], properties: { color: '#22c55e', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 100, y: 125 }, { x: 400, y: 125 }], properties: { color: '#22c55e', strokeWidth: 1 } },
    ],
  },
  {
    id: 'landscape-grid',
    name: '园林网格示意',
    description: '简单的园林平面布局，包含道路、花坛、水景区域',
    icon: '🌿',
    category: '园林',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 50, y: 50 }, { x: 550, y: 450 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 50, y: 250 }, { x: 550, y: 250 }], properties: { color: '#e8e6f0', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 300, y: 50 }, { x: 300, y: 450 }], properties: { color: '#e8e6f0', strokeWidth: 1 } },
      { type: 'circle', points: [{ x: 175, y: 150 }], properties: { color: '#22c55e', strokeWidth: 1, radius: 40 } },
      { type: 'circle', points: [{ x: 425, y: 350 }], properties: { color: '#60a5fa', strokeWidth: 1, radius: 50 } },
      { type: 'ellipse', points: [{ x: 425, y: 150 }], properties: { color: '#22c55e', strokeWidth: 1, radiusX: 60, radiusY: 30 } },
    ],
  },
  {
    id: 'isometric-box',
    name: '等轴测图练习',
    description: '等轴测投影的立方体，练习等轴测绘图技巧',
    icon: '📐',
    category: '练习',
    isBuiltIn: true,
    shapes: [
      { type: 'polyline', points: [{ x: 200, y: 100 }, { x: 300, y: 150 }, { x: 300, y: 280 }, { x: 200, y: 330 }, { x: 100, y: 280 }, { x: 100, y: 150 }, { x: 200, y: 100 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 200, y: 100 }, { x: 200, y: 230 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 100, y: 150 }, { x: 200, y: 200 }], properties: { color: '#9896a8', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 300, y: 150 }, { x: 200, y: 200 }], properties: { color: '#9896a8', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 200, y: 200 }, { x: 200, y: 330 }], properties: { color: '#9896a8', strokeWidth: 1 } },
    ],
  },
  {
    id: 'section-view',
    name: '剖视图模板',
    description: '标准剖视图布局，包含剖面线和标注区域',
    icon: '🔍',
    category: '机械',
    isBuiltIn: true,
    shapes: [
      { type: 'rectangle', points: [{ x: 100, y: 100 }, { x: 400, y: 350 }], properties: { color: '#e8e6f0', strokeWidth: 2 } },
      { type: 'line', points: [{ x: 100, y: 225 }, { x: 400, y: 225 }], properties: { color: '#e8e6f0', strokeWidth: 1 } },
      { type: 'line', points: [{ x: 120, y: 110 }, { x: 130, y: 120 }], properties: { color: '#9896a8', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 130, y: 110 }, { x: 140, y: 120 }], properties: { color: '#9896a8', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 140, y: 110 }, { x: 150, y: 120 }], properties: { color: '#9896a8', strokeWidth: 0.5 } },
      { type: 'line', points: [{ x: 150, y: 110 }, { x: 160, y: 120 }], properties: { color: '#9896a8', strokeWidth: 0.5 } },
      { type: 'circle', points: [{ x: 250, y: 160 }], properties: { color: '#e8e6f0', strokeWidth: 2, radius: 30 } },
    ],
  },
]

const CUSTOM_TEMPLATES_KEY = 'cad-custom-templates'

function loadCustomTemplates(): Template[] {
  try {
    const data = localStorage.getItem(CUSTOM_TEMPLATES_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveCustomTemplates(templates: Template[]) {
  localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(templates))
}

interface TemplatePanelProps {
  onClose?: () => void
}

export function TemplatePanel({ onClose }: TemplatePanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [customTemplates, setCustomTemplates] = useState<Template[]>(loadCustomTemplates)
  const [activeCategory, setActiveCategory] = useState('全部')
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [newTemplateName, setNewTemplateName] = useState('')
  const [newTemplateDesc, setNewTemplateDesc] = useState('')

  const { shapes, addShape, clearAll } = useCanvasStore()

  const hasContent = shapes.filter((s) => s.id !== 'temp_drawing').length > 0

  const allTemplates = [...BUILTIN_TEMPLATES, ...customTemplates]

  const categories = ['全部', ...Array.from(new Set(allTemplates.map((t) => t.category)))]

  const filteredTemplates = activeCategory === '全部'
    ? allTemplates
    : allTemplates.filter((t) => t.category === activeCategory)

  const loadTemplate = useCallback((template: Template) => {
    if (hasContent) {
      if (!confirm('当前画布有内容，加载模板将清空现有内容。是否继续？')) {
        return
      }
      clearAll()
    }

    template.shapes.forEach((shapeData) => {
      const shape: CADShape = {
        id: `tpl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        type: shapeData.type || 'line',
        points: shapeData.points || [],
        properties: {
          color: shapeData.properties?.color || '#e8e6f0',
          strokeWidth: shapeData.properties?.strokeWidth || 1,
          fill: shapeData.properties?.fill || 'none',
          lineType: shapeData.properties?.lineType || 'solid',
          layer: shapeData.properties?.layer || '0',
          ...shapeData.properties,
        },
        selected: false,
        locked: false,
        visible: true,
      }
      addShape(shape)
    })

    showSuccess(`已加载模板: ${template.name}`)
    setIsOpen(false)
    onClose?.()
    track('template_use', { templateId: template.id, templateName: template.name, shapeCount: template.shapes.length })
  }, [hasContent, clearAll, addShape, onClose])

  const saveCurrentAsTemplate = useCallback(() => {
    if (!newTemplateName.trim()) {
      showError('请输入模板名称')
      return
    }

    const visibleShapes = shapes.filter((s) => s.id !== 'temp_drawing' && s.visible)
    if (visibleShapes.length === 0) {
      showError('画布中没有可保存的图形')
      return
    }

    const newTemplate: Template = {
      id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: newTemplateName.trim(),
      description: newTemplateDesc.trim() || '用户自定义模板',
      icon: '📁',
      category: '自定义',
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      shapes: visibleShapes.map((s) => ({
        type: s.type,
        points: s.points,
        properties: { ...s.properties },
      })),
    }

    const updated = [...customTemplates, newTemplate]
    setCustomTemplates(updated)
    saveCustomTemplates(updated)
    setShowSaveDialog(false)
    setNewTemplateName('')
    setNewTemplateDesc('')
    showSuccess('模板已保存')
    track('template_save', { name: newTemplate.name, shapeCount: visibleShapes.length })
  }, [newTemplateName, newTemplateDesc, shapes, customTemplates])

  const deleteCustomTemplate = useCallback((id: string) => {
    const updated = customTemplates.filter((t) => t.id !== id)
    setCustomTemplates(updated)
    saveCustomTemplates(updated)
    showSuccess('模板已删除')
  }, [customTemplates])

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  return (
    <>
      <button className="template-trigger" onClick={toggleOpen} title="使用模板快速开始">
        模板
      </button>

      {isOpen && (
        <>
          <div className="template-overlay" onClick={() => setIsOpen(false)} />
          <div className="template-panel">
            <div className="template-header">
              <h3>选择模板</h3>
              <div className="template-header-actions">
                <button
                  className="template-save-btn"
                  onClick={() => {
                    if (hasContent) {
                      setShowSaveDialog(true)
                    } else {
                      showError('画布中没有可保存的内容')
                    }
                  }}
                  title="将当前画布保存为模板"
                >
                  + 保存当前为模板
                </button>
                <button className="template-close" onClick={() => setIsOpen(false)}>×</button>
              </div>
            </div>

            <div className="template-categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="template-list">
              {filteredTemplates.length === 0 ? (
                <div className="template-empty">
                  <span>暂无模板</span>
                  <p>点击"保存当前为模板"创建你的第一个模板</p>
                </div>
              ) : (
                filteredTemplates.map((template) => (
                  <div key={template.id} className="template-item-wrapper">
                    <button
                      className="template-item"
                      onClick={() => loadTemplate(template)}
                    >
                      <span className="template-icon">{template.icon}</span>
                      <div className="template-info">
                        <span className="template-name">{template.name}</span>
                        <span className="template-desc">{template.description}</span>
                        <span className="template-meta">
                          {template.category} · {template.shapes.length} 个图形
                          {template.createdAt && ` · ${new Date(template.createdAt).toLocaleDateString('zh-CN')}`}
                        </span>
                      </div>
                    </button>
                    {!template.isBuiltIn && (
                      <button
                        className="template-delete-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (confirm(`确定删除模板"${template.name}"？`)) {
                            deleteCustomTemplate(template.id)
                          }
                        }}
                        title="删除模板"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      {showSaveDialog && (
        <div className="save-template-overlay" onClick={(e) => e.target === e.currentTarget && setShowSaveDialog(false)}>
          <div className="save-template-dialog">
            <h3>保存为模板</h3>
            <div className="save-template-field">
              <label>模板名称</label>
              <input
                className="save-template-input"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="输入模板名称"
                autoFocus
              />
            </div>
            <div className="save-template-field">
              <label>描述（可选）</label>
              <input
                className="save-template-input"
                value={newTemplateDesc}
                onChange={(e) => setNewTemplateDesc(e.target.value)}
                placeholder="输入模板描述"
              />
            </div>
            <div className="save-template-actions">
              <button className="save-template-btn-cancel" onClick={() => setShowSaveDialog(false)}>取消</button>
              <button className="save-template-btn-confirm" onClick={saveCurrentAsTemplate}>保存</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .template-trigger {
          padding: 4px 10px;
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .template-trigger:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .template-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 998;
        }

        .template-panel {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 520px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          z-index: 999;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .template-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .template-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .template-header-actions {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .template-save-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border: none;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
        }

        .template-close {
          width: 28px;
          height: 28px;
          border-radius: ${theme.borderRadius.sm};
          background: transparent;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .template-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .template-categories {
          display: flex;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.sm} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
          overflow-x: auto;
        }

        .category-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textMuted};
          font-size: 11px;
          border-radius: ${theme.borderRadius.full};
          cursor: pointer;
          white-space: nowrap;
        }

        .category-btn.active {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .template-list {
          padding: ${theme.spacing.md} ${theme.spacing.xl} ${theme.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
          overflow-y: auto;
          flex: 1;
        }

        .template-empty {
          padding: ${theme.spacing.xl};
          text-align: center;
          color: ${theme.colors.textMuted};
        }

        .template-empty span {
          font-size: 14px;
          font-weight: 500;
          color: ${theme.colors.textSecondary};
        }

        .template-empty p {
          font-size: 12px;
          margin-top: ${theme.spacing.sm};
        }

        .template-item-wrapper {
          position: relative;
        }

        .template-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          text-align: left;
          width: 100%;
        }

        .template-item:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
        }

        .template-icon {
          font-size: 24px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgSecondary};
          border-radius: ${theme.borderRadius.md};
          flex-shrink: 0;
        }

        .template-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .template-name {
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .template-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          line-height: 1.4;
        }

        .template-meta {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .template-delete-btn {
          position: absolute;
          top: ${theme.spacing.sm};
          right: ${theme.spacing.sm};
          width: 22px;
          height: 22px;
          border-radius: ${theme.borderRadius.full};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
        }

        .template-item-wrapper:hover .template-delete-btn {
          display: flex;
        }

        .template-delete-btn:hover {
          background: ${theme.colors.error};
          color: white;
          border-color: ${theme.colors.error};
        }

        .save-template-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .save-template-dialog {
          width: 380px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          padding: ${theme.spacing.xl};
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .save-template-dialog h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 ${theme.spacing.lg} 0;
        }

        .save-template-field {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.md};
        }

        .save-template-field label {
          font-size: 11px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
        }

        .save-template-input {
          padding: ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
        }

        .save-template-input:focus {
          outline: none;
          border-color: ${theme.colors.accent};
        }

        .save-template-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          margin-top: ${theme.spacing.lg};
        }

        .save-template-btn-cancel {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
        }

        .save-template-btn-confirm {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border: none;
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          font-size: 12px;
          font-weight: 500;
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
        }
      `}</style>
    </>
  )
}
