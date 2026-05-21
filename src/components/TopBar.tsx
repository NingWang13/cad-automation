import { useState, useCallback, useRef, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useFileStore } from '../store/fileStore'
import { theme } from '../theme'
import { UserModule } from './UserModule'
import { RecoveryPanel } from './RecoveryPanel'
import { ShortcutsHelp } from './ShortcutsHelp'
import { TemplatePanel } from './TemplatePanel'
import { PrintExportDialog } from './PrintExportDialog'
import { AnnotationPanel } from './AnnotationPanel'
import { InteractiveTutorial, TutorialTrigger } from './InteractiveTutorial'
import { OperationHistoryPanel } from './OperationHistoryPanel'
import { track } from '../utils/analytics'

const ZOOM_PRESETS = [
  { value: 50, label: '50%' },
  { value: 75, label: '75%' },
  { value: 100, label: '100%' },
  { value: 125, label: '125%' },
  { value: 150, label: '150%' },
  { value: 200, label: '200%' },
]

function ZoomControl() {
  const { viewport, setViewport } = useCanvasStore()
  const [isEditing, setIsEditing] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const zoomPercent = Math.round(viewport.zoom * 100)

  useEffect(() => {
    setInputValue(zoomPercent.toString())
  }, [zoomPercent])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleZoomChange = useCallback((newZoom: number) => {
    const clampedZoom = Math.max(0.1, Math.min(10, newZoom / 100))
    setViewport({ zoom: clampedZoom })
    setInputValue(Math.round(clampedZoom * 100).toString())
  }, [setViewport])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }, [])

  const handleInputBlur = useCallback(() => {
    setIsEditing(false)
    const parsed = parseInt(inputValue, 10)
    if (!isNaN(parsed) && parsed > 0) {
      handleZoomChange(parsed)
    } else {
      setInputValue(zoomPercent.toString())
    }
  }, [inputValue, zoomPercent, handleZoomChange])

  const handleInputKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleInputBlur()
    } else if (e.key === 'Escape') {
      setInputValue(zoomPercent.toString())
      setIsEditing(false)
    }
  }, [handleInputBlur, zoomPercent])

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleZoomChange(parseInt(e.target.value, 10))
  }, [handleZoomChange])

  const handlePresetClick = useCallback((preset: number) => {
    handleZoomChange(preset)
  }, [handleZoomChange])

  return (
    <div className="zoom-control">
      <button
        className="zoom-btn"
        onClick={() => handleZoomChange(zoomPercent - 10)}
        disabled={zoomPercent <= 10}
        title="缩小"
      >
        −
      </button>

      <div className="zoom-slider-wrapper">
        <input
          type="range"
          className="zoom-slider"
          min="10"
          max="1000"
          step="5"
          value={zoomPercent}
          onChange={handleSliderChange}
        />
      </div>

      <div className="zoom-value-wrapper">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            className="zoom-input"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            onKeyDown={handleInputKeyDown}
          />
        ) : (
          <span
            className="zoom-value"
            onClick={() => setIsEditing(true)}
            title="点击编辑"
          >
            {zoomPercent}%
          </span>
        )}
      </div>

      <button
        className="zoom-btn"
        onClick={() => handleZoomChange(zoomPercent + 10)}
        disabled={zoomPercent >= 1000}
        title="放大"
      >
        +
      </button>

      <div className="zoom-presets">
        {ZOOM_PRESETS.map((preset) => (
          <button
            key={preset.value}
            className={`zoom-preset-btn ${zoomPercent === preset.value ? 'active' : ''}`}
            onClick={() => handlePresetClick(preset.value)}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function TopBar() {
  const { shapes, viewport, resetViewport } = useCanvasStore()
  const {
    currentProject,
    setCurrentProject,
    saveProject,
    isSaving,
    saveProgress,
    lastSavedAt,
    saveMode,
    setSaveMode,
  } = useFileStore()
  const [showPrintExport, setShowPrintExport] = useState(false)
  const [showRecovery, setShowRecovery] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [showAnnotation, setShowAnnotation] = useState(false)
  const [showTutorial, setShowTutorial] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [projectName, setProjectName] = useState(() => {
    const saved = localStorage.getItem('project-name')
    return saved || '未命名设计'
  })
  const [isEditing, setIsEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const topbarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (topbarRef.current && !topbarRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement
        if (target.closest('.recovery-overlay')) {
          return
        }
        setShowPrintExport(false)
        setShowImport(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    if (saveMessage) {
      const timer = setTimeout(() => setSaveMessage(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [saveMessage])

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setProjectName(e.target.value)
  }, [])

  const handleNameBlur = useCallback(() => {
    setIsEditing(false)
    if (projectName.trim()) {
      localStorage.setItem('project-name', projectName.trim())
    } else {
      setProjectName('未命名设计')
      localStorage.setItem('project-name', '未命名设计')
    }
  }, [projectName])

  const handleNameKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNameBlur()
    } else if (e.key === 'Escape') {
      const saved = localStorage.getItem('project-name')
      setProjectName(saved || '未命名设计')
      setIsEditing(false)
    }
  }, [handleNameBlur])

  const getSnapshot = useCallback(() => {
    return JSON.stringify({
      shapes: shapes.filter((s) => s.id !== 'temp_drawing'),
      viewport: {
        pan: { x: viewport.panX, y: viewport.panY },
        zoom: viewport.zoom,
      },
      width: 800,
      height: 600,
    })
  }, [shapes, viewport])

  const handleSave = useCallback(async () => {
    if (!currentProject) {
      const project = {
        id: `proj_${Date.now()}`,
        name: projectName,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1,
        size: 0,
        isDirty: false,
      }
      setCurrentProject(project)
    }
    const snapshot = getSnapshot()
    const result = await saveProject(snapshot, saveMode)
    setSaveMessage(result.success ? (saveMode === 'incremental' ? '增量保存成功' : '保存成功') : `保存失败: ${result.message}`)
    setShowPrintExport(false)
  }, [currentProject, projectName, setCurrentProject, getSnapshot, saveProject, saveMode])

  const handleImport = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const { importProject, setCurrentProject: setProj } = useFileStore.getState()
    const result = await importProject(file)
    if (result.success && result.project) {
      setProj(result.project)
      setProjectName(result.project.name)
      localStorage.setItem('project-name', result.project.name)
      setSaveMessage(result.message || `已导入 ${file.name}`)
      track('file_import', { format: file.name.split('.').pop(), size: file.size })
    } else {
      setSaveMessage(`导入失败: ${result.message}`)
      track('error', { source: 'import', message: result.message })
    }
    setShowImport(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [])

  return (
    <div className="topbar" ref={topbarRef}>
      <div className="topbar-left">
        <div className="topbar-breadcrumb">
          <span className="breadcrumb-item">项目</span>
          <span className="breadcrumb-sep">/</span>
          {isEditing ? (
            <input
              ref={inputRef}
              className="breadcrumb-input"
              value={projectName}
              onChange={handleNameChange}
              onBlur={handleNameBlur}
              onKeyDown={handleNameKeyDown}
            />
          ) : (
            <span
              className="breadcrumb-item active editable"
              onClick={() => setIsEditing(true)}
              title="点击编辑项目名称"
            >
              {projectName}
            </span>
          )}
        </div>
      </div>

      <div className="topbar-center">
        <div className="topbar-stats">
          <span className="stat-item">
            <span className="stat-icon">◇</span>
            <span className="stat-value">{shapes.filter(s => s.id !== 'temp_drawing').length}</span>
            <span className="stat-label">对象</span>
          </span>
          <span className="stat-divider" />
          <span className="stat-item">
            <span className="stat-icon"></span>
            <span className="stat-value">{Math.round(viewport.zoom * 100)}%</span>
            <span className="stat-label">缩放</span>
          </span>
        </div>
      </div>

      <div className="topbar-right">
        <TemplatePanel />
        <ShortcutsHelp />
        <button
          className="topbar-btn"
          onClick={() => setShowAnnotation(!showAnnotation)}
          title="批注"
        >
          <span className="btn-icon">💬</span>
          <span>批注</span>
        </button>
        <TutorialTrigger onClick={() => setShowTutorial(true)} />
        <button
          className="topbar-btn"
          onClick={() => setShowHistory(!showHistory)}
          title="操作面板"
        >
          <span className="btn-icon">📋</span>
          <span>面板</span>
        </button>
        <UserModule />

        <div className="topbar-divider" />

        <ZoomControl />

        {saveMessage && (
          <span className="save-status">{saveMessage}</span>
        )}

        {isSaving && (
          <div className="save-progress">
            <div className="save-progress-bar" style={{ width: `${saveProgress}%` }} />
          </div>
        )}

        {lastSavedAt && !isSaving && (
          <span className="last-saved" title={new Date(lastSavedAt).toLocaleString('zh-CN')}>
            上次保存 {new Date(lastSavedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}

        <div className="topbar-btn-wrapper">
          <button
            className="topbar-btn"
            onClick={() => setShowImport(!showImport)}
            title="导入文件"
          >
            <span className="btn-icon">↓</span>
            <span>导入</span>
          </button>

          {showImport && (
            <div className="import-dropdown">
              <button onClick={() => fileInputRef.current?.click()}>从文件导入</button>
              <button onClick={() => { setShowImport(false); setShowRecovery(true); }}>从历史版本恢复</button>
            </div>
          )}
        </div>

        <div className="topbar-btn-wrapper">
          <button
            className="topbar-btn"
            onClick={() => setShowPrintExport(true)}
          >
            <span className="btn-icon">↑</span>
            <span>打印与导出</span>
          </button>
        </div>

        <button
          className="topbar-btn"
          onClick={(e) => {
            e.stopPropagation()
            setShowRecovery(true)
          }}
          title="找回设置"
        >
          <span className="btn-icon">↺</span>
          <span>找回</span>
        </button>

        <button
          className="topbar-btn primary"
          onClick={handleSave}
          disabled={isSaving}
        >
          <span className="btn-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
          </span>
          <span>{isSaving ? '保存中...' : '保存'}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.svg,.dxf,.cad"
          style={{ display: 'none' }}
          onChange={handleImport}
        />
      </div>

      {showRecovery && (
        <RecoveryPanel onClose={() => setShowRecovery(false)} />
      )}

      {showPrintExport && (
        <PrintExportDialog onClose={() => setShowPrintExport(false)} />
      )}

      {showAnnotation && (
        <AnnotationPanel onClose={() => setShowAnnotation(false)} />
      )}

      {showTutorial && (
        <InteractiveTutorial onComplete={() => setShowTutorial(false)} />
      )}

      {showHistory && (
        <OperationHistoryPanel onClose={() => setShowHistory(false)} />
      )}

      <style>{`
        .topbar {
          position: fixed;
          top: 0;
          left: 200px;
          right: 0;
          height: 48px;
          background: ${theme.colors.bgSecondary};
          border-bottom: 1px solid ${theme.colors.border};
          display: flex;
          align-items: center;
          padding: 0 20px;
          z-index: 90;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .topbar-left {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          min-width: 200px;
          max-height: 48px;
          overflow: hidden;
        }

        .topbar-center {
          flex: 1;
          display: flex;
          justify-content: center;
          margin: 0 20px;
          max-height: 48px;
          overflow: hidden;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          flex-shrink: 0;
          max-height: 48px;
        }

        .topbar-divider {
          width: 1px;
          height: 28px;
          background: ${theme.colors.border};
          margin: 0 8px;
          flex-shrink: 0;
        }

        .topbar-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: ${theme.fonts.display};
          font-size: 14px;
          line-height: 1;
          max-height: 48px;
          overflow: hidden;
        }

        .breadcrumb-item {
          color: ${theme.colors.textMuted};
          transition: color ${theme.transitions.fast};
          line-height: 1;
        }

        .breadcrumb-item.active {
          color: ${theme.colors.textPrimary};
          font-weight: 500;
        }

        .breadcrumb-item.active.editable {
          cursor: pointer;
          padding: 4px 8px;
          border-radius: ${theme.borderRadius.sm};
          transition: all ${theme.transitions.fast};
          line-height: 1;
        }

        .breadcrumb-item.active.editable:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.accent};
        }

        .breadcrumb-input {
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.accent};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.display};
          font-size: 14px;
          padding: 4px 8px;
          outline: none;
          min-width: 120px;
          line-height: 1;
          height: 24px;
        }

        .breadcrumb-sep {
          color: ${theme.colors.textDisabled};
          font-size: 12px;
          line-height: 1;
        }

        .topbar-stats {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 6px 16px;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.full};
          border: 1px solid ${theme.colors.border};
          max-height: 36px;
          box-sizing: border-box;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 6px;
          line-height: 1;
        }

        .stat-icon {
          font-size: 12px;
          color: ${theme.colors.textMuted};
          line-height: 1;
        }

        .stat-value {
          font-family: ${theme.fonts.mono};
          font-size: 13px;
          font-weight: 600;
          color: ${theme.colors.accent};
          line-height: 1;
        }

        .stat-label {
          font-size: 11px;
          color: ${theme.colors.textMuted};
          line-height: 1;
        }

        .stat-divider {
          width: 1px;
          height: 16px;
          background: ${theme.colors.border};
          flex-shrink: 0;
        }

        .topbar-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 12px;
          background: ${theme.colors.bgTertiary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          white-space: nowrap;
          line-height: 1;
          height: 32px;
          box-sizing: border-box;
        }

        .topbar-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
          border-color: ${theme.colors.accent};
        }

        .topbar-btn:active {
          transform: scale(0.98);
        }

        .topbar-btn.primary {
          background: ${theme.colors.accent};
          border-color: ${theme.colors.accent};
          color: ${theme.colors.bgPrimary};
          font-weight: 600;
        }

        .topbar-btn.primary:hover {
          background: ${theme.colors.accentHover};
          box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
        }

        .btn-icon {
          font-size: 14px;
          line-height: 1;
          display: flex;
          align-items: center;
        }

        .tutorial-trigger-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 12px;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: ${theme.borderRadius.sm};
          color: #818cf8;
          font-size: 12px;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          white-space: nowrap;
          height: 32px;
          box-sizing: border-box;
        }

        .tutorial-trigger-btn:hover {
          background: rgba(99, 102, 241, 0.25);
          border-color: #6366f1;
        }

        .topbar-btn-wrapper {
          position: relative;
        }

        .import-dropdown {
          position: absolute;
          top: calc(100% + ${theme.spacing.sm});
          right: 0;
          background: ${theme.colors.bgElevated};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          box-shadow: ${theme.shadows.lg};
          overflow: hidden;
          z-index: 100;
          min-width: 160px;
        }

        .import-dropdown button {
          display: block;
          width: 100%;
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          background: none;
          border: none;
          color: ${theme.colors.textSecondary};
          font-size: 12px;
          font-family: ${theme.fonts.display};
          text-align: left;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .import-dropdown button:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .import-dropdown button:not(:last-child) {
          border-bottom: 1px solid ${theme.colors.border};
        }

        .save-status {
          font-size: 11px;
          color: ${theme.colors.success};
          padding: 0 ${theme.spacing.xs};
          animation: statusFade 0.3s ease;
          line-height: 1;
          height: 32px;
          display: flex;
          align-items: center;
        }

        @keyframes statusFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .save-progress {
          width: 60px;
          height: 4px;
          background: ${theme.colors.bgActive};
          border-radius: ${theme.borderRadius.full};
          overflow: hidden;
        }

        .save-progress-bar {
          height: 100%;
          background: ${theme.colors.accent};
          border-radius: ${theme.borderRadius.full};
          transition: width 0.1s linear;
        }

        .last-saved {
          font-size: 10px;
          color: ${theme.colors.textDisabled};
          padding: 0 ${theme.spacing.xs};
          white-space: nowrap;
          line-height: 1;
          height: 32px;
          display: flex;
          align-items: center;
        }

        .zoom-control {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          background: ${theme.colors.bgTertiary};
          border-radius: ${theme.borderRadius.md};
          border: 1px solid ${theme.colors.border};
          height: 32px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .zoom-btn {
          width: 20px;
          height: 20px;
          min-width: 20px;
          min-height: 20px;
          max-width: 20px;
          max-height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textSecondary};
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          flex-shrink: 0;
          line-height: 1;
          padding: 0;
          margin: 0;
        }

        .zoom-btn:hover:not(:disabled) {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
          border-color: ${theme.colors.accent};
        }

        .zoom-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .zoom-slider-wrapper {
          width: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .zoom-slider {
          width: 100%;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background: ${theme.colors.border};
          border-radius: ${theme.borderRadius.full};
          outline: none;
          cursor: pointer;
        }

        .zoom-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          background: ${theme.colors.accent};
          border-radius: 50%;
          cursor: pointer;
          transition: transform ${theme.transitions.fast};
        }

        .zoom-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .zoom-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: ${theme.colors.accent};
          border: none;
          border-radius: 50%;
          cursor: pointer;
        }

        .zoom-value-wrapper {
          min-width: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          height: 20px;
        }

        .zoom-value {
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          color: ${theme.colors.textPrimary};
          cursor: pointer;
          padding: 0 4px;
          border-radius: ${theme.borderRadius.sm};
          transition: background ${theme.transitions.fast};
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          box-sizing: border-box;
        }

        .zoom-value:hover {
          background: ${theme.colors.bgHover};
        }

        .zoom-input {
          width: 48px;
          padding: 0 4px;
          background: ${theme.colors.bgPrimary};
          border: 1px solid ${theme.colors.accent};
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          text-align: center;
          outline: none;
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          box-sizing: border-box;
        }

        .zoom-presets {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: 6px;
          padding-left: 6px;
          border-left: 1px solid ${theme.colors.border};
          flex-shrink: 0;
          height: 20px;
        }

        .zoom-preset-btn {
          padding: 0 6px;
          margin: 0;
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textMuted};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          line-height: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          white-space: nowrap;
          box-sizing: border-box;
        }

        .zoom-preset-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .zoom-preset-btn.active {
          background: ${theme.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.3);
          color: ${theme.colors.accent};
        }

        @media (max-width: 1200px) {
          .zoom-presets {
            display: none;
          }

          .topbar-right {
            gap: 6px;
          }

          .topbar-btn {
            padding: 5px 10px;
            font-size: 11px;
          }
        }

        @media (max-width: 768px) {
          .topbar {
            left: 48px;
            right: 0;
            height: 48px;
            padding: 0 12px;
          }

          .topbar-left {
            margin-right: 12px;
          }

          .topbar-center {
            display: none;
          }

          .topbar-right {
            gap: 4px;
            margin-left: 0;
          }

          .topbar-divider {
            display: none;
          }

          .last-saved {
            display: none;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .topbar {
            right: 260px;
          }

          .topbar-right {
            gap: 6px;
          }

          .save-status,
          .last-saved {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
