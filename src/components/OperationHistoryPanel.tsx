import { useState, useCallback, useEffect, useRef } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useFileStore } from '../store/fileStore'
import { track } from '../utils/analytics'
import { theme } from '../theme'

interface OperationRecord {
  id: string
  timestamp: string
  type: string
  description: string
  shapeCount: number
}

const OP_STORAGE_KEY = 'cad-operation-history'
const MAX_OPERATIONS = 200

function loadOperations(): OperationRecord[] {
  try {
    const data = localStorage.getItem(OP_STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveOperations(ops: OperationRecord[]) {
  localStorage.setItem(OP_STORAGE_KEY, JSON.stringify(ops))
}

function addOperationLiteral(type: string, description: string, shapeCount: number) {
  const ops = loadOperations()
  const record: OperationRecord = {
    id: `op_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    type,
    description,
    shapeCount,
  }
  ops.unshift(record)
  if (ops.length > MAX_OPERATIONS) ops.length = MAX_OPERATIONS
  saveOperations(ops)
}

export { addOperationLiteral }

function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

const OPERATION_LABELS: Record<string, { label: string; color: string }> = {
  draw: { label: '绘制', color: '#22c55e' },
  delete: { label: '删除', color: '#ef4444' },
  modify: { label: '修改', color: '#f59e0b' },
  undo: { label: '撤销', color: '#9896a8' },
  redo: { label: '重做', color: '#6366f1' },
  save: { label: '保存', color: '#06b6d4' },
  load: { label: '加载', color: '#06b6d4' },
  import: { label: '导入', color: '#06b6d4' },
  export: { label: '导出', color: '#06b6d4' },
  duplicate: { label: '复制', color: '#8b5cf6' },
  move: { label: '移动', color: '#f59e0b' },
  rotate: { label: '旋转', color: '#f59e0b' },
  scale: { label: '缩放', color: '#f59e0b' },
  mirror: { label: '镜像', color: '#f59e0b' },
  offset: { label: '偏移', color: '#f59e0b' },
  trim: { label: '修剪', color: '#f59e0b' },
  array: { label: '阵列', color: '#8b5cf6' },
  ai: { label: 'AI生成', color: '#a855f7' },
  template: { label: '模板', color: '#6366f1' },
  layer: { label: '图层', color: '#06b6d4' },
  clear: { label: '清空', color: '#ef4444' },
}

interface PerformanceMetrics {
  fps: number
  frameTime: number
  shapeCount: number
  memoryUsageMB: number
  renderCount: number
  lastRenderTime: number
}

function estimateMemoryUsage(): number {
  try {
    if ('memory' in performance) {
      return (performance as any).memory.usedJSHeapSize / 1024 / 1024
    }
  } catch {}
  const total = JSON.stringify(localStorage).length
  return total / 1024 / 1024
}

interface HistoryPanelProps {
  onClose?: () => void
}

export function OperationHistoryPanel({ onClose }: HistoryPanelProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'performance'>('history')
  const [operations, setOperations] = useState<OperationRecord[]>(loadOperations)
  const [filterType, setFilterType] = useState<string>('all')
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    frameTime: 16.7,
    shapeCount: 0,
    memoryUsageMB: 0,
    renderCount: 0,
    lastRenderTime: 0,
  })
  const fpsFrameCount = useRef(0)
  const fpsLastTime = useRef(performance.now())
  const renderStartTime = useRef(0)
  const rafId = useRef<number>(0)

  const { shapes } = useCanvasStore()
  const { versions, recoveryRecords } = useFileStore()

  useEffect(() => {
    const interval = setInterval(() => {
      setOperations(loadOperations())
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const measureFPS = () => {
      fpsFrameCount.current++
      const now = performance.now()
      const elapsed = now - fpsLastTime.current

      if (elapsed >= 1000) {
        const fps = Math.round((fpsFrameCount.current * 1000) / elapsed)
        const frameTime = elapsed / fpsFrameCount.current
        fpsFrameCount.current = 0
        fpsLastTime.current = now

        setMetrics((prev) => ({
          ...prev,
          fps,
          frameTime: Math.round(frameTime * 100) / 100,
          shapeCount: shapes.length,
          memoryUsageMB: Math.round(estimateMemoryUsage() * 100) / 100,
          renderCount: prev.renderCount + 1,
          lastRenderTime: prev.lastRenderTime,
        }))
      }
      rafId.current = requestAnimationFrame(measureFPS)
    }

    rafId.current = requestAnimationFrame(measureFPS)
    return () => cancelAnimationFrame(rafId.current)
  }, [shapes.length])

  const handleClearHistory = useCallback(() => {
    saveOperations([])
    setOperations([])
    track('operation_history_clear')
  }, [])

  const allTypes = ['all', ...Array.from(new Set(operations.map((o) => o.type)))]

  const filteredOps = filterType === 'all'
    ? operations
    : operations.filter((o) => o.type === filterType)

  const fpfColor = metrics.fps >= 50 ? theme.colors.success : metrics.fps >= 30 ? theme.colors.warning : theme.colors.error
  const shapeColor = metrics.shapeCount > 200 ? theme.colors.warning : theme.colors.success
  const memColor = metrics.memoryUsageMB > 50 ? theme.colors.error : metrics.memoryUsageMB > 30 ? theme.colors.warning : theme.colors.success

  return (
    <div className="history-panel-wrapper">
      <div className="history-panel">
        <div className="history-panel-header">
          <h3>操作面板</h3>
          <button className="history-panel-close" onClick={onClose}>×</button>
        </div>

        <div className="history-panel-tabs">
          <button
            className={`history-tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            操作历史
            <span className="tab-count">{operations.length}</span>
          </button>
          <button
            className={`history-tab ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            性能监控
          </button>
        </div>

        {activeTab === 'history' && (
          <>
            <div className="history-filters">
              {allTypes.slice(0, 8).map((type) => (
                <button
                  key={type}
                  className={`history-filter-btn ${filterType === type ? 'active' : ''}`}
                  onClick={() => setFilterType(type)}
                >
                  {type === 'all' ? '全部' : OPERATION_LABELS[type]?.label || type}
                </button>
              ))}
            </div>

            <div className="history-toolbar">
              <span className="history-count-text">共 {operations.length} 条</span>
              <button className="history-btn-clear" onClick={handleClearHistory}>
                清空
              </button>
            </div>

            <div className="history-list">
              {filteredOps.length === 0 ? (
                <div className="history-empty">暂无操作记录</div>
              ) : (
                filteredOps.map((op) => {
                  const meta = OPERATION_LABELS[op.type] || { label: op.type, color: '#9896a8' }
                  return (
                    <div key={op.id} className="history-item">
                      <div className="history-item-dot" style={{ background: meta.color }} />
                      <div className="history-item-body">
                        <div className="history-item-header">
                          <span className="history-item-type">{meta.label}</span>
                          <span className="history-item-time">{formatTime(op.timestamp)}</span>
                        </div>
                        <span className="history-item-desc">{op.description}</span>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            <div className="history-stats-bar">
              <div className="history-stat">
                <span className="stat-value">{versions.length}</span>
                <span className="stat-label">版本</span>
              </div>
              <div className="history-stat">
                <span className="stat-value">{recoveryRecords.length}</span>
                <span className="stat-label">恢复点</span>
              </div>
              <div className="history-stat">
                <span className="stat-value">{shapes.length}</span>
                <span className="stat-label">图形</span>
              </div>
            </div>
          </>
        )}

        {activeTab === 'performance' && (
          <div className="perf-content">
            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">FPS</span>
                <span className="perf-value" style={{ color: fpfColor }}>
                  {metrics.fps}
                </span>
              </div>
              <div className="perf-bar-wrapper">
                <div
                  className="perf-bar"
                  style={{
                    width: `${Math.min(100, (metrics.fps / 60) * 100)}%`,
                    background: fpfColor,
                  }}
                />
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">帧耗时</span>
                <span className="perf-value">{metrics.frameTime} ms</span>
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">图形数量</span>
                <span className="perf-value">{metrics.shapeCount}</span>
              </div>
              <div className="perf-bar-wrapper">
                <div
                  className="perf-bar"
                  style={{
                    width: `${Math.min(100, (metrics.shapeCount / 500) * 100)}%`,
                    background: shapeColor,
                  }}
                />
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">内存占用</span>
                <span className="perf-value">
                  {metrics.memoryUsageMB > 50
                    ? `${metrics.memoryUsageMB.toFixed(0)} MB`
                    : `${metrics.memoryUsageMB > 0 ? metrics.memoryUsageMB.toFixed(1) : '<0.1'} MB`}
                </span>
              </div>
              <div className="perf-bar-wrapper">
                <div
                  className="perf-bar"
                  style={{
                    width: `${Math.min(100, (metrics.memoryUsageMB / 100) * 100)}%`,
                    background: memColor,
                  }}
                />
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">渲染次数</span>
                <span className="perf-value">{metrics.renderCount}</span>
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">版本数</span>
                <span className="perf-value">{versions.length}</span>
              </div>
            </div>

            <div className="perf-card">
              <div className="perf-metric">
                <span className="perf-label">恢复记录</span>
                <span className="perf-value">{recoveryRecords.length}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .history-panel-wrapper {
          position: fixed;
          right: 0;
          top: 48px;
          bottom: 32px;
          z-index: 100;
        }

        .history-panel {
          width: 320px;
          height: 100%;
          background: ${theme.colors.bgTertiary};
          border-left: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          box-shadow: ${theme.shadows.lg};
        }

        .history-panel-header {
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .history-panel-header h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .history-panel-close {
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          font-size: 20px;
          cursor: pointer;
          padding: 0 ${theme.spacing.xs};
          line-height: 1;
        }

        .history-panel-close:hover {
          color: ${theme.colors.textPrimary};
        }

        .history-panel-tabs {
          display: flex;
          border-bottom: 1px solid ${theme.colors.border};
        }

        .history-tab {
          flex: 1;
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          padding: 10px ${theme.spacing.md};
          font-size: 13px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all ${theme.transitions.fast};
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .history-tab:hover {
          color: ${theme.colors.textPrimary};
        }

        .history-tab.active {
          color: ${theme.colors.textPrimary};
          border-bottom-color: ${theme.colors.accent};
        }

        .tab-count {
          background: ${theme.colors.bgActive};
          color: ${theme.colors.textSecondary};
          font-size: 10px;
          padding: 1px 6px;
          border-radius: ${theme.borderRadius.full};
        }

        .history-filters {
          display: flex;
          flex-wrap: wrap;
          padding: ${theme.spacing.sm};
          gap: ${theme.spacing.xs};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .history-filter-btn {
          background: ${theme.colors.border};
          border: none;
          color: ${theme.colors.textSecondary};
          padding: 4px ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          font-size: 11px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .history-filter-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .history-filter-btn.active {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
        }

        .history-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .history-count-text {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .history-btn-clear {
          background: none;
          border: none;
          color: ${theme.colors.error};
          font-size: 11px;
          cursor: pointer;
        }

        .history-btn-clear:hover {
          text-decoration: underline;
        }

        .history-list {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.sm};
        }

        .history-empty {
          text-align: center;
          padding: 40px ${theme.spacing.lg};
          color: ${theme.colors.textSecondary};
          font-size: 13px;
        }

        .history-item {
          display: flex;
          gap: 10px;
          padding: ${theme.spacing.sm} 0;
          border-bottom: 1px solid ${theme.colors.border};
        }

        .history-item:last-child {
          border-bottom: none;
        }

        .history-item-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .history-item-body {
          flex: 1;
          min-width: 0;
        }

        .history-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2px;
        }

        .history-item-type {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .history-item-time {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.mono};
        }

        .history-item-desc {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .history-stats-bar {
          display: flex;
          border-top: 1px solid ${theme.colors.border};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          gap: ${theme.spacing.sm};
        }

        .history-stat {
          flex: 1;
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 16px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .stat-label {
          display: block;
          font-size: 10px;
          color: ${theme.colors.textSecondary};
          margin-top: 2px;
        }

        .perf-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.md};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .perf-card {
          background: ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          padding: ${theme.spacing.md};
        }

        .perf-metric {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.sm};
        }

        .perf-label {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
        }

        .perf-value {
          font-size: 18px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
        }

        .perf-bar-wrapper {
          height: 4px;
          background: ${theme.colors.bgPrimary};
          border-radius: 2px;
          overflow: hidden;
        }

        .perf-bar {
          height: 100%;
          border-radius: 2px;
          transition: width ${theme.transitions.normal};
        }
      `}</style>
    </div>
  )
}