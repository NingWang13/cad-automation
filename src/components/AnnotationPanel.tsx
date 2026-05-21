import { useState, useCallback, useEffect, useRef } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { track } from '../utils/analytics'
import { showSuccess, showError } from './Toast'
import { theme } from '../theme'

export interface Annotation {
  id: string
  x: number
  y: number
  content: string
  author: string
  createdAt: string
  status: 'open' | 'resolved' | 'closed'
  replies: AnnotationReply[]
}

export interface AnnotationReply {
  id: string
  content: string
  author: string
  createdAt: string
}

interface AnnotationPanelProps {
  onClose?: () => void
}

const ANNOTATIONS_KEY = 'cad-annotations'

export function loadAnnotations(): Annotation[] {
  try {
    const data = localStorage.getItem(ANNOTATIONS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveAnnotations(annotations: Annotation[]) {
  localStorage.setItem(ANNOTATIONS_KEY, JSON.stringify(annotations))
}

const CURRENT_USER = '当前用户'

export function AnnotationPanel({ onClose }: AnnotationPanelProps) {
  const [annotations, setAnnotations] = useState<Annotation[]>(loadAnnotations)
  const [isAddingMode, setIsAddingMode] = useState(false)
  const [selectedAnnotation, setSelectedAnnotation] = useState<string | null>(null)
  const [replyInput, setReplyInput] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'resolved'>('all')
  const replyInputRef = useRef<HTMLInputElement>(null)

  const { viewport, setViewport } = useCanvasStore()

  useEffect(() => {
    saveAnnotations(annotations)
  }, [annotations])

  useEffect(() => {
    const handleStorageChange = () => {
      setAnnotations(loadAnnotations())
    }
    window.addEventListener('storage', handleStorageChange)
    const interval = setInterval(handleStorageChange, 1000)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (selectedAnnotation && replyInputRef.current) {
      replyInputRef.current.focus()
    }
  }, [selectedAnnotation])

  const handleAddMode = useCallback(() => {
    setIsAddingMode(true)
    window.dispatchEvent(new CustomEvent('cad-annotation-mode', { detail: { enabled: true } }))
    showSuccess('点击画布任意位置添加批注')
    track('annotation_add_mode')
  }, [])

  const handleAddAnnotation = useCallback((x: number, y: number) => {
    const content = prompt('输入批注内容:')
    if (!content || !content.trim()) {
      setIsAddingMode(false)
      return
    }

    const newAnnotation: Annotation = {
      id: `ann_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      x,
      y,
      content: content.trim(),
      author: CURRENT_USER,
      createdAt: new Date().toISOString(),
      status: 'open',
      replies: [],
    }

    setAnnotations((prev) => [...prev, newAnnotation])
    setIsAddingMode(false)
    showSuccess('批注已添加')
    track('annotation_create', { status: 'open' })
  }, [])

  const handleResolve = useCallback((id: string) => {
    setAnnotations((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'resolved' ? 'open' : 'resolved' } : a
      )
    )
    track('annotation_resolve')
  }, [])

  const handleClose = useCallback((id: string) => {
    setAnnotations((prev) => prev.filter((a) => a.id !== id))
    if (selectedAnnotation === id) setSelectedAnnotation(null)
    showSuccess('批注已删除')
    track('annotation_delete')
  }, [selectedAnnotation])

  const handleAddReply = useCallback(() => {
    if (!selectedAnnotation || !replyInput.trim()) return

    const reply: AnnotationReply = {
      id: `reply_${Date.now()}`,
      content: replyInput.trim(),
      author: CURRENT_USER,
      createdAt: new Date().toISOString(),
    }

    setAnnotations((prev) =>
      prev.map((a) =>
        a.id === selectedAnnotation ? { ...a, replies: [...a.replies, reply] } : a
      )
    )
    setReplyInput('')
    showSuccess('回复已添加')
    track('annotation_reply')
  }, [selectedAnnotation, replyInput])

  const handleJumpToAnnotation = useCallback((annotation: Annotation) => {
    const zoom = viewport.zoom
    const panX = -annotation.x * zoom + window.innerWidth / 2
    const panY = -annotation.y * zoom + window.innerHeight / 2
    setViewport({ panX, panY, zoom })
    setSelectedAnnotation(annotation.id)
  }, [viewport.zoom, setViewport])

  const filteredAnnotations = annotations.filter((a) => {
    if (filterStatus === 'all') return true
    return a.status === filterStatus
  })

  const openCount = annotations.filter((a) => a.status === 'open').length

  return (
    <div className="annotation-panel-wrapper">
      <div className="annotation-panel">
        <div className="annotation-header">
          <h3>
            批注
            {openCount > 0 && (
              <span className="annotation-badge">{openCount}</span>
            )}
          </h3>
          <div className="annotation-header-actions">
            <button
              className={`annotation-add-btn ${isAddingMode ? 'active' : ''}`}
              onClick={handleAddMode}
              title={isAddingMode ? '点击画布添加批注' : '添加批注'}
            >
              + 添加
            </button>
            <button className="annotation-close-btn" onClick={onClose}>×</button>
          </div>
        </div>

        <div className="annotation-filters">
          {(['all', 'open', 'resolved'] as const).map((status) => (
            <button
              key={status}
              className={`annotation-filter-btn ${filterStatus === status ? 'active' : ''}`}
              onClick={() => setFilterStatus(status)}
            >
              {status === 'all' ? '全部' : status === 'open' ? '待处理' : '已解决'}
            </button>
          ))}
        </div>

        <div className="annotation-list">
          {filteredAnnotations.length === 0 ? (
            <div className="annotation-empty">
              <span>暂无批注</span>
              <p>点击"添加"按钮在画布上添加批注</p>
            </div>
          ) : (
            filteredAnnotations.map((annotation) => (
              <div
                key={annotation.id}
                className={`annotation-item ${selectedAnnotation === annotation.id ? 'selected' : ''} ${annotation.status}`}
                onClick={() => handleJumpToAnnotation(annotation)}
              >
                <div className="annotation-item-header">
                  <span className="annotation-marker">
                    {annotation.status === 'resolved' ? '✓' : '#'}
                  </span>
                  <div className="annotation-item-info">
                    <span className="annotation-item-author">{annotation.author}</span>
                    <span className="annotation-item-date">
                      {new Date(annotation.createdAt).toLocaleString('zh-CN', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
                <div className="annotation-item-content">{annotation.content}</div>
                {annotation.replies.length > 0 && (
                  <div className="annotation-replies">
                    {annotation.replies.map((reply) => (
                      <div key={reply.id} className="annotation-reply">
                        <span className="annotation-reply-author">{reply.author}</span>
                        <span className="annotation-reply-content">{reply.content}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="annotation-item-actions">
                  <button
                    className="annotation-action-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleResolve(annotation.id)
                    }}
                  >
                    {annotation.status === 'resolved' ? '重新打开' : '解决'}
                  </button>
                  <button
                    className="annotation-action-btn delete"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleClose(annotation.id)
                    }}
                  >
                    删除
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedAnnotation && (
          <div className="annotation-reply-box">
            <input
              ref={replyInputRef}
              className="annotation-reply-input"
              value={replyInput}
              onChange={(e) => setReplyInput(e.target.value)}
              placeholder="输入回复..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && replyInput.trim()) {
                  handleAddReply()
                } else if (e.key === 'Escape') {
                  setSelectedAnnotation(null)
                }
              }}
            />
            <button
              className="annotation-reply-send"
              onClick={handleAddReply}
              disabled={!replyInput.trim()}
            >
              发送
            </button>
          </div>
        )}
      </div>

      <style>{`
        .annotation-panel-wrapper {
          position: fixed;
          right: 0;
          top: 48px;
          bottom: 32px;
          z-index: 100;
        }

        .annotation-panel {
          width: 320px;
          height: 100%;
          background: ${theme.colors.bgTertiary};
          border-left: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          box-shadow: ${theme.shadows.lg};
        }

        .annotation-header {
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .annotation-header h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .annotation-badge {
          background: ${theme.colors.error};
          color: ${theme.colors.bgPrimary};
          font-size: 11px;
          padding: 2px 6px;
          border-radius: ${theme.borderRadius.full};
          min-width: 18px;
          text-align: center;
        }

        .annotation-header-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          align-items: center;
        }

        .annotation-add-btn {
          background: #6366f1;
          color: ${theme.colors.bgPrimary};
          border: none;
          padding: 4px ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          transition: background ${theme.transitions.fast};
        }

        .annotation-add-btn:hover {
          background: #4f46e5;
        }

        .annotation-add-btn.active {
          background: ${theme.colors.success};
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .annotation-close-btn {
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          font-size: 20px;
          cursor: pointer;
          padding: 0 ${theme.spacing.xs};
          line-height: 1;
        }

        .annotation-close-btn:hover {
          color: ${theme.colors.textPrimary};
        }

        .annotation-filters {
          display: flex;
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          gap: ${theme.spacing.xs};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .annotation-filter-btn {
          flex: 1;
          background: ${theme.colors.border};
          border: none;
          color: ${theme.colors.textSecondary};
          padding: 6px ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .annotation-filter-btn:hover {
          background: ${theme.colors.bgActive};
          color: ${theme.colors.textPrimary};
        }

        .annotation-filter-btn.active {
          background: #6366f1;
          color: ${theme.colors.bgPrimary};
        }

        .annotation-list {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.sm};
        }

        .annotation-empty {
          text-align: center;
          padding: 40px ${theme.spacing.lg};
          color: ${theme.colors.textSecondary};
        }

        .annotation-empty span {
          font-size: 14px;
          display: block;
          margin-bottom: ${theme.spacing.sm};
        }

        .annotation-empty p {
          font-size: 12px;
          margin: 0;
        }

        .annotation-item {
          background: ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          padding: 10px ${theme.spacing.md};
          margin-bottom: ${theme.spacing.sm};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border-left: 3px solid #6366f1;
        }

        .annotation-item:hover {
          background: ${theme.colors.bgActive};
        }

        .annotation-item.selected {
          background: ${theme.colors.bgElevated};
          border-left-color: ${theme.colors.success};
        }

        .annotation-item.resolved {
          border-left-color: ${theme.colors.textSecondary};
          opacity: 0.7;
        }

        .annotation-item-header {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          margin-bottom: ${theme.spacing.sm};
        }

        .annotation-marker {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #6366f1;
          color: ${theme.colors.bgPrimary};
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .annotation-item.resolved .annotation-marker {
          background: ${theme.colors.success};
        }

        .annotation-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .annotation-item-author {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .annotation-item-date {
          font-size: 11px;
          color: ${theme.colors.textSecondary};
        }

        .annotation-item-content {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
          line-height: 1.4;
          margin-bottom: ${theme.spacing.sm};
          padding-left: 28px;
        }

        .annotation-replies {
          margin-left: 28px;
          margin-bottom: ${theme.spacing.sm};
          border-left: 2px solid ${theme.colors.bgActive};
          padding-left: ${theme.spacing.sm};
        }

        .annotation-reply {
          font-size: 12px;
          padding: 4px 0;
          color: ${theme.colors.textSecondary};
        }

        .annotation-reply-author {
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          margin-right: 4px;
        }

        .annotation-item-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          padding-left: 28px;
        }

        .annotation-action-btn {
          background: none;
          border: none;
          color: #6366f1;
          font-size: 11px;
          cursor: pointer;
          padding: 2px 4px;
        }

        .annotation-action-btn:hover {
          color: #818cf8;
          text-decoration: underline;
        }

        .annotation-action-btn.delete {
          color: ${theme.colors.error};
        }

        .annotation-action-btn.delete:hover {
          color: #f87171;
        }

        .annotation-reply-box {
          padding: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
          display: flex;
          gap: ${theme.spacing.sm};
        }

        .annotation-reply-input {
          flex: 1;
          background: ${theme.colors.border};
          border: 1px solid ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.sm};
          padding: 8px ${theme.spacing.md};
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          outline: none;
        }

        .annotation-reply-input:focus {
          border-color: #6366f1;
        }

        .annotation-reply-send {
          background: #6366f1;
          color: ${theme.colors.bgPrimary};
          border: none;
          padding: 8px ${theme.spacing.md};
          border-radius: ${theme.borderRadius.sm};
          font-size: 13px;
          cursor: pointer;
          transition: background ${theme.transitions.fast};
        }

        .annotation-reply-send:hover:not(:disabled) {
          background: #4f46e5;
        }

        .annotation-reply-send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
