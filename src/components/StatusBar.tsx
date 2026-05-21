import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

const SNAP_MODES = [
  { key: 'endpoint' as const, label: '端点', short: 'END' },
  { key: 'midpoint' as const, label: '中点', short: 'MID' },
  { key: 'center' as const, label: '圆心', short: 'CEN' },
  { key: 'intersection' as const, label: '交点', short: 'INT' },
  { key: 'quadrant' as const, label: '象限点', short: 'QUA' },
  { key: 'perpendicular' as const, label: '垂足', short: 'PER' },
  { key: 'tangent' as const, label: '切点', short: 'TAN' },
  { key: 'nearest' as const, label: '最近点', short: 'NEA' },
]

export function StatusBar() {
  const {
    viewport,
    activeTool,
    snapEnabled,
    orthoEnabled,
    polarEnabled,
    gridEnabled,
    snapModes,
    activeLayerId,
    layers,
    setSnapEnabled,
    setOrthoEnabled,
    setPolarEnabled,
    setGridEnabled,
    toggleSnap,
    setActiveLayer,
  } = useCanvasStore()

  const activeLayer = layers.find((l) => l.id === activeLayerId)

  return (
    <div className="status-bar">
      <div className="status-left">
        <span className="status-coords">
          X: <span className="coord-value">0.00</span>
          Y: <span className="coord-value">0.00</span>
        </span>
        <span className="status-divider">|</span>
        <span className="status-layer">
          当前层: <span className="layer-name" style={{ color: activeLayer?.color }}>
            {activeLayer?.name || '0'}
          </span>
        </span>
      </div>

      <div className="status-right">
        <button
          className={`status-toggle ${snapEnabled ? 'active' : ''}`}
          onClick={() => setSnapEnabled(!snapEnabled)}
          title="对象捕捉 (F3)"
        >
          OSNAP
        </button>
        <button
          className={`status-toggle ${orthoEnabled ? 'active' : ''}`}
          onClick={() => setOrthoEnabled(!orthoEnabled)}
          title="正交模式 (F8)"
        >
          ORTHO
        </button>
        <button
          className={`status-toggle ${polarEnabled ? 'active' : ''}`}
          onClick={() => setPolarEnabled(!polarEnabled)}
          title="极轴追踪 (F10)"
        >
          POLAR
        </button>
        <button
          className={`status-toggle ${gridEnabled ? 'active' : ''}`}
          onClick={() => setGridEnabled(!gridEnabled)}
          title="栅格显示 (F9)"
        >
          GRID
        </button>

        <span className="status-divider">|</span>

        <span className="status-zoom">
          {Math.round(viewport.zoom * 100)}%
        </span>

        <span className="status-divider">|</span>

        <span className="status-tool">
          {getToolLabel(activeTool)}
        </span>

        <span className="status-divider">|</span>

        <select
          className="status-layer-select"
          value={activeLayerId}
          onChange={(e) => setActiveLayer(e.target.value)}
          title="切换当前图层"
        >
          {layers.map((layer) => (
            <option key={layer.id} value={layer.id}>
              {layer.name}
            </option>
          ))}
        </select>
      </div>

      <style>{`
        .status-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 28px;
          background: ${theme.colors.bgTertiary};
          border-top: 1px solid ${theme.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 ${theme.spacing.sm};
          z-index: 300;
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          user-select: none;
        }

        .status-left {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .status-right {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .status-coords {
          color: ${theme.colors.textSecondary};
        }

        .coord-value {
          color: ${theme.colors.accent};
          font-weight: 500;
        }

        .status-divider {
          color: ${theme.colors.border};
          margin: 0 ${theme.spacing.xs};
        }

        .status-layer {
          color: ${theme.colors.textSecondary};
        }

        .layer-name {
          font-weight: 600;
        }

        .status-toggle {
          padding: 2px ${theme.spacing.sm};
          background: transparent;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          letter-spacing: 0.5px;
        }

        .status-toggle:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textSecondary};
        }

        .status-toggle.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }

        .status-zoom {
          color: ${theme.colors.accent};
          font-weight: 600;
          min-width: 40px;
          text-align: center;
        }

        .status-tool {
          color: ${theme.colors.textSecondary};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-layer-select {
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          padding: 2px ${theme.spacing.xs};
          outline: none;
          cursor: pointer;
        }

        .status-layer-select:hover {
          border-color: ${theme.colors.bgActive};
        }

        .status-layer-select option {
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
        }

        @media (max-width: 768px) {
          .status-bar {
            height: 24px;
            font-size: 10px;
          }

          .status-coords,
          .status-layer {
            display: none;
          }

          .status-toggle {
            padding: 1px ${theme.spacing.xs};
            font-size: 9px;
          }
        }
      `}</style>
    </div>
  )
}

function getToolLabel(tool: string): string {
  const labels: Record<string, string> = {
    select: '选择',
    pan: '平移',
    rectangle: '矩形',
    circle: '圆形',
    line: '直线',
    polygon: '多边形',
    text: '文字',
    eraser: '橡皮擦',
    ellipse: '椭圆',
    polyline: '多段线',
    arc: '圆弧',
    measure: '测量',
    formatpainter: '格式刷',
    trim: '修剪',
    offset: '偏移',
    mirror: '镜像',
    rotate: '旋转',
    scale: '缩放',
    array: '阵列',
  }
  return labels[tool] || tool
}
