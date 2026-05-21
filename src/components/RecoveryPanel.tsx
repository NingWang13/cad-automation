import { useState, useCallback, useRef, useEffect } from 'react'
import { useFileStore } from '../store/fileStore'
import { theme } from '../theme'
import { VersionDiffPanel } from './VersionDiffPanel'

type RecoveryTab = 'versions' | 'history' | 'settings'

interface RecoveryPanelProps {
  onClose?: () => void
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function formatTime(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return '刚刚'
  if (mins < 60) return mins + ' 分钟前'
  const hours = Math.floor(mins / 60)
  if (hours < 24) return hours + ' 小时前'
  const days = Math.floor(hours / 24)
  if (days < 7) return days + ' 天前'
  return d.toLocaleDateString('zh-CN')
}

function formatDateTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function VersionsTab() {
  const { versions, currentProject, restoreVersion, deleteVersion, createVersion } = useFileStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [previewData, setPreviewData] = useState<string | null>(null)
  const [confirmAction, setConfirmAction] = useState<{ type: 'restore' | 'delete'; id: string } | null>(null)
  const [message, setMessage] = useState('')
  const [newLabel, setNewLabel] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
    const version = versions.find((v) => v.id === id)
    if (version) {
      try {
        const data = JSON.parse(version.snapshot)
        setPreviewData(JSON.stringify(data, null, 2).slice(0, 500))
      } catch {
        setPreviewData(version.snapshot.slice(0, 500))
      }
    }
  }, [versions])

  const handleRestore = useCallback(() => {
    if (!selectedId) return
    const result = restoreVersion(selectedId)
    if (result.success) {
      setMessage(result.message || '版本已恢复')
    } else {
      setMessage(result.message || '恢复失败')
    }
    setConfirmAction(null)
    setTimeout(() => setMessage(''), 3000)
  }, [selectedId, restoreVersion])

  const handleDelete = useCallback(() => {
    if (!selectedId) return
    deleteVersion(selectedId)
    setSelectedId(null)
    setPreviewData(null)
    setConfirmAction(null)
    setMessage('版本已删除')
    setTimeout(() => setMessage(''), 2000)
  }, [selectedId, deleteVersion])

  const handleCreateVersion = useCallback(() => {
    const { currentProject: proj } = useFileStore.getState()
    if (!proj) return
    try {
      const saved = localStorage.getItem(`cad_project_${proj.id}`)
      if (saved) {
        createVersion(saved, newLabel || undefined)
        setShowCreate(false)
        setNewLabel('')
        setMessage('新版本已创建')
        setTimeout(() => setMessage(''), 2000)
      }
    } catch {
      setMessage('创建版本失败')
    }
  }, [newLabel, createVersion])

  return (
    <div className="recovery-tab-content">
      {message && (
        <div className={`recovery-message ${message.includes('失败') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="versions-header">
        <span className="versions-count">共 {versions.length} 个版本</span>
        <button className="recovery-btn small" onClick={() => setShowCreate(!showCreate)}>
          + 新建版本
        </button>
      </div>

      {showCreate && (
        <div className="create-version-form">
          <input
            className="form-input"
            placeholder="版本备注（可选）"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <div className="create-version-actions">
            <button className="recovery-btn small secondary" onClick={() => setShowCreate(false)}>取消</button>
            <button className="recovery-btn small primary" onClick={handleCreateVersion}>创建</button>
          </div>
        </div>
      )}

      <div className="versions-list">
        {versions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📁</span>
            <span className="empty-text">暂无历史版本</span>
            <span className="empty-desc">保存项目时会自动创建版本记录</span>
          </div>
        ) : (
          versions.map((v) => (
            <div
              key={v.id}
              className={`version-item ${selectedId === v.id ? 'selected' : ''} ${v.isAutoSave ? 'auto-save' : ''}`}
              onClick={() => handleSelect(v.id)}
            >
              <div className="version-info">
                <div className="version-header-row">
                  <span className="version-number">v{v.version}</span>
                  {v.label && <span className="version-label">{v.label}</span>}
                  {v.isAutoSave && <span className="version-badge">自动保存</span>}
                </div>
                <span className="version-time">{formatDateTime(v.timestamp)}</span>
                <span className="version-size">{formatFileSize(v.size)}</span>
              </div>
              {selectedId === v.id && (
                <div className="version-actions">
                  <button
                    className="recovery-btn small primary"
                    onClick={(e) => {
                      e.stopPropagation()
                      setConfirmAction({ type: 'restore', id: v.id })
                    }}
                  >
                    恢复
                  </button>
                  <button
                    className="recovery-btn small danger"
                    onClick={(e) => {
                      e.stopPropagation()
                      setConfirmAction({ type: 'delete', id: v.id })
                    }}
                  >
                    删除
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {previewData && (
        <div className="version-preview">
          <h5 className="preview-title">内容预览</h5>
          <pre className="preview-content">{previewData}</pre>
        </div>
      )}

      {confirmAction && (
        <div className="confirm-dialog">
          <div className="confirm-content">
            <p className="confirm-text">
              {confirmAction.type === 'restore'
                ? '确定要恢复到该版本吗？当前未保存的更改将丢失。'
                : '确定要删除该版本吗？此操作不可撤销。'}
            </p>
            <div className="confirm-actions">
              <button className="recovery-btn small secondary" onClick={() => setConfirmAction(null)}>取消</button>
              <button
                className={`recovery-btn small ${confirmAction.type === 'restore' ? 'primary' : 'danger'}`}
                onClick={confirmAction.type === 'restore' ? handleRestore : handleDelete}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function HistoryTab() {
  const { recoveryRecords, recoverRecord, undoRecovery, clearRecoveryRecords } = useFileStore()
  const [filter, setFilter] = useState<'all' | 'delete' | 'modify' | 'config'>('all')
  const [confirmRecover, setConfirmRecover] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const filtered = filter === 'all' ? recoveryRecords : recoveryRecords.filter((r) => r.type === filter)

  const handleRecover = useCallback((id: string) => {
    const result = recoverRecord(id)
    if (result.success) {
      setMessage(result.message || '已恢复')
    } else {
      setMessage(result.message || '恢复失败')
    }
    setConfirmRecover(null)
    setTimeout(() => setMessage(''), 3000)
  }, [recoverRecord])

  const handleUndo = useCallback((id: string) => {
    const result = undoRecovery(id)
    if (result.success) {
      setMessage(result.message || '已撤销恢复操作')
    } else {
      setMessage(result.message || '撤销失败')
    }
    setTimeout(() => setMessage(''), 3000)
  }, [undoRecovery])

  const typeLabels: Record<string, string> = {
    delete: '删除',
    modify: '修改',
    config: '配置',
  }

  const typeColors: Record<string, string> = {
    delete: theme.colors.error,
    modify: theme.colors.warning,
    config: theme.colors.accent,
  }

  return (
    <div className="recovery-tab-content">
      {message && (
        <div className={`recovery-message ${message.includes('失败') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="history-header">
        <span className="history-count">共 {recoveryRecords.length} 条记录</span>
        {recoveryRecords.length > 0 && (
          <button className="recovery-btn small danger" onClick={clearRecoveryRecords}>
            清空记录
          </button>
        )}
      </div>

      <div className="history-filter">
        {(['all', 'delete', 'modify', 'config'] as const).map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '全部' : typeLabels[f]}
          </button>
        ))}
      </div>

      <div className="history-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔄</span>
            <span className="empty-text">暂无恢复记录</span>
            <span className="empty-desc">删除或修改操作会记录在此</span>
          </div>
        ) : (
          filtered.map((record) => (
            <div key={record.id} className={`history-item ${record.recovered ? 'recovered' : ''}`}>
              <div className="history-item-header">
                <span
                  className="history-type-badge"
                  style={{ background: typeColors[record.type] + '20', color: typeColors[record.type] }}
                >
                  {typeLabels[record.type]}
                </span>
                <span className="history-time">{formatTime(record.timestamp)}</span>
              </div>
              <p className="history-description">{record.description}</p>
              <div className="history-actions">
                {record.recoverable && !record.recovered && (
                  <>
                    <button
                      className="recovery-btn small primary"
                      onClick={() => setConfirmRecover(record.id)}
                    >
                      恢复
                    </button>
                    <span className="history-status">可恢复</span>
                  </>
                )}
                {record.recovered && (
                  <>
                    <button className="recovery-btn small secondary" onClick={() => handleUndo(record.id)}>
                      撤销恢复
                    </button>
                    <span className="history-status recovered-status">已恢复</span>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {confirmRecover && (
        <div className="confirm-dialog">
          <div className="confirm-content">
            <p className="confirm-text">确定要恢复此项内容吗？恢复后可通过"撤销恢复"回退。</p>
            <div className="confirm-actions">
              <button className="recovery-btn small secondary" onClick={() => setConfirmRecover(null)}>取消</button>
              <button className="recovery-btn small primary" onClick={() => handleRecover(confirmRecover)}>确认恢复</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SettingsTab() {
  const { autoSaveEnabled, autoSaveInterval, setAutoSave, exportConfig, updateExportConfig, saveMode, setSaveMode, getStorageUsage, maxVersions, maxRecoveryRecords } = useFileStore()
  const [message, setMessage] = useState('')
  const storage = getStorageUsage()

  const handleSave = useCallback(() => {
    setMessage('设置已保存')
    setTimeout(() => setMessage(''), 2000)
  }, [])

  return (
    <div className="recovery-tab-content">
      {message && <div className="recovery-message success">{message}</div>}

      <div className="settings-section">
        <h4 className="settings-section-title">保存模式</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">保存方式</span>
            <span className="settings-row-desc">选择保存模式：增量保存仅保存变更部分，完整保存保存全部内容</span>
          </div>
          <div className="save-mode-toggle">
            <button
              className={`save-mode-btn ${saveMode === 'incremental' ? 'active' : ''}`}
              onClick={() => setSaveMode('incremental')}
            >
              增量保存
            </button>
            <button
              className={`save-mode-btn ${saveMode === 'full' ? 'active' : ''}`}
              onClick={() => setSaveMode('full')}
            >
              完整保存
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">自动保存</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">启用自动保存</span>
            <span className="settings-row-desc">定期自动保存项目进度</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={autoSaveEnabled}
              onChange={() => setAutoSave(!autoSaveEnabled)}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        {autoSaveEnabled && (
          <div className="settings-row settings-row-nested">
            <div className="settings-row-info">
              <span className="settings-row-label">保存间隔</span>
            </div>
            <select
              className="form-select"
              value={autoSaveInterval}
              onChange={(e) => setAutoSave(true, parseInt(e.target.value))}
            >
              <option value={1}>1 分钟</option>
              <option value={3}>3 分钟</option>
              <option value={5}>5 分钟</option>
              <option value={10}>10 分钟</option>
            </select>
          </div>
        )}
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">导出设置</h4>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">默认格式</span>
          </div>
          <select
            className="form-select"
            value={exportConfig.format}
            onChange={(e) => updateExportConfig({ format: e.target.value as any })}
          >
            <option value="svg">SVG 矢量图</option>
            <option value="png">PNG 位图</option>
            <option value="dxf">DXF CAD格式</option>
            <option value="json">JSON 数据</option>
            <option value="cad">CAD 原生格式</option>
          </select>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">导出缩放</span>
            <span className="settings-row-desc">输出文件的缩放比例</span>
          </div>
          <select
            className="form-select"
            value={exportConfig.scale}
            onChange={(e) => updateExportConfig({ scale: parseFloat(e.target.value) })}
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">背景颜色</span>
          </div>
          <div className="color-setting-row">
            <input
              type="color"
              value={exportConfig.backgroundColor}
              onChange={(e) => updateExportConfig({ backgroundColor: e.target.value })}
              className="color-picker-small"
            />
            <span className="color-hex-small">{exportConfig.backgroundColor}</span>
          </div>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">透明背景</span>
            <span className="settings-row-desc">导出时使用透明背景</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={exportConfig.transparent}
              onChange={() => updateExportConfig({ transparent: !exportConfig.transparent })}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">包含图层信息</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={exportConfig.includeLayers}
              onChange={() => updateExportConfig({ includeLayers: !exportConfig.includeLayers })}
            />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">包含元数据</span>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={exportConfig.includeMetadata}
              onChange={() => updateExportConfig({ includeMetadata: !exportConfig.includeMetadata })}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="settings-section-title">存储管理</h4>
        <div className="storage-usage-bar">
          <div className="storage-label">本地存储使用</div>
          <div className="storage-bar-container">
            <div
              className={`storage-bar-fill ${storage.percentage > 80 ? 'warning' : storage.percentage > 95 ? 'danger' : ''}`}
              style={{ width: `${storage.percentage}%` }}
            />
          </div>
          <div className="storage-info">
            <span>{(storage.used / 1024 / 1024).toFixed(1)} MB / {(storage.limit / 1024 / 1024).toFixed(0)} MB</span>
            <span className="storage-percentage">{storage.percentage.toFixed(0)}%</span>
          </div>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">最大版本数</span>
            <span className="settings-row-desc">保留的历史版本上限</span>
          </div>
          <span className="form-value">{maxVersions}</span>
        </div>
        <div className="settings-row">
          <div className="settings-row-info">
            <span className="settings-row-label">最大恢复记录数</span>
            <span className="settings-row-desc">保留的操作记录上限</span>
          </div>
          <span className="form-value">{maxRecoveryRecords}</span>
        </div>
      </div>

      <div className="settings-actions">
        <button className="recovery-btn primary" onClick={handleSave}>保存设置</button>
      </div>
    </div>
  )
}

export function RecoveryPanel({ onClose }: RecoveryPanelProps) {
  const [activeTab, setActiveTab] = useState<RecoveryTab>('versions')
  const [showDiff, setShowDiff] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const ignoreFirstRef = useRef(true)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ignoreFirstRef.current) {
        ignoreFirstRef.current = false
        return
      }
      
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement
        if (target.closest('.topbar-btn') || target.closest('.user-trigger')) {
          return
        }
        onClose?.()
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [onClose])

  const tabs = [
    { key: 'versions' as RecoveryTab, label: '历史版本', icon: '📋' },
    { key: 'history' as RecoveryTab, label: '操作记录', icon: '🔄' },
    { key: 'settings' as RecoveryTab, label: '保存设置', icon: '⚙' },
  ]

  const renderTab = () => {
    switch (activeTab) {
      case 'versions': return <VersionsTab />
      case 'history': return <HistoryTab />
      case 'settings': return <SettingsTab />
      default: return <VersionsTab />
    }
  }

  return (
    <div className="recovery-overlay" ref={panelRef}>
      <div className="recovery-panel">
        <div className="recovery-panel-header">
          <h3 className="recovery-panel-title">找回设置</h3>
          <button
            className="recovery-panel-diff-btn"
            onClick={() => setShowDiff(true)}
            title="版本对比"
          >
            版本对比
          </button>
          <button className="recovery-panel-close" onClick={onClose}>×</button>
        </div>

        <div className="recovery-panel-body">
          <div className="recovery-sidebar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`recovery-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="recovery-content">
            {renderTab()}
          </div>
        </div>
      </div>

      {showDiff && (
        <VersionDiffPanel onClose={() => setShowDiff(false)} />
      )}

      <style>{`
        .recovery-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFade 0.2s ease;
        }

        @keyframes overlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .recovery-panel {
          width: 680px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: panelSlide 0.2s ease;
        }

        @keyframes panelSlide {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .recovery-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          flex-shrink: 0;
          gap: ${theme.spacing.sm};
        }

        .recovery-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .recovery-panel-diff-btn {
          background: #6366f1;
          color: ${theme.colors.bgPrimary};
          border: none;
          padding: 6px 12px;
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background ${theme.transitions.fast};
        }

        .recovery-panel-diff-btn:hover {
          background: #4f46e5;
        }

        .recovery-panel-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
        }

        .recovery-panel-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .recovery-panel-body {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .recovery-sidebar {
          width: 140px;
          background: ${theme.colors.bgTertiary};
          border-right: 1px solid ${theme.colors.border};
          padding: ${theme.spacing.sm} 0;
          flex-shrink: 0;
        }

        .recovery-tab-btn {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          width: 100%;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .recovery-tab-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .recovery-tab-btn.active {
          background: ${theme.colors.accentSubtle};
          color: ${theme.colors.accent};
          border-right: 2px solid ${theme.colors.accent};
        }

        .tab-icon {
          width: 16px;
          text-align: center;
          font-size: 12px;
        }

        .tab-label {
          flex: 1;
        }

        .recovery-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg};
        }

        .recovery-tab-content {
          max-width: 460px;
        }

        .recovery-message {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          margin-bottom: ${theme.spacing.md};
        }

        .recovery-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: ${theme.colors.success};
        }

        .recovery-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: ${theme.colors.error};
        }

        .versions-header, .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.md};
        }

        .versions-count, .history-count {
          font-size: 12px;
          color: ${theme.colors.textMuted};
        }

        .recovery-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
        }

        .recovery-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .recovery-btn.primary {
          background: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          font-weight: 600;
        }

        .recovery-btn.primary:hover {
          background: ${theme.colors.accentHover};
        }

        .recovery-btn.danger {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.3);
          color: ${theme.colors.error};
        }

        .recovery-btn.danger:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .recovery-btn.secondary {
          background: ${theme.colors.bgTertiary};
        }

        .recovery-btn.small {
          padding: 3px ${theme.spacing.sm};
          font-size: 11px;
        }

        .create-version-form {
          display: flex;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.md};
          align-items: center;
        }

        .create-version-form .form-input {
          flex: 1;
        }

        .create-version-actions {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .versions-list, .history-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.md};
        }

        .version-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border: 1px solid transparent;
        }

        .version-item:hover {
          background: ${theme.colors.bgHover};
        }

        .version-item.selected {
          border-color: ${theme.colors.accent};
          background: ${theme.colors.accentSubtle};
        }

        .version-item.auto-save {
          opacity: 0.7;
        }

        .version-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
        }

        .version-header-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .version-number {
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .version-label {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .version-badge {
          font-size: 9px;
          padding: 1px 6px;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          color: ${theme.colors.textMuted};
        }

        .version-time {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .version-size {
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          color: ${theme.colors.textDisabled};
        }

        .version-actions {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .version-preview {
          margin-top: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .preview-title {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          margin-bottom: ${theme.spacing.xs};
        }

        .preview-content {
          font-size: 10px;
          color: ${theme.colors.textSecondary};
          background: ${theme.colors.bgPrimary};
          padding: ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          overflow: auto;
          max-height: 150px;
          white-space: pre-wrap;
          word-break: break-all;
        }

        .confirm-dialog {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
        }

        .confirm-content {
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          padding: ${theme.spacing.lg};
          box-shadow: ${theme.shadows.lg};
          max-width: 360px;
          width: 90%;
        }

        .confirm-text {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.md};
          line-height: 1.5;
        }

        .confirm-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
        }

        .history-filter {
          display: flex;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.md};
          flex-wrap: wrap;
        }

        .filter-chip {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.full};
          color: ${theme.colors.textMuted};
          font-size: 11px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .filter-chip:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .filter-chip.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }

        .history-item {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
          transition: background ${theme.transitions.fast};
        }

        .history-item.recovered {
          opacity: 0.6;
        }

        .history-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.xs};
        }

        .history-type-badge {
          font-size: 10px;
          padding: 1px 8px;
          border-radius: ${theme.borderRadius.full};
          font-weight: 500;
        }

        .history-time {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .history-description {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin: 0 0 ${theme.spacing.xs} 0;
          line-height: 1.4;
        }

        .history-actions {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .history-status {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .history-status.recovered-status {
          color: ${theme.colors.success};
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xl} 0;
          color: ${theme.colors.textMuted};
        }

        .empty-icon {
          font-size: 32px;
          opacity: 0.5;
        }

        .empty-text {
          font-size: 13px;
          color: ${theme.colors.textSecondary};
        }

        .empty-desc {
          font-size: 11px;
          color: ${theme.colors.textDisabled};
        }

        .settings-section {
          margin-bottom: ${theme.spacing.lg};
        }

        .settings-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.sm};
        }

        .settings-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} 0;
        }

        .settings-row-nested {
          padding-left: ${theme.spacing.lg};
        }

        .settings-row-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
          min-width: 0;
        }

        .settings-row-label {
          font-size: 12px;
          color: ${theme.colors.textPrimary};
        }

        .settings-row-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .form-value {
          font-size: 12px;
          color: ${theme.colors.textPrimary};
        }

        .form-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          outline: none;
          cursor: pointer;
        }

        .form-select:focus {
          border-color: ${theme.colors.accent};
        }

        .form-input {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          outline: none;
        }

        .form-input:focus {
          border-color: ${theme.colors.accent};
        }

        .toggle-switch {
          position: relative;
          width: 40px;
          height: 22px;
          flex-shrink: 0;
          margin-left: ${theme.spacing.sm};
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          transition: ${theme.transitions.fast};
        }

        .toggle-slider::before {
          content: '';
          position: absolute;
          height: 16px;
          width: 16px;
          left: 3px;
          bottom: 3px;
          background: ${theme.colors.textMuted};
          border-radius: 50%;
          transition: ${theme.transitions.fast};
        }

        .toggle-switch input:checked + .toggle-slider {
          background: ${theme.colors.accent};
        }

        .toggle-switch input:checked + .toggle-slider::before {
          transform: translateX(18px);
          background: ${theme.colors.bgPrimary};
        }

        .settings-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: ${theme.spacing.lg};
          padding-top: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .save-mode-toggle {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .save-mode-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .save-mode-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .save-mode-btn.active {
          background: ${theme.colors.accentSubtle};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
          font-weight: 600;
        }

        .color-setting-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .color-picker-small {
          width: 28px;
          height: 24px;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
          background: transparent;
          padding: 0;
        }

        .color-picker-small::-webkit-color-swatch-wrapper {
          padding: 2px;
        }

        .color-picker-small::-webkit-color-swatch {
          border: none;
          border-radius: 2px;
        }

        .color-hex-small {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .storage-usage-bar {
          margin-bottom: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
          border: 1px solid ${theme.colors.border};
        }

        .storage-label {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          margin-bottom: ${theme.spacing.sm};
        }

        .storage-bar-container {
          width: 100%;
          height: 8px;
          background: ${theme.colors.bgSecondary};
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: ${theme.spacing.xs};
        }

        .storage-bar-fill {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .storage-bar-fill.warning {
          background: ${theme.colors.warning};
        }

        .storage-bar-fill.danger {
          background: ${theme.colors.error};
        }

        .storage-info {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .storage-percentage {
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .recovery-panel {
            width: 100vw;
            max-height: 100vh;
            border-radius: 0;
          }

          .recovery-panel-body {
            flex-direction: column;
          }

          .recovery-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid ${theme.colors.border};
            display: flex;
            overflow-x: auto;
            padding: 0;
          }

          .recovery-tab-btn {
            flex-shrink: 0;
            border-right: none;
            border-bottom: 2px solid transparent;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
          }

          .recovery-tab-btn.active {
            border-right: none;
            border-bottom-color: ${theme.colors.accent};
          }
        }
      `}</style>
    </div>
  )
}
