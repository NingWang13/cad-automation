import { useState, useCallback } from 'react'
import { useFileManagerStore } from '../store/fileManagerStore'
import { useFileStore } from '../store/fileStore'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'
import { showSuccess, showError } from './Toast'

interface CrashRecoveryProps {
  onDismiss: () => void
}

export function CrashRecovery({ onDismiss }: CrashRecoveryProps) {
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null)
  const [showLogs, setShowLogs] = useState(false)

  const {
    lastCrashSnapshot,
    hasCrashRecovery,
    crashLogs,
    markCrashRecovered,
    clearCrashLogs,
    saveBackup,
    backups,
    restoreBackup,
    deleteBackup,
    autoSaveDraftEnabled,
    setAutoSaveDraft,
  } = useFileManagerStore()

  const { restoreFromSnapshot } = useCanvasStore.getState()

  const handleRecover = useCallback(() => {
    if (!lastCrashSnapshot) {
      showError('没有可恢复的数据')
      return
    }

    try {
      const result = restoreFromSnapshot(lastCrashSnapshot)
      if (result.success) {
        if (selectedLogId) {
          markCrashRecovered(selectedLogId)
        }
        showSuccess('已恢复至崩溃前的工作状态')
        onDismiss()
      } else {
        showError(`恢复失败: ${result.message}`)
      }
    } catch (error) {
      showError('恢复过程中发生错误')
    }
  }, [lastCrashSnapshot, selectedLogId, markCrashRecovered, onDismiss])

  const handleDiscard = useCallback(() => {
    clearCrashLogs()
    onDismiss()
  }, [clearCrashLogs, onDismiss])

  const handleCreateBackup = useCallback(() => {
    const snapshot = useCanvasStore.getState().getSnapshot()
    const name = `备份-${new Date().toLocaleString('zh-CN')}`
    saveBackup(name, snapshot, 'manual')
    showSuccess('手动备份已创建')
  }, [saveBackup])

  const handleRestoreBackup = useCallback((backupId: string) => {
    const snapshot = restoreBackup(backupId)
    if (snapshot) {
      const result = restoreFromSnapshot(snapshot)
      if (result.success) {
        showSuccess('已从备份恢复')
      } else {
        showError(`恢复失败: ${result.message}`)
      }
    }
  }, [restoreBackup])

  const handleDeleteBackup = useCallback((backupId: string) => {
    deleteBackup(backupId)
    showSuccess('备份已删除')
  }, [deleteBackup])

  if (!hasCrashRecovery && crashLogs.length === 0 && backups.length === 0) {
    return null
  }

  return (
    <div className="crash-recovery-overlay" onClick={(e) => e.target === e.currentTarget && onDismiss()}>
      <div className="crash-recovery-modal">
        <div className="crash-recovery-header">
          <div className="header-icon">
            {hasCrashRecovery ? '⚠️' : '💾'}
          </div>
          <div className="header-text">
            <h3>{hasCrashRecovery ? '检测到异常退出' : '备份与恢复'}</h3>
            <p className="header-desc">
              {hasCrashRecovery
                ? '上次使用时程序意外退出，您可以选择恢复或放弃更改'
                : '管理您的自动保存草稿和手动备份'}
            </p>
          </div>
          <button className="crash-recovery-close" onClick={onDismiss}>×</button>
        </div>

        {hasCrashRecovery && (
          <div className="crash-recovery-action">
            <div className="recovery-card">
              <div className="recovery-card-icon">🔄</div>
              <div className="recovery-card-info">
                <span className="recovery-card-title">恢复最近的工作状态</span>
                <span className="recovery-card-time">
                  {crashLogs[0]?.timestamp ? new Date(crashLogs[0].timestamp).toLocaleString('zh-CN') : '未知时间'}
                </span>
              </div>
              <button className="recovery-btn primary" onClick={handleRecover}>
                恢复
              </button>
            </div>

            <div className="recovery-divider">
              <span>或</span>
            </div>

            <button className="recovery-btn discard" onClick={handleDiscard}>
              放弃更改，继续工作
            </button>
          </div>
        )}

        <div className="crash-recovery-sections">
          <div className="recovery-section">
            <div className="section-header">
              <h4>崩溃日志</h4>
              <button className="section-action" onClick={() => setShowLogs(!showLogs)}>
                {showLogs ? '收起' : `展开 (${crashLogs.length})`}
              </button>
            </div>

            {showLogs && (
              <div className="crash-logs-list">
                {crashLogs.length === 0 ? (
                  <div className="empty-logs">暂无崩溃记录</div>
                ) : (
                  crashLogs.map((log) => (
                    <div
                      key={log.id}
                      className={`crash-log-item ${log.recovered ? 'recovered' : ''}`}
                      onClick={() => setSelectedLogId(log.id === selectedLogId ? null : log.id)}
                    >
                      <div className="log-item-info">
                        <span className="log-item-time">
                          {new Date(log.timestamp).toLocaleString('zh-CN')}
                        </span>
                        <span className="log-item-error">{log.error}</span>
                      </div>
                      <div className="log-item-status">
                        {log.recovered ? (
                          <span className="log-status recovered">已恢复</span>
                        ) : (
                          <span className="log-status pending">待恢复</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="recovery-section">
            <div className="section-header">
              <h4>备份列表</h4>
              <button className="section-action primary" onClick={handleCreateBackup}>
                + 新建备份
              </button>
            </div>

            <div className="backups-list">
              {backups.length === 0 ? (
                <div className="empty-backups">暂无备份</div>
              ) : (
                backups.map((backup) => (
                  <div key={backup.id} className="backup-item">
                    <div className="backup-item-info">
                      <span className="backup-item-name">{backup.name}</span>
                      <span className="backup-item-meta">
                        {new Date(backup.createdAt).toLocaleString('zh-CN')} · {(backup.size / 1024).toFixed(1)} KB
                        <span className={`backup-type ${backup.type}`}>{backup.type === 'manual' ? '手动' : '自动'}</span>
                      </span>
                    </div>
                    <div className="backup-item-actions">
                      <button className="backup-action-btn" onClick={() => handleRestoreBackup(backup.id)}>
                        恢复
                      </button>
                      <button className="backup-action-btn danger" onClick={() => handleDeleteBackup(backup.id)}>
                        删除
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="recovery-section">
            <div className="section-header">
              <h4>自动保存设置</h4>
            </div>
            <div className="autosave-settings">
              <label className="autosave-toggle">
                <input
                  type="checkbox"
                  checked={autoSaveDraftEnabled}
                  onChange={(e) => setAutoSaveDraft(e.target.checked)}
                />
                <span className="autosave-toggle-label">启用自动保存草稿</span>
              </label>
              {autoSaveDraftEnabled && (
                <div className="autosave-interval">
                  <span>保存间隔</span>
                  <select
                    className="autosave-select"
                    value={useFileManagerStore.getState().autoSaveDraftInterval}
                    onChange={(e) => setAutoSaveDraft(true, parseInt(e.target.value))}
                  >
                    <option value={30}>30 秒</option>
                    <option value={60}>1 分钟</option>
                    <option value={180}>3 分钟</option>
                    <option value={300}>5 分钟</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .crash-recovery-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .crash-recovery-modal {
          width: 560px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          z-index: 10001;
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .crash-recovery-header {
          display: flex;
          align-items: flex-start;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.xl} ${theme.spacing.xl} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .header-icon {
          font-size: 28px;
          line-height: 1;
        }

        .header-text {
          flex: 1;
        }

        .header-text h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0 0 4px 0;
        }

        .header-desc {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          margin: 0;
          line-height: 1.5;
        }

        .crash-recovery-close {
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

        .crash-recovery-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .crash-recovery-action {
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
        }

        .recovery-card {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
        }

        .recovery-card-icon {
          font-size: 24px;
        }

        .recovery-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .recovery-card-title {
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .recovery-card-time {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .recovery-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.lg};
          border-radius: ${theme.borderRadius.sm};
          font-size: 13px;
          cursor: pointer;
          border: 1px solid ${theme.colors.border};
          font-weight: 500;
        }

        .recovery-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .recovery-btn.discard {
          background: transparent;
          color: ${theme.colors.textMuted};
        }

        .recovery-btn.discard:hover {
          color: ${theme.colors.textSecondary};
          background: ${theme.colors.bgHover};
        }

        .recovery-divider {
          text-align: center;
          position: relative;
          margin: ${theme.spacing.sm} 0;
        }

        .recovery-divider::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 1px;
          background: ${theme.colors.border};
        }

        .recovery-divider span {
          position: relative;
          background: ${theme.colors.bgSecondary};
          padding: 0 ${theme.spacing.sm};
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .crash-recovery-sections {
          flex: 1;
          overflow-y: auto;
          padding: 0 ${theme.spacing.xl} ${theme.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.lg};
        }

        .recovery-section {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .section-header h4 {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin: 0;
        }

        .section-action {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .section-action.primary {
          color: ${theme.colors.accent};
        }

        .crash-logs-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          max-height: 160px;
          overflow-y: auto;
        }

        .empty-logs, .empty-backups {
          padding: ${theme.spacing.md};
          text-align: center;
          font-size: 12px;
          color: ${theme.colors.textMuted};
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .crash-log-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
        }

        .crash-log-item.recovered {
          opacity: 0.6;
        }

        .log-item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .log-item-time {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .log-item-error {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .log-status {
          font-size: 10px;
          padding: 2px 8px;
          border-radius: ${theme.borderRadius.full};
          font-weight: 500;
        }

        .log-status.recovered {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .log-status.pending {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }

        .backups-list {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
          max-height: 200px;
          overflow-y: auto;
        }

        .backup-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
        }

        .backup-item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .backup-item-name {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .backup-item-meta {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .backup-type {
          font-size: 10px;
          padding: 1px 6px;
          border-radius: ${theme.borderRadius.full};
          font-weight: 500;
        }

        .backup-type.manual {
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
        }

        .backup-type.auto {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .backup-item-actions {
          display: flex;
          gap: ${theme.spacing.xs};
        }

        .backup-action-btn {
          padding: 2px 10px;
          font-size: 11px;
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textSecondary};
          border-radius: ${theme.borderRadius.sm};
          cursor: pointer;
        }

        .backup-action-btn:hover {
          background: ${theme.colors.bgHover};
        }

        .backup-action-btn.danger {
          color: ${theme.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .autosave-settings {
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .autosave-toggle {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          cursor: pointer;
        }

        .autosave-toggle input {
          accent-color: ${theme.colors.accent};
        }

        .autosave-toggle-label {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .autosave-interval {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-left: ${theme.spacing.lg};
        }

        .autosave-interval span {
          font-size: 12px;
          color: ${theme.colors.textMuted};
        }

        .autosave-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          background: ${theme.colors.bgSecondary};
          color: ${theme.colors.textPrimary};
          font-size: 12px;
        }
      `}</style>
    </div>
  )
}
