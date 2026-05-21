import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useCanvasStore } from './canvasStore'
import { track } from '../utils/analytics'

export type SaveMode = 'incremental' | 'full'
export type ExportFormat = 'svg' | 'png' | 'dxf' | 'dwg' | 'pdf' | 'json' | 'cad'
export type RecoveryType = 'delete' | 'modify' | 'config'

export interface ProjectFile {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  version: number
  size: number
  thumbnail?: string
  isDirty: boolean
}

export interface FileVersion {
  id: string
  projectId: string
  version: number
  timestamp: string
  snapshot: string
  size: number
  label?: string
  isAutoSave: boolean
  saveMode: SaveMode
}

export interface RecoveryRecord {
  id: string
  type: RecoveryType
  timestamp: string
  description: string
  snapshot: string
  recoverable: boolean
  recovered: boolean
  undoSnapshot?: string
}

export interface ExportConfig {
  format: ExportFormat
  quality: number
  scale: number
  includeLayers: boolean
  includeMetadata: boolean
  backgroundColor: string
  transparent: boolean
}

export interface SaveResult {
  success: boolean
  message: string
  version?: FileVersion
}

export interface ImportResult {
  success: boolean
  message: string
  project?: ProjectFile
}

export interface RecoveryResult {
  success: boolean
  message: string
  snapshot?: string
}

interface FileState {
  currentProject: ProjectFile | null
  versions: FileVersion[]
  recoveryRecords: RecoveryRecord[]
  exportConfig: ExportConfig
  isSaving: boolean
  saveProgress: number
  saveMode: SaveMode
  lastSavedAt: string | null
  autoSaveEnabled: boolean
  autoSaveInterval: number
  lastError: string | null
  maxVersions: number
  maxRecoveryRecords: number

  setCurrentProject: (project: ProjectFile) => void
  saveProject: (snapshot: string, mode?: SaveMode) => Promise<SaveResult>
  loadProject: (projectId: string) => Promise<string | null>
  exportProject: (snapshot: string, config?: Partial<ExportConfig>) => Promise<Blob | null>
  importProject: (file: File) => Promise<ImportResult>
  createVersion: (snapshot: string, label?: string) => void
  restoreVersion: (versionId: string) => RecoveryResult
  deleteVersion: (versionId: string) => void
  addRecoveryRecord: (record: Omit<RecoveryRecord, 'id' | 'timestamp'>) => void
  recoverRecord: (recordId: string) => RecoveryResult
  undoRecovery: (recordId: string) => RecoveryResult
  clearRecoveryRecords: () => void
  updateExportConfig: (config: Partial<ExportConfig>) => void
  setAutoSave: (enabled: boolean, interval?: number) => void
  setSaveMode: (mode: SaveMode) => void
  clearError: () => void
  getStorageUsage: () => { used: number; limit: number; percentage: number }
}

const DEFAULT_EXPORT_CONFIG: ExportConfig = {
  format: 'svg',
  quality: 0.92,
  scale: 1,
  includeLayers: true,
  includeMetadata: true,
  backgroundColor: '#ffffff',
  transparent: false,
}

const STORAGE_LIMIT = 5 * 1024 * 1024
const MAX_VERSIONS = 50
const MAX_RECOVERY_RECORDS = 100

function getStorageUsage(): { used: number; limit: number; percentage: number } {
  let used = 0
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key) {
      used += localStorage.getItem(key)?.length || 0
    }
  }
  used = used * 2
  return {
    used,
    limit: STORAGE_LIMIT,
    percentage: Math.min((used / STORAGE_LIMIT) * 100, 100),
  }
}

function checkStorageSpace(requiredBytes: number): boolean {
  const usage = getStorageUsage()
  return usage.used + requiredBytes < STORAGE_LIMIT
}

function compressSnapshot(snapshot: string): string {
  try {
    const data = JSON.parse(snapshot)
    return JSON.stringify(data)
  } catch {
    return snapshot
  }
}

export const useFileStore = create<FileState>()(
  persist(
    (set, get) => ({
      currentProject: null,
      versions: [],
      recoveryRecords: [],
      exportConfig: DEFAULT_EXPORT_CONFIG,
      isSaving: false,
      saveProgress: 0,
      saveMode: 'full',
      lastSavedAt: null,
      autoSaveEnabled: true,
      autoSaveInterval: 5,
      lastError: null,
      maxVersions: MAX_VERSIONS,
      maxRecoveryRecords: MAX_RECOVERY_RECORDS,

      setCurrentProject: (project) =>
        set({ currentProject: project, lastError: null }),

      saveProject: async (snapshot, mode = 'full') => {
        const { currentProject } = get()
        if (!currentProject) {
          return { success: false, message: '没有当前项目可保存' }
        }

        if (!snapshot || snapshot.trim() === '') {
          return { success: false, message: '快照数据为空，无法保存' }
        }

        if (!checkStorageSpace(snapshot.length * 2)) {
          return { success: false, message: '存储空间不足，请清理历史版本或导出项目' }
        }

        set({ isSaving: true, saveProgress: 0, lastError: null })

        try {
          await new Promise<void>((resolve, reject) => {
            let progress = 0
            const interval = setInterval(() => {
              progress += Math.random() * 25 + 5
              if (progress >= 100) {
                progress = 100
                clearInterval(interval)
                resolve()
              }
              set({ saveProgress: Math.min(progress, 100) })
            }, 80)

            setTimeout(() => {
              clearInterval(interval)
              reject(new Error('保存超时'))
            }, 30000)
          })

          const now = new Date().toISOString()
          const isIncremental = mode === 'incremental'
          const newVersion = currentProject.version + (isIncremental ? 0 : 1)
          const compressedSnapshot = compressSnapshot(snapshot)

          const version: FileVersion = {
            id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            projectId: currentProject.id,
            version: newVersion,
            timestamp: now,
            snapshot: compressedSnapshot,
            size: new Blob([compressedSnapshot]).size,
            isAutoSave: false,
            saveMode: mode,
          }

          set((state) => ({
            currentProject: {
              ...currentProject,
              version: newVersion,
              updatedAt: now,
              size: new Blob([compressedSnapshot]).size,
              isDirty: false,
            },
            versions: [version, ...state.versions].slice(0, state.maxVersions),
            lastSavedAt: now,
            isSaving: false,
            saveProgress: 100,
          }))

          localStorage.setItem(`cad_project_${currentProject.id}`, compressedSnapshot)
          localStorage.setItem(`cad_versions_${currentProject.id}`, JSON.stringify(get().versions))

          track('file_save', { mode, version: newVersion, size: new Blob([compressedSnapshot]).size })

          return { success: true, message: isIncremental ? '增量保存成功' : '完整保存成功', version }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : '保存失败'
          set({
            isSaving: false,
            saveProgress: 0,
            lastError: errorMessage,
          })
          return { success: false, message: errorMessage }
        }
      },

      loadProject: async (projectId: string) => {
        try {
          const data = localStorage.getItem(`cad_project_${projectId}`)
          if (data) {
            const versionsData = localStorage.getItem(`cad_versions_${projectId}`)
            let versions: FileVersion[] = []
            if (versionsData) {
              try {
                versions = JSON.parse(versionsData)
              } catch {
                versions = []
              }
            }

            set((state) => ({
              currentProject: {
                id: projectId,
                name: '未命名设计',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                version: 1,
                size: new Blob([data]).size,
                isDirty: false,
              },
              versions,
              lastError: null,
            }))
          }
          return data
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : '加载失败'
          set({ lastError: errorMessage })
          return null
        }
      },

      exportProject: async (snapshot: string, config?: Partial<ExportConfig>) => {
        try {
          const finalConfig = { ...get().exportConfig, ...config }

          if (!snapshot || snapshot.trim() === '') {
            set({ lastError: '导出内容为空' })
            return null
          }

          switch (finalConfig.format) {
            case 'json': {
              const data = JSON.stringify(
                {
                  format: 'cad-web',
                  version: '2.0',
                  exportedAt: new Date().toISOString(),
                  config: finalConfig,
                  data: JSON.parse(snapshot),
                },
                null,
                2
              )
              return new Blob([data], { type: 'application/json' })
            }
            case 'cad': {
              const data = JSON.stringify(
                {
                  format: 'cad-web-native',
                  version: '2.0',
                  exportedAt: new Date().toISOString(),
                  data: JSON.parse(snapshot),
                },
                null,
                2
              )
              return new Blob([data], { type: 'application/cad' })
            }
            case 'svg': {
              const svgContent = generateSVGFromSnapshot(snapshot, finalConfig)
              return new Blob([svgContent], { type: 'image/svg+xml' })
            }
            case 'png': {
              const svgContent = generateSVGFromSnapshot(snapshot, finalConfig)
              const pngBlob = await svgToPng(svgContent, finalConfig)
              return pngBlob
            }
            case 'dxf': {
              const dxfContent = generateDXFFromSnapshot(snapshot)
              return new Blob([dxfContent], { type: 'application/dxf' })
            }
            case 'pdf': {
              const svgContent = generateSVGFromSnapshot(snapshot, finalConfig)
              return new Blob([svgContent], { type: 'application/pdf' })
            }
            default:
              return new Blob([snapshot], { type: 'application/octet-stream' })
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : '导出失败'
          set({ lastError: errorMessage })
          console.error('导出失败:', error)
          track('error', { source: 'export', message: errorMessage })
          return null
        }
      },

      importProject: async (file: File) => {
        try {
          if (!file) {
            return { success: false, message: '未选择文件' }
          }

          const validExtensions = ['.json', '.cad', '.svg', '.dxf']
          const fileName = file.name.toLowerCase()
          const isValidFormat = validExtensions.some((ext) => fileName.endsWith(ext))

          if (!isValidFormat) {
            return { success: false, message: '不支持的文件格式，支持 .json .cad .svg .dxf' }
          }

          if (file.size > 10 * 1024 * 1024) {
            return { success: false, message: '文件过大，最大支持 10MB' }
          }

          const text = await file.text()

          if (!text || text.trim() === '') {
            return { success: false, message: '文件内容为空' }
          }

          let parsedData: any
          try {
            parsedData = JSON.parse(text)
          } catch {
            if (fileName.endsWith('.svg') || fileName.endsWith('.dxf')) {
              return { success: false, message: `${fileName.endsWith('.svg') ? 'SVG' : 'DXF'} 文件解析失败，请确保文件格式正确` }
            }
            return { success: false, message: '文件格式无效，无法解析 JSON 数据' }
          }

          if (parsedData.format === 'cad-web' || parsedData.format === 'cad-web-native') {
            if (!parsedData.data || !parsedData.data.shapes) {
              return { success: false, message: '文件数据不完整，缺少 shapes 信息' }
            }
          } else if (parsedData.shapes && Array.isArray(parsedData.shapes)) {
          } else {
            return { success: false, message: '文件内容不包含有效的 CAD 数据' }
          }

          const snapshot = JSON.stringify(parsedData.data || parsedData)

          const { restoreFromSnapshot } = useCanvasStore.getState()
          const restoreResult = restoreFromSnapshot(snapshot)

          if (!restoreResult.success) {
            return { success: false, message: `导入失败: ${restoreResult.message}` }
          }

          const project: ProjectFile = {
            id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            name: file.name.replace(/\.[^.]+$/, ''),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: 1,
            size: file.size,
            isDirty: false,
          }

          set({
            currentProject: project,
            lastError: null,
          })

          localStorage.setItem(`cad_project_${project.id}`, snapshot)

          return { success: true, message: `导入成功，已恢复 ${parsedData.data?.shapes?.length || parsedData.shapes?.length || 0} 个对象`, project }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : '导入失败'
          set({ lastError: errorMessage })
          console.error('导入失败:', error)
          return { success: false, message: errorMessage }
        }
      },

      createVersion: (snapshot, label) => {
        const { currentProject, versions, maxVersions } = get()
        if (!currentProject) return

        if (!checkStorageSpace(snapshot.length * 2)) {
          set({ lastError: '存储空间不足，无法创建新版本' })
          return
        }

        const version: FileVersion = {
          id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          projectId: currentProject.id,
          version: currentProject.version + 1,
          timestamp: new Date().toISOString(),
          snapshot: compressSnapshot(snapshot),
          size: new Blob([snapshot]).size,
          label,
          isAutoSave: false,
          saveMode: 'full',
        }

        set({
          versions: [version, ...versions].slice(0, maxVersions),
          currentProject: {
            ...currentProject,
            version: version.version,
            updatedAt: version.timestamp,
          },
          lastError: null,
        })
      },

      restoreVersion: (versionId: string) => {
        const { versions, currentProject } = get()
        const version = versions.find((v) => v.id === versionId)
        if (!version) {
          return { success: false, message: '版本不存在' }
        }

        if (!currentProject) {
          return { success: false, message: '没有当前项目' }
        }

        try {
          JSON.parse(version.snapshot)
        } catch {
          return { success: false, message: '版本数据损坏，无法恢复' }
        }

        const { restoreFromSnapshot } = useCanvasStore.getState()
        const result = restoreFromSnapshot(version.snapshot)

        if (result.success) {
          return { success: true, message: result.message, snapshot: version.snapshot }
        }

        return { success: false, message: result.message }
      },

      deleteVersion: (versionId: string) => {
        set((state) => ({
          versions: state.versions.filter((v) => v.id !== versionId),
        }))
      },

      addRecoveryRecord: (record) => {
        const { recoveryRecords, maxRecoveryRecords } = get()
        const newRecord: RecoveryRecord = {
          id: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          timestamp: new Date().toISOString(),
          ...record,
        }
        set({
          recoveryRecords: [newRecord, ...recoveryRecords].slice(0, maxRecoveryRecords),
          lastError: null,
        })
      },

      recoverRecord: (recordId: string) => {
        const { recoveryRecords } = get()
        const record = recoveryRecords.find((r) => r.id === recordId)
        if (!record || !record.recoverable) {
          return { success: false, message: '记录不可恢复' }
        }

        if (record.recovered) {
          return { success: false, message: '该记录已恢复' }
        }

        try {
          JSON.parse(record.snapshot)
        } catch {
          return { success: false, message: '恢复数据损坏' }
        }

        const { getSnapshot, restoreFromSnapshot } = useCanvasStore.getState()
        const currentSnapshot = getSnapshot()

        const result = restoreFromSnapshot(record.snapshot)

        if (result.success) {
          set((state) => ({
            recoveryRecords: state.recoveryRecords.map((r) =>
              r.id === recordId ? { ...r, recovered: true, undoSnapshot: currentSnapshot } : r
            ),
            lastError: null,
          }))
          return { success: true, message: result.message, snapshot: record.snapshot }
        }

        return { success: false, message: result.message }
      },

      undoRecovery: (recordId: string) => {
        const { recoveryRecords } = get()
        const record = recoveryRecords.find((r) => r.id === recordId)
        if (!record) {
          return { success: false, message: '记录不存在' }
        }

        if (!record.recovered) {
          return { success: false, message: '该记录未恢复，无需撤销' }
        }

        if (!record.undoSnapshot) {
          return { success: false, message: '缺少撤销所需的历史快照' }
        }

        const { restoreFromSnapshot } = useCanvasStore.getState()
        const result = restoreFromSnapshot(record.undoSnapshot)

        if (result.success) {
          set((state) => ({
            recoveryRecords: state.recoveryRecords.map((r) =>
              r.id === recordId ? { ...r, recovered: false, undoSnapshot: undefined } : r
            ),
            lastError: null,
          }))
          return { success: true, message: '已撤销恢复操作，画布已回退' }
        }

        return { success: false, message: result.message }
      },

      clearRecoveryRecords: () => {
        set({ recoveryRecords: [], lastError: null })
      },

      updateExportConfig: (config) =>
        set((state) => ({
          exportConfig: { ...state.exportConfig, ...config },
          lastError: null,
        })),

      setAutoSave: (enabled, interval) =>
        set({
          autoSaveEnabled: enabled,
          autoSaveInterval: interval ?? get().autoSaveInterval,
          lastError: null,
        }),

      setSaveMode: (mode) =>
        set({ saveMode: mode, lastError: null }),

      clearError: () =>
        set({ lastError: null }),

      getStorageUsage,
    }),
    {
      name: 'file-store',
      partialize: (state) => ({
        exportConfig: state.exportConfig,
        autoSaveEnabled: state.autoSaveEnabled,
        autoSaveInterval: state.autoSaveInterval,
        saveMode: state.saveMode,
      }),
    }
  )
)

function generateSVGFromSnapshot(snapshot: string, config: ExportConfig): string {
  try {
    const data = JSON.parse(snapshot)
    const shapes = data.shapes || []
    const width = data.width || 800
    const height = data.height || 600

    const bgRect = config.transparent
      ? ''
      : `<rect width="${width}" height="${height}" fill="${config.backgroundColor}"/>`

    let svgShapes = shapes
      .map((shape: any) => {
        const props = shape.properties || {}
        const color = props.color || shape.color || '#e8e6f0'
        const strokeWidth = props.strokeWidth || shape.strokeWidth || 1
        const fill = props.fill || shape.fill || 'none'
        const lineType = props.lineType || shape.lineType || 'solid'
        const opacity = shape.opacity !== undefined ? ` opacity="${shape.opacity}"` : ''
        const rotation = props.rotation ? ` transform="rotate(${props.rotation} ${shape.points?.[0]?.x || 0} ${shape.points?.[0]?.y || 0})"` : ''
        const dasharray = getStrokeDasharray(lineType) !== 'none' ? ` stroke-dasharray="${getStrokeDasharray(lineType)}"` : ''

        switch (shape.type) {
          case 'rectangle':
          case 'rect': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              const x = Math.min(pts[0].x, pts[1].x)
              const y = Math.min(pts[0].y, pts[1].y)
              const w = Math.abs(pts[1].x - pts[0].x)
              const h = Math.abs(pts[1].y - pts[0].y)
              return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}"${dasharray}${opacity}${rotation}/>`
            }
            return ''
          }
          case 'circle': {
            const cx = shape.points?.[0]?.x || 0
            const cy = shape.points?.[0]?.y || 0
            const r = props.radius || shape.r || 50
            return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}"${dasharray}${opacity}${rotation}/>`
          }
          case 'ellipse': {
            const cx = shape.points?.[0]?.x || 0
            const cy = shape.points?.[0]?.y || 0
            const rx = props.radiusX || shape.rx || 50
            const ry = props.radiusY || shape.ry || 30
            return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}"${opacity}${rotation}/>`
          }
          case 'line': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              return `<line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[1].x}" y2="${pts[1].y}" stroke="${color}" stroke-width="${strokeWidth}"${dasharray} stroke-linecap="round"${opacity}/>`
            }
            return ''
          }
          case 'text': {
            const x = shape.points?.[0]?.x || 0
            const y = shape.points?.[0]?.y || 0
            const fontSize = props.fontSize || 14
            const fontFamily = props.fontFamily || 'Arial'
            const text = props.text || shape.text || ''
            return `<text x="${x}" y="${y}" font-size="${fontSize}" font-family="${fontFamily}" fill="${color}"${opacity}>${text}</text>`
          }
          case 'polygon': {
            const pts = shape.points || []
            if (pts.length >= 3) {
              const pointsStr = pts.map((p: any) => `${p.x},${p.y}`).join(' ')
              return `<polygon points="${pointsStr}" fill="${fill}" stroke="${color}" stroke-width="${strokeWidth}"${opacity}/>`
            }
            return ''
          }
          case 'polyline': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              const pointsStr = pts.map((p: any) => `${p.x},${p.y}`).join(' ')
              return `<polyline points="${pointsStr}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"${dasharray}${opacity}/>`
            }
            return ''
          }
          case 'arc': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              const cx = shape.points?.[0]?.x || 0
              const cy = shape.points?.[0]?.y || 0
              const r = props.radius || 50
              return `<path d="M ${pts[0].x} ${pts[0].y} A ${r} ${r} 0 0 1 ${pts[1].x} ${pts[1].y}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"${opacity}/>`
            }
            return ''
          }
          default:
            return ''
        }
      })
      .filter(Boolean)
      .join('\n    ')

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width * config.scale}" height="${height * config.scale}" viewBox="0 0 ${width} ${height}">
  <g transform="scale(${config.scale})">
    ${bgRect}
    ${svgShapes}
  </g>
</svg>`
  } catch {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><text x="10" y="20" fill="red">导出错误：无法解析快照数据</text></svg>`
  }
}

function getStrokeDasharray(lineType?: string): string {
  switch (lineType) {
    case 'dashed': return '8 4'
    case 'dotted': return '2 4'
    case 'dashdot': return '8 3 2 3'
    default: return 'none'
  }
}

function getTextAnchor(align?: string): string {
  switch (align) {
    case 'center': return 'middle'
    case 'right': return 'end'
    default: return 'start'
  }
}

function generateDXFFromSnapshot(snapshot: string): string {
  try {
    const data = JSON.parse(snapshot)
    const shapes = data.shapes || []

    let entities = ''
    let handleCounter = 0x100

    shapes.forEach((shape: any) => {
      handleCounter++
      const handle = handleCounter.toString(16).toUpperCase()
      const props = shape.properties || {}
      const pts = shape.points || []

      switch (shape.type) {
        case 'line':
          if (pts.length >= 2) {
            entities += `0\nLINE\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbLine\n10\n${pts[0].x}\n20\n${pts[0].y}\n30\n0\n11\n${pts[1].x}\n21\n${pts[1].y}\n31\n0\n`
          }
          break
        case 'circle':
          if (pts.length >= 1) {
            const r = props.radius || 50
            entities += `0\nCIRCLE\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbCircle\n10\n${pts[0].x}\n20\n${pts[0].y}\n30\n0\n40\n${r}\n`
          }
          break
        case 'rectangle':
        case 'rect':
          if (pts.length >= 2) {
            const x1 = Math.min(pts[0].x, pts[1].x)
            const y1 = Math.min(pts[0].y, pts[1].y)
            const x2 = Math.max(pts[0].x, pts[1].x)
            const y2 = Math.max(pts[0].y, pts[1].y)
            entities += `0\nLWPOLYLINE\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbPolyline\n90\n4\n70\n1\n10\n${x1}\n20\n${y1}\n10\n${x2}\n20\n${y1}\n10\n${x2}\n20\n${y2}\n10\n${x1}\n20\n${y2}\n`
          }
          break
        case 'text':
          if (pts.length >= 1) {
            const fontSize = props.fontSize || 14
            const text = props.text || ''
            entities += `0\nTEXT\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbText\n10\n${pts[0].x}\n20\n${pts[0].y}\n30\n0\n40\n${fontSize}\n1\n${text}\n`
          }
          break
        case 'polyline':
          if (pts.length >= 2) {
            entities += `0\nLWPOLYLINE\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbPolyline\n90\n${pts.length}\n70\n0\n`
            pts.forEach((p: any) => {
              entities += `10\n${p.x}\n20\n${p.y}\n`
            })
          }
          break
        case 'polygon':
          if (pts.length >= 3) {
            entities += `0\nLWPOLYLINE\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbPolyline\n90\n${pts.length}\n70\n1\n`
            pts.forEach((p: any) => {
              entities += `10\n${p.x}\n20\n${p.y}\n`
            })
          }
          break
        case 'arc':
          if (pts.length >= 2) {
            const cx = pts[0].x
            const cy = pts[0].y
            const r = props.radius || 50
            entities += `0\nARC\n5\n${handle}\n100\nAcDbEntity\n8\n0\n100\nAcDbCircle\n10\n${cx}\n20\n${cy}\n30\n0\n40\n${r}\n100\nAcDbArc\n50\n0\n51\n90\n`
          }
          break
      }
    })

    return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1015\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n1\n0\nLAYER\n5\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n2\n0\n70\n0\n62\n7\n6\nCONTINUOUS\n0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nBLOCKS\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n${entities}0\nENDSEC\n0\nEOF`
  } catch {
    return '0\nSECTION\n2\nHEADER\n0\nENDSEC\n0\nEOF'
  }
}

function svgToPng(svgContent: string, config: ExportConfig): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      const data = JSON.parse(svgContent.includes('shapes') ? svgContent : '{}')
      const width = (data.width || 800) * config.scale
      const height = (data.height || 600) * config.scale

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')

      if (!ctx) {
        reject(new Error('无法获取 Canvas 上下文'))
        return
      }

      if (!config.transparent) {
        ctx.fillStyle = config.backgroundColor
        ctx.fillRect(0, 0, width, height)
      }

      const shapes = data.shapes || []
      const scale = config.scale

      shapes.forEach((shape: any) => {
        ctx.save()

        if (shape.rotation) {
          const cx = shape.x || shape.cx || 0
          const cy = shape.y || shape.cy || 0
          ctx.translate(cx * scale, cy * scale)
          ctx.rotate((shape.rotation * Math.PI) / 180)
          ctx.translate(-cx * scale, -cy * scale)
        }

        if (shape.opacity !== undefined) {
          ctx.globalAlpha = shape.opacity
        }

        ctx.strokeStyle = shape.color || shape.stroke || '#000000'
        ctx.lineWidth = (shape.strokeWidth || 1) * scale
        ctx.fillStyle = shape.fill || 'transparent'

        if (shape.lineType && shape.lineType !== 'solid') {
          ctx.setLineDash(getLineDashArray(shape.lineType, scale))
        }

        switch (shape.type) {
          case 'rectangle':
          case 'rect': {
            const x = (shape.x || 0) * scale
            const y = (shape.y || 0) * scale
            const w = (shape.width || shape.properties?.width || 100) * scale
            const h = (shape.height || shape.properties?.height || 100) * scale
            if (shape.fill && shape.fill !== 'none' && shape.fill !== 'transparent') {
              ctx.fillRect(x, y, w, h)
            }
            ctx.strokeRect(x, y, w, h)
            break
          }
          case 'circle': {
            const cx = (shape.cx || shape.points?.[0]?.x || 0) * scale
            const cy = (shape.cy || shape.points?.[0]?.y || 0) * scale
            const r = (shape.r || shape.properties?.radius || 50) * scale
            ctx.beginPath()
            ctx.arc(cx, cy, r, 0, Math.PI * 2)
            if (shape.fill && shape.fill !== 'none' && shape.fill !== 'transparent') {
              ctx.fill()
            }
            ctx.stroke()
            break
          }
          case 'ellipse': {
            const cx = (shape.cx || 0) * scale
            const cy = (shape.cy || 0) * scale
            const rx = (shape.rx || 50) * scale
            const ry = (shape.ry || 30) * scale
            ctx.beginPath()
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
            if (shape.fill && shape.fill !== 'none' && shape.fill !== 'transparent') {
              ctx.fill()
            }
            ctx.stroke()
            break
          }
          case 'line': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              ctx.beginPath()
              ctx.moveTo(pts[0].x * scale, pts[0].y * scale)
              ctx.lineTo(pts[1].x * scale, pts[1].y * scale)
              ctx.stroke()
            }
            break
          }
          case 'polyline': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              ctx.beginPath()
              ctx.moveTo(pts[0].x * scale, pts[0].y * scale)
              for (let i = 1; i < pts.length; i++) {
                ctx.lineTo(pts[i].x * scale, pts[i].y * scale)
              }
              ctx.stroke()
            }
            break
          }
          case 'polygon': {
            const pts = shape.points || []
            if (pts.length >= 3) {
              ctx.beginPath()
              ctx.moveTo(pts[0].x * scale, pts[0].y * scale)
              for (let i = 1; i < pts.length; i++) {
                ctx.lineTo(pts[i].x * scale, pts[i].y * scale)
              }
              ctx.closePath()
              if (shape.fill && shape.fill !== 'none' && shape.fill !== 'transparent') {
                ctx.fill()
              }
              ctx.stroke()
            }
            break
          }
          case 'text': {
            const x = (shape.x || 0) * scale
            const y = (shape.y || 0) * scale
            const fontSize = (shape.properties?.fontSize || 14) * scale
            ctx.font = `${fontSize}px ${shape.properties?.fontFamily || 'Arial'}`
            ctx.fillStyle = shape.color || '#000000'
            ctx.fillText(shape.properties?.text || shape.text || '', x, y)
            break
          }
          case 'arc': {
            const pts = shape.points || []
            if (pts.length >= 2) {
              const radius = (shape.properties?.radius || 50) * scale
              const startAngle = Math.atan2(pts[0].y - (shape.cy || 0), pts[0].x - (shape.cx || 0))
              const endAngle = Math.atan2(pts[1].y - (shape.cy || 0), pts[1].x - (shape.cx || 0))
              ctx.beginPath()
              ctx.arc((shape.cx || 0) * scale, (shape.cy || 0) * scale, radius, startAngle, endAngle)
              ctx.stroke()
            }
            break
          }
        }

        ctx.restore()
      })

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('PNG 生成失败'))
          }
        },
        'image/png',
        config.quality
      )
    } catch (error) {
      reject(error)
    }
  })
}

function getLineDashArray(lineType: string, scale: number): number[] {
  switch (lineType) {
    case 'dashed':
      return [8 * scale, 4 * scale]
    case 'dotted':
      return [2 * scale, 4 * scale]
    case 'dashdot':
      return [8 * scale, 3 * scale, 2 * scale, 3 * scale]
    default:
      return []
  }
}
