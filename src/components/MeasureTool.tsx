import { useMemo } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { Point } from '../types/canvas'
import { theme } from '../theme'

export function MeasureOverlay() {
  const { measureStart, measureEnd, activeTool } = useCanvasStore()

  const measurement = useMemo(() => {
    if (!measureStart || !measureEnd) return null

    const dx = measureEnd.x - measureStart.x
    const dy = measureEnd.y - measureStart.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx) * (180 / Math.PI)

    return {
      distance,
      angle: angle < 0 ? angle + 360 : angle,
      dx: Math.abs(dx),
      dy: Math.abs(dy),
    }
  }, [measureStart, measureEnd])

  if (activeTool !== 'measure' || !measurement) return null

  return (
    <div className="measure-overlay">
      <div className="measure-panel">
        <h4 className="measure-title">测量结果</h4>
        <div className="measure-row">
          <span className="measure-label">距离</span>
          <span className="measure-value">{measurement.distance.toFixed(2)} mm</span>
        </div>
        <div className="measure-row">
          <span className="measure-label">角度</span>
          <span className="measure-value">{measurement.angle.toFixed(1)}°</span>
        </div>
        <div className="measure-row">
          <span className="measure-label">ΔX</span>
          <span className="measure-value">{measurement.dx.toFixed(2)}</span>
        </div>
        <div className="measure-row">
          <span className="measure-label">ΔY</span>
          <span className="measure-value">{measurement.dy.toFixed(2)}</span>
        </div>
        <div className="measure-divider" />
        <div className="measure-coords">
          <div className="coord-pair">
            <span className="coord-label">起点</span>
            <span className="coord-value">
              ({measureStart!.x.toFixed(2)}, {measureStart!.y.toFixed(2)})
            </span>
          </div>
          <div className="coord-pair">
            <span className="coord-label">终点</span>
            <span className="coord-value">
              ({measureEnd!.x.toFixed(2)}, {measureEnd!.y.toFixed(2)})
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .measure-overlay {
          position: fixed;
          top: 60px;
          right: 320px;
          z-index: 200;
          pointer-events: none;
        }

        .measure-panel {
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          padding: ${theme.spacing.md};
          min-width: 220px;
          box-shadow: ${theme.shadows.lg};
        }

        .measure-title {
          font-family: ${theme.fonts.display};
          font-size: 11px;
          font-weight: 600;
          color: ${theme.colors.accent};
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0 0 ${theme.spacing.sm} 0;
          padding-bottom: ${theme.spacing.xs};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .measure-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${theme.spacing.xs} 0;
        }

        .measure-label {
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
        }

        .measure-value {
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          color: ${theme.colors.textPrimary};
          font-weight: 500;
        }

        .measure-divider {
          height: 1px;
          background: ${theme.colors.border};
          margin: ${theme.spacing.sm} 0;
        }

        .measure-coords {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .coord-pair {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .coord-label {
          font-family: ${theme.fonts.mono};
          font-size: 9px;
          color: ${theme.colors.textMuted};
        }

        .coord-value {
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          color: ${theme.colors.textSecondary};
        }
      `}</style>
    </div>
  )
}

export function MeasureLine() {
  const { measureStart, measureEnd, viewport } = useCanvasStore()

  if (!measureStart || !measureEnd) return null

  const worldToScreen = (point: Point) => {
    return {
      x: point.x * viewport.zoom + viewport.panX,
      y: point.y * viewport.zoom + viewport.panY,
    }
  }

  const start = worldToScreen(measureStart)
  const end = worldToScreen(measureEnd)

  return (
    <svg className="measure-svg" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 150 }}>
      <line
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
        stroke="#f59e0b"
        strokeWidth={1.5}
        strokeDasharray="6,4"
      />
      <circle cx={start.x} cy={start.y} r={4} fill="#f59e0b" />
      <circle cx={end.x} cy={end.y} r={4} fill="#f59e0b" />
    </svg>
  )
}
