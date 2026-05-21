import { useState, useCallback, useRef, useEffect } from 'react'
import { theme } from '../theme'
import { useFeedbackStore } from '../store/feedbackStore'

type FeedbackType = 'feature' | 'bug' | 'experience' | 'other'

interface FeedbackPanelProps {
  onClose?: () => void
}

const FEEDBACK_TYPES: { key: FeedbackType; label: string; icon: string; desc: string }[] = [
  { key: 'feature', label: '功能建议', icon: '💡', desc: '希望新增或改进的功能' },
  { key: 'bug', label: 'Bug 报告', icon: '🐛', desc: '使用过程中遇到的问题' },
  { key: 'experience', label: '使用体验', icon: '✨', desc: '对产品的整体感受和建议' },
  { key: 'other', label: '其他', icon: '', desc: '其他类型的反馈' },
]

export function FeedbackPanel({ onClose }: FeedbackPanelProps) {
  const { submitFeedback } = useFeedbackStore()
  const panelRef = useRef<HTMLDivElement>(null)
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('feature')
  const [description, setDescription] = useState('')
  const [contact, setContact] = useState('')
  const [attachments, setAttachments] = useState<File[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [message, setMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose?.()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachments((prev) => [...prev, ...files].slice(0, 5))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [])

  const removeAttachment = useCallback((index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const handleSubmit = useCallback(async () => {
    if (!description.trim()) {
      setMessage('请输入反馈描述')
      return
    }
    if (description.trim().length < 10) {
      setMessage('反馈描述至少需要10个字符')
      return
    }

    setSubmitting(true)
    setMessage('')

    try {
      await submitFeedback({
        type: feedbackType,
        description: description.trim(),
        contact: contact.trim() || undefined,
        attachments: attachments.map((f) => ({
          name: f.name,
          size: f.size,
          type: f.type,
        })),
      })
      setSubmitted(true)
      setMessage('')
    } catch {
      setMessage('提交失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }, [feedbackType, description, contact, attachments, submitFeedback])

  const handleReset = useCallback(() => {
    setFeedbackType('feature')
    setDescription('')
    setContact('')
    setAttachments([])
    setSubmitted(false)
    setMessage('')
  }, [])

  const charCount = description.length
  const maxChars = 2000
  const isFormValid = description.trim().length >= 10 && !submitting

  return (
    <div className="feedback-overlay" ref={panelRef}>
      <div className="feedback-panel">
        <div className="feedback-panel-header">
          <h3 className="feedback-panel-title">意见反馈</h3>
          <button className="feedback-panel-close" onClick={onClose}>×</button>
        </div>

        <div className="feedback-panel-body">
          {submitted ? (
            <div className="feedback-success">
              <span className="success-icon">✓</span>
              <h4 className="success-title">感谢您的反馈</h4>
              <p className="success-desc">我们已收到您的反馈，产品团队会尽快处理。</p>
              <button className="feedback-btn primary" onClick={handleReset}>
                提交新反馈
              </button>
            </div>
          ) : (
            <>
              {message && (
                <div className={`feedback-message ${message.includes('失败') || message.includes('至少') ? 'error' : 'success'}`}>
                  {message}
                </div>
              )}

              <div className="feedback-section">
                <h4 className="feedback-section-title">反馈类型</h4>
                <div className="feedback-type-grid">
                  {FEEDBACK_TYPES.map((type) => (
                    <button
                      key={type.key}
                      className={`feedback-type-card ${feedbackType === type.key ? 'active' : ''}`}
                      onClick={() => setFeedbackType(type.key)}
                    >
                      <span className="feedback-type-icon">{type.icon}</span>
                      <span className="feedback-type-label">{type.label}</span>
                      <span className="feedback-type-desc">{type.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="feedback-section">
                <h4 className="feedback-section-title">
                  详细描述
                  <span className="char-count">{charCount}/{maxChars}</span>
                </h4>
                <textarea
                  className="feedback-textarea"
                  placeholder="请详细描述您遇到的问题或建议，帮助我们更好地改进产品..."
                  value={description}
                  onChange={(e) => {
                    if (e.target.value.length <= maxChars) {
                      setDescription(e.target.value)
                    }
                  }}
                  rows={6}
                />
              </div>

              <div className="feedback-section">
                <h4 className="feedback-section-title">截图/附件</h4>
                <div className="feedback-upload-area" onClick={() => fileInputRef.current?.click()}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf,.doc,.docx"
                    multiple
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                  />
                  <span className="upload-icon">📎</span>
                  <span className="upload-text">点击上传截图或附件</span>
                  <span className="upload-hint">支持图片、PDF、Word 文档，最多5个文件</span>
                </div>
                {attachments.length > 0 && (
                  <div className="attachment-list">
                    {attachments.map((file, index) => (
                      <div key={index} className="attachment-item">
                        <span className="attachment-icon">📄</span>
                        <span className="attachment-name">{file.name}</span>
                        <span className="attachment-size">{(file.size / 1024).toFixed(1)} KB</span>
                        <button
                          className="attachment-remove"
                          onClick={() => removeAttachment(index)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="feedback-section">
                <h4 className="feedback-section-title">
                  联系方式
                  <span className="optional-tag">选填</span>
                </h4>
                <input
                  className="form-input"
                  placeholder="邮箱或手机号（方便我们回复您）"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              <div className="feedback-actions">
                <button className="feedback-btn secondary" onClick={onClose}>
                  取消
                </button>
                <button
                  className={`feedback-btn primary ${!isFormValid ? 'disabled' : ''}`}
                  onClick={handleSubmit}
                  disabled={!isFormValid}
                >
                  {submitting ? '提交中...' : '提交反馈'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        .feedback-overlay {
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

        .feedback-panel {
          width: 560px;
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

        .feedback-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.md} ${theme.spacing.lg};
          border-bottom: 1px solid ${theme.colors.border};
          flex-shrink: 0;
        }

        .feedback-panel-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .feedback-panel-close {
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
          transition: all ${theme.transitions.fast};
        }

        .feedback-panel-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .feedback-panel-body {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.lg};
        }

        .feedback-section {
          margin-bottom: ${theme.spacing.lg};
        }

        .feedback-section-title {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.sm};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        }

        .char-count {
          font-size: 11px;
          font-weight: 400;
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
        }

        .optional-tag {
          font-size: 11px;
          font-weight: 400;
          color: ${theme.colors.textMuted};
        }

        .feedback-type-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: ${theme.spacing.sm};
        }

        .feedback-type-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          padding: ${theme.spacing.md};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          text-align: left;
        }

        .feedback-type-card:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.bgActive};
        }

        .feedback-type-card.active {
          background: ${theme.colors.accentSubtle};
          border-color: ${theme.colors.accent};
        }

        .feedback-type-icon {
          font-size: 18px;
        }

        .feedback-type-label {
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .feedback-type-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .feedback-textarea {
          width: 100%;
          padding: ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          font-family: ${theme.fonts.display};
          resize: vertical;
          transition: border-color ${theme.transitions.fast};
        }

        .feedback-textarea:focus {
          outline: none;
          border-color: ${theme.colors.accent};
        }

        .feedback-textarea::placeholder {
          color: ${theme.colors.textMuted};
        }

        .feedback-upload-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: ${theme.spacing.lg};
          background: ${theme.colors.bgTertiary};
          border: 1px dashed ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .feedback-upload-area:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
        }

        .upload-icon {
          font-size: 24px;
        }

        .upload-text {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
        }

        .upload-hint {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .attachment-list {
          margin-top: ${theme.spacing.sm};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .attachment-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
        }

        .attachment-icon {
          font-size: 14px;
        }

        .attachment-name {
          flex: 1;
          font-size: 12px;
          color: ${theme.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .attachment-size {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
        }

        .attachment-remove {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.full};
          transition: all ${theme.transitions.fast};
        }

        .attachment-remove:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
        }

        .feedback-actions {
          display: flex;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          padding-top: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .feedback-btn {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border-radius: ${theme.borderRadius.md};
          font-size: 13px;
          font-weight: 500;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border: 1px solid transparent;
        }

        .feedback-btn.secondary {
          background: ${theme.colors.bgTertiary};
          border-color: ${theme.colors.border};
          color: ${theme.colors.textSecondary};
        }

        .feedback-btn.secondary:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .feedback-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
        }

        .feedback-btn.primary:hover {
          background: ${theme.colors.accentHover};
        }

        .feedback-btn.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .feedback-message {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-radius: ${theme.borderRadius.md};
          font-size: 12px;
          margin-bottom: ${theme.spacing.md};
        }

        .feedback-message.error {
          background: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .feedback-message.success {
          background: rgba(34, 197, 94, 0.1);
          color: ${theme.colors.success};
          border: 1px solid rgba(34, 197, 94, 0.2);
        }

        .feedback-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.xl} 0;
          text-align: center;
        }

        .success-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(34, 197, 94, 0.1);
          border: 2px solid ${theme.colors.success};
          border-radius: ${theme.borderRadius.full};
          font-size: 24px;
          color: ${theme.colors.success};
        }

        .success-title {
          font-size: 16px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .success-desc {
          font-size: 13px;
          color: ${theme.colors.textMuted};
          max-width: 300px;
        }

        .form-input {
          width: 100%;
          padding: ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textPrimary};
          font-size: 13px;
          font-family: ${theme.fonts.display};
          transition: border-color ${theme.transitions.fast};
        }

        .form-input:focus {
          outline: none;
          border-color: ${theme.colors.accent};
        }

        .form-input::placeholder {
          color: ${theme.colors.textMuted};
        }
      `}</style>
    </div>
  )
}
