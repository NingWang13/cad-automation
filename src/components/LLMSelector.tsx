import { useState, useCallback, useRef, useEffect } from 'react'
import { useLLMStore } from '../store/llmStore'
import { LLMProvider } from '../types/llm'
import { theme } from '../theme'

export function LLMSelector() {
  const {
    selectedProvider,
    selectedModel,
    setSelectedProvider,
    setSelectedModel,
    setConfig,
    getAllProviders,
    getSelectedProvider,
    getSelectedModel,
    configs,
    customProviders,
    removeCustomProvider,
  } = useLLMStore()

  const [showDropdown, setShowDropdown] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showAddCustom, setShowAddCustom] = useState(false)
  const [newProviderName, setNewProviderName] = useState('')
  const [newProviderEndpoint, setNewProviderEndpoint] = useState('')
  const [newProviderApiKey, setNewProviderApiKey] = useState('')
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [endpointInput, setEndpointInput] = useState('')
  const [expandedProviders, setExpandedProviders] = useState<Set<string>>(new Set())

  const dropdownRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef<HTMLDivElement>(null)

  const providers = getAllProviders()
  const currentProvider = getSelectedProvider()
  const currentModel = getSelectedModel()

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false)
      }
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowSettings(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelectProvider = useCallback((id: string) => {
    setSelectedProvider(id)
    const provider = providers.find((p) => p.id === id)
    if (provider && provider.models.length > 0) {
      setSelectedModel(provider.models[0].id)
    }
  }, [providers, setSelectedProvider, setSelectedModel])

  const handleSelectModel = useCallback((id: string) => {
    setSelectedModel(id)
    setShowDropdown(false)
  }, [setSelectedModel])

  const handleSaveApiKey = useCallback(() => {
    if (!selectedProvider) return
    setConfig(selectedProvider, {
      providerId: selectedProvider,
      modelId: selectedModel || '',
      apiKey: apiKeyInput,
      apiEndpoint: endpointInput || undefined,
    })
    setShowSettings(false)
    setApiKeyInput('')
    setEndpointInput('')
  }, [selectedProvider, selectedModel, apiKeyInput, endpointInput, setConfig])

  const handleAddCustomProvider = useCallback(() => {
    if (!newProviderName.trim()) return
    const id = `custom_${Date.now()}`
    const newProvider: LLMProvider = {
      id,
      name: newProviderName.trim(),
      vendor: '自定义',
      description: '用户自定义的大模型提供商',
      icon: '⚙️',
      isCustom: true,
      apiEndpoint: newProviderEndpoint || undefined,
      models: [
        {
          id: `${id}_default`,
          name: '默认模型',
          providerId: id,
          description: '自定义提供商的默认模型',
          maxTokens: 4096,
          supportsVision: false,
          supportsFunctionCalling: false,
        },
      ],
    }
    useLLMStore.getState().addCustomProvider(newProvider)
    setConfig(id, {
      providerId: id,
      modelId: `${id}_default`,
      apiKey: newProviderApiKey,
      apiEndpoint: newProviderEndpoint || undefined,
    })
    setSelectedProvider(id)
    setSelectedModel(`${id}_default`)
    setShowAddCustom(false)
    setNewProviderName('')
    setNewProviderEndpoint('')
    setNewProviderApiKey('')
  }, [newProviderName, newProviderEndpoint, newProviderApiKey, setConfig, setSelectedProvider, setSelectedModel])

  const handleRemoveCustomProvider = useCallback((id: string) => {
    removeCustomProvider(id)
  }, [removeCustomProvider])

  const toggleProviderExpand = useCallback((id: string) => {
    setExpandedProviders(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const hasApiKey = selectedProvider ? !!configs[selectedProvider]?.apiKey : false

  return (
    <div className="llm-selector-wrapper">
      <div className="llm-selector" ref={dropdownRef}>
        <div className="llm-trigger" onClick={() => setShowDropdown(!showDropdown)}>
          <span className="llm-trigger-icon"></span>
          <span className="llm-trigger-text">
            {currentProvider ? `${currentProvider.name}${currentModel ? ` / ${currentModel.name}` : ''}` : '选择模型'}
          </span>
          <span className={`llm-trigger-arrow ${showDropdown ? 'open' : ''}`}>▾</span>
        </div>

        {showDropdown && (
          <div className="llm-dropdown">
            <div className="llm-dropdown-header">
              <span className="llm-dropdown-title">选择 AI 模型</span>
              <button
                className="llm-add-custom-btn"
                onClick={() => setShowAddCustom(!showAddCustom)}
              >
                + 自定义
              </button>
            </div>

            {showAddCustom && (
              <div className="add-custom-form">
                <input
                  type="text"
                  className="custom-input"
                  placeholder="提供商名称"
                  value={newProviderName}
                  onChange={(e) => setNewProviderName(e.target.value)}
                />
                <input
                  type="text"
                  className="custom-input"
                  placeholder="API端点 (可选)"
                  value={newProviderEndpoint}
                  onChange={(e) => setNewProviderEndpoint(e.target.value)}
                />
                <input
                  type="password"
                  className="custom-input"
                  placeholder="API Key"
                  value={newProviderApiKey}
                  onChange={(e) => setNewProviderApiKey(e.target.value)}
                />
                <div className="custom-form-actions">
                  <button className="custom-btn confirm" onClick={handleAddCustomProvider}>
                    添加
                  </button>
                  <button className="custom-btn cancel" onClick={() => setShowAddCustom(false)}>
                    取消
                  </button>
                </div>
              </div>
            )}

            <div className="llm-provider-list">
              {providers.map((provider) => {
                const isSelected = selectedProvider === provider.id
                const isExpanded = expandedProviders.has(provider.id)
                return (
                  <div key={provider.id} className="llm-provider-item">
                    <div
                      className={`llm-provider-row ${isSelected ? 'selected' : ''}`}
                      onClick={() => {
                        handleSelectProvider(provider.id)
                        if (provider.models.length > 1) {
                          toggleProviderExpand(provider.id)
                        }
                      }}
                    >
                      <span className="llm-provider-icon">{provider.icon}</span>
                      <div className="llm-provider-info">
                        <span className="llm-provider-name">
                          {provider.name}
                          {provider.isCustom && (
                            <button
                              className="remove-custom-btn"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleRemoveCustomProvider(provider.id)
                              }}
                              title="移除"
                            >
                              ×
                            </button>
                          )}
                        </span>
                        <span className="llm-provider-vendor">{provider.vendor}</span>
                      </div>
                      {provider.models.length > 1 && (
                        <span className={`llm-expand-arrow ${isExpanded ? 'open' : ''}`}></span>
                      )}
                      {isSelected && <span className="llm-check">✓</span>}
                    </div>

                    {isExpanded && provider.models.length > 1 && (
                      <div className="llm-model-list">
                        {provider.models.map((model) => (
                          <div
                            key={model.id}
                            className={`llm-model-item ${selectedModel === model.id ? 'selected' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              handleSelectModel(model.id)
                            }}
                          >
                            <span className="llm-model-name">{model.name}</span>
                            <span className="llm-model-desc">{model.description}</span>
                            <div className="llm-model-tags">
                              {model.supportsVision && <span className="llm-tag">视觉</span>}
                              {model.supportsFunctionCalling && <span className="llm-tag">函数</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <div className="llm-settings-wrapper" ref={settingsRef}>
        <button
          className="llm-settings-btn"
          onClick={() => {
            setShowSettings(!showSettings)
            if (selectedProvider) {
              const config = configs[selectedProvider]
              setApiKeyInput(config?.apiKey || '')
              setEndpointInput(config?.apiEndpoint || '')
            }
          }}
          title="模型设置"
        >
          ⚙
        </button>

        {showSettings && (
          <div className="llm-settings-panel">
            <div className="settings-header">
              <span className="settings-title">模型设置</span>
              <button className="settings-close" onClick={() => setShowSettings(false)}>×</button>
            </div>
            <div className="settings-body">
              <div className="settings-field">
                <label className="field-label">API Key</label>
                <input
                  type="password"
                  className="field-input"
                  placeholder="输入你的API Key"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                />
              </div>
              <div className="settings-field">
                <label className="field-label">API端点 (可选)</label>
                <input
                  type="text"
                  className="field-input"
                  placeholder="https://api.example.com/v1/chat/completions"
                  value={endpointInput}
                  onChange={(e) => setEndpointInput(e.target.value)}
                />
              </div>
              <div className="settings-hint">
                API Key将安全存储在本地浏览器中，不会上传到服务器。
              </div>
            </div>
            <div className="settings-footer">
              <button className="settings-btn cancel" onClick={() => setShowSettings(false)}>
                取消
              </button>
              <button className="settings-btn confirm" onClick={handleSaveApiKey}>
                保存
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .llm-selector-wrapper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .llm-selector {
          position: relative;
          flex: 1;
        }

        .llm-trigger {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          user-select: none;
          min-width: 180px;
        }

        .llm-trigger:hover {
          border-color: ${theme.colors.accent};
          background: ${theme.colors.bgHover};
        }

        .llm-trigger-icon {
          font-size: 18px;
          flex-shrink: 0;
        }

        .llm-trigger-text {
          flex: 1;
          font-family: ${theme.fonts.display};
          font-size: 13px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .llm-trigger-arrow {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          transition: transform ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .llm-trigger-arrow.open {
          transform: rotate(180deg);
        }

        .llm-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          box-shadow: ${theme.shadows.lg};
          z-index: 100;
          max-height: 360px;
          overflow-y: auto;
          animation: dropFadeIn 0.15s ease;
        }

        @keyframes dropFadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .llm-dropdown-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
          position: sticky;
          top: 0;
          background: ${theme.colors.bgSecondary};
          z-index: 1;
        }

        .llm-dropdown-title {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .llm-add-custom-btn {
          padding: 2px ${theme.spacing.sm};
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .llm-add-custom-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.accent};
        }

        .add-custom-form {
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.xs};
        }

        .custom-input {
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.body};
          font-size: 12px;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          outline: none;
        }

        .custom-input:focus {
          border-color: ${theme.colors.accent};
        }

        .custom-input::placeholder {
          color: ${theme.colors.textDisabled};
        }

        .custom-form-actions {
          display: flex;
          gap: ${theme.spacing.xs};
          margin-top: ${theme.spacing.xs};
        }

        .custom-btn {
          flex: 1;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          font-family: ${theme.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .custom-btn.confirm {
          background: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
        }

        .custom-btn.cancel {
          background: transparent;
          color: ${theme.colors.textSecondary};
        }

        .llm-provider-list {
          padding: ${theme.spacing.xs} 0;
        }

        .llm-provider-item {
          border-bottom: 1px solid ${theme.colors.border};
        }

        .llm-provider-item:last-child {
          border-bottom: none;
        }

        .llm-provider-row {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .llm-provider-row:hover {
          background: ${theme.colors.bgHover};
        }

        .llm-provider-row.selected {
          background: ${theme.colors.accentSubtle};
        }

        .llm-provider-icon {
          font-size: 16px;
          flex-shrink: 0;
        }

        .llm-provider-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .llm-provider-name {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .llm-provider-vendor {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .remove-custom-btn {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 14px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
          flex-shrink: 0;
        }

        .remove-custom-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          color: ${theme.colors.error};
        }

        .llm-expand-arrow {
          font-size: 10px;
          color: ${theme.colors.textMuted};
          transition: transform ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .llm-expand-arrow.open {
          transform: rotate(90deg);
        }

        .llm-check {
          color: ${theme.colors.accent};
          font-size: 14px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .llm-model-list {
          padding: 0 ${theme.spacing.md} ${theme.spacing.xs};
          background: ${theme.colors.bgTertiary};
          margin: 0 ${theme.spacing.sm};
          border-radius: ${theme.borderRadius.sm};
        }

        .llm-model-item {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
          transition: all ${theme.transitions.fast};
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .llm-model-item:hover {
          background: ${theme.colors.bgHover};
        }

        .llm-model-item.selected {
          background: ${theme.colors.accentSubtle};
        }

        .llm-model-name {
          font-family: ${theme.fonts.display};
          font-size: 11px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
        }

        .llm-model-desc {
          font-size: 10px;
          color: ${theme.colors.textMuted};
        }

        .llm-model-tags {
          display: flex;
          gap: 4px;
          margin-top: 2px;
        }

        .llm-tag {
          font-size: 9px;
          padding: 1px 4px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textMuted};
        }

        .llm-settings-wrapper {
          position: relative;
        }

        .llm-settings-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          color: ${theme.colors.textSecondary};
          font-size: 16px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
        }

        .llm-settings-btn:hover {
          border-color: ${theme.colors.accent};
          color: ${theme.colors.accent};
          background: ${theme.colors.bgHover};
        }

        .llm-settings-panel {
          position: absolute;
          top: calc(100% + 4px);
          right: 0;
          width: 280px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          box-shadow: ${theme.shadows.lg};
          z-index: 100;
          animation: dropFadeIn 0.15s ease;
        }

        .settings-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
        }

        .settings-title {
          font-family: ${theme.fonts.display};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .settings-close {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${theme.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          border-radius: ${theme.borderRadius.sm};
        }

        .settings-close:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .settings-body {
          padding: ${theme.spacing.md};
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.sm};
        }

        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .field-label {
          font-family: ${theme.fonts.display};
          font-size: 11px;
          font-weight: 500;
          color: ${theme.colors.textSecondary};
        }

        .field-input {
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.body};
          font-size: 12px;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          outline: none;
        }

        .field-input:focus {
          border-color: ${theme.colors.accent};
        }

        .field-input::placeholder {
          color: ${theme.colors.textDisabled};
        }

        .settings-hint {
          font-size: 10px;
          color: ${theme.colors.textMuted};
          line-height: 1.4;
        }

        .settings-footer {
          display: flex;
          gap: ${theme.spacing.xs};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border};
        }

        .settings-btn {
          flex: 1;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          font-family: ${theme.fonts.display};
          font-size: 11px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .settings-btn.confirm {
          background: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
        }

        .settings-btn.cancel {
          background: transparent;
          color: ${theme.colors.textSecondary};
        }
      `}</style>
    </div>
  )
}
