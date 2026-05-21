import { create } from 'zustand'
import { LLMState, LLMProvider, LLMModel, LLMConfig, LLMGenerationRequest, LLMGenerationResponse } from '../types/llm'

const BUILTIN_PROVIDERS: LLMProvider[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    vendor: 'OpenAI',
    description: '领先的AI模型提供商，包括GPT-4等强大模型',
    icon: '🟢',
    isCustom: false,
    models: [
      {
        id: 'gpt-4',
        name: 'GPT-4',
        providerId: 'openai',
        description: '最强大的语言模型，适合复杂任务',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
          frequencyPenalty: { min: -2, max: 2, default: 0, step: 0.1 },
          presencePenalty: { min: -2, max: 2, default: 0, step: 0.1 },
        },
      },
      {
        id: 'gpt-4o',
        name: 'GPT-4o',
        providerId: 'openai',
        description: 'OpenAI最新旗舰多模态模型',
        maxTokens: 16384,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
          frequencyPenalty: { min: -2, max: 2, default: 0, step: 0.1 },
          presencePenalty: { min: -2, max: 2, default: 0, step: 0.1 },
        },
      },
      {
        id: 'gpt-4o-mini',
        name: 'GPT-4o Mini',
        providerId: 'openai',
        description: '轻量高效的GPT-4o版本',
        maxTokens: 16384,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        providerId: 'openai',
        description: '快速且经济的模型选择',
        maxTokens: 4096,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Claude',
    vendor: 'Anthropic',
    description: 'Anthropic开发的Claude系列模型，擅长长文本处理',
    icon: '🟠',
    isCustom: false,
    models: [
      {
        id: 'claude-3-7-sonnet',
        name: 'Claude 3.7 Sonnet',
        providerId: 'anthropic',
        description: 'Claude最新混合推理模型',
        maxTokens: 64000,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.001 },
          topK: { min: 0, max: 500, default: 0, step: 1 },
        },
      },
      {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        providerId: 'anthropic',
        description: '平衡性能和速度的选择',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.001 },
          topK: { min: 0, max: 500, default: 0, step: 1 },
        },
      },
      {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        providerId: 'anthropic',
        description: '最高性能的Claude模型',
        maxTokens: 4096,
        supportsVision: true,
        supportsFunctionCalling: false,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.001 },
        },
      },
      {
        id: 'claude-3-haiku',
        name: 'Claude 3 Haiku',
        providerId: 'anthropic',
        description: '最快速的Claude模型',
        maxTokens: 4096,
        supportsVision: true,
        supportsFunctionCalling: false,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.001 },
        },
      },
    ],
  },
  {
    id: 'google',
    name: 'Gemini',
    vendor: 'Google',
    description: 'Google最新的多模态AI模型',
    icon: '',
    isCustom: false,
    models: [
      {
        id: 'gemini-2.5-pro',
        name: 'Gemini 2.5 Pro',
        providerId: 'google',
        description: 'Google最新旗舰推理模型',
        maxTokens: 65536,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
          topK: { min: 0, max: 40, default: 0, step: 1 },
        },
      },
      {
        id: 'gemini-2.0-flash',
        name: 'Gemini 2.0 Flash',
        providerId: 'google',
        description: '高速多模态模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'gemini-pro',
        name: 'Gemini Pro',
        providerId: 'google',
        description: 'Google强大的语言模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'baidu',
    name: '文心一言',
    vendor: '百度',
    description: '百度开发的中文大语言模型',
    icon: '🔷',
    isCustom: false,
    models: [
      {
        id: 'ernie-bot-4.5',
        name: 'ERNIE Bot 4.5',
        providerId: 'baidu',
        description: '百度最新旗舰大语言模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0.01, max: 1, default: 0.3, step: 0.01 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
          penaltyScore: { min: 1, max: 2, default: 1, step: 0.1 },
        },
      },
      {
        id: 'ernie-bot-4',
        name: 'ERNIE Bot 4.0',
        providerId: 'baidu',
        description: '百度最新一代大语言模型',
        maxTokens: 4096,
        supportsVision: true,
        supportsFunctionCalling: false,
        settings: {
          temperature: { min: 0.01, max: 1, default: 0.3, step: 0.01 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'ernie-bot-3.5',
        name: 'ERNIE Bot 3.5',
        providerId: 'baidu',
        description: '经济高效的中文模型',
        maxTokens: 4096,
        supportsVision: false,
        supportsFunctionCalling: false,
        settings: {
          temperature: { min: 0.01, max: 1, default: 0.3, step: 0.01 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'aliyun',
    name: '通义千问',
    vendor: '阿里巴巴',
    description: '阿里巴巴达摩院开发的大语言模型',
    icon: '🟣',
    isCustom: false,
    models: [
      {
        id: 'qwen-max',
        name: 'Qwen-Max',
        providerId: 'aliyun',
        description: '通义千问最强版本',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
          topK: { min: 0, max: 100, default: 0, step: 1 },
        },
      },
      {
        id: 'qwen-plus',
        name: 'Qwen-Plus',
        providerId: 'aliyun',
        description: '均衡性能的通义千问模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'qwen-turbo',
        name: 'Qwen-Turbo',
        providerId: 'aliyun',
        description: '快速响应的轻量模型',
        maxTokens: 8192,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'zhipu',
    name: '智谱清言',
    vendor: '智谱AI',
    description: '清华大学孵化的智谱AI大模型',
    icon: '🔶',
    isCustom: false,
    models: [
      {
        id: 'glm-4-plus',
        name: 'GLM-4-Plus',
        providerId: 'zhipu',
        description: '智谱最新旗舰模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'glm-4',
        name: 'GLM-4',
        providerId: 'zhipu',
        description: '高性能中文理解模型',
        maxTokens: 4096,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'glm-4-flash',
        name: 'GLM-4-Flash',
        providerId: 'zhipu',
        description: '极速响应的轻量模型',
        maxTokens: 4096,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'tencent',
    name: '腾讯混元',
    vendor: '腾讯',
    description: '腾讯自研的大语言模型',
    icon: '🔵',
    isCustom: false,
    models: [
      {
        id: 'hunyuan-pro',
        name: '混元 Pro',
        providerId: 'tencent',
        description: '腾讯最强性能模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'hunyuan-standard',
        name: '混元 Standard',
        providerId: 'tencent',
        description: '均衡性能的通用模型',
        maxTokens: 4096,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'moonshot',
    name: '月之暗面',
    vendor: '月之暗面',
    description: '支持超长上下文的国产大模型',
    icon: '🌙',
    isCustom: false,
    models: [
      {
        id: 'kimi-k2',
        name: 'Kimi K2',
        providerId: 'moonshot',
        description: '支持200万字超长上下文',
        maxTokens: 131072,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'kimi-plus',
        name: 'Kimi Plus',
        providerId: 'moonshot',
        description: '高性能通用模型',
        maxTokens: 8192,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    vendor: '深度求索',
    description: '开源与商业并重的国产大模型',
    icon: '🔮',
    isCustom: false,
    models: [
      {
        id: 'deepseek-v3',
        name: 'DeepSeek V3',
        providerId: 'deepseek',
        description: '最新开源旗舰模型',
        maxTokens: 8192,
        supportsVision: false,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
      {
        id: 'deepseek-r1',
        name: 'DeepSeek R1',
        providerId: 'deepseek',
        description: '推理增强版模型',
        maxTokens: 8192,
        supportsVision: false,
        supportsFunctionCalling: false,
        settings: {
          temperature: { min: 0, max: 2, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
  {
    id: 'minimax',
    name: 'MiniMax',
    vendor: 'MiniMax',
    description: '专注于对话和角色扮演的国产大模型',
    icon: '',
    isCustom: false,
    models: [
      {
        id: 'abab-6.5',
        name: 'ABAB 6.5',
        providerId: 'minimax',
        description: 'MiniMax最新一代模型',
        maxTokens: 8192,
        supportsVision: true,
        supportsFunctionCalling: true,
        settings: {
          temperature: { min: 0, max: 1, default: 0.3, step: 0.1 },
          topP: { min: 0, max: 1, default: 0.9, step: 0.01 },
        },
      },
    ],
  },
]

interface LLMStore extends LLMState {
  setSelectedProvider: (id: string | null) => void
  setSelectedModel: (id: string | null) => void
  addCustomProvider: (provider: LLMProvider) => void
  removeCustomProvider: (id: string) => void
  setConfig: (providerId: string, config: LLMConfig) => void
  removeConfig: (providerId: string) => void
  generate: (request: Omit<LLMGenerationRequest, 'apiKey' | 'apiEndpoint'>) => Promise<LLMGenerationResponse>
  setIsGenerating: (value: boolean) => void
  setGenerationError: (error: string | null) => void
  getAllProviders: () => LLMProvider[]
  getSelectedProvider: () => LLMProvider | undefined
  getSelectedModel: () => LLMModel | undefined
  getApiKey: () => string
  getApiEndpoint: () => string | undefined
}

const loadFromStorage = (): Partial<LLMState> => {
  try {
    const saved = localStorage.getItem('llm-state')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed && typeof parsed === 'object') {
        return parsed
      }
    }
  } catch (e) {
    console.warn('Failed to load LLM state from storage, using defaults', e)
    localStorage.removeItem('llm-state')
  }
  return {}
}

const saveToStorage = (state: LLMState) => {
  try {
    const toSave = {
      selectedProvider: state.selectedProvider,
      selectedModel: state.selectedModel,
      customProviders: state.customProviders,
      configs: state.configs,
    }
    localStorage.setItem('llm-state', JSON.stringify(toSave))
  } catch (e) {
    console.error('Failed to save LLM state to storage', e)
  }
}

const initialState = loadFromStorage()

export const useLLMStore = create<LLMStore>((set, get) => ({
  selectedProvider: initialState.selectedProvider || 'openai',
  selectedModel: initialState.selectedModel || 'gpt-4o',
  customProviders: initialState.customProviders || [],
  configs: initialState.configs || {},
  isGenerating: false,
  generationError: null,

  setSelectedProvider: (id: string | null) => {
    set({ selectedProvider: id, selectedModel: null })
    const state = get()
    saveToStorage(state)
  },

  setSelectedModel: (id: string | null) => {
    set({ selectedModel: id })
    const state = get()
    saveToStorage(state)
  },

  addCustomProvider: (provider: LLMProvider) => {
    set((state) => ({
      customProviders: [...state.customProviders, provider],
    }))
    const newState = get()
    saveToStorage(newState)
  },

  removeCustomProvider: (id: string) => {
    set((state) => ({
      customProviders: state.customProviders.filter((p) => p.id !== id),
      selectedProvider: state.selectedProvider === id ? null : state.selectedProvider,
      selectedModel: state.selectedProvider === id ? null : state.selectedModel,
    }))
    const newState = get()
    saveToStorage(newState)
  },

  setConfig: (providerId: string, config: LLMConfig) => {
    set((state) => ({
      configs: { ...state.configs, [providerId]: config },
    }))
    const newState = get()
    saveToStorage(newState)
  },

  removeConfig: (providerId: string) => {
    set((state) => {
      const newConfigs = { ...state.configs }
      delete newConfigs[providerId]
      return { configs: newConfigs }
    })
    const newState = get()
    saveToStorage(newState)
  },

  setIsGenerating: (value: boolean) => {
    set({ isGenerating: value })
  },

  setGenerationError: (error: string | null) => {
    set({ generationError: error })
  },

  generate: async (request) => {
    const store = get()
    const apiKey = store.getApiKey()
    const apiEndpoint = store.getApiEndpoint()
    if (!apiKey) {
      return { success: false, error: '请先配置API Key' }
    }

    set({ isGenerating: true, generationError: null })

    try {
      const endpoint = apiEndpoint || 'https://api.openai.com/v1/chat/completions'
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: request.model,
          messages: [
            {
              role: 'system',
              content: '你是一个CAD绘图助手。请根据用户的描述，生成JSON格式的绘图指令。返回格式：{"shapes":[{"type":"rectangle|circle|line|polygon|ellipse|arc|text","properties":{"x":number,"y":number,"width":number,"height":number,"radius":number,"color":"string","strokeWidth":number,"fill":"string","text":"string"},"description":"string"}]}',
            },
            {
              role: 'user',
              content: request.prompt,
            },
          ],
          max_tokens: request.maxTokens || 4096,
          temperature: request.temperature ?? 0.3,
          top_p: request.topP ?? 0.9,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error?.message || `API请求失败: ${response.status}`)
      }

      const data = await response.json()
      const content = data.choices?.[0]?.message?.content

      if (!content) {
        throw new Error('模型返回内容为空')
      }

      let parsed
      try {
        parsed = JSON.parse(content)
      } catch {
        const jsonMatch = content.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0])
        } else {
          throw new Error('模型返回格式不正确，请重试')
        }
      }

      set({ isGenerating: false })
      return {
        success: true,
        content,
        shapes: parsed.shapes || [],
      }
    } catch (error: any) {
      set({ isGenerating: false, generationError: error.message })
      return { success: false, error: error.message }
    }
  },

  getAllProviders: () => {
    const { customProviders } = get()
    return [...BUILTIN_PROVIDERS, ...customProviders]
  },

  getSelectedProvider: () => {
    const { selectedProvider } = get()
    if (!selectedProvider) return undefined
    return get().getAllProviders().find((p) => p.id === selectedProvider)
  },

  getSelectedModel: () => {
    const { selectedModel, selectedProvider } = get()
    if (!selectedModel || !selectedProvider) return undefined
    const provider = get().getAllProviders().find((p) => p.id === selectedProvider)
    return provider?.models.find((m) => m.id === selectedModel)
  },

  getApiKey: () => {
    const { selectedProvider, configs } = get()
    if (!selectedProvider) return ''
    return configs[selectedProvider]?.apiKey || ''
  },

  getApiEndpoint: () => {
    const { selectedProvider, configs } = get()
    if (!selectedProvider) return undefined
    return configs[selectedProvider]?.apiEndpoint
  },
}))
