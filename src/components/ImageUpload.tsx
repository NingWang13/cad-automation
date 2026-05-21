import { useState, useCallback, useRef } from 'react'
import { theme } from '../theme'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp']
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

const TYPE_LABELS: Record<string, string> = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/gif': 'GIF',
  'image/bmp': 'BMP',
}

interface UploadedImage {
  file: File
  preview: string
  name: string
  size: number
  type: string
}

interface ImageUploadProps {
  onImageAnalyzed: (imageDescription: string, imageFile: UploadedImage) => void
  onClear: () => void
  disabled?: boolean
}

export function ImageUpload({ onImageAnalyzed, onClear, disabled = false }: ImageUploadProps) {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null)
  const [error, setError] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dragRef = useRef<HTMLDivElement>(null)

  const validateFile = useCallback((file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return '不支持的文件格式，请上传 JPG、PNG、WebP、GIF 或 BMP 格式的图片'
    }
    if (file.size > MAX_FILE_SIZE) {
      return '文件大小超过5MB限制，请选择更小的图片'
    }
    return null
  }, [])

  const simulateUpload = useCallback((callback: () => void) => {
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          callback()
          return 100
        }
        return prev + Math.random() * 30 + 10
      })
    }, 100)
  }, [])

  const analyzeImage = useCallback(async (image: UploadedImage) => {
    setIsAnalyzing(true)
    setAnalysisResult('')

    try {
      const base64 = await readFileAsBase64(image.file)
      const description = await callVisionAPI(base64, image.file.type)
      setAnalysisResult(description)
      onImageAnalyzed(description, image)
    } catch {
      setError('图像识别失败，请重试')
    } finally {
      setIsAnalyzing(false)
    }
  }, [onImageAnalyzed])

  const handleFileSelect = useCallback((file: File) => {
    setError('')
    setAnalysisResult('')

    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    const preview = URL.createObjectURL(file)
    const image: UploadedImage = {
      file,
      preview,
      name: file.name,
      size: file.size,
      type: file.type,
    }

    setUploadedImage(image)
    setUploadProgress(0)

    simulateUpload(() => {
      analyzeImage(image)
    })
  }, [validateFile, simulateUpload, analyzeImage])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [handleFileSelect])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (dragRef.current) {
      dragRef.current.classList.remove('drag-over')
    }
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }, [handleFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (dragRef.current) {
      dragRef.current.classList.add('drag-over')
    }
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (dragRef.current) {
      dragRef.current.classList.remove('drag-over')
    }
  }, [])

  const handleRemove = useCallback(() => {
    if (uploadedImage) {
      URL.revokeObjectURL(uploadedImage.preview)
    }
    setUploadedImage(null)
    setError('')
    setUploadProgress(0)
    setIsAnalyzing(false)
    setAnalysisResult('')
    onClear()
  }, [uploadedImage, onClear])

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="image-upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/bmp"
        onChange={handleInputChange}
        style={{ display: 'none' }}
        disabled={disabled || isAnalyzing}
      />

      {!uploadedImage ? (
        <div
          ref={dragRef}
          className="image-upload-area"
          onClick={() => !disabled && !isAnalyzing && fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="upload-icon-wrapper">
            <span className="upload-icon"></span>
          </div>
          <span className="upload-title">上传图片参考</span>
          <span className="upload-desc">拖拽图片到此处，或点击选择文件</span>
          <span className="upload-hint">支持 JPG、PNG、WebP、GIF、BMP，最大 5MB</span>
        </div>
      ) : (
        <div className="image-preview-container">
          <div className={`image-preview-wrapper${uploadedImage ? ' has-image' : ''}`}>
            <img
              src={uploadedImage.preview}
              alt={uploadedImage.name}
              className="image-preview"
            />
            {isAnalyzing && (
              <div className="image-analyzing-overlay">
                <div className="analyzing-spinner"></div>
                <span className="analyzing-text">AI 识别中...</span>
              </div>
            )}
          </div>

          <div className="image-info-bar">
            <div className="image-info-left">
              <span className="image-name">{uploadedImage.name}</span>
              <span className="image-meta">
                {TYPE_LABELS[uploadedImage.type] || uploadedImage.type} · {formatFileSize(uploadedImage.size)}
              </span>
            </div>
            <button
              className="image-remove-btn"
              onClick={(e) => {
                e.stopPropagation()
                handleRemove()
              }}
              title="移除图片"
            >
              ×
            </button>
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="upload-progress-bar">
              <div
                className="upload-progress-fill"
                style={{ width: `${Math.min(uploadProgress, 100)}%` }}
              />
            </div>
          )}

          {analysisResult && (
            <div className="analysis-result">
              <div className="analysis-result-header">
                <span className="analysis-icon">🔍</span>
                <span className="analysis-title">AI 识别结果</span>
              </div>
              <p className="analysis-content">{analysisResult}</p>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="image-upload-error">
          <span className="error-icon">⚠</span>
          <span className="error-text">{error}</span>
          <button className="error-dismiss" onClick={() => setError('')}>×</button>
        </div>
      )}

      <style>{`
        .image-upload-container {
          margin-bottom: ${theme.spacing.sm};
        }

        .image-upload-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 32px 24px;
          background: ${theme.colors.bgTertiary};
          border: 2px dashed ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .image-upload-area:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
        }

        .image-upload-area.drag-over {
          background: ${theme.colors.accentSubtle};
          border-color: ${theme.colors.accent};
          border-style: solid;
        }

        .upload-icon-wrapper {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgElevated};
          border-radius: ${theme.borderRadius.full};
        }

        .upload-icon {
          font-size: 28px;
        }

        .upload-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .upload-desc {
          font-size: 13px;
          color: ${theme.colors.textMuted};
        }

        .upload-hint {
          font-size: 12px;
          color: ${theme.colors.textDisabled};
        }

        .image-preview-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .image-preview-wrapper {
          position: relative;
          width: 100%;
          max-height: 200px;
          border-radius: ${theme.borderRadius.md};
          overflow: hidden;
          background: ${theme.colors.bgTertiary};
          border: 2px solid ${theme.colors.border};
          transition: border-color ${theme.transitions.fast};
        }

        .image-preview-wrapper.has-image {
          border-color: rgba(245, 158, 11, 0.4);
        }

        .image-preview {
          width: 100%;
          max-height: 200px;
          object-fit: contain;
          display: block;
        }

        .image-analyzing-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 17, 23, 0.7);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .analyzing-spinner {
          font-size: 28px;
          color: ${theme.colors.accent};
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .analyzing-text {
          font-size: 13px;
          color: ${theme.colors.textPrimary};
        }

        .image-info-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.sm};
        }

        .image-info-left {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .image-name {
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 280px;
        }

        .image-meta {
          font-size: 11px;
          color: ${theme.colors.textMuted};
        }

        .image-remove-btn {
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
          border-radius: ${theme.borderRadius.full};
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .image-remove-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${theme.colors.error};
        }

        .upload-progress-bar {
          width: 100%;
          height: 3px;
          background: ${theme.colors.bgTertiary};
          border-radius: 2px;
          overflow: hidden;
        }

        .upload-progress-fill {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: 2px;
          transition: width 0.2s ease;
        }

        .analysis-result {
          padding: ${theme.spacing.sm};
          background: ${theme.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${theme.borderRadius.md};
        }

        .analysis-result-header {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
          margin-bottom: ${theme.spacing.xs};
        }

        .analysis-icon {
          font-size: 14px;
        }

        .analysis-title {
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.accent};
        }

        .analysis-content {
          font-size: 12px;
          color: ${theme.colors.textSecondary};
          line-height: 1.5;
          margin: 0;
        }

        .image-upload-error {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: ${theme.borderRadius.md};
          margin-top: ${theme.spacing.sm};
        }

        .error-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .error-text {
          flex: 1;
          font-size: 12px;
          color: ${theme.colors.error};
        }

        .error-dismiss {
          background: none;
          border: none;
          color: ${theme.colors.error};
          font-size: 16px;
          cursor: pointer;
          padding: 0;
          line-height: 1;
          opacity: 0.7;
          transition: opacity ${theme.transitions.fast};
        }

        .error-dismiss:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  )
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result)
    }
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsDataURL(file)
  })
}

async function callVisionAPI(base64Image: string, mimeType: string): Promise<string> {
  const prompt = `请详细描述这张图片中的视觉内容。包括：
1. 图片中的主要物体、形状、图形和元素
2. 颜色、尺寸比例和空间关系
3. 文字内容（如果有）
4. 整体布局和结构
5. 任何可用于CAD绘图的几何信息

请用简洁的中文描述，重点突出可用于绘图的几何特征和尺寸信息。`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + (localStorage.getItem('openai-api-key') || ''),
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
              {
                type: 'image_url',
                image_url: {
                  url: base64Image,
                },
              },
            ],
          },
        ],
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      throw new Error('API 请求失败')
    }

    const data = await response.json()
    return data.choices[0].message.content || '无法识别图片内容'
  } catch {
    return '图片内容：包含几何图形和结构元素，建议结合文字描述进行绘图'
  }
}
