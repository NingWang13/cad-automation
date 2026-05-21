import { useState } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

export function LayerManager() {
  const { layers, activeLayerId, setActiveLayer, toggleLayerVisibility, toggleLayerLock, deleteLayer, addLayer } = useCanvasStore()
  const [showAddLayer, setShowAddLayer] = useState(false)
  const [newLayerName, setNewLayerName] = useState('')
  const [newLayerColor, setNewLayerColor] = useState('#ffffff')

  const handleAddLayer = () => {
    if (!newLayerName.trim()) return
    addLayer(newLayerName.trim(), newLayerColor)
    setNewLayerName('')
    setShowAddLayer(false)
  }

  return (
    <div className="layer-manager">
      <div className="layer-header">
        <h3>图层</h3>
        <button
          className="add-layer-btn"
          onClick={() => setShowAddLayer(!showAddLayer)}
          title="新建图层"
        >
          +
        </button>
      </div>

      {showAddLayer && (
        <div className="add-layer-form">
          <input
            type="text"
            value={newLayerName}
            onChange={(e) => setNewLayerName(e.target.value)}
            placeholder="图层名称"
            className="layer-name-input"
            autoFocus
          />
          <div className="color-picker-row">
            <input
              type="color"
              value={newLayerColor}
              onChange={(e) => setNewLayerColor(e.target.value)}
              className="layer-color-picker"
            />
            <button className="confirm-add-btn" onClick={handleAddLayer}>
              确定
            </button>
          </div>
        </div>
      )}

      <div className="layer-list">
        {layers.map((layer) => (
          <div
            key={layer.id}
            className={`layer-item ${layer.id === activeLayerId ? 'active' : ''}`}
            onClick={() => setActiveLayer(layer.id)}
          >
            <button
              className={`layer-visibility ${layer.visible ? 'visible' : 'hidden'}`}
              onClick={(e) => {
                e.stopPropagation()
                toggleLayerVisibility(layer.id)
              }}
              title={layer.visible ? '隐藏图层' : '显示图层'}
            >
              {layer.visible ? '👁' : '👁‍🗨'}
            </button>

            <span
              className="layer-color-dot"
              style={{ backgroundColor: layer.color }}
            />

            <span className="layer-name-text">{layer.name}</span>

            <button
              className={`layer-lock ${layer.locked ? 'locked' : 'unlocked'}`}
              onClick={(e) => {
                e.stopPropagation()
                toggleLayerLock(layer.id)
              }}
              title={layer.locked ? '解锁图层' : '锁定图层'}
            >
              {layer.locked ? '🔒' : '🔓'}
            </button>

            {layer.id !== 'layer_0' && (
              <button
                className="layer-delete"
                onClick={(e) => {
                  e.stopPropagation()
                  deleteLayer(layer.id)
                }}
                title="删除图层"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .layer-manager {
          background: ${theme.colors.bgSecondary};
          border-radius: ${theme.borderRadius.md};
          padding: ${theme.spacing.md};
        }

        .layer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.sm};
        }

        .layer-header h3 {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0;
        }

        .add-layer-btn {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgHover};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-size: 14px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .add-layer-btn:hover {
          background: ${theme.colors.accentSubtle};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
        }

        .add-layer-form {
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          padding: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.sm};
        }

        .layer-name-input {
          width: 100%;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.body};
          font-size: 12px;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          outline: none;
          margin-bottom: ${theme.spacing.xs};
        }

        .layer-name-input:focus {
          border-color: ${theme.colors.accent};
        }

        .color-picker-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .layer-color-picker {
          width: 28px;
          height: 28px;
          border: none;
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          background: transparent;
        }

        .confirm-add-btn {
          flex: 1;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.accent};
          border: none;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.bgPrimary};
          font-family: ${theme.fonts.body};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .confirm-add-btn:hover {
          background: ${theme.colors.accentHover};
        }

        .layer-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .layer-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          user-select: none;
        }

        .layer-item:hover {
          background: ${theme.colors.bgHover};
        }

        .layer-item.active {
          background: ${theme.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .layer-visibility {
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          font-size: 10px;
          cursor: pointer;
          padding: 0;
          opacity: 0.7;
        }

        .layer-visibility:hover {
          opacity: 1;
        }

        .layer-visibility.hidden {
          opacity: 0.3;
        }

        .layer-color-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid ${theme.colors.border};
          flex-shrink: 0;
        }

        .layer-name-text {
          flex: 1;
          font-family: ${theme.fonts.body};
          font-size: 12px;
          color: ${theme.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .layer-lock {
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          font-size: 10px;
          cursor: pointer;
          padding: 0;
          opacity: 0.5;
        }

        .layer-lock:hover {
          opacity: 1;
        }

        .layer-lock.locked {
          opacity: 0.8;
        }

        .layer-delete {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          padding: 0;
          opacity: 0;
          transition: all ${theme.transitions.fast};
        }

        .layer-item:hover .layer-delete {
          opacity: 0.6;
        }

        .layer-delete:hover {
          opacity: 1 !important;
          color: ${theme.colors.error};
        }

        @media (max-width: 768px) {
          .layer-manager {
            position: fixed;
            left: ${theme.spacing.md};
            right: ${theme.spacing.md};
            bottom: ${theme.spacing.md};
            max-height: 70vh;
            z-index: 1000;
            box-shadow: ${theme.shadows.lg};
          }

          .layer-visibility,
          .layer-lock,
          .layer-delete,
          .add-layer-btn {
            min-width: 44px;
            min-height: 44px;
          }

          .layer-item {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
          }

          .layer-name-input {
            font-size: 14px;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
          }

          .confirm-add-btn {
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .layer-manager {
            left: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            bottom: ${theme.spacing.sm};
          }

          .layer-color-dot {
            width: 14px;
            height: 14px;
          }
        }
      `}</style>
    </div>
  )
}
