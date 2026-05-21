import { useState, useCallback, useRef, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useFileStore } from '../store/fileStore'
import { theme } from '../theme'
import { showSuccess, showError } from './Toast'

type PaperSize = 'A4' | 'A3' | 'A2' | 'A1' | 'A0' | 'Letter' | 'Legal' | 'Custom'
type ExportFormat = 'pdf' | 'png' | 'svg' | 'dxf' | 'json'

interface PaperDimensions {
  width: number
  height: number
  label: string
}

const PAPER_SIZES: Record<PaperSize, PaperDimensions> = {
  A4: { width: 210, height: 297, label: 'A4 (210×297mm)' },
  A3: { width: 297, height: 420, label: 'A3 (297×420mm)' },
  A2: { width: 420, height: 594, label: 'A2 (420×594mm)' },
  A1: { width: 594, height: 841, label: 'A1 (594×841mm)' },
  A0: { width: 841, height: 1189, label: 'A0 (841×1189mm)' },
  Letter: { width: 216, height: 279, label: 'Letter (8.5×11in)' },
  Legal: { width: 216, height: 356, label: 'Legal (8.5×14in)' },
  Custom: { width: 0, height: 0, label: '自定义' },
}

interface PrintExportProps {
  onClose: () => void
}

export function PrintExportDialog({ onClose }: PrintExportProps) {
  const [activeTab, setActiveTab] = useState<'print' | 'export'>('print')
  const [paperSize, setPaperSize] = useState<PaperSize>('A4')
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape')
  const [scale, setScale] = useState(1)
  const [fitToPage, setFitToPage] = useState(true)
  const [showGrid, setShowGrid] = useState(false)
  const [showDimensions, setShowDimensions] = useState(true)
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')
  const [transparent, setTransparent] = useState(false)
  const [exportFormat, setExportFormat] = useState<ExportFormat>('pdf')
  const [exportQuality, setExportQuality] = useState(0.92)
  const [isExporting, setIsExporting] = useState(false)
  const [customWidth, setCustomWidth] = useState(210)
  const [customHeight, setCustomHeight] = useState(297)
  const [visibleLayers, setVisibleLayers] = useState<Set<string>>(new Set())
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const { shapes, getSnapshot, layers } = useCanvasStore()
  const { exportProject } = useFileStore()

  useEffect(() => {
    const allLayerIds = layers.map((l) => l.id)
    setVisibleLayers(new Set(allLayerIds))
  }, [layers])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const paper = paperSize === 'Custom'
      ? { width: customWidth, height: customHeight }
      : PAPER_SIZES[paperSize]

    const isLandscape = orientation === 'landscape'
    const canvasWidth = isLandscape ? Math.max(paper.width, paper.height) : Math.min(paper.width, paper.height)
    const canvasHeight = isLandscape ? Math.min(paper.width, paper.height) : Math.max(paper.width, paper.height)

    const previewScale = 2
    canvas.width = canvasWidth * previewScale
    canvas.height = canvasHeight * previewScale

    ctx.fillStyle = transparent ? '#1a1a2e' : backgroundColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = '#333'
    ctx.lineWidth = 1
    ctx.strokeRect(0, 0, canvas.width, canvas.height)

    const visibleShapes = shapes.filter((s) => {
      if (s.properties?.layer) {
        const layerObj = layers.find((l) => l.name === s.properties?.layer)
        if (layerObj && !visibleLayers.has(layerObj.id)) return false
      }
      return true
    })

    if (visibleShapes.length === 0) return

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    visibleShapes.forEach((s) => {
      const pts = s.points || []
      pts.forEach((p) => {
        if (p.x < minX) minX = p.x
        if (p.y < minY) minY = p.y
        if (p.x > maxX) maxX = p.x
        if (p.y > maxY) maxY = p.y
      })
    })

    const contentWidth = maxX - minX || 1
    const contentHeight = maxY - minY || 1

    const effectiveScale = fitToPage
      ? Math.min(canvasWidth / contentWidth, canvasHeight / contentHeight) * 0.9
      : scale

    const offsetX = (canvasWidth - contentWidth * effectiveScale) / 2
    const offsetY = (canvasHeight - contentHeight * effectiveScale) / 2

    ctx.save()
    ctx.translate(offsetX * previewScale, offsetY * previewScale)
    ctx.scale(effectiveScale * previewScale, effectiveScale * previewScale)
    ctx.translate(-minX, -minY)

    visibleShapes.forEach((s) => {
      const color = s.properties?.color || '#e8e6f0'
      const strokeWidth = s.properties?.strokeWidth || 1

      ctx.strokeStyle = color
      ctx.lineWidth = strokeWidth / effectiveScale
      ctx.fillStyle = s.properties?.fill || 'transparent'

      switch (s.type) {
        case 'rectangle': {
          const pts = s.points || []
          if (pts.length >= 2) {
            const x = Math.min(pts[0].x, pts[1].x)
            const y = Math.min(pts[0].y, pts[1].y)
            const w = Math.abs(pts[1].x - pts[0].x)
            const h = Math.abs(pts[1].y - pts[0].y)
            ctx.strokeRect(x, y, w, h)
          }
          break
        }
        case 'circle': {
          const cx = s.points?.[0]?.x || 0
          const cy = s.points?.[0]?.y || 0
          const r = s.properties?.radius || 50
          ctx.beginPath()
          ctx.arc(cx, cy, r, 0, Math.PI * 2)
          ctx.stroke()
          break
        }
        case 'line': {
          const pts = s.points || []
          if (pts.length >= 2) {
            ctx.beginPath()
            ctx.moveTo(pts[0].x, pts[0].y)
            ctx.lineTo(pts[1].x, pts[1].y)
            ctx.stroke()
          }
          break
        }
        case 'text': {
          const x = s.points?.[0]?.x || 0
          const y = s.points?.[0]?.y || 0
          const fontSize = (s.properties as any).fontSize || 14
          ctx.font = `${fontSize}px Arial`
          ctx.fillStyle = color
          ctx.fillText(s.properties?.text || '', x, y)
          break
        }
        case 'polygon': {
          const pts = s.points || []
          if (pts.length >= 3) {
            ctx.beginPath()
            ctx.moveTo(pts[0].x, pts[0].y)
            for (let i = 1; i < pts.length; i++) {
              ctx.lineTo(pts[i].x, pts[i].y)
            }
            ctx.closePath()
            ctx.stroke()
          }
          break
        }
        case 'polyline': {
          const pts = s.points || []
          if (pts.length >= 2) {
            ctx.beginPath()
            ctx.moveTo(pts[0].x, pts[0].y)
            for (let i = 1; i < pts.length; i++) {
              ctx.lineTo(pts[i].x, pts[i].y)
            }
            ctx.stroke()
          }
          break
        }
      }
    })

    ctx.restore()

    if (showGrid) {
      ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)'
      ctx.lineWidth = 0.5
      const gridSize = 10 * effectiveScale * previewScale
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
    }

    ctx.fillStyle = '#666'
    ctx.font = '10px Arial'
    const paperLabel = paperSize === 'Custom'
      ? `${customWidth}×${customHeight}mm`
      : PAPER_SIZES[paperSize].label
    ctx.fillText(`${paperLabel} · ${orientation === 'landscape' ? '横向' : '纵向'} · 比例 1:${effectiveScale.toFixed(2)}`, 8, canvas.height - 8)
  }, [shapes, paperSize, orientation, scale, fitToPage, showGrid, showDimensions, backgroundColor, transparent, visibleLayers, customWidth, customHeight])

  const handleExport = useCallback(async () => {
    setIsExporting(true)
    try {
      const snapshot = getSnapshot()
      const blob = await exportProject(snapshot, {
        format: exportFormat,
        quality: exportQuality,
        scale: fitToPage ? 1 : scale,
        backgroundColor,
        transparent,
      })

      if (!blob) {
        showError('导出失败，内容为空')
        return
      }

      const extMap: Record<ExportFormat, string> = {
        pdf: 'pdf',
        png: 'png',
        svg: 'svg',
        dxf: 'dxf',
        json: 'json',
      }

      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `design-${Date.now()}.${extMap[exportFormat]}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      showSuccess(`已导出为 ${exportFormat.toUpperCase()} 格式`)
      onClose()
    } catch {
      showError('导出过程中发生错误')
    } finally {
      setIsExporting(false)
    }
  }, [getSnapshot, exportProject, exportFormat, exportQuality, fitToPage, scale, backgroundColor, transparent, onClose])

  const handlePrint = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      showError('浏览器阻止了弹窗，请允许弹窗后重试')
      return
    }

    const dataUrl = canvas.toDataURL('image/png')
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head><title>打印图纸</title></head>
      <body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;">
        <img src="${dataUrl}" style="max-width:100%;max-height:100vh;" onload="window.print();window.close();" />
      </body>
      </html>
    `)
    printWindow.document.close()
  }, [])

  const currentPaper = paperSize === 'Custom'
    ? { width: customWidth, height: customHeight, label: '自定义' }
    : PAPER_SIZES[paperSize]

  return (
    <div className="print-export-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="print-export-modal">
        <div className="print-export-header">
          <h3>打印与导出</h3>
          <button className="print-export-close" onClick={onClose}>×</button>
        </div>

        <div className="print-export-tabs">
          <button
            className={`tab-btn ${activeTab === 'print' ? 'active' : ''}`}
            onClick={() => setActiveTab('print')}
          >
            打印预览
          </button>
          <button
            className={`tab-btn ${activeTab === 'export' ? 'active' : ''}`}
            onClick={() => setActiveTab('export')}
          >
            导出文件
          </button>
        </div>

        <div className="print-export-body">
          <div className="print-export-settings">
            {activeTab === 'print' ? (
              <>
                <div className="setting-group">
                  <label className="setting-label">纸张尺寸</label>
                  <select
                    className="setting-select"
                    value={paperSize}
                    onChange={(e) => setPaperSize(e.target.value as PaperSize)}
                  >
                    {Object.entries(PAPER_SIZES).map(([key, val]) => (
                      <option key={key} value={key}>{val.label}</option>
                    ))}
                  </select>
                </div>

                {paperSize === 'Custom' && (
                  <div className="setting-group">
                    <label className="setting-label">自定义尺寸 (mm)</label>
                    <div className="setting-row">
                      <input
                        className="setting-input"
                        type="number"
                        value={customWidth}
                        onChange={(e) => setCustomWidth(Number(e.target.value))}
                        min={10}
                        max={2000}
                      />
                      <span className="setting-unit">×</span>
                      <input
                        className="setting-input"
                        type="number"
                        value={customHeight}
                        onChange={(e) => setCustomHeight(Number(e.target.value))}
                        min={10}
                        max={2000}
                      />
                    </div>
                  </div>
                )}

                <div className="setting-group">
                  <label className="setting-label">方向</label>
                  <div className="setting-toggle-group">
                    <button
                      className={`setting-toggle ${orientation === 'portrait' ? 'active' : ''}`}
                      onClick={() => setOrientation('portrait')}
                    >
                      纵向
                    </button>
                    <button
                      className={`setting-toggle ${orientation === 'landscape' ? 'active' : ''}`}
                      onClick={() => setOrientation('landscape')}
                    >
                      横向
                    </button>
                  </div>
                </div>

                <div className="setting-group">
                  <label className="setting-label">比例</label>
                  <label className="setting-checkbox">
                    <input
                      type="checkbox"
                      checked={fitToPage}
                      onChange={(e) => setFitToPage(e.target.checked)}
                    />
                    <span>适应页面</span>
                  </label>
                  {!fitToPage && (
                    <div className="setting-row">
                      <input
                        className="setting-input"
                        type="number"
                        value={scale}
                        onChange={(e) => setScale(Number(e.target.value))}
                        min={0.1}
                        max={10}
                        step={0.1}
                      />
                      <span className="setting-unit">倍</span>
                    </div>
                  )}
                </div>

                <div className="setting-group">
                  <label className="setting-label">显示选项</label>
                  <label className="setting-checkbox">
                    <input
                      type="checkbox"
                      checked={showGrid}
                      onChange={(e) => setShowGrid(e.target.checked)}
                    />
                    <span>显示网格</span>
                  </label>
                  <label className="setting-checkbox">
                    <input
                      type="checkbox"
                      checked={showDimensions}
                      onChange={(e) => setShowDimensions(e.target.checked)}
                    />
                    <span>显示标注</span>
                  </label>
                </div>

                <div className="setting-group">
                  <label className="setting-label">图层可见性</label>
                  <div className="layer-list">
                    {layers.map((layer) => (
                      <label key={layer.id} className="layer-item">
                        <input
                          type="checkbox"
                          checked={visibleLayers.has(layer.id)}
                          onChange={(e) => {
                            const next = new Set(visibleLayers)
                            if (e.target.checked) {
                              next.add(layer.id)
                            } else {
                              next.delete(layer.id)
                            }
                            setVisibleLayers(next)
                          }}
                        />
                        <span className="layer-color" style={{ background: layer.color }} />
                        <span className="layer-name">{layer.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="setting-group">
                  <label className="setting-label">导出格式</label>
                  <div className="format-grid">
                    {([
                      { key: 'pdf' as ExportFormat, label: 'PDF', desc: '打印文档' },
                      { key: 'png' as ExportFormat, label: 'PNG', desc: '位图图片' },
                      { key: 'svg' as ExportFormat, label: 'SVG', desc: '矢量图形' },
                      { key: 'dxf' as ExportFormat, label: 'DXF', desc: 'CAD 交换格式' },
                      { key: 'json' as ExportFormat, label: 'JSON', desc: '原始数据' },
                    ]).map((f) => (
                      <button
                        key={f.key}
                        className={`format-btn ${exportFormat === f.key ? 'active' : ''}`}
                        onClick={() => setExportFormat(f.key)}
                      >
                        <span className="format-label">{f.label}</span>
                        <span className="format-desc">{f.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-group">
                  <label className="setting-label">背景</label>
                  <label className="setting-checkbox">
                    <input
                      type="checkbox"
                      checked={transparent}
                      onChange={(e) => setTransparent(e.target.checked)}
                    />
                    <span>透明背景</span>
                  </label>
                  {!transparent && (
                    <div className="setting-row">
                      <input
                        className="setting-color-input"
                        type="color"
                        value={backgroundColor}
                        onChange={(e) => setBackgroundColor(e.target.value)}
                      />
                      <span className="setting-color-value">{backgroundColor}</span>
                    </div>
                  )}
                </div>

                {(exportFormat === 'png' || exportFormat === 'pdf') && (
                  <div className="setting-group">
                    <label className="setting-label">质量</label>
                    <input
                      className="setting-range"
                      type="range"
                      min={0.5}
                      max={1}
                      step={0.01}
                      value={exportQuality}
                      onChange={(e) => setExportQuality(Number(e.target.value))}
                    />
                    <span className="setting-range-value">{Math.round(exportQuality * 100)}%</span>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="print-export-preview">
            <canvas ref={canvasRef} className="preview-canvas" />
          </div>
        </div>

        <div className="print-export-footer">
          {activeTab === 'print' ? (
            <>
              <button className="footer-btn secondary" onClick={onClose}>取消</button>
              <button className="footer-btn primary" onClick={handlePrint}>打印</button>
            </>
          ) : (
            <>
              <button className="footer-btn secondary" onClick={onClose}>取消</button>
              <button className="footer-btn primary" onClick={handleExport} disabled={isExporting}>
                {isExporting ? '导出中...' : `导出 ${exportFormat.toUpperCase()}`}
              </button>
            </>
          )}
        </div>
      </div>

      <style>{`
        .print-export-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .print-export-modal {
          width: 900px;
          max-width: 95vw;
          height: 640px;
          max-height: 90vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .print-export-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .print-export-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0;
        }

        .print-export-close {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${theme.borderRadius.sm};
        }

        .print-export-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .print-export-tabs {
          display: flex;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.sm} ${theme.spacing.xl} 0;
          border-bottom: 1px solid ${theme.colors.border};
        }

        .tab-btn {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
        }

        .tab-btn.active {
          color: ${theme.colors.accent};
          border-bottom-color: ${theme.colors.accent};
        }

        .print-export-body {
          flex: 1;
          display: flex;
          overflow: hidden;
        }

        .print-export-settings {
          width: 280px;
          flex-shrink: 0;
          padding: ${theme.spacing.lg};
          overflow-y: auto;
          border-right: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.lg};
        }

        .setting-group {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .setting-label {
          font-size: 11px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .setting-select {
          padding: ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }

        .setting-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .setting-input {
          flex: 1;
          padding: ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          width: 60px;
        }

        .setting-unit {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .setting-toggle-group {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .setting-toggle {
          flex: 1;
          padding: ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
        }

        .setting-toggle.active {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .setting-checkbox {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          cursor: pointer;
        }

        .setting-checkbox input {
          accent-color: ${theme.colors.accent};
        }

        .layer-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          max-height: 120px;
          overflow-y: auto;
        }

        .layer-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .layer-item:hover {
          background: ${theme.colors.bgHover};
        }

        .layer-item input {
          accent-color: ${theme.colors.accent};
        }

        .layer-color {
          width: 12px;
          height: 12px;
          border-radius: ${theme.borderRadius.full};
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .layer-name {
          flex: 1;
        }

        .format-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${theme.spacing.sm};
        }

        .format-btn {
          padding: ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .format-btn.active {
          border-color: ${theme.colors.accent};
          background: rgba(99, 102, 241, 0.1);
          color: ${theme.colors.accent};
        }

        .format-label {
          font-weight: 600;
        }

        .format-desc {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .setting-color-input {
          width: 32px;
          height: 28px;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          padding: 2px;
          cursor: pointer;
          background: ${theme.colors.bgTertiary};
        }

        .setting-color-value {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          font-family: monospace;
        }

        .setting-range {
          flex: 1;
          accent-color: ${theme.colors.accent};
        }

        .setting-range-value {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          min-width: 36px;
          text-align: right;
        }

        .print-export-preview {
          flex: 1;
          padding: ${theme.spacing.lg};
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgPrimary};
        }

        .preview-canvas {
          max-width: 100%;
          max-height: 100%;
          border: 1px solid ${theme.colors.border};
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .print-export-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-top: 1px solid ${theme.colors.border};
        }

        .footer-btn {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border: 1px solid ${theme.colors.border};
        }

        .footer-btn.secondary {
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
        }

        .footer-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .footer-btn.primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
