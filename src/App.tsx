import { useEffect, useCallback, useState, useRef, lazy, Suspense } from 'react'
import { Toolbar } from './components/Toolbar'
import { Canvas } from './components/Canvas'
import { PropertyPanel } from './components/PropertyPanel'
import { TopBar } from './components/TopBar'
import { CommandLine } from './components/CommandLine'
import { StatusBar } from './components/StatusBar'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ToastContainer } from './components/Toast'
import { useCanvasStore } from './store/canvasStore'
import { useFileStore } from './store/fileStore'
import { useFileManagerStore } from './store/fileManagerStore'
import { useAutoSaveDraft } from './hooks/useAutoSaveDraft'
import { initCrashHandler } from './utils/crashHandler'
import { theme } from './theme'

const AIDrawPanel = lazy(() => import('./components/AIDrawPanel').then(m => ({ default: m.AIDrawPanel })))
const Onboarding = lazy(() => import('./components/Onboarding').then(m => ({ default: m.Onboarding })))
const CrashRecovery = lazy(() => import('./components/CrashRecovery').then(m => ({ default: m.CrashRecovery })))

function App() {
  const { viewport, shapes } = useCanvasStore()
  const { autoSaveEnabled, autoSaveInterval, saveProject, currentProject } = useFileStore()
  const { hasCrashRecovery } = useFileManagerStore()
  const [showCrashRecovery, setShowCrashRecovery] = useState(false)
  const lastSavedShapesRef = useRef<string>('')

  useAutoSaveDraft()

  useEffect(() => {
    initCrashHandler()
    const { hasCrashRecovery: hasRecovery } = useFileManagerStore.getState()
    if (hasRecovery) {
      setShowCrashRecovery(true)
    }
  }, [])

  useEffect(() => {
    const scale = Math.max(0.25, Math.min(3, viewport.zoom))
    document.documentElement.style.setProperty('--ui-scale', String(scale))
  }, [viewport.zoom])

  useEffect(() => {
    if (!autoSaveEnabled || !currentProject) return

    const currentShapesStr = JSON.stringify(shapes)
    if (currentShapesStr === lastSavedShapesRef.current) return

    const timer = setInterval(() => {
      const snapshot = JSON.stringify({
        shapes: shapes.filter((s) => s.id !== 'temp_drawing'),
        viewport: {
          pan: { x: viewport.panX, y: viewport.panY },
          zoom: viewport.zoom,
        },
        width: 800,
        height: 600,
      })
      saveProject(snapshot, 'incremental')
      lastSavedShapesRef.current = currentShapesStr
    }, autoSaveInterval * 60 * 1000)

    return () => clearInterval(timer)
  }, [autoSaveEnabled, autoSaveInterval, currentProject, shapes, viewport, saveProject])

  const { selectedIds, deleteShape, duplicateShape, duplicateSelected, undo, redo, deselectAll, setTool, moveSelectedShapes, alignShapes, setOrthoEnabled, setGridEnabled, setSnapEnabled, setPolarEnabled, rotateSelectedShapes, scaleSelectedShapes, mirrorSelectedShapes, offsetShape, filletSelected, chamferSelected, arraySelectedShapes, stretchSelectedShapes, breakShape, joinShapes, addDimension, setFormatPainterSource, applyFormatPainter, formatPainterSource } = useCanvasStore()

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const target = e.target
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return

    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selectedIds.length > 0) {
        e.preventDefault()
        selectedIds.forEach((id) => deleteShape(id))
      }
    }

    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
        return
      }
      if ((e.key === 'z' && e.shiftKey) || e.key === 'y') {
        e.preventDefault()
        redo()
        return
      }
      if (e.key === 'c' && selectedIds.length > 0) {
        return
      }
      if (e.key === 'v') {
        return
      }
      if (e.key === 'd') {
        e.preventDefault()
        if (selectedIds.length > 0) {
          duplicateSelected()
        }
        return
      }
      if (e.key === 'a') {
        e.preventDefault()
        useCanvasStore.setState((state) => ({
          selectedIds: state.shapes.filter((s) => !s.locked).map((s) => s.id),
        }))
        return
      }
      if (e.key === 's') {
        e.preventDefault()
        return
      }
      if (e.key === 'n') {
        e.preventDefault()
        useCanvasStore.getState().clearAll()
        return
      }
      if (e.key === 'p') {
        e.preventDefault()
        window.print()
        return
      }
      if (e.key === 'f') {
        e.preventDefault()
        useCanvasStore.getState().resetViewport()
        return
      }
    }

    if (e.key === 'Escape') {
      deselectAll()
      setTool('select')
      return
    }

    if (e.key === ' ') {
      e.preventDefault()
      const currentTool = useCanvasStore.getState().activeTool
      if (currentTool !== 'select') {
        setTool('select')
      } else {
        deselectAll()
      }
      return
    }

    if (e.key === 'Enter' || e.key === 'Return') {
      e.preventDefault()
      const currentTool = useCanvasStore.getState().activeTool
      if (currentTool !== 'select') {
        setTool('select')
      }
      return
    }

    if (e.key === 'F1') {
      e.preventDefault()
      return
    }

    if (e.key === 'F2') {
      e.preventDefault()
      return
    }

    if (e.key === 'F3') {
      e.preventDefault()
      setSnapEnabled(!useCanvasStore.getState().snapEnabled)
      return
    }

    if (e.key === 'F4') {
      e.preventDefault()
      return
    }

    if (e.key === 'F5') {
      e.preventDefault()
      return
    }

    if (e.key === 'F6') {
      e.preventDefault()
      return
    }

    if (e.key === 'F7') {
      e.preventDefault()
      return
    }

    if (e.key === 'F8') {
      e.preventDefault()
      setOrthoEnabled(!useCanvasStore.getState().orthoEnabled)
      return
    }

    if (e.key === 'F9') {
      e.preventDefault()
      setGridEnabled(!useCanvasStore.getState().gridEnabled)
      return
    }

    if (e.key === 'F10') {
      e.preventDefault()
      setPolarEnabled(!useCanvasStore.getState().polarEnabled)
      return
    }

    if (e.key === 'F11') {
      e.preventDefault()
      return
    }

    if (e.key === 'F12') {
      e.preventDefault()
      return
    }

    if (selectedIds.length > 0) {
      const step = e.shiftKey ? 10 : 1
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        moveSelectedShapes(-step, 0)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        moveSelectedShapes(step, 0)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        moveSelectedShapes(0, -step)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        moveSelectedShapes(0, step)
      }
    }

    const toolKeys: Record<string, string> = {
      v: 'select',
      l: 'line',
      c: 'circle',
      r: 'rectangle',
      t: 'text',
      p: 'pan',
      e: 'erase',
      el: 'ellipse',
      pl: 'polyline',
      a: 'arc',
      pol: 'polygon',
      di: 'measure',
      fp: 'formatpainter',
      m: 'move',
      co: 'copy',
      mi: 'mirror',
      o: 'offset',
      tr: 'trim',
      ex: 'extend',
      ar: 'array',
      sc: 'scale',
      ro: 'rotate',
      la: 'layer',
      li: 'list',
      z: 'zoom',
      re: 'regen',
      f3: 'osnap',
      f8: 'ortho',
      f9: 'grid',
      f10: 'polar',
      h: 'hatch',
      do: 'donut',
      po: 'point',
      reg: 'region',
      tab: 'table',
      spl: 'spline',
      br: 'break',
      j: 'join',
      s: 'stretch',
      f: 'fillet',
      cha: 'chamfer',
      dl: 'dimlinear',
      dal: 'dimaligned',
      dra: 'dimradius',
      ddi: 'dimdiameter',
      dan: 'dimangular',
      qd: 'dimquick',
      dba: 'dimbaseline',
      dco: 'dimcontinue',
      le: 'leader',
      tol: 'tolerance',
      aa: 'area',
      id: 'id',
      pr: 'properties',
      u: 'undo',
    }

    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      const key = e.key.toLowerCase()
      const tool = toolKeys[key]
      if (tool) {
        setTool(tool as any)
        if (tool === 'select') {
          deselectAll()
        }
      }
    }
  }, [selectedIds, deleteShape, duplicateShape, duplicateSelected, undo, redo, deselectAll, setTool, moveSelectedShapes, alignShapes, setOrthoEnabled, setGridEnabled, setSnapEnabled, setPolarEnabled, rotateSelectedShapes, scaleSelectedShapes, mirrorSelectedShapes, offsetShape, filletSelected, chamferSelected, arraySelectedShapes, stretchSelectedShapes, breakShape, joinShapes, addDimension, setFormatPainterSource, applyFormatPainter, formatPainterSource])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <ErrorBoundary>
      <div className="app">
        <Toolbar />
        <TopBar />
        <div className="workspace">
          <Canvas />
          <PropertyPanel />
        </div>
        <Suspense fallback={<div className="lazy-loading-placeholder"><span>加载中...</span></div>}>
          <AIDrawPanel />
        </Suspense>
        <CommandLine />
        <StatusBar />

        <Suspense fallback={null}>
          <Onboarding />
        </Suspense>

        <ToastContainer />

        {showCrashRecovery && (
          <Suspense fallback={<div className="lazy-loading-overlay"><span>加载中...</span></div>}>
            <CrashRecovery onDismiss={() => setShowCrashRecovery(false)} />
          </Suspense>
        )}

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        body {
          font-family: ${theme.fonts.display};
          background: ${theme.colors.bgPrimary};
          color: ${theme.colors.textPrimary};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .app {
          width: 100%;
          height: 100%;
          position: relative;
          font-size: calc(13px * var(--ui-scale, 1));
        }

        .workspace {
          position: fixed;
          left: 200px;
          top: 40px;
          right: 0;
          bottom: 32px;
          display: flex;
          overflow: hidden;
        }

        .workspace .canvas-container {
          flex: 1;
          min-width: 0;
        }

        .workspace .property-panel {
          width: 320px;
          flex-shrink: 0;
          border-left: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgSecondary};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          height: 100%;
        }

        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        ::-webkit-scrollbar-track {
          background: ${theme.colors.bgSecondary};
        }

        ::-webkit-scrollbar-thumb {
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
        }

        ::-webkit-scrollbar-thumb:hover {
          background: ${theme.colors.textMuted};
        }

        ::selection {
          background: ${theme.colors.accentLight};
          color: ${theme.colors.textPrimary};
        }

        .lazy-loading-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.xl};
          color: ${theme.colors.textMuted};
          font-size: 13px;
        }

        .lazy-loading-overlay {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(15, 17, 23, 0.8);
          color: ${theme.colors.textPrimary};
          font-size: 14px;
          z-index: 9999;
          animation: lazyFadeIn 0.2s ease;
        }

        @keyframes lazyFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 768px) {
          .app {
            touch-action: none;
          }
        }
      `}</style>
      </div>
    </ErrorBoundary>
  )
}

export default App
