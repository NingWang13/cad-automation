import { useState, useCallback, useRef, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useLLMStore } from '../store/llmStore'
import { useDrawPropertiesStore } from '../store/drawPropertiesStore'
import { theme } from '../theme'
import { CADShape } from '../types/canvas'
import { ModelSetting } from '../types/llm'
import { ModelSettingsLogo } from './ModelSettingsLogo'
import { ImageUpload } from './ImageUpload'
import { AICapabilityGuide } from './AICapabilityGuide'

const STORAGE_KEY = 'ai-draw-expanded'
const SETTINGS_STORAGE_KEY = 'model-settings'

function loadExpandedState(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'true'
  } catch {
    return false
  }
}

function saveExpandedState(value: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, String(value))
  } catch {
    // ignore
  }
}

function loadSavedSettings(): Record<string, Record<string, number>> {
  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // ignore
  }
  return {}
}

function saveSettings(settings: Record<string, Record<string, number>>) {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // ignore
  }
}

const SETTING_LABELS: Record<string, string> = {
  temperature: 'Temperature',
  topP: 'Top P',
  topK: 'Top K',
  frequencyPenalty: 'Frequency Penalty',
  presencePenalty: 'Presence Penalty',
  penaltyScore: 'Penalty Score',
  maxTokens: 'Max Tokens',
}

const SETTING_DESCS: Record<string, string> = {
  temperature: '控制输出的随机性，值越高越有创意，值越低越确定',
  topP: '核采样阈值，控制生成文本的多样性',
  topK: '从概率最高的K个词中采样',
  frequencyPenalty: '降低重复词元的出现频率',
  presencePenalty: '鼓励模型谈论新话题',
  penaltyScore: '重复惩罚系数，值越高重复越少',
  maxTokens: '单次生成的最大token数量',
}

function ModelSettingSlider({
  settingKey,
  setting,
  savedSettings,
  currentModelId,
  onValueChange,
}: {
  settingKey: string
  setting: ModelSetting
  savedSettings: Record<string, Record<string, number>>
  currentModelId: string
  onValueChange: (key: string, value: number) => void
}) {
  const modelSaved = savedSettings[currentModelId] || {}
  const currentValue = modelSaved[settingKey] !== undefined ? modelSaved[settingKey] : setting.default
  const [localValue, setLocalValue] = useState(currentValue)

  useEffect(() => {
    setLocalValue(modelSaved[settingKey] !== undefined ? modelSaved[settingKey] : setting.default)
  }, [modelSaved[settingKey], setting.default])

  const handleChange = (value: number) => {
    setLocalValue(value)
    onValueChange(settingKey, value)
  }

  return (
    <div className="setting-item">
      <div className="setting-header">
        <span className="setting-label">{SETTING_LABELS[settingKey] || settingKey}</span>
        <span className="setting-value">{localValue?.toFixed(settingKey === 'topP' || settingKey === 'temperature' ? (settingKey === 'topP' ? 3 : 1) : 0)}</span>
      </div>
      <div className="setting-desc">{SETTING_DESCS[settingKey] || ''}</div>
      <div className="setting-control">
        <input
          type="range"
          className="setting-slider"
          min={setting.min}
          max={setting.max}
          step={setting.step}
          value={localValue}
          onChange={(e) => handleChange(parseFloat(e.target.value))}
        />
        <div className="setting-range">
          <span>{setting.min}</span>
          <span>{setting.max}</span>
        </div>
      </div>
    </div>
  )
}

export function AIDrawPanel() {
  const [input, setInput] = useState('')
  const [isExpanded, setIsExpanded] = useState(loadExpandedState)
  const [showModelPicker, setShowModelPicker] = useState(false)
  const [showModelSettings, setShowModelSettings] = useState(false)
  const [savedSettings, setSavedSettings] = useState<Record<string, Record<string, number>>>(loadSavedSettings)
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({})
  const [imageDescription, setImageDescription] = useState('')
  const [hasImage, setHasImage] = useState(false)
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [showAIGuide, setShowAIGuide] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const modelPickerRef = useRef<HTMLDivElement>(null)
  const modelSettingsRef = useRef<HTMLDivElement>(null)
  const imageUploadRef = useRef<HTMLDivElement>(null)

  const { addShape, pushHistory } = useCanvasStore()
  const currentProps = useDrawPropertiesStore.getState().getCurrentProperties()
  const {
    selectedProvider,
    selectedModel,
    generate,
    isGenerating,
    generationError,
    getSelectedProvider,
    getSelectedModel,
    getAllProviders,
    setSelectedProvider,
    setSelectedModel,
  } = useLLMStore()

  const currentProvider = getSelectedProvider()
  const currentModel = getSelectedModel()
  const allProviders = getAllProviders()

  useEffect(() => {
    if (textareaRef.current && isExpanded) {
      textareaRef.current.focus()
    }
  }, [isExpanded])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showModelPicker && modelPickerRef.current && !modelPickerRef.current.contains(e.target as Node)) {
        setShowModelPicker(false)
      }
      if (showModelSettings && modelSettingsRef.current && !modelSettingsRef.current.contains(e.target as Node)) {
        setShowModelSettings(false)
      }
      if (showImageUpload && imageUploadRef.current && !imageUploadRef.current.contains(e.target as Node)) {
        setShowImageUpload(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showModelPicker, showModelSettings, showImageUpload])

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => {
      const next = !prev
      saveExpandedState(next)
      return next
    })
  }, [])

  const handleSettingsSave = useCallback(() => {
    if (!currentModel) return
    const allSaved = loadSavedSettings()
    allSaved[currentModel.id] = { ...sliderValues }
    saveSettings(allSaved)
    setSavedSettings(allSaved)
    setShowModelSettings(false)
  }, [currentModel, sliderValues])

  const handleSettingsReset = useCallback(() => {
    if (!currentModel?.settings) return
    const defaults: Record<string, number> = {}
    Object.entries(currentModel.settings).forEach(([key, setting]) => {
      defaults[key] = setting.default
    })
    setSliderValues(defaults)
    const allSaved = loadSavedSettings()
    delete allSaved[currentModel.id]
    saveSettings(allSaved)
    setSavedSettings(allSaved)
  }, [currentModel])

  const handleSliderChange = useCallback((key: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [key]: value }))
  }, [])

  const parseGeneratedShapes = useCallback((shapes: any[]): CADShape[] => {
    return shapes.map((shape, index) => {
      const id = `ai_shape_${Date.now()}_${index}`
      const baseShape: CADShape = {
        id,
        type: shape.type || 'rectangle',
        points: [],
        properties: {
          color: shape.properties?.color || currentProps.color,
          strokeWidth: shape.properties?.strokeWidth || currentProps.strokeWidth,
          fill: shape.properties?.fill || currentProps.fill,
          lineType: shape.properties?.lineType || currentProps.lineType,
        },
        selected: false,
        locked: false,
        visible: true,
      }

      switch (shape.type) {
        case 'rectangle':
          baseShape.points = [
            { x: shape.properties?.x || 100, y: shape.properties?.y || 100 },
            {
              x: (shape.properties?.x || 100) + (shape.properties?.width || 200),
              y: (shape.properties?.y || 100) + (shape.properties?.height || 150),
            },
          ]
          baseShape.properties.width = shape.properties?.width || 200
          baseShape.properties.height = shape.properties?.height || 150
          break

        case 'circle':
          baseShape.points = [
            { x: shape.properties?.x || 200, y: shape.properties?.y || 200 },
            { x: (shape.properties?.x || 200) + (shape.properties?.radius || 50), y: shape.properties?.y || 200 },
          ]
          baseShape.properties.radius = shape.properties?.radius || 50
          break

        case 'line':
          baseShape.points = [
            { x: shape.properties?.x1 || 100, y: shape.properties?.y1 || 100 },
            { x: shape.properties?.x2 || 300, y: shape.properties?.y2 || 300 },
          ]
          break

        case 'ellipse':
          baseShape.points = [
            { x: shape.properties?.x || 200, y: shape.properties?.y || 200 },
            { x: (shape.properties?.x || 200) + (shape.properties?.radiusX || 80), y: (shape.properties?.y || 200) + (shape.properties?.radiusY || 50) },
          ]
          baseShape.properties.radiusX = shape.properties?.radiusX || 80
          baseShape.properties.radiusY = shape.properties?.radiusY || 50
          break

        case 'polygon':
          const sides = shape.properties?.sides || 6
          const centerX = shape.properties?.x || 200
          const centerY = shape.properties?.y || 200
          const radius = shape.properties?.radius || 50
          baseShape.points = Array.from({ length: sides }, (_, i) => {
            const angle = (Math.PI * 2 * i) / sides - Math.PI / 2
            return {
              x: centerX + radius * Math.cos(angle),
              y: centerY + radius * Math.sin(angle),
            }
          })
          break

        case 'text':
          baseShape.points = [{ x: shape.properties?.x || 200, y: shape.properties?.y || 200 }]
          baseShape.properties.text = shape.properties?.text || '文本'
          break

        case 'arc':
          baseShape.points = [
            { x: shape.properties?.x || 200, y: shape.properties?.y || 200 },
            { x: (shape.properties?.x || 200) + (shape.properties?.radius || 50), y: shape.properties?.y || 200 },
          ]
          baseShape.properties.radius = shape.properties?.radius || 50
          break

        default:
          baseShape.points = [
            { x: 100, y: 100 },
            { x: 300, y: 250 },
          ]
      }

      return baseShape
    })
  }, [])

  const handleSubmit = useCallback(async () => {
    if (!input.trim() || isGenerating) return

    if (!selectedProvider || !selectedModel) {
      useLLMStore.getState().setGenerationError('请先选择AI模型')
      return
    }

    let finalPrompt = input.trim()

    if (hasImage && imageDescription) {
      finalPrompt = `【图片参考内容】${imageDescription}\n\n【用户补充需求】${input.trim()}\n\n请综合以上图片内容和用户需求，生成对应的CAD图形。`
    }

    const result = await generate({
      model: selectedModel,
      prompt: finalPrompt,
      maxTokens: 4096,
      temperature: 0.3,
      topP: 0.9,
    })

    if (result.success && result.shapes && result.shapes.length > 0) {
      const shapes = parseGeneratedShapes(result.shapes)
      shapes.forEach((shape) => {
        addShape(shape)
      })
      pushHistory()
      setInput('')
    }
  }, [input, isGenerating, selectedProvider, selectedModel, generate, addShape, pushHistory, parseGeneratedShapes, hasImage, imageDescription])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
    if (e.key === 'Escape') {
      setIsExpanded(false)
      saveExpandedState(false)
    }
  }, [handleSubmit])

  const handleTextareaInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [])

  const handleImageAnalyzed = useCallback((_description: string, _imageFile: { file: File; preview: string; name: string; size: number; type: string }) => {
    setImageDescription(_description)
    setHasImage(true)
  }, [])

  const handleImageClear = useCallback(() => {
    setImageDescription('')
    setHasImage(false)
  }, [])

  return (
    <div className={`ai-draw-panel ${isExpanded ? 'expanded' : ''}`}>
      <div
        className="ai-draw-header"
        onClick={toggleExpanded}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggleExpanded()
          }
        }}
      >
        <div className="ai-draw-icon"><ModelSettingsLogo size={16} variant="icon" /></div>
        <div className="ai-draw-info">
          <span className="ai-draw-title">AI 绘图</span>
          {currentProvider && currentModel && (
            <span className="ai-draw-model">
              {currentProvider.name} / {currentModel.name}
            </span>
          )}
        </div>
        <button
          className="ai-draw-help-btn"
          onClick={(e) => {
            e.stopPropagation()
            setShowAIGuide(true)
          }}
          title="AI 功能说明"
        >
          ?
        </button>
        <div className={`ai-draw-toggle ${isExpanded ? 'open' : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="ai-draw-content-wrapper">
        <div className="ai-draw-content">
          <div className="ai-draw-input-wrapper">
            <textarea
              ref={textareaRef}
              className="ai-draw-textarea"
              value={input}
              onChange={handleTextareaInput}
              onKeyDown={handleKeyDown}
              placeholder={hasImage ? "补充描述你的绘图需求（可选）..." : "描述你想绘制的内容...&#10;例如：画一个宽200mm高150mm的红色矩形，中心有一个直径50mm的圆"}
              rows={3}
            />
          </div>

          {generationError && (
            <div className="ai-draw-error">
              <span className="error-icon">⚠</span>
              <span className="error-text">{generationError}</span>
            </div>
          )}

          <div className="ai-draw-actions">
            <div className="ai-draw-model-selector">
              <button
                className="ai-draw-model-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowModelPicker(!showModelPicker)
                }}
                title="切换AI模型"
              >
                <span className="model-icon">{currentProvider?.icon || '🤖'}</span>
                <span className="model-label">
                  {currentProvider && currentModel
                    ? `${currentProvider.name} / ${currentModel.name}`
                    : '选择模型'}
                </span>
                <span className={`model-arrow ${showModelPicker ? 'open' : ''}`}>▾</span>
              </button>

              {showModelPicker && (
                <div className="model-picker-dropdown" ref={modelPickerRef}>
                  <div className="model-picker-header">
                    <span className="model-picker-title">选择AI模型</span>
                    <button className="model-picker-close" onClick={() => setShowModelPicker(false)}>×</button>
                  </div>
                  <div className="model-picker-list">
                    {allProviders.map((provider) => (
                      <div key={provider.id} className="model-provider-group">
                        <div className="model-provider-header">
                          <span className="model-provider-icon">{provider.icon}</span>
                          <span className="model-provider-name">{provider.name}</span>
                        </div>
                        <div className="model-provider-models">
                          {provider.models.map((model) => {
                            const isSelected = selectedProvider === provider.id && selectedModel === model.id
                            return (
                              <button
                                key={model.id}
                                className={`model-item ${isSelected ? 'selected' : ''}`}
                                onClick={() => {
                                  setSelectedProvider(provider.id)
                                  setSelectedModel(model.id)
                                  setShowModelPicker(false)
                                }}
                              >
                                <span className="model-item-name">{model.name}</span>
                                <span className="model-item-desc">{model.description}</span>
                                {isSelected && <span className="model-check">✓</span>}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              className="ai-draw-settings-btn"
              onClick={(e) => {
                e.stopPropagation()
                setShowModelSettings(!showModelSettings)
              }}
              title="模型参数设置"
            >
              <ModelSettingsLogo size={14} />
            </button>

            <button
              className="ai-draw-image-btn"
              onClick={(e) => {
                e.stopPropagation()
                setShowImageUpload(!showImageUpload)
              }}
              title="上传图片参考"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                <circle cx="4.5" cy="4.5" r="1.5" stroke="currentColor" strokeWidth="1"/>
                <path d="M1 9.5L4 6.5L6.5 9L9 6L13 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {showImageUpload && (
              <div className="image-upload-dropdown" ref={imageUploadRef}>
                <ImageUpload
                  onImageAnalyzed={handleImageAnalyzed}
                  onClear={handleImageClear}
                  disabled={isGenerating}
                />
              </div>
            )}

            {showModelSettings && currentModel && currentModel.settings && Object.keys(currentModel.settings).length > 0 && (
              <div className="model-settings-inline" ref={modelSettingsRef}>
                <div className="model-settings-inline-header">
                  <div className="model-settings-inline-title-row">
                    <span className="model-settings-inline-title">模型参数设置</span>
                    <button className="model-settings-inline-close" onClick={() => setShowModelSettings(false)}>×</button>
                  </div>
                  <div className="model-settings-inline-model-info">
                    <span className="model-info-provider">{currentProvider?.name}</span>
                    <span className="model-info-sep">/</span>
                    <span className="model-info-name">{currentModel.name}</span>
                  </div>
                </div>

                <div className="model-settings-inline-body">
                  {Object.entries(currentModel.settings).map(([key, setting]) => (
                    <ModelSettingSlider
                      key={key}
                      settingKey={key}
                      setting={setting}
                      savedSettings={savedSettings}
                      currentModelId={currentModel.id}
                      onValueChange={handleSliderChange}
                    />
                  ))}
                </div>

                <div className="model-settings-inline-footer">
                  <button className="model-settings-reset-btn" onClick={handleSettingsReset}>
                    恢复默认
                  </button>
                  <button className="model-settings-save-btn" onClick={handleSettingsSave}>
                    保存设置
                  </button>
                </div>
              </div>
            )}

            <button
              className={`ai-draw-submit ${input.trim() && !isGenerating ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handleSubmit()
              }}
              disabled={!input.trim() || isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="loading-spinner">⟳</span>
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <span>✦</span>
                  <span>生成图形</span>
                </>
              )}
            </button>
            <span className="ai-draw-hint">Enter 发送</span>
          </div>
        </div>
      </div>

      {showAIGuide && (
        <AICapabilityGuide onClose={() => setShowAIGuide(false)} />
      )}

      <style>{`
        .ai-draw-panel {
          position: fixed;
          bottom: 56px;
          left: 210px;
          right: 330px;
          z-index: 80;
          transition: all ${theme.transitions.normal};
        }

        @media (max-width: 1200px) {
          .ai-draw-panel {
            left: 180px;
            right: 280px;
          }
        }

        @media (max-width: 900px) {
          .ai-draw-panel {
            left: 10px;
            right: 10px;
          }
        }

        .ai-draw-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .ai-draw-header:hover {
          border-color: ${theme.colors.bgActive};
          background: ${theme.colors.bgHover};
        }

        .ai-draw-header:active {
          transform: scale(0.99);
        }

        .ai-draw-panel.expanded .ai-draw-header {
          border-radius: ${theme.borderRadius.lg} ${theme.borderRadius.lg} 0 0;
          border-bottom-color: transparent;
          box-shadow: none;
        }

        .ai-draw-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
        }

        .ai-draw-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }

        .ai-draw-title {
          font-family: ${theme.fonts.display};
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .ai-draw-model {
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textMuted};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ai-draw-toggle {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${theme.colors.textMuted};
          transition: transform ${theme.transitions.normal};
          flex-shrink: 0;
        }

        .ai-draw-help-btn {
          width: 22px;
          height: 22px;
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          color: ${theme.colors.textMuted};
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .ai-draw-help-btn:hover {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          border-color: ${theme.colors.accent};
        }

        .ai-draw-toggle.open {
          transform: rotate(180deg);
        }

        .ai-draw-content-wrapper {
          max-height: 0;
          overflow: hidden;
          transition: max-height ${theme.transitions.slow} ease;
        }

        .ai-draw-panel.expanded .ai-draw-content-wrapper {
          max-height: 600px;
        }

        .ai-draw-content {
          padding: 20px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-top: none;
          border-radius: 0 0 ${theme.borderRadius.lg} ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
        }

        .ai-draw-input-wrapper {
          margin-bottom: 12px;
        }

        .ai-draw-textarea {
          width: 100%;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.body};
          font-size: 14px;
          padding: 14px;
          outline: none;
          resize: vertical;
          min-height: 100px;
          max-height: 240px;
          line-height: 1.6;
          transition: border-color ${theme.transitions.fast};
          box-sizing: border-box;
        }

        .ai-draw-textarea:focus {
          border-color: ${theme.colors.accent};
        }

        .ai-draw-textarea::placeholder {
          color: ${theme.colors.textDisabled};
        }

        .ai-draw-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: ${theme.borderRadius.md};
          margin-bottom: 12px;
        }

        .error-icon {
          font-size: 16px;
          color: ${theme.colors.error};
        }

        .error-text {
          font-size: 13px;
          color: ${theme.colors.error};
        }

        .ai-draw-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
          flex-wrap: wrap;
        }

        .ai-draw-model-selector {
          position: relative;
          flex-shrink: 0;
        }

        .ai-draw-model-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.display};
          font-size: 13px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          white-space: nowrap;
          flex-shrink: 0;
        }

        .ai-draw-model-btn:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.textPrimary};
        }

        .ai-draw-model-btn:active {
          transform: scale(0.97);
        }

        .model-icon {
          font-size: 16px;
        }

        .model-label {
          max-width: 160px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .model-arrow {
          font-size: 11px;
          transition: transform ${theme.transitions.fast};
        }

        .model-arrow.open {
          transform: rotate(180deg);
        }

        .model-picker-dropdown {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 0;
          width: 400px;
          max-height: 520px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          overflow: hidden;
          z-index: 90;
          animation: slideUp 0.2s ease;
        }

        @media (max-width: 600px) {
          .model-picker-dropdown {
            width: 320px;
            max-height: 440px;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .model-picker-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid ${theme.colors.border};
        }

        .model-picker-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .model-picker-close {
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

        .model-picker-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .model-picker-list {
          overflow-y: auto;
          max-height: 460px;
          padding: 8px;
        }

        .model-provider-group {
          margin-bottom: 8px;
        }

        .model-provider-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
        }

        .model-provider-icon {
          font-size: 16px;
        }

        .model-provider-name {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .model-provider-models {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .model-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          text-align: left;
          width: 100%;
        }

        .model-item:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.border};
        }

        .model-item.selected {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.15);
        }

        .model-item-name {
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .model-item-desc {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          margin-left: auto;
          max-width: 140px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .model-check {
          color: ${theme.colors.accent};
          font-weight: bold;
          font-size: 14px;
          margin-left: auto;
        }

        .ai-draw-submit {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: ${theme.colors.textDisabled};
          border: none;
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.bgPrimary};
          font-size: 14px;
          font-weight: 600;
          font-family: ${theme.fonts.display};
          cursor: not-allowed;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .ai-draw-submit.active {
          background: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          cursor: pointer;
        }

        .ai-draw-submit.active:hover {
          background: ${theme.colors.accentHover};
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
        }

        .ai-draw-submit.active:active {
          transform: translateY(0) scale(0.98);
        }

        .ai-draw-submit:disabled {
          opacity: 0.5;
        }

        .loading-spinner {
          display: inline-block;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .ai-draw-hint {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
          white-space: nowrap;
        }

        @media (max-width: 600px) {
          .ai-draw-hint {
            display: none;
          }
          .ai-draw-actions {
            gap: 6px;
          }
          .ai-draw-submit {
            padding: 8px 14px;
            font-size: 13px;
          }
        }

        .ai-draw-settings-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textMuted};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
          padding: 0;
        }

        .ai-draw-settings-btn:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
        }

        .ai-draw-settings-btn:active {
          transform: scale(0.95);
        }

        .ai-draw-image-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textMuted};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
          padding: 0;
        }

        .ai-draw-image-btn:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
        }

        .ai-draw-image-btn:active {
          transform: scale(0.95);
        }

        .image-upload-dropdown {
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          width: 420px;
          max-height: 560px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          overflow-y: auto;
          z-index: 95;
          animation: slideUp 0.2s ease;
          padding: ${theme.spacing.lg};
        }

        @media (max-width: 600px) {
          .image-upload-dropdown {
            width: 320px;
            right: -60px;
            max-height: 480px;
          }
        }

        .model-settings-inline {
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          width: 440px;
          max-height: 560px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          overflow: hidden;
          z-index: 95;
          animation: slideUp 0.2s ease;
        }

        @media (max-width: 600px) {
          .model-settings-inline {
            width: 320px;
          }
        }

        .model-settings-inline-header {
          padding: 16px 18px;
          border-bottom: 1px solid ${theme.colors.border};
        }

        .model-settings-inline-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .model-settings-inline-title {
          font-size: 15px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .model-settings-inline-close {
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

        .model-settings-inline-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .model-settings-inline-model-info {
          font-size: 13px;
          color: ${theme.colors.textMuted};
        }

        .model-settings-inline-body {
          padding: 16px 18px;
          overflow-y: auto;
          max-height: 380px;
        }

        .setting-item {
          margin-bottom: 16px;
        }

        .setting-item:last-child {
          margin-bottom: 0;
        }

        .setting-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .setting-label {
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .setting-value {
          font-family: ${theme.fonts.mono};
          font-size: 13px;
          color: ${theme.colors.accent};
          font-weight: 600;
          min-width: 44px;
          text-align: right;
        }

        .setting-desc {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .setting-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .setting-slider {
          flex: 1;
          height: 6px;
          -webkit-appearance: none;
          appearance: none;
          background: ${theme.colors.bgTertiary};
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }

        .setting-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${theme.colors.accent};
          cursor: pointer;
          border: 2px solid ${theme.colors.bgSecondary};
          box-shadow: 0 0 0 1px ${theme.colors.accent};
        }

        .setting-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${theme.colors.accent};
          cursor: pointer;
          border: 2px solid ${theme.colors.bgSecondary};
        }

        .setting-range {
          display: flex;
          justify-content: space-between;
          width: 64px;
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textDisabled};
        }

        .model-settings-inline-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 14px 18px;
          border-top: 1px solid ${theme.colors.border};
        }

        .model-settings-reset-btn {
          padding: 8px 14px;
          background: transparent;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-size: 13px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .model-settings-reset-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .model-settings-save-btn {
          padding: 8px 16px;
          background: ${theme.colors.accent};
          border: none;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.bgPrimary};
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .model-settings-save-btn:hover {
          background: ${theme.colors.accentHover};
        }
      `}</style>
    </div>
  )
}
