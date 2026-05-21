import { useState, useCallback } from 'react'
import { useDimensionStore } from '../store/dimensionStore'
import { DimensionStyle, DimensionUnit, UNIT_LABELS, DEFAULT_DIMENSION_STYLE, ArrowStyle, TextPosition } from '../types/dimension'
import { theme } from '../theme'

type PanelTab = 'styles' | 'batch' | 'units'

interface DimensionPanelProps {
  onClose: () => void
}

const UNIT_OPTIONS: { value: DimensionUnit; label: string }[] = [
  { value: 'mm', label: '毫米 (mm)' },
  { value: 'cm', label: '厘米 (cm)' },
  { value: 'm', label: '米 (m)' },
  { value: 'in', label: '英寸 (in)' },
  { value: 'ft', label: '英尺 (ft)' },
]

const ARROW_OPTIONS: { value: ArrowStyle; label: string }[] = [
  { value: 'closed_filled', label: '实心箭头' },
  { value: 'open', label: '开放箭头' },
  { value: 'dot', label: '圆点' },
  { value: 'architectural', label: '建筑标记' },
  { value: 'none', label: '无箭头' },
]

const TEXT_POSITION_OPTIONS: { value: TextPosition; label: string }[] = [
  { value: 'above', label: '尺寸线上方' },
  { value: 'center', label: '尺寸线中间' },
  { value: 'below', label: '尺寸线下方' },
  { value: 'custom', label: '自定义位置' },
]

function StyleEditor({ style, onSave, onCancel }: { style: DimensionStyle; onSave: (updates: Partial<DimensionStyle>) => void; onCancel: () => void }) {
  const [formData, setFormData] = useState(style)

  const updateField = <K extends keyof DimensionStyle>(key: K, value: DimensionStyle[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="style-editor">
      <div className="editor-field">
        <label className="editor-label">样式名称</label>
        <input
          className="editor-input"
          value={formData.name}
          onChange={(e) => updateField('name', e.target.value)}
        />
      </div>

      <div className="editor-section">
        <h5 className="editor-section-title">文字设置</h5>
        <div className="editor-row">
          <label className="editor-label">文字颜色</label>
          <div className="color-picker-row">
            <input
              type="color"
              className="color-picker"
              value={formData.textColor}
              onChange={(e) => updateField('textColor', e.target.value)}
            />
            <span className="color-value">{formData.textColor}</span>
          </div>
        </div>
        <div className="editor-row">
          <label className="editor-label">文字大小</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.textSize}
            min={8}
            max={48}
            onChange={(e) => updateField('textSize', parseInt(e.target.value))}
          />
        </div>
        <div className="editor-row">
          <label className="editor-label">文字位置</label>
          <select
            className="editor-select"
            value={formData.textPosition}
            onChange={(e) => updateField('textPosition', e.target.value as TextPosition)}
          >
            {TEXT_POSITION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="editor-row">
          <label className="editor-label">文字偏移</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.textOffset}
            onChange={(e) => updateField('textOffset', parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="editor-section">
        <h5 className="editor-section-title">箭头设置</h5>
        <div className="editor-row">
          <label className="editor-label">箭头样式</label>
          <select
            className="editor-select"
            value={formData.arrowStyle}
            onChange={(e) => updateField('arrowStyle', e.target.value as ArrowStyle)}
          >
            {ARROW_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="editor-row">
          <label className="editor-label">箭头大小</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.arrowSize}
            min={2}
            max={20}
            onChange={(e) => updateField('arrowSize', parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="editor-section">
        <h5 className="editor-section-title">尺寸线设置</h5>
        <div className="editor-row">
          <label className="editor-label">线条颜色</label>
          <div className="color-picker-row">
            <input
              type="color"
              className="color-picker"
              value={formData.lineColor}
              onChange={(e) => updateField('lineColor', e.target.value)}
            />
            <span className="color-value">{formData.lineColor}</span>
          </div>
        </div>
        <div className="editor-row">
          <label className="editor-label">线条宽度</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.lineWidth}
            min={0.5}
            max={5}
            step={0.5}
            onChange={(e) => updateField('lineWidth', parseFloat(e.target.value))}
          />
        </div>
        <div className="editor-row">
          <label className="editor-label">延伸线超出</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.extensionLineExtend}
            onChange={(e) => updateField('extensionLineExtend', parseInt(e.target.value))}
          />
        </div>
        <div className="editor-row">
          <label className="editor-label">延伸线偏移</label>
          <input
            type="number"
            className="editor-input small"
            value={formData.extensionLineOffset}
            onChange={(e) => updateField('extensionLineOffset', parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="editor-section">
        <h5 className="editor-section-title">单位与格式</h5>
        <div className="editor-row">
          <label className="editor-label">标注单位</label>
          <select
            className="editor-select"
            value={formData.unit}
            onChange={(e) => updateField('unit', e.target.value as DimensionUnit)}
          >
            {UNIT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="editor-row">
          <label className="editor-label">精度</label>
          <select
            className="editor-select"
            value={formData.precision}
            onChange={(e) => updateField('precision', parseInt(e.target.value))}
          >
            <option value={0}>整数 (0)</option>
            <option value={1}>1 位小数 (0.0)</option>
            <option value={2}>2 位小数 (0.00)</option>
            <option value={3}>3 位小数 (0.000)</option>
            <option value={4}>4 位小数 (0.0000)</option>
          </select>
        </div>
        <div className="editor-row">
          <label className="editor-label">显示单位</label>
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={formData.showUnit}
              onChange={(e) => updateField('showUnit', e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="editor-row">
          <label className="editor-label">前缀</label>
          <input
            className="editor-input"
            value={formData.prefix}
            onChange={(e) => updateField('prefix', e.target.value)}
            placeholder="例如: L="
          />
        </div>
        <div className="editor-row">
          <label className="editor-label">后缀</label>
          <input
            className="editor-input"
            value={formData.suffix}
            onChange={(e) => updateField('suffix', e.target.value)}
            placeholder="例如: ±0.1"
          />
        </div>
      </div>

      <div className="editor-actions">
        <button className="editor-btn secondary" onClick={onCancel}>取消</button>
        <button className="editor-btn primary" onClick={() => onSave(formData)}>保存</button>
      </div>
    </div>
  )
}

export function DimensionPanel({ onClose }: DimensionPanelProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('styles')
  const [editingStyleId, setEditingStyleId] = useState<string | null>(null)
  const [newStyleName, setNewStyleName] = useState('')
  const [batchSelectedIds, setBatchSelectedIds] = useState<string[]>([])
  const [batchUpdateField, setBatchUpdateField] = useState<string>('')
  const [batchUpdateValue, setBatchUpdateValue] = useState('')

  const {
    dimensions,
    styles,
    activeStyleId,
    selectedDimensionIds,
    unitSystem,
    updateDimensionStyle,
    createStyle,
    deleteStyle,
    setActiveStyle,
    setUnitSystem,
    batchUpdateDimensions,
    exportDimensions,
    getDimensionValue,
  } = useDimensionStore()

  const editingStyle = editingStyleId ? styles.find((s) => s.id === editingStyleId) : null

  const handleCreateStyle = useCallback(() => {
    if (!newStyleName.trim()) return
    const id = createStyle(newStyleName.trim(), activeStyleId)
    setNewStyleName('')
    setEditingStyleId(id)
  }, [newStyleName, activeStyleId, createStyle])

  const handleSaveStyle = useCallback((updates: Partial<DimensionStyle>) => {
    if (editingStyleId) {
      updateDimensionStyle(editingStyleId, updates)
    }
    setEditingStyleId(null)
  }, [editingStyleId, updateDimensionStyle])

  const handleBatchUpdate = useCallback(() => {
    if (batchSelectedIds.length === 0 || !batchUpdateField) return

    const updates: Record<string, unknown> = {}
    switch (batchUpdateField) {
      case 'styleId':
        updates.styleId = batchUpdateValue
        break
      case 'visible':
        updates.visible = batchUpdateValue === 'true'
        break
      case 'locked':
        updates.locked = batchUpdateValue === 'true'
        break
    }

    batchUpdateDimensions(batchSelectedIds, updates)
    setBatchUpdateField('')
    setBatchUpdateValue('')
  }, [batchSelectedIds, batchUpdateField, batchUpdateValue, batchUpdateDimensions])

  const handleExport = useCallback(() => {
    const data = exportDimensions()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dimensions-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [exportDimensions])

  const handleUnitChange = useCallback((unit: DimensionUnit) => {
    setUnitSystem(unit)
  }, [setUnitSystem])

  return (
    <div className="dimension-panel-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dimension-panel">
        <div className="dimension-panel-header">
          <h3>标注管理</h3>
          <button className="dimension-panel-close" onClick={onClose}>×</button>
        </div>

        <div className="dimension-panel-tabs">
          <button
            className={`dimension-tab ${activeTab === 'styles' ? 'active' : ''}`}
            onClick={() => { setActiveTab('styles'); setEditingStyleId(null) }}
          >
            标注样式
          </button>
          <button
            className={`dimension-tab ${activeTab === 'batch' ? 'active' : ''}`}
            onClick={() => setActiveTab('batch')}
          >
            批量编辑
          </button>
          <button
            className={`dimension-tab ${activeTab === 'units' ? 'active' : ''}`}
            onClick={() => setActiveTab('units')}
          >
            单位设置
          </button>
        </div>

        <div className="dimension-panel-content">
          {activeTab === 'styles' && !editingStyle && (
            <div className="styles-list">
              <div className="style-create-row">
                <input
                  className="style-create-input"
                  value={newStyleName}
                  onChange={(e) => setNewStyleName(e.target.value)}
                  placeholder="输入新样式名称..."
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateStyle()}
                />
                <button className="style-create-btn" onClick={handleCreateStyle} disabled={!newStyleName.trim()}>
                  新建
                </button>
              </div>

              {styles.map((style) => (
                <div
                  key={style.id}
                  className={`style-item ${style.id === activeStyleId ? 'active' : ''}`}
                  onClick={() => setActiveStyle(style.id)}
                >
                  <div className="style-item-info">
                    <span className="style-item-name">
                      {style.name}
                      {style.isDefault && <span className="style-badge">默认</span>}
                    </span>
                    <span className="style-item-preview" style={{ color: style.lineColor }}>
                      {style.arrowStyle === 'none' ? '——' : '→'} {style.textSize}px {style.unit}
                    </span>
                  </div>
                  <div className="style-item-actions">
                    {!style.isDefault && (
                      <>
                        <button className="style-action-btn" onClick={() => setEditingStyleId(style.id)}>编辑</button>
                        <button className="style-action-btn danger" onClick={() => deleteStyle(style.id)}>删除</button>
                      </>
                    )}
                    {style.isDefault && (
                      <button className="style-action-btn" onClick={() => setEditingStyleId(style.id)}>编辑</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'styles' && editingStyle && (
            <StyleEditor
              style={editingStyle}
              onSave={handleSaveStyle}
              onCancel={() => setEditingStyleId(null)}
            />
          )}

          {activeTab === 'batch' && (
            <div className="batch-editor">
              <div className="batch-info">
                <p className="batch-desc">当前共有 <strong>{dimensions.length}</strong> 个标注</p>
                <p className="batch-selected">已选中 <strong>{selectedDimensionIds.length}</strong> 个</p>
              </div>

              <div className="batch-field-group">
                <label className="batch-label">选择要修改的标注</label>
                <div className="batch-checkbox-list">
                  <label className="batch-checkbox">
                    <input
                      type="checkbox"
                      checked={batchSelectedIds.length === dimensions.length && dimensions.length > 0}
                      onChange={(e) => setBatchSelectedIds(e.target.checked ? dimensions.map((d) => d.id) : [])}
                    />
                    <span>全选</span>
                  </label>
                  {dimensions.slice(0, 20).map((dim) => (
                    <label key={dim.id} className="batch-checkbox">
                      <input
                        type="checkbox"
                        checked={batchSelectedIds.includes(dim.id)}
                        onChange={(e) => {
                          setBatchSelectedIds((prev) =>
                            e.target.checked
                              ? [...prev, dim.id]
                              : prev.filter((id) => id !== dim.id)
                          )
                        }}
                      />
                      <span>{dim.type} - {getDimensionValue(dim)}</span>
                    </label>
                  ))}
                  {dimensions.length > 20 && (
                    <span className="batch-more">... 及其他 {dimensions.length - 20} 个标注</span>
                  )}
                </div>
              </div>

              <div className="batch-field-group">
                <label className="batch-label">修改字段</label>
                <select
                  className="batch-select"
                  value={batchUpdateField}
                  onChange={(e) => setBatchUpdateField(e.target.value)}
                >
                  <option value="">选择字段...</option>
                  <option value="styleId">标注样式</option>
                  <option value="visible">可见性</option>
                  <option value="locked">锁定状态</option>
                </select>
              </div>

              {batchUpdateField === 'styleId' && (
                <div className="batch-field-group">
                  <label className="batch-label">目标样式</label>
                  <select
                    className="batch-select"
                    value={batchUpdateValue}
                    onChange={(e) => setBatchUpdateValue(e.target.value)}
                  >
                    <option value="">选择样式...</option>
                    {styles.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {(batchUpdateField === 'visible' || batchUpdateField === 'locked') && (
                <div className="batch-field-group">
                  <label className="batch-label">设置值</label>
                  <select
                    className="batch-select"
                    value={batchUpdateValue}
                    onChange={(e) => setBatchUpdateValue(e.target.value)}
                  >
                    <option value="">选择值...</option>
                    <option value="true">是</option>
                    <option value="false">否</option>
                  </select>
                </div>
              )}

              <div className="batch-actions">
                <button
                  className="batch-btn primary"
                  onClick={handleBatchUpdate}
                  disabled={!batchSelectedIds.length || !batchUpdateField || !batchUpdateValue}
                >
                  应用修改
                </button>
                <button className="batch-btn secondary" onClick={handleExport}>
                  导出标注
                </button>
              </div>
            </div>
          )}

          {activeTab === 'units' && (
            <div className="unit-settings">
              <div className="unit-card">
                <h4 className="unit-card-title">全局标注单位</h4>
                <p className="unit-card-desc">切换单位后，所有标注会按新单位重新换算</p>
                <div className="unit-options">
                  {UNIT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      className={`unit-option-btn ${unitSystem === opt.value ? 'active' : ''}`}
                      onClick={() => handleUnitChange(opt.value)}
                    >
                      <span className="unit-option-label">{opt.label}</span>
                      {unitSystem === opt.value && <span className="unit-check">✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="unit-converter">
                <h4 className="unit-converter-title">单位换算参考</h4>
                <div className="converter-table">
                  <div className="converter-row header">
                    <span>毫米 (mm)</span>
                    <span>厘米 (cm)</span>
                    <span>米 (m)</span>
                    <span>英寸 (in)</span>
                    <span>英尺 (ft)</span>
                  </div>
                  <div className="converter-row">
                    <span>1</span>
                    <span>0.1</span>
                    <span>0.001</span>
                    <span>0.0394</span>
                    <span>0.0033</span>
                  </div>
                  <div className="converter-row">
                    <span>10</span>
                    <span>1</span>
                    <span>0.01</span>
                    <span>0.3937</span>
                    <span>0.0328</span>
                  </div>
                  <div className="converter-row">
                    <span>25.4</span>
                    <span>2.54</span>
                    <span>0.0254</span>
                    <span>1</span>
                    <span>0.0833</span>
                  </div>
                  <div className="converter-row">
                    <span>304.8</span>
                    <span>30.48</span>
                    <span>0.3048</span>
                    <span>12</span>
                    <span>1</span>
                  </div>
                  <div className="converter-row">
                    <span>1000</span>
                    <span>100</span>
                    <span>1</span>
                    <span>39.3701</span>
                    <span>3.2808</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dimension-panel-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dimension-panel {
          width: 520px;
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

        .dimension-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .dimension-panel-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .dimension-panel-close {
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

        .dimension-panel-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .dimension-panel-tabs {
          display: flex;
          border-bottom: 1px solid ${theme.colors.border};
          padding: 0 ${theme.spacing.xl};
        }

        .dimension-tab {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border: none;
          background: transparent;
          color: ${theme.colors.textMuted};
          font-size: 12px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all ${theme.transitions.fast};
        }

        .dimension-tab:hover {
          color: ${theme.colors.textSecondary};
        }

        .dimension-tab.active {
          color: ${theme.colors.accent};
          border-bottom-color: ${theme.colors.accent};
        }

        .dimension-panel-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
        }

        .style-create-row {
          display: flex;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.md};
        }

        .style-create-input {
          flex: 1;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }

        .style-create-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border: none;
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }

        .style-create-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .style-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          margin-bottom: ${theme.spacing.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .style-item:hover {
          background: ${theme.colors.bgHover};
        }

        .style-item.active {
          border-color: ${theme.colors.accent};
          background: rgba(245, 158, 11, 0.05);
        }

        .style-item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .style-item-name {
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .style-badge {
          font-size: 10px;
          padding: 1px 6px;
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-radius: ${theme.borderRadius.full};
          font-weight: 500;
        }

        .style-item-preview {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
        }

        .style-item-actions {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .style-action-btn {
          padding: 2px 8px;
          font-size: 11px;
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textSecondary};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
        }

        .style-action-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .style-action-btn.danger {
          color: ${theme.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .style-action-btn.danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .style-editor {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
        }

        .editor-field {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .editor-section {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .editor-section-title {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 ${theme.spacing.xs} 0;
          padding-bottom: ${theme.spacing.xs};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .editor-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: ${theme.spacing.sm};
        }

        .editor-label {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          min-width: 80px;
        }

        .editor-input {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }

        .editor-input.small {
          width: 70px;
          text-align: center;
        }

        .editor-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }

        .color-picker-row {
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
          padding: 0;
        }

        .color-value {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
        }

        .toggle-label {
          position: relative;
          width: 36px;
          height: 20px;
          cursor: pointer;
        }

        .toggle-label input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          inset: 0;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          transition: all ${theme.transitions.fast};
        }

        .toggle-label input:checked + .toggle-slider {
          background: ${theme.colors.accent};
        }

        .toggle-slider::before {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          left: 2px;
          bottom: 2px;
          background: white;
          border-radius: 50%;
          transition: all ${theme.transitions.fast};
        }

        .toggle-label input:checked + .toggle-slider::before {
          transform: translateX(16px);
        }

        .editor-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          padding-top: ${theme.spacing.sm};
        }

        .editor-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.lg};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          border: 1px solid ${theme.colors.border};
        }

        .editor-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .editor-btn.secondary {
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
        }

        .batch-editor {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
        }

        .batch-info {
          display: flex;
          gap: ${theme.spacing.lg};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .batch-desc, .batch-selected {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .batch-desc strong, .batch-selected strong {
          color: ${theme.colors.textPrimary};
        }

        .batch-field-group {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .batch-label {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .batch-checkbox-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          max-height: 200px;
          overflow-y: auto;
          padding: ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
        }

        .batch-checkbox {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          cursor: pointer;
        }

        .batch-checkbox input {
          accent-color: ${theme.colors.accent};
        }

        .batch-more {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          padding-left: 20px;
        }

        .batch-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }

        .batch-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          padding-top: ${theme.spacing.sm};
        }

        .batch-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          border: 1px solid ${theme.colors.border};
        }

        .batch-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .batch-btn.primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .batch-btn.secondary {
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
        }

        .unit-settings {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.lg};
        }

        .unit-card, .unit-converter {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
        }

        .unit-card-title, .unit-converter-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 ${theme.spacing.xs} 0;
        }

        .unit-card-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          margin: 0 0 ${theme.spacing.md} 0;
        }

        .unit-options {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .unit-option-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .unit-option-btn:hover {
          background: ${theme.colors.bgHover};
        }

        .unit-option-btn.active {
          border-color: ${theme.colors.accent};
          background: rgba(245, 158, 11, 0.05);
        }

        .unit-check {
          color: ${theme.colors.accent};
          font-weight: 600;
        }

        .converter-table {
          display: flex;
          flex-direction: column;
          gap: 1px;
          margin-top: ${theme.spacing.sm};
        }

        .converter-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0;
        }

        .converter-row > span {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          font-size: 11px;
          color: ${theme.colors.textSecondary};
          text-align: center;
          font-family: ${theme.fonts.mono};
        }

        .converter-row.header > span {
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          background: ${theme.colors.bgSecondary};
          font-family: ${theme.fonts.body};
        }

        .converter-row:not(.header):nth-child(even) > span {
          background: rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </div>
  )
}
