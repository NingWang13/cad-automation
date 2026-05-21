import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useUserStore } from './userStore'

export type FeedbackType = 'feature' | 'bug' | 'experience' | 'other'
export type FeedbackStatus = 'pending' | 'processing' | 'resolved' | 'closed'
export type FeedbackPriority = 'low' | 'medium' | 'high' | 'critical'

export interface FeedbackAttachment {
  name: string
  size: number
  type: string
}

export interface FeedbackItem {
  id: string
  userId: string
  userName: string
  type: FeedbackType
  description: string
  contact?: string
  attachments: FeedbackAttachment[]
  status: FeedbackStatus
  priority: FeedbackPriority
  createdAt: string
  updatedAt: string
  adminNote?: string
  resolvedAt?: string
}

interface FeedbackState {
  feedbacks: FeedbackItem[]
  submitFeedback: (data: Omit<FeedbackItem, 'id' | 'userId' | 'userName' | 'status' | 'priority' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateFeedbackStatus: (id: string, status: FeedbackStatus, adminNote?: string) => void
  updateFeedbackPriority: (id: string, priority: FeedbackPriority) => void
  deleteFeedback: (id: string) => void
  getFeedbackById: (id: string) => FeedbackItem | undefined
  getFeedbacksByStatus: (status: FeedbackStatus) => FeedbackItem[]
  getFeedbacksByType: (type: FeedbackType) => FeedbackItem[]
}

function generateId(): string {
  return 'fb_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function autoClassifyPriority(description: string): FeedbackPriority {
  const text = description.toLowerCase()
  const criticalKeywords = ['崩溃', 'crash', '数据丢失', '无法使用', '严重错误', 'security', '漏洞']
  const highKeywords = ['无法', '不能', '报错', 'error', '失败', '卡死', '卡顿']
  const mediumKeywords = ['建议', '希望', '优化', '改进', '体验', '不好用']

  if (criticalKeywords.some((k) => text.includes(k))) return 'critical'
  if (highKeywords.some((k) => text.includes(k))) return 'high'
  if (mediumKeywords.some((k) => text.includes(k))) return 'medium'
  return 'low'
}

export const useFeedbackStore = create<FeedbackState>()(
  persist(
    (set, get) => ({
      feedbacks: [],

      submitFeedback: async (data) => {
        const { profile } = useUserStore.getState()
        const priority = autoClassifyPriority(data.description)
        const now = new Date().toISOString()

        const newFeedback: FeedbackItem = {
          id: generateId(),
          userId: profile.id,
          userName: profile.name,
          type: data.type,
          description: data.description,
          contact: data.contact,
          attachments: data.attachments,
          status: 'pending',
          priority,
          createdAt: now,
          updatedAt: now,
        }

        set((state) => ({
          feedbacks: [newFeedback, ...state.feedbacks],
        }))

        await new Promise((r) => setTimeout(r, 300))
      },

      updateFeedbackStatus: (id, status, adminNote) => {
        const now = new Date().toISOString()
        set((state) => ({
          feedbacks: state.feedbacks.map((f) =>
            f.id === id
              ? {
                  ...f,
                  status,
                  adminNote: adminNote || f.adminNote,
                  updatedAt: now,
                  resolvedAt: status === 'resolved' ? now : f.resolvedAt,
                }
              : f
          ),
        }))
      },

      updateFeedbackPriority: (id, priority) => {
        set((state) => ({
          feedbacks: state.feedbacks.map((f) =>
            f.id === id ? { ...f, priority, updatedAt: new Date().toISOString() } : f
          ),
        }))
      },

      deleteFeedback: (id) => {
        set((state) => ({
          feedbacks: state.feedbacks.filter((f) => f.id !== id),
        }))
      },

      getFeedbackById: (id) => {
        return get().feedbacks.find((f) => f.id === id)
      },

      getFeedbacksByStatus: (status) => {
        return get().feedbacks.filter((f) => f.status === status)
      },

      getFeedbacksByType: (type) => {
        return get().feedbacks.filter((f) => f.type === type)
      },
    }),
    {
      name: 'feedback-store',
    }
  )
)
