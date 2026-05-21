import { useState, useCallback } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'
import { Tool } from '../types/canvas'

interface ToolItem {
  id: Tool
  icon: string
  label: string
  shortcut: string
  tooltip: string
}

const SELECT_TOOLS: ToolItem[] = [
  { id: 'select', icon: '◇', label: '选择', shortcut: 'V', tooltip: '选择对象 (V)' },
]

const DRAW_TOOLS: ToolItem[] = [
  { id: 'line', icon: '╱', label: '直线', shortcut: 'L', tooltip: '绘制直线段 (L)' },
  { id: 'rectangle', icon: '▭', label: '矩形', shortcut: 'REC', tooltip: '绘制矩形 (REC)' },
  { id: 'circle', icon: '○', label: '圆', shortcut: 'C', tooltip: '绘制圆 (C)' },
  { id: 'arc', icon: '⌒', label: '圆弧', shortcut: 'A', tooltip: '绘制圆弧 (A)' },
  { id: 'ellipse', icon: '⬭', label: '椭圆', shortcut: 'EL', tooltip: '绘制椭圆 (EL)' },
  { id: 'polygon', icon: '⬡', label: '多边形', shortcut: 'POL', tooltip: '绘制正多边形 (POL)' },
  { id: 'polyline', icon: '⌇', label: '多段线', shortcut: 'PL', tooltip: '绘制多段线 (PL)' },
  { id: 'spline', icon: '〰', label: '样条曲线', shortcut: 'SPL', tooltip: '绘制样条曲线 (SPL)' },
  { id: 'text', icon: 'T', label: '文字', shortcut: 'T', tooltip: '创建文字 (T)' },
  { id: 'hatch', icon: '▨', label: '图案填充', shortcut: 'H', tooltip: '图案填充 (H)' },
  { id: 'donut', icon: '◎', label: '圆环', shortcut: 'DO', tooltip: '绘制圆环 (DO)' },
  { id: 'point', icon: '·', label: '点', shortcut: 'PO', tooltip: '创建点 (PO)' },
  { id: 'region', icon: '▢', label: '面域', shortcut: 'REG', tooltip: '创建面域 (REG)' },
  { id: 'table', icon: '▦', label: '表格', shortcut: 'TAB', tooltip: '创建表格 (TAB)' },
]

const MODIFY_TOOLS: ToolItem[] = [
  { id: 'move', icon: '✥', label: '移动', shortcut: 'M', tooltip: '移动对象 (M)' },
  { id: 'copy', icon: '❐', label: '复制', shortcut: 'CO', tooltip: '复制对象 (CO)' },
  { id: 'rotate', icon: '↻', label: '旋转', shortcut: 'RO', tooltip: '旋转对象 (RO)' },
  { id: 'scale', icon: '⤢', label: '缩放', shortcut: 'SC', tooltip: '缩放对象 (SC)' },
  { id: 'mirror', icon: '◁', label: '镜像', shortcut: 'MI', tooltip: '镜像对象 (MI)' },
  { id: 'offset', icon: '❚', label: '偏移', shortcut: 'O', tooltip: '偏移对象 (O)' },
  { id: 'trim', icon: '✂', label: '修剪', shortcut: 'TR', tooltip: '修剪对象 (TR)' },
  { id: 'extend', icon: '⟶', label: '延伸', shortcut: 'EX', tooltip: '延伸对象 (EX)' },
  { id: 'array', icon: '⊞', label: '阵列', shortcut: 'AR', tooltip: '阵列对象 (AR)' },
  { id: 'fillet', icon: '⌢', label: '圆角', shortcut: 'F', tooltip: '创建圆角 (F)' },
  { id: 'chamfer', icon: '⌐', label: '倒角', shortcut: 'CHA', tooltip: '创建倒角 (CHA)' },
  { id: 'stretch', icon: '⇔', label: '拉伸', shortcut: 'S', tooltip: '拉伸对象 (S)' },
  { id: 'erase', icon: '✕', label: '删除', shortcut: 'E', tooltip: '删除对象 (E)' },
  { id: 'break', icon: '⤿', label: '打断', shortcut: 'BR', tooltip: '打断对象 (BR)' },
  { id: 'join', icon: '⤼', label: '合并', shortcut: 'J', tooltip: '合并对象 (J)' },
]

const DIM_TOOLS: ToolItem[] = [
  { id: 'dimlinear', icon: '⟷', label: '线性标注', shortcut: 'DLI', tooltip: '线性标注 (DLI)' },
  { id: 'dimaligned', icon: '⤡', label: '对齐标注', shortcut: 'DAL', tooltip: '对齐标注 (DAL)' },
  { id: 'dimradius', icon: '⌖', label: '半径标注', shortcut: 'DRA', tooltip: '半径标注 (DRA)' },
  { id: 'dimdiameter', icon: '⌀', label: '直径标注', shortcut: 'DDI', tooltip: '直径标注 (DDI)' },
  { id: 'dimangular', icon: '∠', label: '角度标注', shortcut: 'DAN', tooltip: '角度标注 (DAN)' },
  { id: 'dimquick', icon: '⚡', label: '快速标注', shortcut: 'QD', tooltip: '快速标注 (QD)' },
  { id: 'dimbaseline', icon: '⫼', label: '基线标注', shortcut: 'DBA', tooltip: '基线标注 (DBA)' },
  { id: 'dimcontinue', icon: '⫻', label: '连续标注', shortcut: 'DCO', tooltip: '连续标注 (DCO)' },
  { id: 'leader', icon: '↗', label: '引线标注', shortcut: 'LE', tooltip: '创建引线 (LE)' },
  { id: 'tolerance', icon: '⊞', label: '公差标注', shortcut: 'TOL', tooltip: '创建公差标注 (TOL)' },
]

const UTILITY_TOOLS: ToolItem[] = [
  { id: 'pan', icon: '✋', label: '平移', shortcut: 'P', tooltip: '平移视图 (P)' },
  { id: 'zoom', icon: '⊕', label: '缩放视图', shortcut: 'Z', tooltip: '缩放视图 (Z)' },
  { id: 'measure', icon: '⌖', label: '测量', shortcut: 'DI', tooltip: '测量距离 (DI)' },
  { id: 'dist', icon: '↔', label: '距离', shortcut: 'DIST', tooltip: '查询距离 (DIST)' },
  { id: 'area', icon: '▭', label: '面积', shortcut: 'AA', tooltip: '查询面积 (AA)' },
  { id: 'list', icon: '☰', label: '列表', shortcut: 'LI', tooltip: '显示对象信息 (LI)' },
  { id: 'id', icon: '⊕', label: '点坐标', shortcut: 'ID', tooltip: '查询点坐标 (ID)' },
  { id: 'formatpainter', icon: '🖌', label: '特性匹配', shortcut: 'MA', tooltip: '特性匹配 (MA)' },
  { id: 'layer', icon: '☷', label: '图层', shortcut: 'LA', tooltip: '图层管理 (LA)' },
  { id: 'properties', icon: '⚙', label: '特性', shortcut: 'PR', tooltip: '对象特性 (PR)' },
]

function ToolSection({ label, tools, activeTool, onToolClick }: {
  label: string
  tools: ToolItem[]
  activeTool: Tool
  onToolClick: (tool: Tool) => void
}) {
  return (
    <div className="tools-section">
      <span className="section-label">{label}</span>
      <div className="tools-grid">
        {tools.map((tool) => (
          <button
            key={tool.id}
            className={`tool-btn ${activeTool === tool.id ? 'active' : ''}`}
            onClick={() => onToolClick(tool.id)}
            title={tool.tooltip}
          >
            <span className="tool-icon">{tool.icon}</span>
            <span className="tool-label">{tool.label}</span>
            <span className="tool-shortcut">{tool.shortcut}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Toolbar() {
  const { activeTool, setTool, undo, redo, clearAll, deselectAll } = useCanvasStore()
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const handleToolClick = useCallback((tool: Tool) => {
    setTool(tool)
    if (tool === 'select') {
      deselectAll()
    }
  }, [setTool, deselectAll])

  const handleUndo = useCallback(() => {
    undo()
  }, [undo])

  const handleRedo = useCallback(() => {
    redo()
  }, [redo])

  const handleClearAll = useCallback(() => {
    if (showClearConfirm) {
      clearAll()
      setShowClearConfirm(false)
    } else {
      setShowClearConfirm(true)
      setTimeout(() => setShowClearConfirm(false), 3000)
    }
  }, [clearAll, showClearConfirm])

  return (
    <div className="toolbar">
      <div className="toolbar-header">
        <span className="toolbar-title">工具</span>
      </div>

      <div className="toolbar-scrollable">
        <ToolSection label="选择" tools={SELECT_TOOLS} activeTool={activeTool} onToolClick={handleToolClick} />
        <ToolSection label="绘图" tools={DRAW_TOOLS} activeTool={activeTool} onToolClick={handleToolClick} />
        <ToolSection label="修改" tools={MODIFY_TOOLS} activeTool={activeTool} onToolClick={handleToolClick} />
        <ToolSection label="标注" tools={DIM_TOOLS} activeTool={activeTool} onToolClick={handleToolClick} />
        <ToolSection label="实用工具" tools={UTILITY_TOOLS} activeTool={activeTool} onToolClick={handleToolClick} />
      </div>

      <div className="toolbar-actions">
        <button className="action-btn" onClick={handleUndo} title="撤销 (Ctrl+Z)">
          <span className="action-icon">↶</span>
          <span>撤销</span>
        </button>
        <button className="action-btn" onClick={handleRedo} title="重做 (Ctrl+Y)">
          <span className="action-icon">↷</span>
          <span>重做</span>
        </button>
        <button
          className={`action-btn danger ${showClearConfirm ? 'confirm' : ''}`}
          onClick={handleClearAll}
          title={showClearConfirm ? '再次点击确认清空' : '清空画布'}
        >
          <span className="action-icon">{showClearConfirm ? '!' : '✕'}</span>
          <span>{showClearConfirm ? '确认清空' : '清空'}</span>
        </button>
      </div>

      <style>{`
        .toolbar {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 32px;
          width: 200px;
          background: ${theme.colors.bgSecondary};
          border-right: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          z-index: 100;
          overflow: hidden;
        }

        .toolbar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          min-height: 48px;
          flex-shrink: 0;
        }

        .toolbar-title {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .toolbar-scrollable {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .toolbar-properties {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .tools-section {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
        }

        .section-label {
          display: block;
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: ${theme.spacing.xs};
          padding: 0 ${theme.spacing.xs};
        }

        .tools-grid {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .tool-btn {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.display};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          position: relative;
          min-height: 32px;
        }

        .tool-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .tool-btn.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }

        .tool-btn.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.full};
        }

        .tool-icon {
          width: 18px;
          text-align: center;
          font-size: 14px;
          flex-shrink: 0;
        }

        .tool-label {
          flex: 1;
          text-align: left;
        }

        .tool-shortcut {
          font-family: ${theme.fonts.mono};
          font-size: 9px;
          color: ${theme.colors.textMuted};
          padding: 1px 4px;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .toolbar-actions {
          padding: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          margin-top: auto;
          flex-shrink: 0;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.display};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .action-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
          border-color: ${theme.colors.bgActive};
        }

        .action-btn.danger {
          color: ${theme.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .action-btn.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.4);
        }

        .action-btn.danger.confirm {
          background: rgba(239, 68, 68, 0.2);
          border-color: ${theme.colors.error};
          animation: pulse 1s ease infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .action-icon {
          font-size: 14px;
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .toolbar {
            width: 200px;
          }
        }
      `}</style>
    </div>
  )
}
