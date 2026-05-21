import { useState, useEffect, useCallback } from 'react'
import { theme } from '../theme'

interface ShortcutGroup {
  category: string
  shortcuts: { keys: string; description: string }[]
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    category: '文件操作',
    shortcuts: [
      { keys: 'Ctrl + S', description: '保存项目' },
      { keys: 'Ctrl + N', description: '新建项目' },
      { keys: 'Ctrl + P', description: '打印' },
    ],
  },
  {
    category: '编辑操作',
    shortcuts: [
      { keys: 'Ctrl + Z', description: '撤销' },
      { keys: 'Ctrl + Shift + Z / Ctrl + Y', description: '重做' },
      { keys: 'Ctrl + D', description: '复制选中对象' },
      { keys: 'Ctrl + A', description: '全选' },
      { keys: 'Delete / Backspace', description: '删除选中对象' },
      { keys: 'Escape', description: '取消选择 / 切换选择工具' },
    ],
  },
  {
    category: '视图操作',
    shortcuts: [
      { keys: 'Ctrl + F', description: '重置视图' },
      { keys: 'F8', description: '切换正交模式' },
      { keys: 'F9', description: '切换网格' },
      { keys: 'F10', description: '切换极轴追踪' },
      { keys: 'F3', description: '切换对象捕捉' },
    ],
  },
  {
    category: '移动',
    shortcuts: [
      { keys: '↑ ↓ ← →', description: '移动选中对象 (1px)' },
      { keys: 'Shift + ↑ ↓ ← →', description: '移动选中对象 (10px)' },
    ],
  },
  {
    category: '绘图工具',
    shortcuts: [
      { keys: 'V', description: '选择工具' },
      { keys: 'L', description: '直线' },
      { keys: 'REC', description: '矩形' },
      { keys: 'C', description: '圆' },
      { keys: 'EL', description: '椭圆' },
      { keys: 'POL', description: '多边形' },
      { keys: 'PL', description: '多段线' },
      { keys: 'A', description: '圆弧' },
      { keys: 'SPL', description: '样条曲线' },
      { keys: 'T', description: '文字' },
      { keys: 'H', description: '图案填充' },
    ],
  },
  {
    category: '修改工具',
    shortcuts: [
      { keys: 'M', description: '移动' },
      { keys: 'CO', description: '复制' },
      { keys: 'RO', description: '旋转' },
      { keys: 'SC', description: '缩放' },
      { keys: 'MI', description: '镜像' },
      { keys: 'O', description: '偏移' },
      { keys: 'TR', description: '修剪' },
      { keys: 'EX', description: '延伸' },
      { keys: 'AR', description: '阵列' },
      { keys: 'F', description: '圆角' },
      { keys: 'CHA', description: '倒角' },
      { keys: 'S', description: '拉伸' },
      { keys: 'E', description: '删除' },
      { keys: 'BR', description: '打断' },
      { keys: 'J', description: '合并' },
    ],
  },
  {
    category: '标注工具',
    shortcuts: [
      { keys: 'DLI', description: '线性标注' },
      { keys: 'DAL', description: '对齐标注' },
      { keys: 'DRA', description: '半径标注' },
      { keys: 'DDI', description: '直径标注' },
      { keys: 'DAN', description: '角度标注' },
      { keys: 'QD', description: '快速标注' },
      { keys: 'LE', description: '引线标注' },
    ],
  },
  {
    category: '实用工具',
    shortcuts: [
      { keys: 'P', description: '平移视图' },
      { keys: 'Z', description: '缩放视图' },
      { keys: 'DI', description: '测量距离' },
      { keys: 'AA', description: '查询面积' },
      { keys: 'LI', description: '显示对象信息' },
      { keys: 'ID', description: '查询点坐标' },
      { keys: 'MA', description: '特性匹配' },
      { keys: 'LA', description: '图层管理' },
      { keys: 'PR', description: '对象特性' },
    ],
  },
]

const STORAGE_KEY = 'cad-shortcuts-visible'

export function ShortcutsHelp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '?' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setVisible((prev) => !prev)
      }
      if (e.key === 'Escape' && visible) {
        setVisible(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visible])

  const toggleVisible = useCallback(() => {
    setVisible((prev) => !prev)
  }, [])

  return (
    <>
      <button className="shortcuts-trigger" onClick={toggleVisible} title="快捷键帮助 (Ctrl+?)">
        ?
      </button>

      {visible && (
        <>
          <div className="shortcuts-overlay" onClick={() => setVisible(false)} />
          <div className="shortcuts-panel">
            <div className="shortcuts-header">
              <h3>快捷键列表</h3>
              <button className="shortcuts-close" onClick={() => setVisible(false)}>
                ×
              </button>
            </div>
            <div className="shortcuts-content">
              {SHORTCUT_GROUPS.map((group) => (
                <div key={group.category} className="shortcuts-group">
                  <h4 className="shortcuts-group-title">{group.category}</h4>
                  <div className="shortcuts-list">
                    {group.shortcuts.map((item) => (
                      <div key={item.keys} className="shortcut-item">
                        <kbd className="shortcut-keys">{item.keys}</kbd>
                        <span className="shortcut-desc">{item.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="shortcuts-footer">
              <span className="shortcuts-hint">按 Ctrl + ? 打开此面板 · 按 Esc 关闭</span>
            </div>
          </div>
        </>
      )}

      <style>{`
        .shortcuts-trigger {
          width: 24px;
          height: 24px;
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          color: ${theme.colors.textMuted};
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${theme.transitions.fast};
        }

        .shortcuts-trigger:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .shortcuts-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
        }

        .shortcuts-panel {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 720px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          z-index: 9999;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .shortcuts-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .shortcuts-header h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .shortcuts-close {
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
          transition: all ${theme.transitions.fast};
        }

        .shortcuts-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .shortcuts-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
        }

        .shortcuts-group {
          margin-bottom: ${theme.spacing.lg};
        }

        .shortcuts-group:last-child {
          margin-bottom: 0;
        }

        .shortcuts-group-title {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: ${theme.spacing.sm};
        }

        .shortcuts-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${theme.spacing.xs} 0;
        }

        .shortcut-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} 0;
        }

        .shortcut-keys {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          padding: 2px 6px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.accent};
          white-space: nowrap;
          min-width: 80px;
          text-align: center;
        }

        .shortcut-desc {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .shortcuts-footer {
          padding: ${theme.spacing.md} ${theme.spacing.xl};
          border-top: 1px solid ${theme.colors.border};
        }

        .shortcuts-hint {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }
      `}</style>
    </>
  )
}
