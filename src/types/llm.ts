export interface LLMProvider {
  id: string
  name: string
  vendor: string
  description: string
  icon: string
  models: LLMModel[]
  isCustom: boolean
  apiEndpoint?: string
}

export interface ModelSetting {
  min: number
  max: number
  default: number
  step: number
}

export interface LLMModel {
  id: string
  name: string
  providerId: string
  description: string
  maxTokens: number
  supportsVision: boolean
  supportsFunctionCalling: boolean
  settings?: Record<string, ModelSetting>
}

export interface LLMConfig {
  providerId: string
  modelId: string
  apiKey: string
  apiEndpoint?: string
}

export interface LLMGenerationRequest {
  model: string
  prompt: string
  apiKey: string
  apiEndpoint?: string
  maxTokens?: number
  temperature?: number
  topP?: number
}

export interface LLMGenerationResponse {
  success: boolean
  content?: string
  error?: string
  shapes?: GeneratedShape[]
}

export interface GeneratedShape {
  type: string
  properties: Record<string, any>
  description: string
}

export interface LLMState {
  selectedProvider: string | null
  selectedModel: string | null
  customProviders: LLMProvider[]
  configs: Record<string, LLMConfig>
  isGenerating: boolean
  generationError: string | null
}
