import { useState, useCallback, useEffect, useRef } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { track } from '../utils/analytics'
import { showSuccess } from './Toast'
import { theme } from '../theme'

interface TutorialStep {
  id: string
  title: string
  description: string
  instruction: string
  expectedTool: string
  expectedAction: string
  hint: string
  skipable: boolean
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'draw-line',
    title: '第一步：绘制直线',
    description: '让我们从最基础的直线开始。选择左侧工具栏的"直线"工具，然后在画布上点击两个点来绘制一条直线。',
    instruction: '选择直线工具(L)并绘制一条直线',
    expectedTool: 'line',
    expectedAction: 'draw',
    hint: '按 L 键快速切换到直线工具，然后在画布上点击起点和终点',
    skipable: false,
  },
  {
    id: 'draw-rectangle',
    title: '第二步：绘制矩形',
    description: '接下来试试矩形。选择"矩形"工具，在画布上拖拽绘制一个矩形。',
    instruction: '选择矩形工具(R)并绘制一个矩形',
    expectedTool: 'rectangle',
    expectedAction: 'draw',
    hint: '按 R 键切换到矩形工具，点击并拖拽来绘制',
    skipable: true,
  },
  {
    id: 'draw-circle',
    title: '第三步：绘制圆形',
    description: '圆形也是常用的基础图形。选择"圆"工具，点击画布确定圆心，然后拖拽确定半径。',
    instruction: '选择圆工具(C)并绘制一个圆',
    expectedTool: 'circle',
    expectedAction: 'draw',
    hint: '按 C 键切换到圆工具，点击确定圆心后拖拽',
    skipable: true,
  },
  {
    id: 'select-and-move',
    title: '第四步：选择与移动',
    description: '绘制完成后，你可以选择和移动图形。选择"选择"工具，点击图形选中它，然后拖拽移动。',
    instruction: '选择工具(V)并移动一个图形',
    expectedTool: 'select',
    expectedAction: 'move',
    hint: '按 V 键切换到选择工具，点击图形后拖拽移动',
    skipable: true,
  },
  {
    id: 'delete-shape',
    title: '第五步：删除图形',
    description: '如果绘制不满意，可以删除图形。选中图形后按 Delete 键即可删除。',
    instruction: '选中一个图形并按 Delete 删除',
    expectedTool: 'select',
    expectedAction: 'delete',
    hint: '先选择图形，然后按 Delete 键',
    skipable: true,
  },
  {
    id: 'zoom-pan',
    title: '第六步：缩放与平移',
    description: '使用鼠标滚轮可以缩放视图，按住鼠标中键拖拽可以平移视图。试试缩放查看细节吧。',
    instruction: '使用滚轮缩放或中键平移',
    expectedTool: 'any',
    expectedAction: 'zoom',
    hint: '滚动鼠标滚轮缩放，按住中键拖拽平移',
    skipable: true,
  },
  {
    id: 'complete',
    title: '恭喜完成教程！',
    description: '你已经掌握了CAD Web的基础操作。现在可以自由创作你的设计作品了。如果需要帮助，随时可以点击顶部的"快捷键"按钮查看完整快捷键列表。',
    instruction: '',
    expectedTool: '',
    expectedAction: '',
    hint: '',
    skipable: false,
  },
]

const TUTORIAL_STORAGE_KEY = 'cad-tutorial-completed'
const TUTORIAL_STEP_KEY = 'cad-tutorial-step'

interface InteractiveTutorialProps {
  onComplete?: () => void
}

export function InteractiveTutorial({ onComplete }: InteractiveTutorialProps) {
  const [currentStep, setCurrentStep] = useState(() => {
    const saved = localStorage.getItem(TUTORIAL_STEP_KEY)
    return saved ? parseInt(saved, 10) : 0
  })
  const [isVisible, setIsVisible] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [completedActions, setCompletedActions] = useState<Set<string>>(new Set())
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const { activeTool, shapes, viewport, setViewport, setTool } = useCanvasStore()

  const step = TUTORIAL_STEPS[currentStep]
  const isCompleted = localStorage.getItem(TUTORIAL_STORAGE_KEY) === 'true'

  useEffect(() => {
    if (!isCompleted) {
      const timer = setTimeout(() => setIsVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [isCompleted])

  useEffect(() => {
    localStorage.setItem(TUTORIAL_STEP_KEY, currentStep.toString())
  }, [currentStep])

  useEffect(() => {
    if (showHint) {
      hintTimerRef.current = setTimeout(() => setShowHint(false), 5000)
      return () => {
        if (hintTimerRef.current) clearTimeout(hintTimerRef.current)
      }
    }
  }, [showHint])

  const checkStepCompletion = useCallback(() => {
    if (!step || step.id === 'complete') return false

    switch (step.expectedAction) {
      case 'draw':
        return activeTool === step.expectedTool && shapes.length > completedActions.size
      case 'move':
        return activeTool === 'select'
      case 'delete':
        return true
      case 'zoom':
        return viewport.zoom !== 1
      default:
        return false
    }
  }, [step, activeTool, shapes, completedActions, viewport.zoom])

  const handleNextStep = useCallback(() => {
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      setShowHint(false)

      if (nextStep >= TUTORIAL_STEPS.length - 1) {
        localStorage.setItem(TUTORIAL_STORAGE_KEY, 'true')
        localStorage.removeItem(TUTORIAL_STEP_KEY)
        setIsVisible(false)
        showSuccess('教程完成！现在可以自由绘图了')
        track('tutorial_complete')
        onComplete?.()
      }
    }
  }, [currentStep, onComplete])

  const handleSkip = useCallback(() => {
    localStorage.setItem(TUTORIAL_STORAGE_KEY, 'true')
    localStorage.removeItem(TUTORIAL_STEP_KEY)
    setIsVisible(false)
    track('tutorial_skipped')
    onComplete?.()
  }, [onComplete])

  const handleRestart = useCallback(() => {
    localStorage.removeItem(TUTORIAL_STORAGE_KEY)
    localStorage.removeItem(TUTORIAL_STEP_KEY)
    setCurrentStep(0)
    setIsVisible(true)
    setCompletedActions(new Set())
    track('tutorial_restart')
  }, [])

  const handleAutoDetect = useCallback(() => {
    if (checkStepCompletion()) {
      setCompletedActions((prev) => new Set([...prev, step.id]))
      handleNextStep()
    }
  }, [checkStepCompletion, step, handleNextStep])

  useEffect(() => {
    handleAutoDetect()
  }, [shapes.length, activeTool, viewport.zoom, handleAutoDetect])

  if (!isVisible || isCompleted) return null

  return (
    <div className="tutorial-overlay" onClick={(e) => e.target === e.currentTarget && handleSkip()}>
      <div className="tutorial-container">
        <div className="tutorial-header">
          <div className="tutorial-progress">
            <span className="tutorial-step-count">{currentStep + 1} / {TUTORIAL_STEPS.length}</span>
            <div className="tutorial-progress-bar">
              <div
                className="tutorial-progress-fill"
                style={{ width: `${((currentStep + 1) / TUTORIAL_STEPS.length) * 100}%` }}
              />
            </div>
          </div>
          <button className="tutorial-close-btn" onClick={handleSkip} title="跳过教程">
            跳过
          </button>
        </div>

        <div className="tutorial-body">
          <h2 className="tutorial-title">{step.title}</h2>
          <p className="tutorial-description">{step.description}</p>

          <div className="tutorial-instruction">
            <span className="instruction-icon">📌</span>
            <span className="instruction-text">{step.instruction}</span>
          </div>

          {showHint && step.hint && (
            <div className="tutorial-hint">
              <span className="hint-icon">💡</span>
              <span className="hint-text">{step.hint}</span>
            </div>
          )}

          {!showHint && step.hint && (
            <button className="tutorial-show-hint" onClick={() => setShowHint(true)}>
              显示提示
            </button>
          )}
        </div>

        <div className="tutorial-footer">
          {step.skipable ? (
            <button className="tutorial-btn-secondary" onClick={handleNextStep}>
              跳过此步骤
            </button>
          ) : (
            <div />
          )}
          <button
            className="tutorial-btn-primary"
            onClick={handleNextStep}
          >
            {currentStep < TUTORIAL_STEPS.length - 1 ? '下一步' : '完成'}
          </button>
        </div>

        <style>{`
          .tutorial-overlay {
            position: fixed;
            bottom: ${theme.spacing.xxl};
            left: 50%;
            transform: translateX(-50%);
            z-index: 150;
            width: 480px;
            max-width: 90vw;
          }

          .tutorial-container {
            background: ${theme.colors.bgTertiary};
            border: 1px solid ${theme.colors.border};
            border-radius: ${theme.borderRadius.lg};
            box-shadow: ${theme.shadows.lg};
            overflow: hidden;
            animation: tutorialSlide 0.3s ease;
          }

          @keyframes tutorialSlide {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .tutorial-header {
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            border-bottom: 1px solid ${theme.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .tutorial-progress {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.md};
            flex: 1;
          }

          .tutorial-step-count {
            font-size: 12px;
            color: ${theme.colors.textSecondary};
            font-weight: 500;
            white-space: nowrap;
          }

          .tutorial-progress-bar {
            flex: 1;
            height: 4px;
            background: ${theme.colors.border};
            border-radius: 2px;
            overflow: hidden;
          }

          .tutorial-progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #6366f1, #818cf8);
            border-radius: 2px;
            transition: width ${theme.transitions.normal};
          }

          .tutorial-close-btn {
            background: none;
            border: none;
            color: ${theme.colors.textSecondary};
            font-size: 12px;
            cursor: pointer;
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border-radius: ${theme.borderRadius.sm};
          }

          .tutorial-close-btn:hover {
            background: ${theme.colors.border};
            color: ${theme.colors.textPrimary};
          }

          .tutorial-body {
            padding: ${theme.spacing.xl};
          }

          .tutorial-title {
            margin: 0 0 ${theme.spacing.sm};
            font-size: 18px;
            font-weight: 600;
            color: ${theme.colors.textPrimary};
          }

          .tutorial-description {
            margin: 0 0 ${theme.spacing.md};
            font-size: 14px;
            color: ${theme.colors.textPrimary};
            line-height: 1.5;
          }

          .tutorial-instruction {
            background: ${theme.colors.border};
            border-radius: ${theme.borderRadius.md};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            margin-bottom: ${theme.spacing.sm};
          }

          .instruction-icon {
            font-size: 16px;
          }

          .instruction-text {
            font-size: 13px;
            color: ${theme.colors.textPrimary};
            font-weight: 500;
          }

          .tutorial-hint {
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.3);
            border-radius: ${theme.borderRadius.md};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            animation: hintFade 0.3s ease;
          }

          @keyframes hintFade {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .hint-icon {
            font-size: 16px;
          }

          .hint-text {
            font-size: 13px;
            color: #818cf8;
          }

          .tutorial-show-hint {
            background: none;
            border: none;
            color: #6366f1;
            font-size: 12px;
            cursor: pointer;
            padding: ${theme.spacing.xs} 0;
          }

          .tutorial-show-hint:hover {
            color: #818cf8;
            text-decoration: underline;
          }

          .tutorial-footer {
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            border-top: 1px solid ${theme.colors.border};
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .tutorial-btn-secondary {
            background: none;
            border: none;
            color: ${theme.colors.textSecondary};
            font-size: 13px;
            cursor: pointer;
            padding: 8px ${theme.spacing.md};
            border-radius: ${theme.borderRadius.md};
          }

          .tutorial-btn-secondary:hover {
            background: ${theme.colors.border};
            color: ${theme.colors.textPrimary};
          }

          .tutorial-btn-primary {
            background: #6366f1;
            color: ${theme.colors.bgPrimary};
            border: none;
            padding: 8px ${theme.spacing.lg};
            border-radius: ${theme.borderRadius.md};
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: background ${theme.transitions.fast};
          }

          .tutorial-btn-primary:hover {
            background: #4f46e5;
          }
        `}</style>
      </div>
    </div>
  )
}

export function TutorialTrigger({ onClick }: { onClick?: () => void }) {
  const handleClick = useCallback(() => {
    localStorage.removeItem(TUTORIAL_STORAGE_KEY)
    localStorage.removeItem(TUTORIAL_STEP_KEY)
    onClick?.()
    track('tutorial_restart')
  }, [onClick])

  return (
    <button className="tutorial-trigger-btn" onClick={handleClick} title="重新开始教程">
      教程
    </button>
  )
}
