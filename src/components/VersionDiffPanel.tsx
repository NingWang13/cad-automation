import { useState, useCallback, useEffect, useMemo } from 'react'
import { useFileStore, FileVersion } from '../store/fileStore'
import { useCanvasStore } from '../store/canvasStore'
import { CADShape } from '../types/canvas'
import { track } from '../utils/analytics'
import { theme } from '../theme'
import { showSuccess, showError } from './Toast'

interface DiffItem {
  type: 'added' | 'removed' | 'modified'
  shapeId: string
  shape?: CADShape
  oldShape?: CADShape
  changes?: string[]
}

interface VersionDiffPanelProps {
  onClose?: () => void
}

function decompressSnapshot(snapshot: string): string {
  try {
    const parsed = JSON.parse(snapshot)
    return parsed.data || snapshot
  } catch {
    return snapshot
  }
}

function parseShapesFromSnapshot(snapshot: string): CADShape[] {
  try {
    const decompressed = decompressSnapshot(snapshot)
    const data = JSON.parse(decompressed)
    return data.shapes || []
  } catch {
    return []
  }
}

function calculateDiff(oldShapes: CADShape[], newShapes: CADShape[]): DiffItem[] {
  const oldMap = new Map(oldShapes.map((s) => [s.id, s]))
  const newMap = new Map(newShapes.map((s) => [s.id, s]))

  const diff: DiffItem[] = []

  newShapes.forEach((shape) => {
    const oldShape = oldMap.get(shape.id)
    if (!oldShape) {
      diff.push({ type: 'added', shapeId: shape.id, shape })
    } else {
      const changes: string[] = []
      if (shape.type !== oldShape.type) changes.push('类型变更')
      if (JSON.stringify(shape.points) !== JSON.stringify(oldShape.points)) changes.push('位置/尺寸变更')
      if (JSON.stringify(shape.properties) !== JSON.stringify(oldShape.properties)) changes.push('属性变更')
      if (changes.length > 0) {
        diff.push({ type: 'modified', shapeId: shape.id, shape, oldShape, changes })
      }
    }
  })

  oldShapes.forEach((shape) => {
    if (!newMap.has(shape.id)) {
      diff.push({ type: 'removed', shapeId: shape.id, oldShape: shape })
    }
  })

  return diff
}

function formatDateTime(timestamp: string): string {
  return new Date(timestamp).toLocaleString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function VersionDiffPanel({ onClose }: VersionDiffPanelProps) {
  const { versions, currentProject } = useFileStore()
  const { restoreFromSnapshot, getSnapshot } = useCanvasStore()

  const [baseVersion, setBaseVersion] = useState<string | null>(null)
  const [targetVersion, setTargetVersion] = useState<string | null>(null)
  const [diff, setDiff] = useState<DiffItem[]>([])
  const [isComparing, setIsComparing] = useState(false)
  const [highlightMode, setHighlightMode] = useState<'all' | 'added' | 'removed' | 'modified'>('all')

  const sortedVersions = useMemo(() => {
    return [...versions].sort((a, b) => a.version - b.version)
  }, [versions])

  const baseVersionObj = useMemo(() => versions.find((v) => v.id === baseVersion), [versions, baseVersion])
  const targetVersionObj = useMemo(() => versions.find((v) => v.id === targetVersion), [versions, targetVersion])

  const handleCompare = useCallback(() => {
    if (!baseVersion || !targetVersion) {
      showError('请选择两个版本进行对比')
      return
    }

    setIsComparing(true)

    const baseVer = versions.find((v) => v.id === baseVersion)
    const targetVer = versions.find((v) => v.id === targetVersion)

    if (!baseVer || !targetVer) {
      showError('版本不存在')
      setIsComparing(false)
      return
    }

    const baseShapes = parseShapesFromSnapshot(baseVer.snapshot)
    const targetShapes = parseShapesFromSnapshot(targetVer.snapshot)

    const calculatedDiff = calculateDiff(baseShapes, targetShapes)
    setDiff(calculatedDiff)
    setIsComparing(false)

    showSuccess(`发现 ${calculatedDiff.length} 处差异`)
    track('version_compare', {
      baseVersion: baseVer.version,
      targetVersion: targetVer.version,
      diffCount: calculatedDiff.length,
    })
  }, [baseVersion, targetVersion, versions])

  const handleRestoreToTarget = useCallback(() => {
    if (!targetVersionObj) return

    const result = restoreFromSnapshot(targetVersionObj.snapshot)
    if (result.success) {
      showSuccess(`已恢复到 v${targetVersionObj.version}`)
      track('version_restore_from_diff')
      onClose?.()
    } else {
      showError(result.message)
    }
  }, [targetVersionObj, restoreFromSnapshot, onClose])

  const filteredDiff = useMemo(() => {
    if (highlightMode === 'all') return diff
    return diff.filter((d) => d.type === highlightMode)
  }, [diff, highlightMode])

  const diffStats = useMemo(() => {
    return {
      added: diff.filter((d) => d.type === 'added').length,
      removed: diff.filter((d) => d.type === 'removed').length,
      modified: diff.filter((d) => d.type === 'modified').length,
    }
  }, [diff])

  return (
    <div className="version-diff-overlay" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="version-diff-panel">
        <div className="version-diff-header">
          <h3>版本对比</h3>
          <button className="version-diff-close" onClick={onClose}>×</button>
        </div>

        <div className="version-diff-selector">
          <div className="version-select-group">
            <label>基准版本</label>
            <select
              className="version-select"
              value={baseVersion || ''}
              onChange={(e) => setBaseVersion(e.target.value || null)}
            >
              <option value="">选择版本</option>
              {sortedVersions.map((v) => (
                <option key={v.id} value={v.id}>
                  v{v.version} - {formatDateTime(v.timestamp)} {v.label ? `(${v.label})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="version-select-arrow">→</div>

          <div className="version-select-group">
            <label>目标版本</label>
            <select
              className="version-select"
              value={targetVersion || ''}
              onChange={(e) => setTargetVersion(e.target.value || null)}
            >
              <option value="">选择版本</option>
              {sortedVersions.map((v) => (
                <option key={v.id} value={v.id}>
                  v{v.version} - {formatDateTime(v.timestamp)} {v.label ? `(${v.label})` : ''}
                </option>
              ))}
            </select>
          </div>

          <button
            className="version-diff-compare-btn"
            onClick={handleCompare}
            disabled={!baseVersion || !targetVersion || isComparing}
          >
            {isComparing ? '对比中...' : '开始对比'}
          </button>
        </div>

        {diff.length > 0 && (
          <>
            <div className="version-diff-stats">
              <span className="diff-stat added">+{diffStats.added} 新增</span>
              <span className="diff-stat removed">-{diffStats.removed} 删除</span>
              <span className="diff-stat modified">~{diffStats.modified} 修改</span>
            </div>

            <div className="version-diff-filters">
              {(['all', 'added', 'removed', 'modified'] as const).map((mode) => (
                <button
                  key={mode}
                  className={`diff-filter-btn ${highlightMode === mode ? 'active' : ''}`}
                  onClick={() => setHighlightMode(mode)}
                >
                  {mode === 'all' ? '全部' : mode === 'added' ? '新增' : mode === 'removed' ? '删除' : '修改'}
                </button>
              ))}
            </div>

            <div className="version-diff-list">
              {filteredDiff.length === 0 ? (
                <div className="diff-empty">无差异</div>
              ) : (
                filteredDiff.map((item) => (
                  <div key={item.shapeId} className={`diff-item ${item.type}`}>
                    <span className="diff-type-badge">
                      {item.type === 'added' ? '+' : item.type === 'removed' ? '-' : '~'}
                    </span>
                    <div className="diff-item-content">
                      <span className="diff-shape-type">{item.shape?.type || item.oldShape?.type}</span>
                      <span className="diff-shape-id">{item.shapeId.slice(0, 12)}...</span>
                      {item.changes && item.changes.length > 0 && (
                        <span className="diff-changes">{item.changes.join(' · ')}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="version-diff-actions">
              <button className="diff-action-btn secondary" onClick={onClose}>
                取消
              </button>
              <button className="diff-action-btn primary" onClick={handleRestoreToTarget}>
                恢复到目标版本
              </button>
            </div>
          </>
        )}

        <style>{`
          .version-diff-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.6);
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .version-diff-panel {
            width: 600px;
            max-height: 80vh;
            background: ${theme.colors.bgTertiary};
            border-radius: ${theme.borderRadius.lg};
            box-shadow: ${theme.shadows.lg};
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }

          .version-diff-header {
            padding: ${theme.spacing.lg} ${theme.spacing.xl};
            border-bottom: 1px solid ${theme.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .version-diff-header h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            color: ${theme.colors.textPrimary};
          }

          .version-diff-close {
            background: none;
            border: none;
            color: ${theme.colors.textSecondary};
            font-size: 24px;
            cursor: pointer;
            padding: 0 ${theme.spacing.xs};
            line-height: 1;
          }

          .version-diff-close:hover {
            color: ${theme.colors.textPrimary};
          }

          .version-diff-selector {
            padding: ${theme.spacing.lg} ${theme.spacing.xl};
            display: flex;
            align-items: flex-end;
            gap: ${theme.spacing.md};
            border-bottom: 1px solid ${theme.colors.border};
          }

          .version-select-group {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
          }

          .version-select-group label {
            font-size: 12px;
            color: ${theme.colors.textSecondary};
            font-weight: 500;
          }

          .version-select {
            background: ${theme.colors.border};
            border: 1px solid ${theme.colors.bgActive};
            border-radius: ${theme.borderRadius.md};
            padding: 8px ${theme.spacing.md};
            color: ${theme.colors.textPrimary};
            font-size: 13px;
            outline: none;
            cursor: pointer;
          }

          .version-select:focus {
            border-color: #6366f1;
          }

          .version-select-arrow {
            color: #6366f1;
            font-size: 20px;
            padding-bottom: ${theme.spacing.sm};
          }

          .version-diff-compare-btn {
            background: #6366f1;
            color: ${theme.colors.bgPrimary};
            border: none;
            padding: 8px ${theme.spacing.lg};
            border-radius: ${theme.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: background ${theme.transitions.fast};
            white-space: nowrap;
          }

          .version-diff-compare-btn:hover:not(:disabled) {
            background: #4f46e5;
          }

          .version-diff-compare-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .version-diff-stats {
            padding: ${theme.spacing.md} ${theme.spacing.xl};
            display: flex;
            gap: ${theme.spacing.lg};
            border-bottom: 1px solid ${theme.colors.border};
          }

          .diff-stat {
            font-size: 13px;
            font-weight: 500;
          }

          .diff-stat.added {
            color: ${theme.colors.success};
          }

          .diff-stat.removed {
            color: ${theme.colors.error};
          }

          .diff-stat.modified {
            color: ${theme.colors.warning};
          }

          .version-diff-filters {
            display: flex;
            padding: ${theme.spacing.sm} ${theme.spacing.xl};
            gap: ${theme.spacing.xs};
            border-bottom: 1px solid ${theme.colors.border};
          }

          .diff-filter-btn {
            background: ${theme.colors.border};
            border: none;
            color: ${theme.colors.textSecondary};
            padding: 6px ${theme.spacing.md};
            border-radius: ${theme.borderRadius.sm};
            font-size: 12px;
            cursor: pointer;
            transition: all ${theme.transitions.fast};
          }

          .diff-filter-btn:hover {
            background: ${theme.colors.bgActive};
            color: ${theme.colors.textPrimary};
          }

          .diff-filter-btn.active {
            background: #6366f1;
            color: ${theme.colors.bgPrimary};
          }

          .version-diff-list {
            flex: 1;
            overflow-y: auto;
            padding: ${theme.spacing.sm};
          }

          .diff-empty {
            text-align: center;
            padding: 40px;
            color: ${theme.colors.textSecondary};
            font-size: 14px;
          }

          .diff-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px ${theme.spacing.md};
            border-radius: ${theme.borderRadius.md};
            margin-bottom: 4px;
            background: ${theme.colors.border};
          }

          .diff-item.added {
            border-left: 3px solid ${theme.colors.success};
          }

          .diff-item.removed {
            border-left: 3px solid ${theme.colors.error};
          }

          .diff-item.modified {
            border-left: 3px solid ${theme.colors.warning};
          }

          .diff-type-badge {
            width: 24px;
            height: 24px;
            border-radius: ${theme.borderRadius.sm};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: 600;
            flex-shrink: 0;
          }

          .diff-item.added .diff-type-badge {
            background: rgba(34, 197, 94, 0.2);
            color: ${theme.colors.success};
          }

          .diff-item.removed .diff-type-badge {
            background: rgba(239, 68, 68, 0.2);
            color: ${theme.colors.error};
          }

          .diff-item.modified .diff-type-badge {
            background: rgba(245, 158, 11, 0.2);
            color: ${theme.colors.warning};
          }

          .diff-item-content {
            flex: 1;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            font-size: 13px;
          }

          .diff-shape-type {
            color: ${theme.colors.textPrimary};
            font-weight: 500;
            text-transform: capitalize;
          }

          .diff-shape-id {
            color: ${theme.colors.textSecondary};
            font-family: ${theme.fonts.mono};
            font-size: 11px;
          }

          .diff-changes {
            color: ${theme.colors.textSecondary};
            font-size: 11px;
            margin-left: auto;
          }

          .version-diff-actions {
            padding: ${theme.spacing.md} ${theme.spacing.xl};
            border-top: 1px solid ${theme.colors.border};
            display: flex;
            justify-content: flex-end;
            gap: ${theme.spacing.sm};
          }

          .diff-action-btn {
            padding: 8px ${theme.spacing.md};
            border-radius: ${theme.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: all ${theme.transitions.fast};
            border: none;
          }

          .diff-action-btn.secondary {
            background: ${theme.colors.border};
            color: ${theme.colors.textPrimary};
          }

          .diff-action-btn.secondary:hover {
            background: ${theme.colors.bgActive};
          }

          .diff-action-btn.primary {
            background: #6366f1;
            color: ${theme.colors.bgPrimary};
          }

          .diff-action-btn.primary:hover {
            background: #4f46e5;
          }

          @media (max-width: 768px) {
            .version-diff-panel {
              position: fixed;
              left: ${theme.spacing.md};
              right: ${theme.spacing.md};
              top: 50%;
              transform: translateY(-50%);
              max-height: 80vh;
              width: auto;
            }

            .version-diff-compare-btn,
            .diff-action-btn {
              min-height: 44px;
              padding: ${theme.spacing.sm} ${theme.spacing.md};
            }

            .version-select {
              min-height: 44px;
              font-size: 14px;
            }

            .diff-filter-btn {
              min-height: 44px;
              min-width: 44px;
            }

            .diff-item {
              flex-wrap: wrap;
              gap: ${theme.spacing.xs};
            }

            .diff-item-content {
              width: 100%;
              overflow-x: auto;
            }
          }

          @media (max-width: 480px) {
            .version-diff-panel {
              left: ${theme.spacing.sm};
              right: ${theme.spacing.sm};
              max-height: 90vh;
            }

            .version-diff-close {
              min-width: 44px;
              min-height: 44px;
            }
          }
        `}</style>
      </div>
    </div>
  )
}
