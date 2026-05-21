import { useState, useCallback } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useDrawPropertiesStore } from '../store/drawPropertiesStore'
import { LayerManager } from './LayerManager'
import { LLMSelector } from './LLMSelector'
import { FontSelector } from './FontSelector'
import { COLOR_PRESETS, STROKE_WIDTH_PRESETS, FILL_PRESETS, VALID_LINE_TYPES, DEFAULT_PROPERTIES, VALID_FILL_TYPES, VALID_GRADIENT_DIRECTIONS, VALID_ARROW_STYLES, VALID_TEXT_FONTS, VALID_TEXT_ALIGNS, VALID_TEXT_VERTICAL_ALIGNS, VALID_LINE_CAPS, ShapeProperties } from '../types/properties'
import { theme } from '../theme'

const TYPE_LABELS: Record<string, string> = {
  rectangle: '矩形',
  circle: '圆形',
  line: '直线',
  polygon: '多边形',
  arc: '弧线',
  text: '文字',
  ellipse: '椭圆',
  polyline: '多段线',
}

const LINE_TYPE_LABELS: Record<string, string> = {
  solid: '实线',
  dashed: '虚线',
  dotted: '点线',
  dashdot: '点划线',
}

const SNAP_MODE_LABELS: Record<string, string> = {
  endpoint: '端点',
  midpoint: '中点',
  center: '圆心',
  intersection: '交点',
  quadrant: '象限点',
  tangent: '切点',
  perpendicular: '垂足',
  nearest: '最近点',
  grid: '栅格点',
}

const SNAP_MODE_ICONS: Record<string, string> = {
  endpoint: '◆',
  midpoint: '◇',
  center: '◎',
  intersection: '✕',
  quadrant: '',
  tangent: '',
  perpendicular: '⊥',
  nearest: '●',
  grid: '▦',
}

interface PropertyVisibility {
  basicInfo: boolean
  lock: boolean
  visibility: boolean
  style: boolean
  strokeColor: boolean
  strokeWidth: boolean
  lineType: boolean
  fillColor: boolean
  dimensions: boolean
  position: boolean
  transform: boolean
  opacity: boolean
  cornerRadius: boolean
  shadow: boolean
  alignment: boolean
  canvasSettings: boolean
  exportSettings: boolean
}

const DEFAULT_VISIBILITY: PropertyVisibility = {
  basicInfo: true,
  lock: true,
  visibility: true,
  style: true,
  strokeColor: true,
  strokeWidth: true,
  lineType: true,
  fillColor: true,
  dimensions: true,
  position: true,
  transform: true,
  opacity: true,
  cornerRadius: true,
  shadow: true,
  alignment: true,
  canvasSettings: false,
  exportSettings: false,
}

export function PropertyPanel() {
  const {
    shapes,
    selectedIds,
    activeTool,
    updateShape,
    deleteShape,
    duplicateShape,
    deselectAll,
    orthoEnabled,
    gridEnabled,
    snapEnabled,
    polarEnabled,
    setOrthoEnabled,
    setGridEnabled,
    setSnapEnabled,
    setPolarEnabled,
    gridSize,
    setGridSize,
    unitSystem,
    setUnitSystem,
    precision,
    setPrecision,
    historyIndex,
    history,
    undo,
    redo,
    clearAll,
    snapModes,
    toggleSnap,
    defaultLineWidth,
    setDefaultLineWidth,
    defaultLineType,
    setDefaultLineType,
    canvasBgColor,
    setCanvasBgColor,
    showLineWidth,
    setShowLineWidth,
    showFill,
    setShowFill,
    autoSaveInterval,
    setAutoSaveInterval,
    maxUndoSteps,
    setMaxUndoSteps,
    showGridCoords,
    setShowGridCoords,
    crosshairSize,
    setCrosshairSize,
  } = useCanvasStore()

  const drawProps = useDrawPropertiesStore()

  const [propVisibility, setPropVisibility] = useState<PropertyVisibility>(DEFAULT_VISIBILITY)
  const [showPropConfig, setShowPropConfig] = useState(false)

  const realShapes = shapes.filter((s) => s.id !== 'temp_drawing')
  const selectedShape = realShapes.find((s) => s.id === selectedIds[0])

  const handlePropertyChange = (key: string, value: string | number | boolean) => {
    if (!selectedShape) return
    updateShape(selectedShape.id, {
      properties: {
        ...selectedShape.properties,
        [key]: value,
      },
    })
  }

  const togglePropVisibility = useCallback((key: keyof PropertyVisibility) => {
    setPropVisibility(prev => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const selectedCount = selectedIds.length
  const isMultiSelect = selectedCount > 1
  const hasSelection = selectedIds.length > 0

  const TOOL_LABELS: Record<string, string> = {
    select: '选择',
    line: '直线',
    rectangle: '矩形',
    circle: '圆',
    arc: '圆弧',
    ellipse: '椭圆',
    polygon: '多边形',
    polyline: '多段线',
    spline: '样条曲线',
    text: '文字',
    hatch: '图案填充',
    donut: '圆环',
    point: '点',
    region: '面域',
    table: '表格',
    move: '移动',
    copy: '复制',
    rotate: '旋转',
    scale: '缩放',
    mirror: '镜像',
    offset: '偏移',
    trim: '修剪',
    extend: '延伸',
    array: '阵列',
    fillet: '圆角',
    chamfer: '倒角',
    stretch: '拉伸',
    erase: '删除',
    break: '打断',
    join: '合并',
    dimlinear: '线性标注',
    dimaligned: '对齐标注',
    dimradius: '半径标注',
    dimdiameter: '直径标注',
    dimangular: '角度标注',
    dimquick: '快速标注',
    dimbaseline: '基线标注',
    dimcontinue: '连续标注',
    leader: '引线标注',
    tolerance: '公差标注',
    pan: '平移',
    zoom: '缩放视图',
    measure: '测量',
    dist: '距离',
    area: '面积',
    list: '列表',
    id: '点坐标',
    formatpainter: '特性匹配',
    layer: '图层',
    properties: '特性',
  }

  const panelTitle = hasSelection
    ? (isMultiSelect ? `${selectedCount} 个已选择` : '属性')
    : `绘图属性${activeTool !== 'select' ? ` - ${TOOL_LABELS[activeTool] || activeTool}` : ''}`

  return (
    <div className="property-panel">
      <div className="panel-header">
        <h3>
          {panelTitle}
        </h3>
        <div className="header-actions">
          {hasSelection && (
            <>
              <button
                className="config-btn"
                onClick={() => setShowPropConfig(!showPropConfig)}
                title="自定义显示属性"
              >
                ⚙
              </button>
              {!isMultiSelect && (
                <button
                  className="duplicate-btn"
                  onClick={() => duplicateShape(selectedShape!.id)}
                  title="复制 (Ctrl+D)"
                >
                  复制
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => {
                  selectedIds.forEach((id) => deleteShape(id))
                }}
              >
                删除
              </button>
            </>
          )}
        </div>
      </div>

      {showPropConfig && hasSelection && (
        <div className="prop-config-panel">
          <div className="prop-config-header">
            <span className="prop-config-title">显示设置</span>
            <button className="prop-config-close" onClick={() => setShowPropConfig(false)}>×</button>
          </div>
          <div className="prop-config-list">
            {(['basicInfo', 'lock', 'visibility', 'style', 'strokeColor', 'strokeWidth', 'lineType', 'fillColor', 'dimensions', 'position', 'transform', 'opacity', 'cornerRadius', 'shadow', 'alignment', 'canvasSettings', 'exportSettings'] as const).map((key) => (
              <label key={key} className="prop-config-item">
                <input
                  type="checkbox"
                  checked={propVisibility[key]}
                  onChange={() => togglePropVisibility(key)}
                />
                <span className="prop-config-label">
                  {{ basicInfo: '基本信息', lock: '锁定状态', visibility: '可见性', style: '样式设置', strokeColor: '描边颜色', strokeWidth: '描边宽度', lineType: '线型', fillColor: '填充颜色', dimensions: '尺寸信息', position: '位置信息', transform: '变换属性', opacity: '透明度', cornerRadius: '圆角', shadow: '阴影效果', alignment: '对齐与分布', canvasSettings: '画布设置', exportSettings: '导出设置' }[key]}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="panel-content">
        {!hasSelection && (
          <>
            {activeTool !== 'select' && activeTool !== 'pan' && activeTool !== 'zoom' && (
              <div className="tool-info-section">
                <div className="tool-info-header">当前工具</div>
                <div className="tool-info-content">
                  <span className="tool-info-name">{TOOL_LABELS[activeTool] || activeTool}</span>
                  <div className="tool-info-hint">在画布上点击以开始绘制</div>
                </div>
              </div>
            )}

            {!hasSelection && activeTool !== 'select' && activeTool !== 'pan' && activeTool !== 'zoom' && (
              <div className="quick-settings-section">
                <div className="quick-settings-header">快捷设置</div>
                <div className="quick-settings-grid">
                  <button
                    className={`quick-setting-btn ${orthoEnabled ? 'active' : ''}`}
                    onClick={() => setOrthoEnabled(!orthoEnabled)}
                    title="正交模式 (F8)"
                  >
                    <span className="quick-setting-icon">⊥</span>
                    <span className="quick-setting-label">正交</span>
                  </button>
                  <button
                    className={`quick-setting-btn ${gridEnabled ? 'active' : ''}`}
                    onClick={() => setGridEnabled(!gridEnabled)}
                    title="栅格 (F9)"
                  >
                    <span className="quick-setting-icon">▦</span>
                    <span className="quick-setting-label">栅格</span>
                  </button>
                  <button
                    className={`quick-setting-btn ${snapEnabled ? 'active' : ''}`}
                    onClick={() => setSnapEnabled(!snapEnabled)}
                    title="对象捕捉 (F3)"
                  >
                    <span className="quick-setting-icon">◎</span>
                    <span className="quick-setting-label">捕捉</span>
                  </button>
                  <button
                    className={`quick-setting-btn ${polarEnabled ? 'active' : ''}`}
                    onClick={() => setPolarEnabled(!polarEnabled)}
                    title="极轴追踪 (F10)"
                  >
                    <span className="quick-setting-icon">⟳</span>
                    <span className="quick-setting-label">极轴</span>
                  </button>
                </div>
              </div>
            )}

            <div className="panel-section-ai">
              <LLMSelector />
            </div>

            <div className="panel-section-layers">
              <LayerManager />
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">绘图辅助</div>
              <div className="workflow-toggle-grid">
                <button
                  className={`workflow-toggle-btn ${orthoEnabled ? 'active' : ''}`}
                  onClick={() => setOrthoEnabled(!orthoEnabled)}
                  title="正交模式 (F8)"
                >
                  <span className="workflow-toggle-icon">⊥</span>
                  <span className="workflow-toggle-label">正交</span>
                </button>
                <button
                  className={`workflow-toggle-btn ${gridEnabled ? 'active' : ''}`}
                  onClick={() => setGridEnabled(!gridEnabled)}
                  title="栅格显示 (F9)"
                >
                  <span className="workflow-toggle-icon">▦</span>
                  <span className="workflow-toggle-label">栅格</span>
                </button>
                <button
                  className={`workflow-toggle-btn ${snapEnabled ? 'active' : ''}`}
                  onClick={() => setSnapEnabled(!snapEnabled)}
                  title="对象捕捉 (F3)"
                >
                  <span className="workflow-toggle-icon">◎</span>
                  <span className="workflow-toggle-label">捕捉</span>
                </button>
                <button
                  className={`workflow-toggle-btn ${polarEnabled ? 'active' : ''}`}
                  onClick={() => setPolarEnabled(!polarEnabled)}
                  title="极轴追踪 (F10)"
                >
                  <span className="workflow-toggle-icon">⟳</span>
                  <span className="workflow-toggle-label">极轴</span>
                </button>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">对象捕捉模式</div>
              <div className="snap-modes-grid">
                {(['endpoint', 'midpoint', 'center', 'intersection', 'quadrant', 'tangent', 'perpendicular', 'nearest', 'grid'] as const).map((mode) => (
                  <button
                    key={mode}
                    className={`snap-mode-btn ${snapModes.includes(mode) ? 'active' : ''}`}
                    onClick={() => toggleSnap(mode)}
                    title={SNAP_MODE_LABELS[mode]}
                  >
                    <span className="snap-mode-icon">{SNAP_MODE_ICONS[mode]}</span>
                    <span className="snap-mode-label">{SNAP_MODE_LABELS[mode]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">栅格设置</div>
              <div className="workflow-input-row">
                <label className="workflow-input-label">栅格间距</label>
                <div className="workflow-input-group">
                  <input
                    type="number"
                    min="5"
                    max="100"
                    step="5"
                    value={gridSize}
                    onChange={(e) => setGridSize(parseInt(e.target.value) || 20)}
                    className="workflow-number-input"
                  />
                  <span className="workflow-input-unit">px</span>
                </div>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">单位与精度</div>
              <div className="workflow-select-row">
                <label className="workflow-input-label">单位</label>
                <select
                  className="workflow-select"
                  value={unitSystem}
                  onChange={(e) => setUnitSystem(e.target.value)}
                >
                  <option value="mm">毫米 (mm)</option>
                  <option value="cm">厘米 (cm)</option>
                  <option value="m">米 (m)</option>
                  <option value="in">英寸 (in)</option>
                </select>
              </div>
              <div className="workflow-select-row">
                <label className="workflow-input-label">精度</label>
                <select
                  className="workflow-select"
                  value={precision}
                  onChange={(e) => setPrecision(parseInt(e.target.value))}
                >
                  <option value={0}>整数 (0)</option>
                  <option value={1}>1位小数 (0.0)</option>
                  <option value={2}>2位小数 (0.00)</option>
                  <option value={3}>3位小数 (0.000)</option>
                  <option value={4}>4位小数 (0.0000)</option>
                </select>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">操作历史</div>
              <div className="workflow-history-row">
                <button
                  className={`workflow-history-btn ${historyIndex <= 0 ? 'disabled' : ''}`}
                  onClick={undo}
                  disabled={historyIndex <= 0}
                  title="撤销 (Ctrl+Z)"
                >
                  <span className="workflow-history-icon">↶</span>
                  <span>撤销</span>
                </button>
                <div className="workflow-history-info">
                  <span className="workflow-history-count">{historyIndex} / {history.length - 1}</span>
                  <span className="workflow-history-label">步骤</span>
                </div>
                <button
                  className={`workflow-history-btn ${historyIndex >= history.length - 1 ? 'disabled' : ''}`}
                  onClick={redo}
                  disabled={historyIndex >= history.length - 1}
                  title="重做 (Ctrl+Y)"
                >
                  <span>重做</span>
                  <span className="workflow-history-icon">↷</span>
                </button>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">默认绘图属性</div>
              <div className="workflow-select-row">
                <label className="workflow-input-label">默认线宽</label>
                <div className="workflow-input-group">
                  <input
                    type="number"
                    min="0.5"
                    max="10"
                    step="0.5"
                    value={defaultLineWidth}
                    onChange={(e) => setDefaultLineWidth(parseFloat(e.target.value) || 1)}
                    className="workflow-number-input"
                  />
                  <span className="workflow-input-unit">px</span>
                </div>
              </div>
              <div className="workflow-select-row">
                <label className="workflow-input-label">默认线型</label>
                <select
                  className="workflow-select"
                  value={defaultLineType}
                  onChange={(e) => setDefaultLineType(e.target.value as 'solid' | 'dashed' | 'dotted' | 'dashdot')}
                >
                  <option value="solid">实线</option>
                  <option value="dashed">虚线</option>
                  <option value="dotted">点线</option>
                  <option value="dashdot">点划线</option>
                </select>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">显示设置</div>
              <div className="workflow-toggle-grid">
                <button
                  className={`workflow-toggle-btn ${showLineWidth ? 'active' : ''}`}
                  onClick={() => setShowLineWidth(!showLineWidth)}
                  title="显示线宽"
                >
                  <span className="workflow-toggle-icon">━</span>
                  <span className="workflow-toggle-label">线宽</span>
                </button>
                <button
                  className={`workflow-toggle-btn ${showFill ? 'active' : ''}`}
                  onClick={() => setShowFill(!showFill)}
                  title="显示填充"
                >
                  <span className="workflow-toggle-icon">▣</span>
                  <span className="workflow-toggle-label">填充</span>
                </button>
                <button
                  className={`workflow-toggle-btn ${showGridCoords ? 'active' : ''}`}
                  onClick={() => setShowGridCoords(!showGridCoords)}
                  title="显示栅格坐标"
                >
                  <span className="workflow-toggle-icon">⊞</span>
                  <span className="workflow-toggle-label">坐标</span>
                </button>
              </div>
              <div className="workflow-select-row" style={{ marginTop: '8px' }}>
                <label className="workflow-input-label">画布背景</label>
                <div className="workflow-input-group">
                  <input
                    type="color"
                    value={canvasBgColor}
                    onChange={(e) => setCanvasBgColor(e.target.value)}
                    className="workflow-color-input"
                    style={{ width: '32px', height: '24px', border: '1px solid ' + theme.colors.border, borderRadius: theme.borderRadius.sm, cursor: 'pointer', padding: '0' }}
                  />
                  <span className="workflow-input-unit">{canvasBgColor}</span>
                </div>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">光标与十字线</div>
              <div className="workflow-input-row">
                <label className="workflow-input-label">十字线大小</label>
                <div className="workflow-input-group">
                  <input
                    type="number"
                    min="5"
                    max="50"
                    step="1"
                    value={crosshairSize}
                    onChange={(e) => setCrosshairSize(parseInt(e.target.value) || 15)}
                    className="workflow-number-input"
                  />
                  <span className="workflow-input-unit">px</span>
                </div>
              </div>
            </div>

            <div className="workflow-section">
              <div className="workflow-section-header">撤销与保存</div>
              <div className="workflow-input-row">
                <label className="workflow-input-label">最大撤销步数</label>
                <div className="workflow-input-group">
                  <input
                    type="number"
                    min="10"
                    max="200"
                    step="10"
                    value={maxUndoSteps}
                    onChange={(e) => setMaxUndoSteps(parseInt(e.target.value) || 50)}
                    className="workflow-number-input"
                  />
                  <span className="workflow-input-unit">步</span>
                </div>
              </div>
              <div className="workflow-select-row">
                <label className="workflow-input-label">自动保存间隔</label>
                <select
                  className="workflow-select"
                  value={autoSaveInterval}
                  onChange={(e) => setAutoSaveInterval(parseInt(e.target.value))}
                >
                  <option value={60}>1 分钟</option>
                  <option value={180}>3 分钟</option>
                  <option value={300}>5 分钟</option>
                  <option value={600}>10 分钟</option>
                  <option value={0}>关闭</option>
                </select>
              </div>
            </div>

            <div className="draw-props-section">
              <label className="draw-props-label">描边颜色</label>
              <div className="color-presets">
                <div className="color-picker-row">
                  <input
                    type="color"
                    value={drawProps.color.startsWith('#') ? drawProps.color : '#e8e6f0'}
                    onChange={(e) => drawProps.setColor(e.target.value)}
                    className="color-picker-input"
                  />
                  <span className="color-hex">{drawProps.color}</span>
                </div>
                <div className="color-swatches">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c}
                      className={`color-swatch ${drawProps.color === c ? 'active' : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => drawProps.setColor(c)}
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
                    className={`stroke-swatch ${drawProps.strokeWidth === w ? 'active' : ''}`}
                    onClick={() => drawProps.setStrokeWidth(w)}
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
                    value={drawProps.strokeWidth}
                    onChange={(e) => drawProps.setStrokeWidth(parseFloat(e.target.value) || 1)}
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
                    className={`fill-swatch ${drawProps.fill === f ? 'active' : ''}`}
                    style={{
                      backgroundColor: f === 'transparent' ? theme.colors.bgTertiary : f,
                      border: f === 'transparent' ? `1px dashed ${theme.colors.border}` : '1px solid transparent',
                    }}
                    onClick={() => drawProps.setFill(f)}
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
                    className={`line-type-swatch ${drawProps.lineType === lt ? 'active' : ''}`}
                    onClick={() => drawProps.setLineType(lt)}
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

            <div className="draw-props-section">
              <label className="draw-props-label">填充类型</label>
              <div className="fill-type-presets">
                {VALID_FILL_TYPES.map((ft) => (
                  <button
                    key={ft}
                    className={`fill-type-swatch ${drawProps.fillType === ft ? 'active' : ''}`}
                    onClick={() => drawProps.setFillType(ft)}
                    title={{ solid: '纯色填充', gradient: '渐变填充', pattern: '图案填充', none: '无填充' }[ft]}
                  >
                    {ft === 'solid' && <div className="fill-type-preview solid-preview" style={{ background: drawProps.fill }} />}
                    {ft === 'gradient' && <div className="fill-type-preview gradient-preview" style={{ background: `linear-gradient(to right, ${drawProps.gradientStartColor}, ${drawProps.gradientEndColor})` }} />}
                    {ft === 'pattern' && <div className="fill-type-preview pattern-preview" />}
                    {ft === 'none' && <span className="fill-type-text">无</span>}
                    <span className="fill-type-label">{{ solid: '纯色', gradient: '渐变', pattern: '图案', none: '无' }[ft]}</span>
                  </button>
                ))}
              </div>
            </div>

            {drawProps.fillType === 'gradient' && (
              <div className="draw-props-section">
                <label className="draw-props-label">渐变设置</label>
                <div className="gradient-row">
                  <div className="gradient-color-group">
                    <label className="gradient-label">起始色</label>
                    <div className="gradient-color-input">
                      <input
                        type="color"
                        value={drawProps.gradientStartColor}
                        onChange={(e) => drawProps.setGradientStartColor(e.target.value)}
                        className="gradient-picker"
                      />
                      <span className="gradient-hex">{drawProps.gradientStartColor}</span>
                    </div>
                  </div>
                  <div className="gradient-color-group">
                    <label className="gradient-label">结束色</label>
                    <div className="gradient-color-input">
                      <input
                        type="color"
                        value={drawProps.gradientEndColor}
                        onChange={(e) => drawProps.setGradientEndColor(e.target.value)}
                        className="gradient-picker"
                      />
                      <span className="gradient-hex">{drawProps.gradientEndColor}</span>
                    </div>
                  </div>
                </div>
                <div className="gradient-direction-row">
                  <label className="gradient-label">方向</label>
                  <div className="gradient-direction-presets">
                    {VALID_GRADIENT_DIRECTIONS.map((dir) => (
                      <button
                        key={dir}
                        className={`gradient-dir-btn ${drawProps.gradientDirection === dir ? 'active' : ''}`}
                        onClick={() => drawProps.setGradientDirection(dir)}
                        title={{ horizontal: '水平', vertical: '垂直', diagonal: '对角线', radial: '径向' }[dir]}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24">
                          {dir === 'horizontal' && <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" />}
                          {dir === 'vertical' && <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="2" />}
                          {dir === 'diagonal' && <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2" />}
                          {dir === 'radial' && <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" fill="none" />}
                        </svg>
                        <span className="gradient-dir-label">{{ horizontal: '水平', vertical: '垂直', diagonal: '对角', radial: '径向' }[dir]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {drawProps.fillType === 'pattern' && (
              <div className="draw-props-section">
                <label className="draw-props-label">图案类型</label>
                <div className="pattern-presets">
                  {['grid', 'dots', 'cross', 'diagonal', 'brick', 'wave'].map((pt) => (
                    <button
                      key={pt}
                      className={`pattern-swatch ${drawProps.patternType === pt ? 'active' : ''}`}
                      onClick={() => drawProps.setPatternType(pt)}
                      title={{ grid: '网格', dots: '点阵', cross: '十字', diagonal: '斜线', brick: '砖纹', wave: '波浪' }[pt]}
                    >
                      <svg width="32" height="32" viewBox="0 0 32 32">
                        {pt === 'grid' && (
                          <>
                            <line x1="0" y1="8" x2="32" y2="8" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="0" y1="16" x2="32" y2="16" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="0" y1="24" x2="32" y2="24" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="8" y1="0" x2="8" y2="32" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="16" y1="0" x2="16" y2="32" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="24" y1="0" x2="24" y2="32" stroke={theme.colors.textMuted} strokeWidth="1" />
                          </>
                        )}
                        {pt === 'dots' && (
                          <>
                            <circle cx="8" cy="8" r="2" fill={theme.colors.textMuted} />
                            <circle cx="24" cy="8" r="2" fill={theme.colors.textMuted} />
                            <circle cx="16" cy="16" r="2" fill={theme.colors.textMuted} />
                            <circle cx="8" cy="24" r="2" fill={theme.colors.textMuted} />
                            <circle cx="24" cy="24" r="2" fill={theme.colors.textMuted} />
                          </>
                        )}
                        {pt === 'cross' && (
                          <>
                            <line x1="16" y1="4" x2="16" y2="28" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="4" y1="16" x2="28" y2="16" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="8" y1="8" x2="24" y2="24" stroke={theme.colors.textMuted} strokeWidth="0.5" />
                            <line x1="24" y1="8" x2="8" y2="24" stroke={theme.colors.textMuted} strokeWidth="0.5" />
                          </>
                        )}
                        {pt === 'diagonal' && (
                          <>
                            <line x1="0" y1="32" x2="32" y2="0" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="0" y1="24" x2="24" y2="0" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="8" y1="32" x2="32" y2="8" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="0" y1="16" x2="16" y2="0" stroke={theme.colors.textMuted} strokeWidth="1" />
                            <line x1="16" y1="32" x2="32" y2="16" stroke={theme.colors.textMuted} strokeWidth="1" />
                          </>
                        )}
                        {pt === 'brick' && (
                          <>
                            <rect x="0" y="0" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                            <rect x="16" y="0" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                            <rect x="8" y="8" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                            <rect x="0" y="16" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                            <rect x="16" y="16" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                            <rect x="8" y="24" width="16" height="8" stroke={theme.colors.textMuted} strokeWidth="1" fill="none" />
                          </>
                        )}
                        {pt === 'wave' && (
                          <path d="M0 16 Q8 8 16 16 Q24 24 32 16" stroke={theme.colors.textMuted} strokeWidth="1.5" fill="none" />
                        )}
                      </svg>
                      <span className="pattern-label">{{ grid: '网格', dots: '点阵', cross: '十字', diagonal: '斜线', brick: '砖纹', wave: '波浪' }[pt]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="draw-props-section">
              <label className="draw-props-label">箭头样式</label>
              <div className="arrow-settings-row">
                <div className="arrow-group">
                  <label className="arrow-label">起点</label>
                  <select
                    className="arrow-select"
                    value={drawProps.arrowStart}
                    onChange={(e) => drawProps.setArrowStart(e.target.value as ShapeProperties['arrowStart'])}
                  >
                    <option value="none">无</option>
                    <option value="arrow">箭头</option>
                    <option value="dot">圆点</option>
                    <option value="diamond">菱形</option>
                    <option value="open">开放</option>
                    <option value="closed">闭合</option>
                  </select>
                </div>
                <div className="arrow-group">
                  <label className="arrow-label">终点</label>
                  <select
                    className="arrow-select"
                    value={drawProps.arrowEnd}
                    onChange={(e) => drawProps.setArrowEnd(e.target.value as ShapeProperties['arrowEnd'])}
                  >
                    <option value="none">无</option>
                    <option value="arrow">箭头</option>
                    <option value="dot">圆点</option>
                    <option value="diamond">菱形</option>
                    <option value="open">开放</option>
                    <option value="closed">闭合</option>
                  </select>
                </div>
                <div className="arrow-size-group">
                  <label className="arrow-label">大小</label>
                  <div className="arrow-size-input">
                    <input
                      type="number"
                      min="5"
                      max="30"
                      step="1"
                      value={drawProps.arrowSize}
                      onChange={(e) => drawProps.setArrowSize(parseInt(e.target.value) || 10)}
                      className="arrow-size-number"
                    />
                    <span className="arrow-size-unit">px</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="draw-props-section">
              <label className="draw-props-label">线端样式</label>
              <div className="line-cap-row">
                <div className="line-cap-group">
                  <label className="line-cap-label">起点</label>
                  <div className="line-cap-presets">
                    {VALID_LINE_CAPS.map((cap) => (
                      <button
                        key={cap}
                        className={`line-cap-btn ${drawProps.startCap === cap ? 'active' : ''}`}
                        onClick={() => drawProps.setStartCap(cap as ShapeProperties['startCap'])}
                        title={{ butt: '平头', round: '圆头', square: '方头' }[cap]}
                      >
                        <svg width="40" height="16" viewBox="0 0 40 16">
                          {cap === 'butt' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" />}
                          {cap === 'round' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" strokeLinecap="round" />}
                          {cap === 'square' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" strokeLinecap="square" />}
                        </svg>
                        <span className="line-cap-label-text">{{ butt: '平头', round: '圆头', square: '方头' }[cap]}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="line-cap-group">
                  <label className="line-cap-label">终点</label>
                  <div className="line-cap-presets">
                    {VALID_LINE_CAPS.map((cap) => (
                      <button
                        key={cap}
                        className={`line-cap-btn ${drawProps.endCap === cap ? 'active' : ''}`}
                        onClick={() => drawProps.setEndCap(cap as ShapeProperties['endCap'])}
                        title={{ butt: '平头', round: '圆头', square: '方头' }[cap]}
                      >
                        <svg width="40" height="16" viewBox="0 0 40 16">
                          {cap === 'butt' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" />}
                          {cap === 'round' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" strokeLinecap="round" />}
                          {cap === 'square' && <line x1="0" y1="8" x2="40" y2="8" stroke={theme.colors.textPrimary} strokeWidth="3" strokeLinecap="square" />}
                        </svg>
                        <span className="line-cap-label-text">{{ butt: '平头', round: '圆头', square: '方头' }[cap]}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="dash-offset-group">
                  <label className="line-cap-label">虚线偏移</label>
                  <div className="dash-offset-input">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="1"
                      value={drawProps.dashOffset}
                      onChange={(e) => drawProps.setDashOffset(parseInt(e.target.value) || 0)}
                      className="dash-offset-number"
                    />
                    <span className="dash-offset-unit">px</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="draw-props-section">
              <label className="draw-props-label">文字属性</label>
              <div className="text-settings-grid">
                <div className="text-setting-row text-setting-row-full">
                  <label className="text-setting-label">字体</label>
                  <FontSelector
                    value={drawProps.fontFamily}
                    onChange={(font) => drawProps.setFontFamily(font)}
                    previewText="字体预览 AaBbCc 123"
                  />
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">字号</label>
                  <div className="text-setting-input-group">
                    <input
                      type="number"
                      min="8"
                      max="72"
                      step="1"
                      value={drawProps.fontSize}
                      onChange={(e) => drawProps.setFontSize(parseInt(e.target.value) || 14)}
                      className="text-setting-number"
                    />
                    <span className="text-setting-unit">px</span>
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">字重</label>
                  <div className="text-weight-presets">
                    {(['lighter', 'normal', 'bold'] as const).map((w) => (
                      <button
                        key={w}
                        className={`text-weight-btn ${drawProps.fontWeight === w ? 'active' : ''}`}
                        onClick={() => drawProps.setFontWeight(w)}
                        style={{ fontWeight: w === 'lighter' ? 300 : w === 'bold' ? 700 : 400 }}
                      >
                        {{ lighter: '细体', normal: '常规', bold: '粗体' }[w]}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">样式</label>
                  <div className="text-style-presets">
                    <button
                      className={`text-style-btn ${drawProps.fontStyle === 'normal' ? 'active' : ''}`}
                      onClick={() => drawProps.setFontStyle('normal')}
                    >
                      常规
                    </button>
                    <button
                      className={`text-style-btn ${drawProps.fontStyle === 'italic' ? 'active' : ''}`}
                      onClick={() => drawProps.setFontStyle('italic')}
                      style={{ fontStyle: 'italic' }}
                    >
                      斜体
                    </button>
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">修饰</label>
                  <div className="text-decoration-presets">
                    {(['none', 'underline', 'line-through'] as const).map((d) => (
                      <button
                        key={d}
                        className={`text-decoration-btn ${drawProps.textDecoration === d ? 'active' : ''}`}
                        onClick={() => drawProps.setTextDecoration(d)}
                        style={{ textDecoration: d === 'underline' ? 'underline' : d === 'line-through' ? 'line-through' : 'none' }}
                      >
                        {{ none: '无', underline: '下划线', 'line-through': '删除线' }[d]}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">水平对齐</label>
                  <div className="text-align-presets">
                    {VALID_TEXT_ALIGNS.map((align) => (
                      <button
                        key={align}
                        className={`text-align-btn ${drawProps.textAlign === align ? 'active' : ''}`}
                        onClick={() => drawProps.setTextAlign(align)}
                        title={{ left: '左对齐', center: '居中', right: '右对齐' }[align]}
                      >
                        <svg width="20" height="16" viewBox="0 0 20 16">
                          {align === 'left' && (
                            <>
                              <line x1="2" y1="4" x2="18" y2="4" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="2" y1="8" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="2" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="1.5" />
                            </>
                          )}
                          {align === 'center' && (
                            <>
                              <line x1="2" y1="4" x2="18" y2="4" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="5" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="3" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="1.5" />
                            </>
                          )}
                          {align === 'right' && (
                            <>
                              <line x1="2" y1="4" x2="18" y2="4" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="8" y1="8" x2="18" y2="8" stroke="currentColor" strokeWidth="1.5" />
                              <line x1="5" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.5" />
                            </>
                          )}
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">垂直对齐</label>
                  <div className="text-align-presets">
                    {VALID_TEXT_VERTICAL_ALIGNS.map((align) => (
                      <button
                        key={align}
                        className={`text-align-btn ${drawProps.textVerticalAlign === align ? 'active' : ''}`}
                        onClick={() => drawProps.setTextVerticalAlign(align)}
                        title={{ top: '顶部', middle: '居中', bottom: '底部' }[align]}
                      >
                        <svg width="20" height="16" viewBox="0 0 20 16">
                          {align === 'top' && (
                            <>
                              <line x1="2" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.5" />
                              <rect x="5" y="4" width="10" height="4" stroke="currentColor" strokeWidth="1" fill="none" />
                            </>
                          )}
                          {align === 'middle' && (
                            <>
                              <line x1="2" y1="8" x2="18" y2="8" stroke="currentColor" strokeWidth="1.5" />
                              <rect x="5" y="5" width="10" height="6" stroke="currentColor" strokeWidth="1" fill="none" />
                            </>
                          )}
                          {align === 'bottom' && (
                            <>
                              <line x1="2" y1="14" x2="18" y2="14" stroke="currentColor" strokeWidth="1.5" />
                              <rect x="5" y="8" width="10" height="4" stroke="currentColor" strokeWidth="1" fill="none" />
                            </>
                          )}
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">字间距</label>
                  <div className="text-setting-input-group">
                    <input
                      type="number"
                      min="-5"
                      max="20"
                      step="0.5"
                      value={drawProps.letterSpacing}
                      onChange={(e) => drawProps.setLetterSpacing(parseFloat(e.target.value) || 0)}
                      className="text-setting-number"
                    />
                    <span className="text-setting-unit">px</span>
                  </div>
                </div>
                <div className="text-setting-row">
                  <label className="text-setting-label">行高</label>
                  <div className="text-setting-input-group">
                    <input
                      type="number"
                      min="0.8"
                      max="3"
                      step="0.1"
                      value={drawProps.lineHeight}
                      onChange={(e) => drawProps.setLineHeight(parseFloat(e.target.value) || 1.5)}
                      className="text-setting-number"
                    />
                    <span className="text-setting-unit">x</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {hasSelection && (
          <>
            <div className="panel-section-ai">
              <LLMSelector />
            </div>

            <div className="panel-section-layers">
              <LayerManager />
            </div>

            {!isMultiSelect && selectedShape && (
              <>
                {propVisibility.basicInfo && (
                  <div className="property-section">
                    <h4>基本信息</h4>
                    <div className="property-row">
                      <label>类型</label>
                      <span className="property-value type-badge">
                        {TYPE_LABELS[selectedShape.type] || selectedShape.type}
                      </span>
                    </div>
                  </div>
                )}

                {propVisibility.lock && (
                  <div className="property-row">
                    <label>锁定</label>
                    <button
                      className={`toggle-btn ${selectedShape.locked ? 'active' : ''}`}
                      onClick={() => updateShape(selectedShape.id, { locked: !selectedShape.locked })}
                    >
                      {selectedShape.locked ? '已锁定' : '未锁定'}
                    </button>
                  </div>
                )}

                {propVisibility.visibility && (
                  <div className="property-row">
                    <label>可见性</label>
                    <span className="property-value">可见</span>
                  </div>
                )}

                {propVisibility.style && (
                  <div className="property-section">
                    <h4>样式</h4>
                    {propVisibility.strokeColor && (
                      <div className="property-row">
                        <label>描边颜色</label>
                        <div className="color-input-wrapper">
                          <input
                            type="color"
                            value={selectedShape.properties.color}
                            onChange={(e) => handlePropertyChange('color', e.target.value)}
                            className="color-picker"
                          />
                          <span className="color-value">{selectedShape.properties.color}</span>
                        </div>
                      </div>
                    )}
                    {propVisibility.strokeWidth && (
                      <div className="property-row">
                        <label>描边宽度</label>
                        <div className="range-wrapper">
                          <input
                            type="range"
                            min="1"
                            max="10"
                            step="0.5"
                            value={selectedShape.properties.strokeWidth}
                            onChange={(e) => handlePropertyChange('strokeWidth', Number(e.target.value))}
                            className="range-input"
                          />
                          <span className="range-value">{selectedShape.properties.strokeWidth}px</span>
                        </div>
                      </div>
                    )}
                    {propVisibility.lineType && (
                      <div className="property-row">
                        <label>线型</label>
                        <select
                          className="property-select"
                          value={selectedShape.properties.lineType || 'solid'}
                          onChange={(e) => handlePropertyChange('lineType', e.target.value)}
                        >
                          {Object.entries(LINE_TYPE_LABELS).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    {propVisibility.fillColor && (
                      <div className="property-row">
                        <label>填充颜色</label>
                        <div className="color-input-wrapper">
                          <input
                            type="color"
                            value={selectedShape.properties.fill && selectedShape.properties.fill !== 'transparent' && !selectedShape.properties.fill?.includes('rgba')
                              ? selectedShape.properties.fill
                              : '#1e2030'}
                            onChange={(e) => handlePropertyChange('fill', e.target.value + '15')}
                            className="color-picker"
                          />
                          <span className="color-value">
                            {selectedShape.properties.fill && selectedShape.properties.fill !== 'transparent'
                              ? '已设置'
                              : '无'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {propVisibility.dimensions && selectedShape.properties.width !== undefined && (
                  <div className="property-section">
                    <h4>尺寸</h4>
                    <div className="property-row">
                      <label>宽度</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.properties.width)}px
                      </span>
                    </div>
                    <div className="property-row">
                      <label>高度</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.properties.height || 0)}px
                      </span>
                    </div>
                  </div>
                )}

                {propVisibility.dimensions && selectedShape.properties.radius !== undefined && (
                  <div className="property-section">
                    <h4>尺寸</h4>
                    <div className="property-row">
                      <label>半径</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.properties.radius)}px
                      </span>
                    </div>
                    <div className="property-row">
                      <label>直径</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.properties.radius * 2)}px
                      </span>
                    </div>
                  </div>
                )}

                {propVisibility.position && (
                  <div className="property-section">
                    <h4>位置</h4>
                    <div className="property-row">
                      <label>X</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.points[0]?.x || 0)}
                      </span>
                    </div>
                    <div className="property-row">
                      <label>Y</label>
                      <span className="property-value mono">
                        {Math.round(selectedShape.points[0]?.y || 0)}
                      </span>
                    </div>
                  </div>
                )}

                {propVisibility.transform && (
                  <div className="property-section">
                    <h4>变换</h4>
                    <div className="property-row">
                      <label>旋转</label>
                      <div className="range-wrapper">
                        <input
                          type="range"
                          min="0"
                          max="360"
                          step="1"
                          value={selectedShape.properties.rotation || 0}
                          onChange={(e) => handlePropertyChange('rotation', Number(e.target.value))}
                          className="range-input"
                        />
                        <span className="range-value">{selectedShape.properties.rotation || 0}°</span>
                      </div>
                    </div>
                    <div className="property-row">
                      <label>缩放</label>
                      <div className="range-wrapper">
                        <input
                          type="range"
                          min="10"
                          max="300"
                          step="5"
                          value={(selectedShape.properties.scale || 100)}
                          onChange={(e) => handlePropertyChange('scale', Number(e.target.value))}
                          className="range-input"
                        />
                        <span className="range-value">{selectedShape.properties.scale || 100}%</span>
                      </div>
                    </div>
                    <div className="transform-buttons">
                      <button
                        className="transform-btn"
                        onClick={() => handlePropertyChange('flipX', !(selectedShape.properties.flipX || false))}
                        title="水平翻转"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M3 2L8 8L3 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M13 2L8 8L13 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>水平</span>
                      </button>
                      <button
                        className="transform-btn"
                        onClick={() => handlePropertyChange('flipY', !(selectedShape.properties.flipY || false))}
                        title="垂直翻转"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M2 3L8 8L14 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M2 13L8 8L14 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>垂直</span>
                      </button>
                    </div>
                  </div>
                )}

                {propVisibility.opacity && (
                  <div className="property-section">
                    <h4>透明度</h4>
                    <div className="property-row">
                      <label>不透明度</label>
                      <div className="range-wrapper">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          value={selectedShape.properties.opacity !== undefined ? selectedShape.properties.opacity : 100}
                          onChange={(e) => handlePropertyChange('opacity', Number(e.target.value))}
                          className="range-input"
                        />
                        <span className="range-value">{selectedShape.properties.opacity !== undefined ? selectedShape.properties.opacity : 100}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {propVisibility.cornerRadius && selectedShape.type === 'rectangle' && (
                  <div className="property-section">
                    <h4>圆角</h4>
                    <div className="property-row">
                      <label>圆角半径</label>
                      <div className="range-wrapper">
                        <input
                          type="range"
                          min="0"
                          max="50"
                          step="1"
                          value={selectedShape.properties.cornerRadius || 0}
                          onChange={(e) => handlePropertyChange('cornerRadius', Number(e.target.value))}
                          className="range-input"
                        />
                        <span className="range-value">{selectedShape.properties.cornerRadius || 0}px</span>
                      </div>
                    </div>
                  </div>
                )}

                {propVisibility.shadow && (
                  <div className="property-section">
                    <h4>阴影效果</h4>
                    <div className="property-row">
                      <label>启用阴影</label>
                      <button
                        className={`toggle-btn ${selectedShape.properties.shadow ? 'active' : ''}`}
                        onClick={() => handlePropertyChange('shadow', !selectedShape.properties.shadow)}
                      >
                        {selectedShape.properties.shadow ? '已启用' : '未启用'}
                      </button>
                    </div>
                    {selectedShape.properties.shadow && (
                      <>
                        <div className="property-row">
                          <label>模糊半径</label>
                          <div className="range-wrapper">
                            <input
                              type="range"
                              min="0"
                              max="20"
                              step="1"
                              value={selectedShape.properties.shadowBlur || 4}
                              onChange={(e) => handlePropertyChange('shadowBlur', Number(e.target.value))}
                              className="range-input"
                            />
                            <span className="range-value">{selectedShape.properties.shadowBlur || 4}px</span>
                          </div>
                        </div>
                        <div className="property-row">
                          <label>偏移X</label>
                          <div className="range-wrapper">
                            <input
                              type="range"
                              min="-10"
                              max="10"
                              step="1"
                              value={selectedShape.properties.shadowOffsetX || 2}
                              onChange={(e) => handlePropertyChange('shadowOffsetX', Number(e.target.value))}
                              className="range-input"
                            />
                            <span className="range-value">{selectedShape.properties.shadowOffsetX || 2}px</span>
                          </div>
                        </div>
                        <div className="property-row">
                          <label>偏移Y</label>
                          <div className="range-wrapper">
                            <input
                              type="range"
                              min="-10"
                              max="10"
                              step="1"
                              value={selectedShape.properties.shadowOffsetY || 2}
                              onChange={(e) => handlePropertyChange('shadowOffsetY', Number(e.target.value))}
                              className="range-input"
                            />
                            <span className="range-value">{selectedShape.properties.shadowOffsetY || 2}px</span>
                          </div>
                        </div>
                        <div className="property-row">
                          <label>阴影颜色</label>
                          <div className="color-input-wrapper">
                            <input
                              type="color"
                              value={selectedShape.properties.shadowColor || '#000000'}
                              onChange={(e) => handlePropertyChange('shadowColor', e.target.value)}
                              className="color-picker"
                            />
                            <span className="color-value">{selectedShape.properties.shadowColor || '#000000'}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {propVisibility.alignment && (
                  <div className="property-section">
                    <h4>对齐与分布</h4>
                    <div className="alignment-grid">
                      <button className="align-btn" title="左对齐" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="2" y="3" width="10" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="2" y="9" width="6" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="2" y1="1" x2="2" y2="15" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                      <button className="align-btn" title="水平居中" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="4" y="3" width="8" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="5" y="9" width="6" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                      <button className="align-btn" title="右对齐" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="4" y="3" width="10" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="8" y="9" width="6" height="4" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="14" y1="1" x2="14" y2="15" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                      <button className="align-btn" title="顶对齐" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="3" y="2" width="4" height="10" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="9" y="2" width="4" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="1" y1="2" x2="15" y2="2" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                      <button className="align-btn" title="垂直居中" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="3" y="4" width="4" height="8" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="9" y="5" width="4" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                      <button className="align-btn" title="底对齐" onClick={() => {/* 对齐逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="3" y="4" width="4" height="10" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="9" y="8" width="4" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="1" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                    </div>
                    <div className="distribution-row">
                      <button className="distribute-btn" title="水平分布" onClick={() => {/* 分布逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="2" y="5" width="3" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="6.5" y="5" width="3" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="11" y="5" width="3" height="6" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/>
                        </svg>
                        <span>水平分布</span>
                      </button>
                      <button className="distribute-btn" title="垂直分布" onClick={() => {/* 分布逻辑 */}}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <rect x="5" y="2" width="6" height="3" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="5" y="6.5" width="6" height="3" rx="1" fill="currentColor" opacity="0.6"/>
                          <rect x="5" y="11" width="6" height="3" rx="1" fill="currentColor" opacity="0.6"/>
                          <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/>
                        </svg>
                        <span>垂直分布</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {isMultiSelect && (
              <div className="property-section">
                <h4>已选择 {selectedCount} 个对象</h4>
                <div className="multi-select-info">
                  {selectedIds.map((id) => {
                    const shape = realShapes.find((s) => s.id === id)
                    return shape ? (
                      <div key={id} className="selected-item">
                        <span className="item-type">{TYPE_LABELS[shape.type] || shape.type}</span>
                        <span className="item-id">{id.slice(0, 12)}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <style>{panelStyles}</style>
    </div>
  )
}

const panelStyles = `
  .property-panel {
    width: 320px;
    flex-shrink: 0;
    background: ${theme.colors.bgSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${theme.spacing.lg};
    border-bottom: 1px solid ${theme.colors.border};
    min-height: 56px;
    flex-shrink: 0;
  }

  .panel-header h3 {
    font-family: ${theme.fonts.display};
    font-size: 14px;
    font-weight: 600;
    color: ${theme.colors.textPrimary};
    margin: 0;
  }

  .panel-count {
    font-family: ${theme.fonts.mono};
    font-size: 11px;
    color: ${theme.colors.textMuted};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border-radius: ${theme.borderRadius.full};
  }

  .header-actions {
    display: flex;
    gap: ${theme.spacing.xs};
  }

  .config-btn {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    font-size: 14px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .config-btn:hover {
    background: ${theme.colors.bgHover};
    color: ${theme.colors.accent};
  }

  .prop-config-panel {
    margin: 0 ${theme.spacing.lg} ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.md};
  }

  .prop-config-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${theme.spacing.sm};
    padding-bottom: ${theme.spacing.sm};
    border-bottom: 1px solid ${theme.colors.border};
  }

  .prop-config-title {
    font-family: ${theme.fonts.display};
    font-size: 12px;
    font-weight: 600;
    color: ${theme.colors.textPrimary};
  }

  .prop-config-close {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: ${theme.colors.textMuted};
    font-size: 16px;
    cursor: pointer;
    border-radius: ${theme.borderRadius.sm};
  }

  .prop-config-close:hover {
    background: ${theme.colors.bgHover};
    color: ${theme.colors.textPrimary};
  }

  .prop-config-list {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
    max-height: 200px;
    overflow-y: auto;
  }

  .prop-config-item {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: background ${theme.transitions.fast};
  }

  .prop-config-item:hover {
    background: ${theme.colors.bgHover};
  }

  .prop-config-item input[type="checkbox"] {
    width: 14px;
    height: 14px;
    accent-color: ${theme.colors.accent};
    cursor: pointer;
  }

  .prop-config-label {
    font-size: 12px;
    color: ${theme.colors.textSecondary};
    flex: 1;
  }

  .workflow-section {
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.md};
  }

  .workflow-section-header {
    font-family: ${theme.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${theme.spacing.sm};
  }

  .workflow-toggle-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${theme.spacing.xs};
  }

  .workflow-toggle-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: ${theme.spacing.sm} ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .workflow-toggle-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .workflow-toggle-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .workflow-toggle-icon {
    font-size: 16px;
    color: ${theme.colors.textSecondary};
  }

  .workflow-toggle-btn.active .workflow-toggle-icon {
    color: ${theme.colors.accent};
  }

  .workflow-toggle-label {
    font-size: 10px;
    color: ${theme.colors.textSecondary};
  }

  .workflow-toggle-btn.active .workflow-toggle-label {
    color: ${theme.colors.accent};
  }

  .snap-modes-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${theme.spacing.xs};
  }

  .snap-mode-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    padding: ${theme.spacing.xs} ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .snap-mode-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .snap-mode-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .snap-mode-icon {
    font-size: 14px;
    color: ${theme.colors.textSecondary};
  }

  .snap-mode-btn.active .snap-mode-icon {
    color: ${theme.colors.accent};
  }

  .snap-mode-label {
    font-size: 9px;
    color: ${theme.colors.textMuted};
  }

  .snap-mode-btn.active .snap-mode-label {
    color: ${theme.colors.accent};
  }

  .workflow-input-row,
  .workflow-select-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${theme.spacing.sm};
  }

  .workflow-input-row:last-child,
  .workflow-select-row:last-child {
    margin-bottom: 0;
  }

  .workflow-input-label {
    font-size: 12px;
    color: ${theme.colors.textSecondary};
  }

  .workflow-input-group {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }

  .workflow-number-input {
    width: 60px;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
    transition: border-color ${theme.transitions.fast};
  }

  .workflow-number-input:focus {
    border-color: ${theme.colors.accent};
  }

  .workflow-input-unit {
    font-size: 11px;
    color: ${theme.colors.textMuted};
  }

  .workflow-select {
    width: 140px;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    outline: none;
    cursor: pointer;
    transition: border-color ${theme.transitions.fast};
  }

  .workflow-select:focus {
    border-color: ${theme.colors.accent};
  }

  .workflow-history-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.sm};
  }

  .workflow-history-btn {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    font-size: 12px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .workflow-history-btn:hover:not(.disabled) {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }

  .workflow-history-btn.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .workflow-history-icon {
    font-size: 14px;
  }

  .workflow-history-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .workflow-history-count {
    font-size: 14px;
    font-weight: 600;
    color: ${theme.colors.accent};
    font-family: ${theme.fonts.mono};
  }

  .workflow-history-label {
    font-size: 10px;
    color: ${theme.colors.textMuted};
  }

  .duplicate-btn,
  .delete-btn {
    padding: ${theme.spacing.xs} ${theme.spacing.md};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    font-size: 12px;
    font-family: ${theme.fonts.display};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .duplicate-btn {
    background: ${theme.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${theme.colors.accent};
  }

  .duplicate-btn:hover {
    background: ${theme.colors.accentLight};
  }

  .delete-btn {
    background: rgba(239, 68, 68, 0.1);
    border-color: rgba(239, 68, 68, 0.3);
    color: ${theme.colors.error};
  }

  .delete-btn:hover {
    background: rgba(239, 68, 68, 0.2);
    border-color: ${theme.colors.error};
  }

  .panel-content {
    flex: 1;
    overflow-y: auto;
    padding: ${theme.spacing.lg};
  }

  .panel-section-ai,
  .panel-section-layers {
    margin-bottom: ${theme.spacing.md};
  }

  .tool-info-section {
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background: ${theme.colors.bgTertiary};
    border-radius: 8px;
    border: 1px solid ${theme.colors.border};
  }

  .tool-info-header {
    font-family: ${theme.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${theme.spacing.sm};
  }

  .tool-info-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .tool-info-name {
    font-family: ${theme.fonts.display};
    font-size: 16px;
    font-weight: 600;
    color: ${theme.colors.accent};
  }

  .tool-info-hint {
    font-size: 12px;
    color: ${theme.colors.textSecondary};
  }

  .quick-settings-section {
    margin-bottom: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background: ${theme.colors.bgTertiary};
    border-radius: 8px;
    border: 1px solid ${theme.colors.border};
  }

  .quick-settings-header {
    font-family: ${theme.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: ${theme.spacing.sm};
  }

  .quick-settings-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: ${theme.spacing.sm};
  }

  .quick-setting-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .quick-setting-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .quick-setting-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .quick-setting-icon {
    font-size: 18px;
    color: ${theme.colors.textSecondary};
  }

  .quick-setting-btn.active .quick-setting-icon {
    color: ${theme.colors.accent};
  }

  .quick-setting-label {
    font-size: 11px;
    color: ${theme.colors.textSecondary};
  }

  .quick-setting-btn.active .quick-setting-label {
    color: ${theme.colors.accent};
  }

  .panel-empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xxl};
  }

  .empty-icon {
    font-size: 48px;
    color: ${theme.colors.textDisabled};
    margin-bottom: ${theme.spacing.sm};
  }

  .panel-empty p {
    font-family: ${theme.fonts.display};
    font-size: 14px;
    color: ${theme.colors.textSecondary};
    margin: 0;
  }

  .empty-hint {
    font-size: 12px;
    color: ${theme.colors.textMuted};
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

  .property-section {
    margin-bottom: ${theme.spacing.md};
    padding-bottom: ${theme.spacing.md};
    border-bottom: 1px solid ${theme.colors.border};
  }

  .property-section:last-child {
    border-bottom: none;
  }

  .property-section h4 {
    font-family: ${theme.fonts.display};
    font-size: 11px;
    font-weight: 600;
    color: ${theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 0 0 ${theme.spacing.sm} 0;
  }

  .property-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${theme.spacing.xs} 0;
    gap: ${theme.spacing.sm};
  }

  .property-row label {
    font-size: 12px;
    color: ${theme.colors.textSecondary};
    flex-shrink: 0;
  }

  .property-value {
    font-size: 12px;
    color: ${theme.colors.textPrimary};
  }

  .property-value.mono {
    font-family: ${theme.fonts.mono};
  }

  .type-badge {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.accentSubtle};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.accent};
    font-size: 11px;
  }

  .toggle-btn {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .toggle-btn.active {
    background: ${theme.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${theme.colors.accent};
  }

  .color-input-wrapper {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }

  .color-picker {
    width: 28px;
    height: 28px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    background: transparent;
    padding: 0;
  }

  .color-picker::-webkit-color-swatch-wrapper {
    padding: 2px;
  }

  .color-picker::-webkit-color-swatch {
    border: none;
    border-radius: 2px;
  }

  .color-value {
    font-family: ${theme.fonts.mono};
    font-size: 11px;
    color: ${theme.colors.textSecondary};
  }

  .range-wrapper {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    flex: 1;
  }

  .range-input {
    flex: 1;
    height: 4px;
    -webkit-appearance: none;
    appearance: none;
    background: ${theme.colors.bgTertiary};
    border-radius: 2px;
    outline: none;
  }

  .range-input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    background: ${theme.colors.accent};
    border-radius: 50%;
    cursor: pointer;
  }

  .range-value {
    font-family: ${theme.fonts.mono};
    font-size: 11px;
    color: ${theme.colors.textSecondary};
    min-width: 36px;
    text-align: right;
  }

  .property-select {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    outline: none;
    cursor: pointer;
  }

  .property-select:focus {
    border-color: ${theme.colors.accent};
  }

  .multi-select-info {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
  }

  .selected-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border-radius: ${theme.borderRadius.sm};
  }

  .item-type {
    font-size: 12px;
    color: ${theme.colors.textPrimary};
  }

  .item-id {
    font-family: ${theme.fonts.mono};
    font-size: 10px;
    color: ${theme.colors.textMuted};
  }

  .transform-buttons {
    display: flex;
    gap: ${theme.spacing.xs};
    margin-top: ${theme.spacing.xs};
  }

  .transform-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .transform-btn:hover {
    background: ${theme.colors.bgHover};
    color: ${theme.colors.textPrimary};
    border-color: ${theme.colors.accent};
  }

  .transform-btn.active {
    background: ${theme.colors.accentSubtle};
    border-color: rgba(245, 158, 11, 0.3);
    color: ${theme.colors.accent};
  }

  .alignment-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${theme.spacing.xs};
    margin-bottom: ${theme.spacing.sm};
  }

  .align-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .align-btn:hover {
    background: ${theme.colors.bgHover};
    color: ${theme.colors.textPrimary};
    border-color: ${theme.colors.accent};
  }

  .distribution-row {
    display: flex;
    gap: ${theme.spacing.xs};
  }

  .distribute-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${theme.spacing.xs};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgTertiary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .distribute-btn:hover {
    background: ${theme.colors.bgHover};
    color: ${theme.colors.textPrimary};
    border-color: ${theme.colors.accent};
  }

  .fill-type-presets {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${theme.spacing.xs};
  }

  .fill-type-swatch {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .fill-type-swatch:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .fill-type-swatch.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .fill-type-preview {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    border: 1px solid ${theme.colors.border};
  }

  .solid-preview {
    background: ${theme.colors.accent};
  }

  .gradient-preview {
    background: linear-gradient(to right, ${theme.colors.accent}, ${theme.colors.accentLight});
  }

  .pattern-preview {
    background: repeating-linear-gradient(45deg, ${theme.colors.textMuted} 0, ${theme.colors.textMuted} 1px, transparent 0, transparent 50%);
    background-size: 8px 8px;
  }

  .fill-type-text {
    font-size: 14px;
    color: ${theme.colors.textMuted};
  }

  .fill-type-label {
    font-size: 10px;
    color: ${theme.colors.textMuted};
  }

  .fill-type-swatch.active .fill-type-label {
    color: ${theme.colors.accent};
  }

  .gradient-row {
    display: flex;
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.sm};
  }

  .gradient-color-group {
    flex: 1;
  }

  .gradient-label {
    display: block;
    font-size: 11px;
    color: ${theme.colors.textSecondary};
    margin-bottom: ${theme.spacing.xs};
  }

  .gradient-color-input {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }

  .gradient-picker {
    width: 32px;
    height: 28px;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    background: transparent;
    padding: 0;
  }

  .gradient-picker::-webkit-color-swatch-wrapper {
    padding: 2px;
  }

  .gradient-picker::-webkit-color-swatch {
    border: none;
    border-radius: 2px;
  }

  .gradient-hex {
    font-family: ${theme.fonts.mono};
    font-size: 11px;
    color: ${theme.colors.textSecondary};
  }

  .gradient-direction-row {
    margin-top: ${theme.spacing.sm};
  }

  .gradient-direction-presets {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: ${theme.spacing.xs};
  }

  .gradient-dir-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .gradient-dir-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .gradient-dir-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }

  .gradient-dir-label {
    font-size: 10px;
  }

  .pattern-presets {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: ${theme.spacing.xs};
  }

  .pattern-swatch {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .pattern-swatch:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .pattern-swatch.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .pattern-label {
    font-size: 10px;
    color: ${theme.colors.textMuted};
  }

  .pattern-swatch.active .pattern-label {
    color: ${theme.colors.accent};
  }

  .arrow-settings-row {
    display: flex;
    gap: ${theme.spacing.sm};
    align-items: flex-end;
  }

  .arrow-group {
    flex: 1;
  }

  .arrow-label {
    display: block;
    font-size: 11px;
    color: ${theme.colors.textSecondary};
    margin-bottom: ${theme.spacing.xs};
  }

  .arrow-select {
    width: 100%;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    outline: none;
    transition: border-color ${theme.transitions.fast};
  }

  .arrow-select:focus {
    border-color: ${theme.colors.accent};
  }

  .arrow-size-group {
    width: 70px;
  }

  .arrow-size-input {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }

  .arrow-size-number {
    width: 40px;
    padding: ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .arrow-size-number:focus {
    border-color: ${theme.colors.accent};
  }

  .arrow-size-unit {
    font-size: 11px;
    color: ${theme.colors.textMuted};
  }

  .line-cap-row {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }

  .line-cap-group {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
  }

  .line-cap-label {
    font-size: 11px;
    color: ${theme.colors.textSecondary};
  }

  .line-cap-presets {
    display: flex;
    gap: ${theme.spacing.xs};
  }

  .line-cap-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .line-cap-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .line-cap-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
  }

  .line-cap-label-text {
    font-size: 10px;
    color: ${theme.colors.textMuted};
  }

  .line-cap-btn.active .line-cap-label-text {
    color: ${theme.colors.accent};
  }

  .dash-offset-group {
    margin-top: ${theme.spacing.xs};
  }

  .dash-offset-input {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
  }

  .dash-offset-number {
    width: 50px;
    padding: ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .dash-offset-number:focus {
    border-color: ${theme.colors.accent};
  }

  .dash-offset-unit {
    font-size: 11px;
    color: ${theme.colors.textMuted};
  }

  .text-settings-grid {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }

  .text-setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.sm};
  }

  .text-setting-row-full {
    flex-direction: column;
    align-items: stretch;
  }

  .text-setting-row-full .text-setting-label {
    margin-bottom: ${theme.spacing.xs};
  }

  .text-setting-label {
    font-size: 11px;
    color: ${theme.colors.textSecondary};
    min-width: 60px;
  }

  .text-setting-select {
    flex: 1;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    outline: none;
    transition: border-color ${theme.transitions.fast};
  }

  .text-setting-select:focus {
    border-color: ${theme.colors.accent};
  }

  .text-setting-input-group {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    flex: 1;
  }

  .text-setting-number {
    width: 50px;
    padding: ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 12px;
    text-align: right;
    outline: none;
  }

  .text-setting-number:focus {
    border-color: ${theme.colors.accent};
  }

  .text-setting-unit {
    font-size: 11px;
    color: ${theme.colors.textMuted};
  }

  .text-weight-presets,
  .text-style-presets,
  .text-decoration-presets {
    display: flex;
    gap: ${theme.spacing.xs};
    flex: 1;
  }

  .text-weight-btn,
  .text-style-btn,
  .text-decoration-btn {
    flex: 1;
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textPrimary};
    font-size: 11px;
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .text-weight-btn:hover,
  .text-style-btn:hover,
  .text-decoration-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
  }

  .text-weight-btn.active,
  .text-style-btn.active,
  .text-decoration-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }

  .text-align-presets {
    display: flex;
    gap: ${theme.spacing.xs};
    flex: 1;
  }

  .text-align-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${theme.spacing.xs};
    background: ${theme.colors.bgSecondary};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    color: ${theme.colors.textSecondary};
    cursor: pointer;
    transition: all ${theme.transitions.fast};
  }

  .text-align-btn:hover {
    background: ${theme.colors.bgHover};
    border-color: ${theme.colors.accent};
    color: ${theme.colors.textPrimary};
  }

  .text-align-btn.active {
    background: ${theme.colors.accentLight};
    border-color: ${theme.colors.accent};
    color: ${theme.colors.accent};
  }

  @media (max-width: 1024px) {
    .property-panel {
      width: 280px;
    }
  }

  @media (max-width: 768px) {
    .property-panel {
      width: 240px;
    }

    .panel-content {
      padding: ${theme.spacing.md};
    }
  }
`
