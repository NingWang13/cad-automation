import { useFileManagerStore } from '../store/fileManagerStore'
import { useCanvasStore } from '../store/canvasStore'

let isInitialized = false

export function initCrashHandler() {
  if (isInitialized) return
  isInitialized = true

  window.addEventListener('error', (event) => {
    try {
      const snapshot = useCanvasStore.getState().getSnapshot()
      const error = event.error?.message || event.message || 'Unknown error'
      const stack = event.error?.stack

      useFileManagerStore.getState().saveCrashLog(error, stack, snapshot)
    } catch {
      // ignore
    }
  })

  window.addEventListener('unhandledrejection', (event) => {
    try {
      const snapshot = useCanvasStore.getState().getSnapshot()
      const error = event.reason?.message || String(event.reason) || 'Unhandled promise rejection'

      useFileManagerStore.getState().saveCrashLog(error, undefined, snapshot)
    } catch {
      // ignore
    }
  })

  window.addEventListener('beforeunload', () => {
    try {
      const { autoSaveDraftEnabled } = useFileManagerStore.getState()
      if (autoSaveDraftEnabled) {
        const snapshot = useCanvasStore.getState().getSnapshot()
        if (snapshot && snapshot.trim() !== '') {
          useFileManagerStore.getState().saveBackup('关闭前自动保存', snapshot, 'auto')
        }
      }
    } catch {
      // ignore
    }
  })
}
