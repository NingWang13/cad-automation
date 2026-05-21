import { useState, useCallback } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

export function ZoomControl() {
  const { viewport, setViewport, resetViewport } = useCanvasStore()
  const [zoomInput, setZoomInput] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  const zoomPercent = Math.round(viewport.zoom * 100)

  const handleZoomIn = useCallback(() => {
    const newZoom = Math.min(10, viewport.zoom * 1.2)
    setViewport({ zoom: newZoom })
  }, [viewport.zoom, setViewport])

  const handleZoomOut = useCallback(() => {
    const newZoom = Math.max(0.1, viewport.zoom / 1.2)
    setViewport({ zoom: newZoom })
  }, [viewport.zoom, setViewport])

  const handleZoomFit = useCallback(() => {
    resetViewport()
  }, [resetViewport])

  const handleZoomInputKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const value = parseFloat(zoomInput)
      if (!isNaN(value) && value > 0 && value <= 1000) {
        setViewport({ zoom: value / 100 })
      }
      setIsEditing(false)
      setZoomInput('')
    } else if (e.key === 'Escape') {
      setIsEditing(false)
      setZoomInput('')
    }
  }, [zoomInput, setViewport])

  const handleZoomClick = useCallback(() => {
    setIsEditing(true)
    setZoomInput(zoomPercent.toString())
  }, [zoomPercent])

  return (
    <div className="zoom-control">
      <div className="zoom-header">
        <span className="zoom-title">视图控制</span>
      </div>

      <div className="zoom-display">
        {isEditing ? (
          <input
            type="text"
            className="zoom-input-field"
            value={zoomInput}
            onChange={(e) => setZoomInput(e.target.value)}
            onKeyDown={handleZoomInputKeyDown}
            onBlur={() => {
              setIsEditing(false)
              setZoomInput('')
            }}
            autoFocus
          />
        ) : (
          <div className="zoom-percent" onClick={handleZoomClick}>
            {zoomPercent}%
          </div>
        )}
      </div>

      <div className="zoom-buttons">
        <button className="zoom-btn" onClick={handleZoomOut} title="缩小">
          <span className="zoom-icon">−</span>
        </button>
        <button className="zoom-btn" onClick={handleZoomIn} title="放大">
          <span className="zoom-icon">+</span>
        </button>
        <button className="zoom-btn fit" onClick={handleZoomFit} title="适应窗口">
          <span className="zoom-icon">⊡</span>
        </button>
      </div>

      <div className="zoom-presets">
        <div className="presets-label">预设比例</div>
        <div className="preset-buttons">
          {[25, 50, 100, 200, 400].map((percent) => (
            <button
              key={percent}
              className={`preset-btn ${Math.abs(zoomPercent - percent) < 5 ? 'active' : ''}`}
              onClick={() => setViewport({ zoom: percent / 100 })}
            >
              {percent}%
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .zoom-control {
          padding: ${theme.spacing.md};
        }

        .zoom-header {
          margin-bottom: ${theme.spacing.sm};
        }

        .zoom-title {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .zoom-display {
          margin-bottom: ${theme.spacing.sm};
        }

        .zoom-percent {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          text-align: center;
          font-family: ${theme.fonts.mono};
          font-size: 24px;
          font-weight: 700;
          color: ${theme.colors.accent};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .zoom-percent:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.bgActive};
        }

        .zoom-input-field {
          width: 100%;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.accent};
          border-radius: ${theme.borderRadius.md};
          text-align: center;
          font-family: ${theme.fonts.mono};
          font-size: 24px;
          font-weight: 700;
          color: ${theme.colors.accent};
          outline: none;
        }

        .zoom-buttons {
          display: flex;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.md};
        }

        .zoom-btn {
          flex: 1;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textSecondary};
          font-size: 18px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .zoom-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
          border-color: ${theme.colors.bgActive};
        }

        .zoom-btn.fit {
          color: ${theme.colors.accent};
        }

        .zoom-btn.fit:hover {
          background: ${theme.colors.accentSubtle};
        }

        .zoom-presets {
          margin-top: ${theme.spacing.md};
        }

        .presets-label {
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: ${theme.spacing.xs};
        }

        .preset-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: ${theme.spacing.xs};
        }

        .preset-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .preset-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .preset-btn.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }
      `}</style>
    </div>
  )
}
