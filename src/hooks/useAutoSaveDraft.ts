import { useEffect, useRef } from 'react'
import { useFileManagerStore } from '../store/fileManagerStore'
import { useCanvasStore } from '../store/canvasStore'

export function useAutoSaveDraft() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const { autoSaveDraftEnabled, autoSaveDraftInterval, saveBackup } = useFileManagerStore()

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    if (!autoSaveDraftEnabled) return

    const intervalMs = autoSaveDraftInterval * 1000

    intervalRef.current = setInterval(() => {
      try {
        const snapshot = useCanvasStore.getState().getSnapshot()
        if (snapshot && snapshot.trim() !== '') {
          const name = `自动保存-${new Date().toLocaleString('zh-CN')}`
          saveBackup(name, snapshot, 'auto')
        }
      } catch {
        // silently fail for auto-save
      }
    }, intervalMs)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoSaveDraftEnabled, autoSaveDraftInterval, saveBackup])
}
