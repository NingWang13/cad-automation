import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type FileCategory = 'architecture' | 'mechanical' | 'electrical' | 'interior' | 'landscape' | 'other'
export type PermissionLevel = 'owner' | 'editor' | 'viewer'

export interface FileTag {
  id: string
  name: string
  color: string
}

export interface FilePermission {
  userId: string
  userName: string
  level: PermissionLevel
  grantedAt: string
}

export interface FileSearchFilter {
  keyword: string
  category?: FileCategory
  tags?: string[]
  dateFrom?: string
  dateTo?: string
  sizeMin?: number
  sizeMax?: number
}

export interface CrashLog {
  id: string
  timestamp: string
  error: string
  stack?: string
  snapshot?: string
  recovered: boolean
}

export interface BackupItem {
  id: string
  name: string
  createdAt: string
  snapshot: string
  size: number
  type: 'manual' | 'auto'
}

interface FileManagerState {
  categories: FileCategory[]
  tags: FileTag[]
  permissions: FilePermission[]
  crashLogs: CrashLog[]
  backups: BackupItem[]
  lastCrashSnapshot: string | null
  hasCrashRecovery: boolean
  autoSaveDraftEnabled: boolean
  autoSaveDraftInterval: number
  maxCrashLogs: number
  maxBackups: number

  setCategories: (categories: FileCategory[]) => void
  addTag: (name: string, color: string) => string
  removeTag: (id: string) => void
  setPermissions: (permissions: FilePermission[]) => void
  addPermission: (userId: string, userName: string, level: PermissionLevel) => void
  updatePermission: (userId: string, level: PermissionLevel) => void
  removePermission: (userId: string) => void
  saveCrashLog: (error: string, stack?: string, snapshot?: string) => void
  getCrashLogs: () => CrashLog[]
  clearCrashLogs: () => void
  markCrashRecovered: (logId: string) => void
  saveBackup: (name: string, snapshot: string, type?: 'manual' | 'auto') => void
  restoreBackup: (backupId: string) => string | null
  deleteBackup: (backupId: string) => void
  clearBackups: () => void
  setLastCrashSnapshot: (snapshot: string | null) => void
  setHasCrashRecovery: (has: boolean) => void
  setAutoSaveDraft: (enabled: boolean, interval?: number) => void
  filterFiles: (files: Array<{ id: string; name: string; category?: FileCategory; tags?: string[]; createdAt: string; size: number }>, filter: FileSearchFilter) => Array<{ id: string; name: string; category?: FileCategory; tags?: string[]; createdAt: string; size: number }>
}

const DEFAULT_CATEGORIES: FileCategory[] = ['architecture', 'mechanical', 'electrical', 'interior', 'landscape', 'other']

export const useFileManagerStore = create<FileManagerState>()(
  persist(
    (set, get) => ({
      categories: DEFAULT_CATEGORIES,
      tags: [
        { id: 'tag_1', name: '重要', color: '#ef4444' },
        { id: 'tag_2', name: '草稿', color: '#f59e0b' },
        { id: 'tag_3', name: '已完成', color: '#22c55e' },
      ],
      permissions: [],
      crashLogs: [],
      backups: [],
      lastCrashSnapshot: null,
      hasCrashRecovery: false,
      autoSaveDraftEnabled: true,
      autoSaveDraftInterval: 60,
      maxCrashLogs: 50,
      maxBackups: 20,

      setCategories: (categories) => set({ categories }),

      addTag: (name, color) => {
        const id = `tag_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
        set((state) => ({
          tags: [...state.tags, { id, name, color }],
        }))
        return id
      },

      removeTag: (id) => {
        set((state) => ({
          tags: state.tags.filter((t) => t.id !== id),
        }))
      },

      setPermissions: (permissions) => set({ permissions }),

      addPermission: (userId, userName, level) => {
        set((state) => ({
          permissions: [
            ...state.permissions,
            { userId, userName, level, grantedAt: new Date().toISOString() },
          ],
        }))
      },

      updatePermission: (userId, level) => {
        set((state) => ({
          permissions: state.permissions.map((p) =>
            p.userId === userId ? { ...p, level } : p
          ),
        }))
      },

      removePermission: (userId) => {
        set((state) => ({
          permissions: state.permissions.filter((p) => p.userId !== userId),
        }))
      },

      saveCrashLog: (error, stack, snapshot) => {
        const log: CrashLog = {
          id: `crash_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          timestamp: new Date().toISOString(),
          error,
          stack,
          snapshot,
          recovered: false,
        }
        set((state) => ({
          crashLogs: [log, ...state.crashLogs].slice(0, state.maxCrashLogs),
          lastCrashSnapshot: snapshot || null,
          hasCrashRecovery: !!snapshot,
        }))
      },

      getCrashLogs: () => get().crashLogs,

      clearCrashLogs: () => set({ crashLogs: [], lastCrashSnapshot: null, hasCrashRecovery: false }),

      markCrashRecovered: (logId) => {
        set((state) => ({
          crashLogs: state.crashLogs.map((l) =>
            l.id === logId ? { ...l, recovered: true } : l
          ),
          hasCrashRecovery: false,
          lastCrashSnapshot: null,
        }))
      },

      saveBackup: (name, snapshot, type = 'manual') => {
        const backup: BackupItem = {
          id: `backup_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          name,
          createdAt: new Date().toISOString(),
          snapshot,
          size: new Blob([snapshot]).size,
          type,
        }
        set((state) => ({
          backups: [backup, ...state.backups].slice(0, state.maxBackups),
        }))
      },

      restoreBackup: (backupId) => {
        const backup = get().backups.find((b) => b.id === backupId)
        return backup ? backup.snapshot : null
      },

      deleteBackup: (backupId) => {
        set((state) => ({
          backups: state.backups.filter((b) => b.id !== backupId),
        }))
      },

      clearBackups: () => set({ backups: [] }),

      setLastCrashSnapshot: (snapshot) => set({ lastCrashSnapshot: snapshot }),

      setHasCrashRecovery: (has) => set({ hasCrashRecovery: has }),

      setAutoSaveDraft: (enabled, interval) => {
        set({
          autoSaveDraftEnabled: enabled,
          autoSaveDraftInterval: interval ?? get().autoSaveDraftInterval,
        })
      },

      filterFiles: (files, filter) => {
        return files.filter((file) => {
          if (filter.keyword) {
            const kw = filter.keyword.toLowerCase()
            if (!file.name.toLowerCase().includes(kw)) return false
          }
          if (filter.category && file.category !== filter.category) return false
          if (filter.tags && filter.tags.length > 0) {
            const fileTags = file.tags || []
            if (!filter.tags.some((t) => fileTags.includes(t))) return false
          }
          if (filter.dateFrom && file.createdAt < filter.dateFrom) return false
          if (filter.dateTo && file.createdAt > filter.dateTo) return false
          if (filter.sizeMin !== undefined && file.size < filter.sizeMin) return false
          if (filter.sizeMax !== undefined && file.size > filter.sizeMax) return false
          return true
        })
      },
    }),
    {
      name: 'file-manager-store',
      partialize: (state) => ({
        categories: state.categories,
        tags: state.tags,
        permissions: state.permissions,
        crashLogs: state.crashLogs,
        backups: state.backups,
        autoSaveDraftEnabled: state.autoSaveDraftEnabled,
        autoSaveDraftInterval: state.autoSaveDraftInterval,
      }),
    }
  )
)
