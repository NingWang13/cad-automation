import { useState, useCallback, useEffect, useRef } from 'react'
import { useLLMStore } from '../store/llmStore'
import { theme } from '../theme'
import { ModelSetting } from '../types/llm'
import { ModelSettingsLogo } from './ModelSettingsLogo'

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

interface SavedSettings {
  [modelId: string]: Record<string, number>
}

function loadSavedSettings(): SavedSettings {
  try {
    const saved = localStorage.getItem('model-settings')
    if (saved) return JSON.parse(saved)
  } catch {
    // ignore
  }
  return {}
}

function saveSettings(settings: SavedSettings) {
  try {
    localStorage.setItem('model-settings', JSON.stringify(settings))
  } catch {
    // ignore
  }
}

export function ModelSettingsPanel() {
  const { getSelectedProvider, getSelectedModel } = useLLMStore()
  const [isOpen, setIsOpen] = useState(false)
  const [localValues, setLocalValues] = useState<Record<string, number>>({})
  const panelRef = useRef<HTMLDivElement>(null)

  const currentModel = getSelectedModel()
  const currentProvider = getSelectedProvider()

  const savedSettings = loadSavedSettings()

  useEffect(() => {
    if (currentModel?.id) {
      const modelSaved = savedSettings[currentModel.id] || {}
      const defaults: Record<string, number> = {}
      if (currentModel.settings) {
        Object.entries(currentModel.settings).forEach(([key, setting]) => {
          defaults[key] = modelSaved[key] !== undefined ? modelSaved[key] : setting.default
        })
      }
      setLocalValues(defaults)
    }
  }, [currentModel?.id])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen && panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleValueChange = useCallback((key: string, value: number) => {
    setLocalValues((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleSave = useCallback(() => {
    if (!currentModel) return
    const allSaved = loadSavedSettings()
    allSaved[currentModel.id] = { ...localValues }
    saveSettings(allSaved)
    setIsOpen(false)
  }, [currentModel, localValues])

  const handleReset = useCallback(() => {
    if (!currentModel?.settings) return
    const defaults: Record<string, number> = {}
    Object.entries(currentModel.settings).forEach(([key, setting]) => {
      defaults[key] = setting.default
    })
    setLocalValues(defaults)
  }, [currentModel])

  if (!currentModel || !currentModel.settings || Object.keys(currentModel.settings).length === 0) {
    return null
  }

  return (
    <>
      <button
        className="model-settings-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="模型参数设置"
      >
        <ModelSettingsLogo size={16} />
      </button>

      {isOpen && (
        <div className="model-settings-panel" ref={panelRef}>
          <div className="settings-panel-header">
            <div className="settings-panel-title-row">
              <span className="settings-panel-title">模型参数设置</span>
              <button className="settings-panel-close" onClick={() => setIsOpen(false)}>×</button>
            </div>
            <div className="settings-panel-model-info">
              <span className="model-info-provider">{currentProvider?.name}</span>
              <span className="model-info-sep">/</span>
              <span className="model-info-name">{currentModel.name}</span>
            </div>
          </div>

          <div className="settings-panel-body">
            {Object.entries(currentModel.settings).map(([key, setting]) => (
              <div key={key} className="setting-item">
                <div className="setting-header">
                  <span className="setting-label">{SETTING_LABELS[key] || key}</span>
                  <span className="setting-value">{localValues[key]?.toFixed(key === 'topP' || key === 'temperature' ? (key === 'topP' ? 3 : 1) : 0)}</span>
                </div>
                <div className="setting-desc">{SETTING_DESCS[key] || ''}</div>
                <div className="setting-control">
                  <input
                    type="range"
                    className="setting-slider"
                    min={setting.min}
                    max={setting.max}
                    step={setting.step}
                    value={localValues[key] ?? setting.default}
                    onChange={(e) => handleValueChange(key, parseFloat(e.target.value))}
                  />
                  <div className="setting-range">
                    <span>{setting.min}</span>
                    <span>{setting.max}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="settings-panel-footer">
            <button className="settings-reset-btn" onClick={handleReset}>
              恢复默认
            </button>
            <button className="settings-save-btn" onClick={handleSave}>
              保存设置
            </button>
          </div>
        </div>
      )}

      <style>{`
        .model-settings-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .model-settings-btn:hover {
          background: ${theme.colors.bgHover};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
        }

        .settings-icon {
          line-height: 1;
        }

        .model-settings-panel {
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          width: 380px;
          max-height: 500px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.lg};
          box-shadow: ${theme.shadows.lg};
          overflow: hidden;
          z-index: 90;
          animation: slideUp 0.2s ease;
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

        .settings-panel-header {
          padding: ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .settings-panel-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: ${theme.spacing.xs};
        }

        .settings-panel-title {
          font-size: 14px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .settings-panel-close {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 18px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
        }

        .settings-panel-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-panel-model-info {
          font-size: 12px;
          color: ${theme.colors.textMuted};
        }

        .model-info-provider {
          color: ${theme.colors.textSecondary};
        }

        .model-info-sep {
          margin: 0 ${theme.spacing.xs};
        }

        .model-info-name {
          color: ${theme.colors.accent};
          font-weight: 500;
        }

        .settings-panel-body {
          padding: ${theme.spacing.md};
          overflow-y: auto;
          max-height: 340px;
        }

        .setting-item {
          margin-bottom: ${theme.spacing.md};
        }

        .setting-item:last-child {
          margin-bottom: 0;
        }

        .setting-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 4px;
        }

        .setting-label {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .setting-value {
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          color: ${theme.colors.accent};
          font-weight: 600;
          min-width: 40px;
          text-align: right;
        }

        .setting-desc {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          margin-bottom: ${theme.spacing.xs};
          line-height: 1.4;
        }

        .setting-control {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        }

        .setting-slider {
          flex: 1;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background: ${theme.colors.bgTertiary};
          border-radius: 2px;
          outline: none;
          cursor: pointer;
        }

        .setting-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: ${theme.colors.accent};
          cursor: pointer;
          border: 2px solid ${theme.colors.bgSecondary};
          box-shadow: 0 0 0 1px ${theme.colors.accent};
        }

        .setting-slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: ${theme.colors.accent};
          cursor: pointer;
          border: 2px solid ${theme.colors.bgSecondary};
        }

        .setting-range {
          display: flex;
          justify-content: space-between;
          width: 60px;
          font-family: ${theme.fonts.mono};
          font-size: 10px;
          color: ${theme.colors.textDisabled};
        }

        .settings-panel-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .settings-reset-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: transparent;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .settings-reset-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-save-btn {
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          background: ${theme.colors.accent};
          border: none;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.bgPrimary};
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .settings-save-btn:hover {
          background: ${theme.colors.accentHover};
        }
      `}</style>
    </>
  )
}
