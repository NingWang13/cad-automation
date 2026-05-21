import { useDrawPropertiesStore } from '../store/drawPropertiesStore'
import { COLOR_PRESETS, STROKE_WIDTH_PRESETS, FILL_PRESETS, VALID_LINE_TYPES, DEFAULT_PROPERTIES, VALID_TEXT_FONTS } from '../types/properties'
import { FontSelector } from './FontSelector'
import { theme } from '../theme'

const LINE_TYPE_LABELS: Record<string, string> = {
  solid: '实线',
  dashed: '虚线',
  dotted: '点线',
  dashdot: '点划线',
}

export function DrawPropertiesPanel() {
  const {
    color,
    strokeWidth,
    fill,
    lineType,
    setColor,
    setStrokeWidth,
    setFill,
    setLineType,
    resetToDefaults,
  } = useDrawPropertiesStore()

  return (
    <div className="draw-properties-panel">
      <div className="draw-props-header">
        <span className="draw-props-title">绘图属性</span>
        <button className="draw-props-reset" onClick={resetToDefaults} title="恢复默认">
          ↺
        </button>
      </div>

      <div className="draw-props-section">
        <label className="draw-props-label">描边颜色</label>
        <div className="color-presets">
          <div className="color-picker-row">
            <input
              type="color"
              value={color.startsWith('#') ? color : '#e8e6f0'}
              onChange={(e) => setColor(e.target.value)}
              className="color-picker-input"
            />
            <span className="color-hex">{color}</span>
          </div>
          <div className="color-swatches">
            {COLOR_PRESETS.map((c) => (
              <button
                key={c}
                className={`color-swatch ${color === c ? 'active' : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                title={c}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="draw-props-section">
        <label className="draw-props-label">描边宽度</label>
        <div className="stroke-presets">
          {STROKE_WIDTH_PRESETS.map((w) => (
            <button
              key={w}
              className={`stroke-swatch ${strokeWidth === w ? 'active' : ''}`}
              onClick={() => setStrokeWidth(w)}
              title={`${w}px`}
            >
              <span
                className="stroke-line"
                style={{
                  height: Math.max(1, Math.min(w, 8)),
                  width: 20,
                }}
              />
            </button>
          ))}
          <div className="stroke-custom">
            <input
              type="number"
              min="0.5"
              max="20"
              step="0.5"
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(parseFloat(e.target.value) || 1)}
              className="stroke-input"
            />
            <span className="stroke-unit">px</span>
          </div>
        </div>
      </div>

      <div className="draw-props-section">
        <label className="draw-props-label">填充颜色</label>
        <div className="fill-presets">
          {FILL_PRESETS.map((f) => (
            <button
              key={f}
              className={`fill-swatch ${fill === f ? 'active' : ''}`}
              style={{
                backgroundColor: f === 'transparent' ? theme.colors.bgTertiary : f,
                border: f === 'transparent' ? `1px dashed ${theme.colors.border}` : '1px solid transparent',
              }}
              onClick={() => setFill(f)}
              title={f}
            >
              {f === 'transparent' && <span className="fill-none-text">无</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="draw-props-section">
        <label className="draw-props-label">线型</label>
        <div className="line-type-presets">
          {VALID_LINE_TYPES.map((lt) => (
            <button
              key={lt}
              className={`line-type-swatch ${lineType === lt ? 'active' : ''}`}
              onClick={() => setLineType(lt)}
              title={LINE_TYPE_LABELS[lt]}
            >
              <svg width="40" height="12" viewBox="0 0 40 12">
                {lt === 'solid' && (
                  <line x1="2" y1="6" x2="38" y2="6" stroke={theme.colors.textPrimary} strokeWidth="2" />
                )}
                {lt === 'dashed' && (
                  <line x1="2" y1="6" x2="38" y2="6" stroke={theme.colors.textPrimary} strokeWidth="2" strokeDasharray="6 4" />
                )}
                {lt === 'dotted' && (
                  <line x1="2" y1="6" x2="38" y2="6" stroke={theme.colors.textPrimary} strokeWidth="2" strokeDasharray="1 4" />
                )}
                {lt === 'dashdot' && (
                  <line x1="2" y1="6" x2="38" y2="6" stroke={theme.colors.textPrimary} strokeWidth="2" strokeDasharray="8 3 2 3" />
                )}
              </svg>
              <span className="line-type-label">{LINE_TYPE_LABELS[lt]}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .draw-properties-panel {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
        }

        .draw-props-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.md};
          padding-bottom: ${theme.spacing.sm};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .draw-props-title {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .draw-props-reset {
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .draw-props-reset:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
        }

        .draw-props-section {
          margin-bottom: ${theme.spacing.md};
        }

        .draw-props-section:last-child {
          margin-bottom: 0;
        }

        .draw-props-label {
          display: block;
          font-size: 11px;
          color: ${theme.colors.textMuted};
          margin-bottom: ${theme.spacing.xs};
          font-weight: 500;
        }

        .color-presets {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .color-picker-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .color-picker-input {
          width: 32px;
          height: 24px;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          background: transparent;
          padding: 0;
        }

        .color-picker-input::-webkit-color-swatch-wrapper {
          padding: 2px;
        }

        .color-picker-input::-webkit-color-swatch {
          border: none;
          border-radius: 2px;
        }

        .color-hex {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .color-swatches {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }

        .color-swatch {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          padding: 0;
        }

        .color-swatch:hover {
          transform: scale(1.15);
        }

        .color-swatch.active {
          border-color: ${theme.colors.accent};
          box-shadow: 0 0 0 1px ${theme.colors.accent};
        }

        .stroke-presets {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .stroke-swatch {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          padding: 0;
        }

        .stroke-swatch:hover {
          background: ${theme.colors.bgHover};
        }

        .stroke-swatch.active {
          border-color: ${theme.colors.accent};
          background: ${theme.colors.accentSubtle};
        }

        .stroke-line {
          background: ${theme.colors.textPrimary};
          border-radius: 1px;
        }

        .stroke-custom {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-left: auto;
        }

        .stroke-input {
          width: 40px;
          height: 24px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          text-align: center;
          outline: none;
        }

        .stroke-input:focus {
          border-color: ${theme.colors.accent};
        }

        .stroke-unit {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .fill-presets {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }

        .fill-swatch {
          width: 24px;
          height: 24px;
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          padding: 0;
          position: relative;
          overflow: hidden;
        }

        .fill-swatch:hover {
          transform: scale(1.15);
        }

        .fill-swatch.active {
          box-shadow: 0 0 0 2px ${theme.colors.accent};
        }

        .fill-none-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 9px;
          color: ${theme.colors.textMuted};
        }

        .line-type-presets {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .line-type-swatch {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .line-type-swatch:hover {
          background: ${theme.colors.bgHover};
        }

        .line-type-swatch.active {
          border-color: ${theme.colors.accent};
          background: ${theme.colors.accentSubtle};
        }

        .line-type-label {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .line-type-swatch.active .line-type-label {
          color: ${theme.colors.textPrimary};
        }
      `}</style>
    </div>
  )
}
