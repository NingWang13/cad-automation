import { useState, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

export function AIInput() {
  const [input, setInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const { addShape } = useCanvasStore()

  const handleSubmit = async () => {
    if (!input.trim() || isGenerating) return
    
    setIsGenerating(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const newShape = {
      id: `shape_${Date.now()}`,
      type: 'rectangle' as const,
      points: [
        { x: 100 + Math.random() * 200, y: 100 + Math.random() * 200 },
        { x: 300 + Math.random() * 200, y: 300 + Math.random() * 200 },
      ],
      properties: {
        width: 200,
        height: 150,
        color: '#e8e6f0',
        strokeWidth: 2,
        fill: '#f59e0b15',
      },
      selected: false,
      locked: false,
      visible: true,
    }
    
    addShape(newShape)
    setIsGenerating(false)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="ai-input-container">
      <div className="ai-input-wrapper">
        <div className="ai-input-icon">✦</div>
        <textarea
          className="ai-input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="描述你想绘制的内容，例如：画一个宽200mm高150mm的矩形..."
          rows={1}
        />
        <button
          className={`ai-input-send ${input.trim() ? 'active' : ''}`}
          onClick={handleSubmit}
          disabled={!input.trim() || isGenerating}
        >
          {isGenerating ? (
            <span className="loading-spinner">⟳</span>
          ) : (
            '生成'
          )}
        </button>
      </div>

      <style>{`
        .ai-input-container {
          position: fixed;
          bottom: ${theme.spacing.lg};
          left: 220px;
          right: 340px;
          z-index: 80;
        }

        .ai-input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          transition: border-color ${theme.transitions.fast};
        }

        .ai-input-wrapper:focus-within {
          border-color: ${theme.colors.accent};
        }

        .ai-input-icon {
          font-size: 20px;
          color: ${theme.colors.accent};
          padding: ${theme.spacing.sm};
          flex-shrink: 0;
        }

        .ai-input-field {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: ${theme.colors.textPrimary};
          font-size: 14px;
          font-family: ${theme.fonts.display};
          resize: none;
          min-height: 24px;
          max-height: 120px;
          line-height: 1.5;
          padding: ${theme.spacing.sm} 0;
        }

        .ai-input-field::placeholder {
          color: ${theme.colors.textMuted};
        }

        .ai-input-send {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          background: ${theme.colors.textDisabled};
          border: none;
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.bgPrimary};
          font-size: 13px;
          font-weight: 600;
          font-family: ${theme.fonts.display};
          cursor: not-allowed;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .ai-input-send.active {
          background: ${theme.colors.accent};
          cursor: pointer;
        }

        .ai-input-send.active:hover {
          background: ${theme.colors.accentHover};
        }

        .loading-spinner {
          display: inline-block;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .ai-input-container {
            left: 56px;
            right: ${theme.spacing.lg};
            bottom: 68px;
          }

          .ai-input-wrapper {
            padding: ${theme.spacing.xs};
          }

          .ai-input-icon {
            display: none;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .ai-input-container {
            right: 280px;
          }
        }
      `}</style>
    </div>
  )
}
