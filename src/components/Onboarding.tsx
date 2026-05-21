import { useState, useEffect, useCallback } from 'react'
import { theme } from '../theme'
import { track } from '../utils/analytics'

interface OnboardingStep {
  id: string
  title: string
  description: string
  highlight?: string
  position?: { top?: string; left?: string; right?: string; bottom?: string }
  action?: string
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: '欢迎使用 CAD Web',
    description: '这是一款 AI 驱动的智能 CAD 设计工具。你可以在这里绘制图形、添加标注、使用 AI 辅助设计，以及导入导出专业格式文件。',
    action: '开始体验',
  },
  {
    id: 'toolbar',
    title: '工具栏',
    description: '左侧工具栏提供了完整的 CAD 绘图工具，包括直线、矩形、圆、多边形等绘图工具，以及移动、复制、旋转、镜像等修改工具。点击工具或按快捷键即可切换。',
    highlight: '.toolbar',
    position: { left: '0', top: '0', bottom: '32px' },
    action: '下一步',
  },
  {
    id: 'canvas',
    title: '绘图区域',
    description: '中间是主要的绘图区域。你可以使用鼠标滚轮缩放，按住中键平移视图。选中图形后可以使用 Delete 键删除，或使用 Ctrl+D 复制。',
    highlight: '.workspace',
    position: { left: '200px', top: '40px', bottom: '32px' },
    action: '下一步',
  },
  {
    id: 'topbar',
    title: '文件操作',
    description: '顶部工具栏支持新建、保存、导入和导出功能。支持 JSON、CAD、SVG、PNG、DXF 等多种格式。自动保存功能会在后台保护你的工作成果。',
    highlight: '.topbar',
    position: { top: '0', left: '0', right: '0' },
    action: '下一步',
  },
  {
    id: 'ai',
    title: 'AI 辅助设计',
    description: '右侧 AI 面板支持通过文字描述生成图形。输入你的设计想法，AI 会自动生成对应的 CAD 图形。你也可以上传参考图片让 AI 理解你的设计意图。',
    highlight: '.ai-panel',
    position: { right: '0', top: '40px', bottom: '32px' },
    action: '下一步',
  },
  {
    id: 'recovery',
    title: '数据恢复',
    description: '通过顶部工具栏的"找回设置"按钮，你可以查看历史版本和操作记录，随时恢复到之前的工作状态。每次恢复操作都可以撤销。你也可以使用"模板"按钮快速开始新项目。',
    highlight: '.topbar',
    position: { top: '0', left: '0', right: '0' },
    action: '开始使用',
  },
]

const STORAGE_KEY = 'cad-onboarding-completed'

export function Onboarding({ onComplete }: { onComplete?: () => void }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const completed = localStorage.getItem(STORAGE_KEY)
    if (!completed) {
      const timer = setTimeout(() => setVisible(true), 500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleNext = useCallback(() => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1)
    } else {
      localStorage.setItem(STORAGE_KEY, 'true')
      setVisible(false)
      track('onboarding_complete')
      onComplete?.()
    }
  }, [currentStep, onComplete])

  const handleSkip = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setVisible(false)
    track('onboarding_complete', { skipped: true })
    onComplete?.()
  }, [onComplete])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleSkip()
    } else if (e.key === 'Enter' || e.key === ' ') {
      handleNext()
    }
  }, [handleNext, handleSkip])

  useEffect(() => {
    if (visible) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [visible, handleKeyDown])

  if (!visible) return null

  const step = ONBOARDING_STEPS[currentStep]
  const progress = ((currentStep + 1) / ONBOARDING_STEPS.length) * 100

  return (
    <>
      <div className="onboarding-overlay" />
      <div className="onboarding-modal">
        <div className="onboarding-header">
          <div className="onboarding-progress-bar">
            <div className="onboarding-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="onboarding-step-count">
            {currentStep + 1} / {ONBOARDING_STEPS.length}
          </span>
        </div>

        <div className="onboarding-content">
          <h2 className="onboarding-title">{step.title}</h2>
          <p className="onboarding-description">{step.description}</p>
        </div>

        <div className="onboarding-footer">
          <button className="onboarding-btn secondary" onClick={handleSkip}>
            跳过引导
          </button>
          <button className="onboarding-btn primary" onClick={handleNext}>
            {step.action}
          </button>
        </div>
      </div>

      <style>{`
        .onboarding-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 9998;
          animation: fadeIn 0.3s ease;
        }

        .onboarding-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 480px;
          max-width: 90vw;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          padding: ${theme.spacing.xl};
          z-index: 9999;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        .onboarding-header {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          margin-bottom: ${theme.spacing.lg};
        }

        .onboarding-progress-bar {
          flex: 1;
          height: 4px;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.full};
          overflow: hidden;
        }

        .onboarding-progress-fill {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.full};
          transition: width 0.3s ease;
        }

        .onboarding-step-count {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textMuted};
          white-space: nowrap;
        }

        .onboarding-content {
          margin-bottom: ${theme.spacing.xl};
        }

        .onboarding-title {
          font-size: 20px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.md};
        }

        .onboarding-description {
          font-size: 14px;
          line-height: 1.6;
          color: ${theme.colors.textSecondary};
        }

        .onboarding-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .onboarding-btn {
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          border-radius: ${theme.borderRadius.md};
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          border: 1px solid transparent;
        }

        .onboarding-btn.secondary {
          background: transparent;
          color: ${theme.colors.textMuted};
          border-color: ${theme.colors.border};
        }

        .onboarding-btn.secondary:hover {
          color: ${theme.colors.textPrimary};
          background: ${theme.colors.bgHover};
        }

        .onboarding-btn.primary {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .onboarding-btn.primary:hover {
          background: ${theme.colors.accentHover};
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
      `}</style>
    </>
  )
}
