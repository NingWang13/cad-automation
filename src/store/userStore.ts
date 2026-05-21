import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  role: string
  bio: string
  company: string
  phone: string
  location: string
  createdAt: string
  lastLogin: string
}

export interface AccountSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  twoFactorAuth: boolean
  language: string
  timezone: string
  autoSave: boolean
  autoSaveInterval: number
}

export interface UserPermission {
  id: string
  name: string
  description: string
  granted: boolean
  category: string
}

export interface UserStats {
  totalDesigns: number
  totalViews: number
  totalLikes: number
  totalShares: number
  storageUsed: number
  storageLimit: number
  designsThisMonth: number
  activeCollaborations: number
  designsByType: Record<string, number>
  monthlyActivity: { month: string; designs: number }[]
}

export interface ThemePreferences {
  theme: 'dark' | 'light' | 'auto'
  accentColor: string
  fontSize: number
  compactMode: boolean
  showGrid: boolean
  gridColor: string
}

interface UserState {
  profile: UserProfile
  settings: AccountSettings
  permissions: UserPermission[]
  stats: UserStats
  themePrefs: ThemePreferences
  isLoggedIn: boolean

  updateProfile: (updates: Partial<UserProfile>) => void
  updateSettings: (updates: Partial<AccountSettings>) => void
  updatePermission: (id: string, granted: boolean) => void
  updateThemePrefs: (updates: Partial<ThemePreferences>) => void
  refreshStats: () => void
  logout: () => void
  login: (email: string, password: string) => Promise<boolean>
}

const DEFAULT_PROFILE: UserProfile = {
  id: 'user_001',
  name: 'Designer',
  email: 'designer@cad.com',
  avatar: '',
  role: '专业版',
  bio: 'CAD 设计专家，专注于工程制图与3D建模',
  company: 'CAD Studio',
  phone: '+86 138****8888',
  location: '中国',
  createdAt: '2024-01-15',
  lastLogin: new Date().toISOString(),
}

const DEFAULT_SETTINGS: AccountSettings = {
  emailNotifications: true,
  pushNotifications: false,
  twoFactorAuth: false,
  language: 'zh-CN',
  timezone: 'Asia/Shanghai',
  autoSave: true,
  autoSaveInterval: 5,
}

const DEFAULT_PERMISSIONS: UserPermission[] = [
  { id: 'p1', name: '创建项目', description: '创建新的设计项目', granted: true, category: '项目' },
  { id: 'p2', name: '编辑项目', description: '编辑已有设计项目', granted: true, category: '项目' },
  { id: 'p3', name: '删除项目', description: '删除设计项目', granted: true, category: '项目' },
  { id: 'p4', name: '分享项目', description: '分享项目给其他用户', granted: true, category: '协作' },
  { id: 'p5', name: '邀请成员', description: '邀请新成员加入团队', granted: true, category: '协作' },
  { id: 'p6', name: '管理成员', description: '管理团队成员权限', granted: false, category: '协作' },
  { id: 'p7', name: '导出文件', description: '导出设计文件为多种格式', granted: true, category: '文件' },
  { id: 'p8', name: '批量操作', description: '批量处理设计文件', granted: false, category: '文件' },
  { id: 'p9', name: 'API 访问', description: '通过 API 访问设计数据', granted: false, category: '高级' },
  { id: 'p10', name: '自定义模板', description: '创建和使用自定义模板', granted: true, category: '高级' },
]

const DEFAULT_STATS: UserStats = {
  totalDesigns: 128,
  totalViews: 3456,
  totalLikes: 892,
  totalShares: 234,
  storageUsed: 2.4,
  storageLimit: 10,
  designsThisMonth: 15,
  activeCollaborations: 12,
  designsByType: {
    '2D 图纸': 68,
    '3D 模型': 35,
    '渲染图': 25,
  },
  monthlyActivity: [
    { month: '1月', designs: 8 },
    { month: '2月', designs: 12 },
    { month: '3月', designs: 15 },
    { month: '4月', designs: 10 },
    { month: '5月', designs: 18 },
    { month: '6月', designs: 15 },
  ],
}

const DEFAULT_THEME: ThemePreferences = {
  theme: 'dark',
  accentColor: '#f59e0b',
  fontSize: 13,
  compactMode: false,
  showGrid: true,
  gridColor: '#2a2c42',
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      settings: DEFAULT_SETTINGS,
      permissions: DEFAULT_PERMISSIONS,
      stats: DEFAULT_STATS,
      themePrefs: DEFAULT_THEME,
      isLoggedIn: true,

      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),

      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),

      updatePermission: (id, granted) =>
        set((state) => ({
          permissions: state.permissions.map((p) =>
            p.id === id ? { ...p, granted } : p
          ),
        })),

      updateThemePrefs: (updates) =>
        set((state) => ({
          themePrefs: { ...state.themePrefs, ...updates },
        })),

      refreshStats: () =>
        set((state) => ({
          stats: {
            ...state.stats,
            lastLogin: new Date().toISOString(),
          },
        })),

      logout: () =>
        set({
          isLoggedIn: false,
        }),

      login: async (_email: string, _password: string) => {
        set({ isLoggedIn: true })
        return true
      },
    }),
    {
      name: 'user-store',
      partialize: (state) => ({
        profile: state.profile,
        settings: state.settings,
        themePrefs: state.themePrefs,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
)
