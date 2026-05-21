import { useRef, useEffect, useCallback, useState, useMemo } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { useObjectSnap, SnapIndicator } from './ObjectSnap'
import { DynamicInput } from './DynamicInput'
import { MeasureOverlay, MeasureLine } from './MeasureTool'
import { theme } from '../theme'
import { Point, CADShape, SnapPoint } from '../types/canvas'
import { Annotation, loadAnnotations } from './AnnotationPanel'

function isShapeInViewport(shape: CADShape, worldLeft: number, worldTop: number, worldRight: number, worldBottom: number, padding: number = 100): boolean {
  if (!shape.points || shape.points.length === 0) return false

  const minX = Math.min(...shape.points.map((p) => p.x)) - padding
  const maxX = Math.max(...shape.points.map((p) => p.x)) + padding
  const minY = Math.min(...shape.points.map((p) => p.y)) - padding
  const maxY = Math.max(...shape.points.map((p) => p.y)) + padding

  return !(maxX < worldLeft || minX > worldRight || maxY < worldTop || minY > worldBottom)
}

function pointToLineDistance(point: Point, lineStart: Point, lineEnd: Point): number {
  const dx = lineEnd.x - lineStart.x
  const dy = lineEnd.y - lineStart.y
  const lengthSq = dx * dx + dy * dy

  if (lengthSq === 0) {
    return Math.sqrt(
      Math.pow(point.x - lineStart.x, 2) + Math.pow(point.y - lineStart.y, 2)
    )
  }

  let t = ((point.x - lineStart.x) * dx + (point.y - lineStart.y) * dy) / lengthSq
  t = Math.max(0, Math.min(1, t))

  const projX = lineStart.x + t * dx
  const projY = lineStart.y + t * dy

  return Math.sqrt(
    Math.pow(point.x - projX, 2) + Math.pow(point.y - projY, 2)
  )
}

export function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const isPanning = useRef(false)
  const lastMouse = useRef<Point>({ x: 0, y: 0 })
  const [cursorStyle, setCursorStyle] = useState('crosshair')
  const [mouseScreenPos, setMouseScreenPos] = useState<{ x: number; y: number } | null>(null)
  const [snapIndicator, setSnapIndicator] = useState<{ point: Point; snapType: string } | null>(null)
  const selectionStart = useRef<Point | null>(null)
  const selectionEnd = useRef<Point | null>(null)
  const isSelecting = useRef(false)
  const [selectionBox, setSelectionBox] = useState<{ start: Point; end: Point } | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const gridCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const gridDirtyRef = useRef(true)
  const prevViewportRef = useRef({ zoom: 1, panX: 0, panY: 0 })
  const [annotations, setAnnotations] = useState<Annotation[]>(loadAnnotations)
  const [isAnnotationMode, setIsAnnotationMode] = useState(false)

  const {
    shapes,
    selectedIds,
    activeTool,
    viewport,
    setViewport,
    startDrawing,
    updateDrawing,
    finishDrawing,
    selectShape,
    deselectAll,
    deleteShape,
    updateShape,
    setTool,
    snapEnabled,
    orthoEnabled,
    gridEnabled,
    gridSize,
    snapModes,
    layers,
    setMeasureStart,
    setMeasureEnd,
    clearMeasure,
    formatPainterSource,
    setFormatPainterSource,
    applyFormatPainter,
  } = useCanvasStore()

  const visibleShapes = useMemo(() => {
    return shapes.filter((s) => {
      if (!s.visible) return false
      const shapeLayer = s.properties.layer || '0'
      const layer = layers.find((l) => l.name === shapeLayer)
      if (layer && !layer.visible) return false
      return true
    })
  }, [shapes, layers])

  const realShapes = useMemo(() => visibleShapes.filter((s) => s.id !== 'temp_drawing'), [visibleShapes])

  const { findSnapPoint, applyOrtho } = useObjectSnap({
    shapes: realShapes,
    snapModes,
    snapEnabled,
    gridSize,
    gridEnabled,
    orthoEnabled,
    drawStart: useCanvasStore.getState().drawStart,
  })

  const screenToWorld = useCallback(
    (screenX: number, screenY: number): Point => {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return { x: screenX, y: screenY }
      return {
        x: (screenX - rect.left - viewport.panX) / viewport.zoom,
        y: (screenY - rect.top - viewport.panY) / viewport.zoom,
      }
    },
    [viewport]
  )

  const worldToScreen = useCallback(
    (worldX: number, worldY: number): Point => {
      return {
        x: worldX * viewport.zoom + viewport.panX,
        y: worldY * viewport.zoom + viewport.panY,
      }
    },
    [viewport]
  )

  const drawGrid = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      if (!gridEnabled) return

      const baseGrid = gridSize
      const gridSizeScreen = baseGrid * viewport.zoom
      if (gridSizeScreen < 8) return

      const zoomChanged = Math.abs(viewport.zoom - prevViewportRef.current.zoom) > 0.01
      const gridScaleChanged = Math.abs(gridSizeScreen - (baseGrid * prevViewportRef.current.zoom)) > 1

      if (!gridDirtyRef.current && gridCanvasRef.current && !zoomChanged && !gridScaleChanged) {
        ctx.drawImage(gridCanvasRef.current, 0, 0)
        return
      }

      const offscreen = document.createElement('canvas')
      offscreen.width = width * (window.devicePixelRatio || 1)
      offscreen.height = height * (window.devicePixelRatio || 1)
      const offCtx = offscreen.getContext('2d')
      if (!offCtx) return

      const dpr = window.devicePixelRatio || 1
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const offsetX = viewport.panX % gridSizeScreen
      const offsetY = viewport.panY % gridSizeScreen

      offCtx.strokeStyle = theme.colors.gridColor
      offCtx.lineWidth = 0.5

      offCtx.beginPath()
      for (let x = offsetX; x < width; x += gridSizeScreen) {
        offCtx.moveTo(x, 0)
        offCtx.lineTo(x, height)
      }
      for (let y = offsetY; y < height; y += gridSizeScreen) {
        offCtx.moveTo(0, y)
        offCtx.lineTo(width, y)
      }
      offCtx.stroke()

      const majorGridSize = gridSizeScreen * 5
      const majorOffsetX = viewport.panX % majorGridSize
      const majorOffsetY = viewport.panY % majorGridSize

      offCtx.strokeStyle = theme.colors.gridColorMajor
      offCtx.lineWidth = 0.8

      offCtx.beginPath()
      for (let x = majorOffsetX; x < width; x += majorGridSize) {
        offCtx.moveTo(x, 0)
        offCtx.lineTo(x, height)
      }
      for (let y = majorOffsetY; y < height; y += majorGridSize) {
        offCtx.moveTo(0, y)
        offCtx.lineTo(width, y)
      }
      offCtx.stroke()

      const origin = worldToScreen(0, 0)
      offCtx.strokeStyle = 'rgba(245, 158, 11, 0.3)'
      offCtx.lineWidth = 1.5
      offCtx.beginPath()
      offCtx.moveTo(origin.x, 0)
      offCtx.lineTo(origin.x, height)
      offCtx.moveTo(0, origin.y)
      offCtx.lineTo(width, origin.y)
      offCtx.stroke()

      gridCanvasRef.current = offscreen
      gridDirtyRef.current = false

      ctx.drawImage(offscreen, 0, 0)
    },
    [viewport, worldToScreen, gridEnabled, gridSize]
  )

  const drawShape = useCallback(
    (ctx: CanvasRenderingContext2D, shape: CADShape) => {
      const { type, points, properties } = shape
      const isSelected = selectedIds.includes(shape.id)
      const isTemp = shape.id === 'temp_drawing'

      ctx.save()
      ctx.translate(viewport.panX, viewport.panY)
      ctx.scale(viewport.zoom, viewport.zoom)

      ctx.strokeStyle = isTemp ? properties.color : properties.color
      ctx.lineWidth = properties.strokeWidth
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      if (properties.lineType === 'dashed') {
        ctx.setLineDash([10 / viewport.zoom, 5 / viewport.zoom])
      } else if (properties.lineType === 'dotted') {
        ctx.setLineDash([2 / viewport.zoom, 4 / viewport.zoom])
      } else if (properties.lineType === 'dashdot') {
        ctx.setLineDash([10 / viewport.zoom, 3 / viewport.zoom, 2 / viewport.zoom, 3 / viewport.zoom])
      }

      if (properties.fill && properties.fill !== 'transparent') {
        ctx.fillStyle = properties.fill
      }

      if (type === 'rectangle' && points.length >= 2) {
        const [p1, p2] = points
        const x = Math.min(p1.x, p2.x)
        const y = Math.min(p1.y, p2.y)
        const w = Math.abs(p2.x - p1.x)
        const h = Math.abs(p2.y - p1.y)
        if (properties.fill && properties.fill !== 'transparent') {
          ctx.fillRect(x, y, w, h)
        }
        ctx.strokeRect(x, y, w, h)
      } else if (type === 'circle' && points.length >= 2) {
        const [p1, p2] = points
        const radius = Math.sqrt(
          Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
        )
        ctx.beginPath()
        ctx.arc(p1.x, p1.y, radius, 0, Math.PI * 2)
        if (properties.fill && properties.fill !== 'transparent') {
          ctx.fill()
        }
        ctx.stroke()
      } else if (type === 'ellipse' && points.length >= 2) {
        const [p1, p2] = points
        const rx = Math.abs(p2.x - p1.x)
        const ry = Math.abs(p2.y - p1.y)
        ctx.beginPath()
        ctx.ellipse(p1.x, p1.y, rx, ry, 0, 0, Math.PI * 2)
        if (properties.fill && properties.fill !== 'transparent') {
          ctx.fill()
        }
        ctx.stroke()
      } else if (type === 'line' && points.length >= 2) {
        const [p1, p2] = points
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      } else if (type === 'text' && points.length >= 1) {
        ctx.font = `${16}px ${theme.fonts.display}`
        ctx.fillStyle = properties.color
        ctx.fillText(properties.text || 'Text', points[0].x, points[0].y)
      } else if (type === 'polygon' && points.length >= 2) {
        ctx.beginPath()
        ctx.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y)
        }
        ctx.closePath()
        if (properties.fill && properties.fill !== 'transparent') {
          ctx.fill()
        }
        ctx.stroke()
      } else if (type === 'polyline' && points.length >= 2) {
        ctx.beginPath()
        ctx.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y)
        }
        ctx.stroke()
      } else if (type === 'arc' && points.length >= 2) {
        const [p1, p2] = points
        const radius = Math.sqrt(
          Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
        )
        ctx.beginPath()
        ctx.arc(p1.x, p1.y, radius, 0, Math.PI * 1.5)
        ctx.stroke()
      }

      if (isSelected && !isTemp) {
        ctx.strokeStyle = theme.colors.accent
        ctx.lineWidth = 1.5 / viewport.zoom
        ctx.setLineDash([6 / viewport.zoom, 4 / viewport.zoom])

        if (type === 'rectangle' && points.length >= 2) {
          const [p1, p2] = points
          const x = Math.min(p1.x, p2.x) - 4 / viewport.zoom
          const y = Math.min(p1.y, p2.y) - 4 / viewport.zoom
          const w = Math.abs(p2.x - p1.x) + 8 / viewport.zoom
          const h = Math.abs(p2.y - p1.y) + 8 / viewport.zoom
          ctx.strokeRect(x, y, w, h)

          const handleSize = 6 / viewport.zoom
          ctx.setLineDash([])
          ctx.fillStyle = theme.colors.accent
          const corners = [
            { x: Math.min(p1.x, p2.x), y: Math.min(p1.y, p2.y) },
            { x: Math.max(p1.x, p2.x), y: Math.min(p1.y, p2.y) },
            { x: Math.max(p1.x, p2.x), y: Math.max(p1.y, p2.y) },
            { x: Math.min(p1.x, p2.x), y: Math.max(p1.y, p2.y) },
          ]
          corners.forEach((corner) => {
            ctx.fillRect(
              corner.x - handleSize / 2,
              corner.y - handleSize / 2,
              handleSize,
              handleSize
            )
          })
        } else if (type === 'circle' && points.length >= 2) {
          const [p1, p2] = points
          const radius =
            Math.sqrt(
              Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
            ) + 4 / viewport.zoom
          ctx.beginPath()
          ctx.arc(p1.x, p1.y, radius, 0, Math.PI * 2)
          ctx.stroke()
        } else if (type === 'line' && points.length >= 2) {
          const [p1, p2] = points
          const handleSize = 6 / viewport.zoom
          ctx.setLineDash([])
          ctx.fillStyle = theme.colors.accent
          ctx.fillRect(p1.x - handleSize / 2, p1.y - handleSize / 2, handleSize, handleSize)
          ctx.fillRect(p2.x - handleSize / 2, p2.y - handleSize / 2, handleSize, handleSize)
        }

        ctx.setLineDash([])
      }

      ctx.restore()
    },
    [viewport, selectedIds]
  )

  const render = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = window.devicePixelRatio || 1
    const rect = container.getBoundingClientRect()

    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = theme.colors.bgPrimary
    ctx.fillRect(0, 0, rect.width, rect.height)

    drawGrid(ctx, rect.width, rect.height)

    const worldLeft = -viewport.panX / viewport.zoom
    const worldTop = -viewport.panY / viewport.zoom
    const worldRight = (rect.width - viewport.panX) / viewport.zoom
    const worldBottom = (rect.height - viewport.panY) / viewport.zoom

    const visibleInViewport = realShapes.filter((s) => isShapeInViewport(s, worldLeft, worldTop, worldRight, worldBottom))

    visibleInViewport.forEach((shape) => {
      drawShape(ctx, shape)
    })

    const tempShape = shapes.find((s) => s.id === 'temp_drawing')
    if (tempShape) {
      drawShape(ctx, tempShape)
    }

    if (selectionBox) {
      const start = selectionBox.start
      const end = selectionBox.end
      const x = Math.min(start.x, end.x)
      const y = Math.min(start.y, end.y)
      const w = Math.abs(end.x - start.x)
      const h = Math.abs(end.y - start.y)
      const isWindowSelect = start.x <= end.x

      ctx.save()
      if (isWindowSelect) {
        ctx.fillStyle = 'rgba(100, 149, 237, 0.1)'
        ctx.strokeStyle = 'rgba(100, 149, 237, 0.8)'
      } else {
        ctx.fillStyle = 'rgba(100, 149, 237, 0.05)'
        ctx.strokeStyle = 'rgba(100, 149, 237, 0.6)'
        ctx.setLineDash([4, 4])
      }
      ctx.lineWidth = 1
      ctx.fillRect(x, y, w, h)
      ctx.strokeRect(x, y, w, h)
      ctx.restore()
    }

    prevViewportRef.current = { ...viewport }
  }, [realShapes, shapes, drawGrid, drawShape, selectionBox, viewport])

  const scheduleRender = useCallback(() => {
    if (rafIdRef.current !== null) return
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null
      render()
    })
  }, [render])

  useEffect(() => {
    scheduleRender()
  }, [scheduleRender])

  useEffect(() => {
    const handleResize = () => {
      gridDirtyRef.current = true
      scheduleRender()
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [scheduleRender])

  useEffect(() => {
    const handleAnnotationMode = (e: Event) => {
      const detail = (e as CustomEvent).detail
      setIsAnnotationMode(detail?.enabled ?? false)
    }
    window.addEventListener('cad-annotation-mode', handleAnnotationMode)
    return () => window.removeEventListener('cad-annotation-mode', handleAnnotationMode)
  }, [])

  useEffect(() => {
    if (activeTool === 'select') {
      setCursorStyle('default')
    } else if (activeTool === 'pan') {
      setCursorStyle('grab')
    } else if (activeTool === 'erase') {
      setCursorStyle('pointer')
    } else {
      setCursorStyle('crosshair')
    }
  }, [activeTool])

  const hitTest = useCallback(
    (point: Point): CADShape | undefined => {
      for (let i = realShapes.length - 1; i >= 0; i--) {
        const shape = realShapes[i]
        if (shape.locked) continue

        if (shape.type === 'rectangle' && shape.points.length >= 2) {
          const [p1, p2] = shape.points
          const minX = Math.min(p1.x, p2.x) - 5
          const maxX = Math.max(p1.x, p2.x) + 5
          const minY = Math.min(p1.y, p2.y) - 5
          const maxY = Math.max(p1.y, p2.y) + 5
          if (
            point.x >= minX && point.x <= maxX &&
            point.y >= minY && point.y <= maxY
          ) {
            return shape
          }
        } else if (shape.type === 'circle' && shape.points.length >= 2) {
          const [p1, p2] = shape.points
          const radius = Math.sqrt(
            Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
          ) + 5
          const dist = Math.sqrt(
            Math.pow(point.x - p1.x, 2) + Math.pow(point.y - p1.y, 2)
          )
          if (dist <= radius) return shape
        } else if (shape.type === 'line' && shape.points.length >= 2) {
          const [p1, p2] = shape.points
          const dist = pointToLineDistance(point, p1, p2)
          if (dist <= 8) return shape
        }
      }
      return undefined
    },
    [realShapes]
  )

  const handleMouseDown = (e: React.MouseEvent) => {
    const point = screenToWorld(e.clientX, e.clientY)

    if (isAnnotationMode) {
      const content = prompt('输入批注内容:')
      if (content && content.trim()) {
        const newAnnotation: Annotation = {
          id: `ann_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          x: point.x,
          y: point.y,
          content: content.trim(),
          author: '当前用户',
          createdAt: new Date().toISOString(),
          status: 'open',
          replies: [],
        }
        const updated = [...annotations, newAnnotation]
        setAnnotations(updated)
        localStorage.setItem('cad-annotations', JSON.stringify(updated))
      }
      setIsAnnotationMode(false)
      return
    }

    if (activeTool === 'pan' || e.button === 1) {
      isPanning.current = true
      lastMouse.current = { x: e.clientX, y: e.clientY }
      setCursorStyle('grabbing')
      return
    }

    if (activeTool === 'select') {
      const clickedShape = hitTest(point)
      if (clickedShape) {
        selectShape(clickedShape.id, e.ctrlKey || e.metaKey)
      } else {
        selectionStart.current = point
        selectionEnd.current = point
        isSelecting.current = true
      }
      return
    }

    if (activeTool === 'erase') {
      const clickedShape = hitTest(point)
      if (clickedShape) {
        deleteShape(clickedShape.id)
      }
      return
    }

    if (activeTool === 'measure') {
      if (!useCanvasStore.getState().measureStart) {
        setMeasureStart(point)
        setMeasureEnd(point)
      } else {
        setMeasureEnd(point)
      }
      return
    }

    if (activeTool === 'formatpainter') {
      const clickedShape = hitTest(point)
      if (clickedShape) {
        if (!formatPainterSource) {
          setFormatPainterSource(clickedShape.id)
        } else {
          applyFormatPainter(clickedShape.id)
          setFormatPainterSource(null)
        }
      }
      return
    }

    startDrawing(point)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    setMouseScreenPos({ x: e.clientX, y: e.clientY })

    if (isPanning.current) {
      const dx = e.clientX - lastMouse.current.x
      const dy = e.clientY - lastMouse.current.y
      setViewport({
        panX: viewport.panX + dx,
        panY: viewport.panY + dy,
      })
      lastMouse.current = { x: e.clientX, y: e.clientY }
      return
    }

    if (isSelecting.current && activeTool === 'select') {
      const worldPoint = screenToWorld(e.clientX, e.clientY)
      selectionEnd.current = worldPoint
      setSelectionBox({ start: selectionStart.current!, end: worldPoint })
      return
    }

    if (activeTool === 'select' && selectedIds.length > 0) {
      return
    }

    let point = screenToWorld(e.clientX, e.clientY)

    const snapResult = findSnapPoint(point)
    if (snapResult) {
      point = snapResult.point
      setSnapIndicator({ point: snapResult.point, snapType: snapResult.snapType })
    } else {
      setSnapIndicator(null)
    }

    if (orthoEnabled) {
      point = applyOrtho(point)
    }

    updateDrawing(point)
  }

  const handleMouseUp = () => {
    if (isPanning.current) {
      isPanning.current = false
      setCursorStyle('grab')
      return
    }

    if (isSelecting.current && activeTool === 'select' && selectionStart.current && selectionEnd.current) {
      isSelecting.current = false
      setSelectionBox(null)
      const start = selectionStart.current
      const end = selectionEnd.current
      const minX = Math.min(start.x, end.x)
      const maxX = Math.max(start.x, end.x)
      const minY = Math.min(start.y, end.y)
      const maxY = Math.max(start.y, end.y)
      const isWindowSelect = start.x <= end.x

      const selectedInBox = realShapes.filter((shape) => {
        if (shape.locked) return false
        const cx = shape.points.reduce((sum, p) => sum + p.x, 0) / shape.points.length
        const cy = shape.points.reduce((sum, p) => sum + p.y, 0) / shape.points.length
        const inX = cx >= minX && cx <= maxX
        const inY = cy >= minY && cy <= maxY
        if (isWindowSelect) {
          return inX && inY
        }
        return inX || inY
      })

      if (selectedInBox.length > 0) {
        useCanvasStore.setState({ selectedIds: selectedInBox.map((s) => s.id) })
      }
      selectionStart.current = null
      selectionEnd.current = null
      return
    }

    finishDrawing()
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    const newZoom = Math.max(0.1, Math.min(10, viewport.zoom * delta))

    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const newPanX = mouseX - (mouseX - viewport.panX) * (newZoom / viewport.zoom)
    const newPanY = mouseY - (mouseY - viewport.panY) * (newZoom / viewport.zoom)

    setViewport({ zoom: newZoom, panX: newPanX, panY: newPanY })
  }

  const drawStart = useCanvasStore((state) => state.drawStart)
  const currentMouseWorld = mouseScreenPos ? screenToWorld(mouseScreenPos.x, mouseScreenPos.y) : null

  return (
    <div className="canvas-container" ref={containerRef}>
      <canvas
        ref={canvasRef}
        className="canvas-element"
        style={{ cursor: cursorStyle }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          handleMouseUp()
          setMouseScreenPos(null)
          setSnapIndicator(null)
        }}
        onWheel={handleWheel}
        onContextMenu={(e) => e.preventDefault()}
      />

      <DynamicInput
        position={currentMouseWorld}
        drawStart={drawStart}
        currentPoint={currentMouseWorld}
        isDrawing={useCanvasStore((state) => state.isDrawing)}
        activeTool={activeTool}
        gridSize={gridSize}
        gridEnabled={gridEnabled}
        orthoEnabled={orthoEnabled}
        screenPosition={mouseScreenPos || undefined}
      />

      <SnapIndicator
        snapPoint={snapIndicator ? { point: snapIndicator.point, snapType: snapIndicator.snapType as any } : null}
      />

      <MeasureOverlay />
      <MeasureLine />

      {annotations.filter((a) => a.status !== 'closed').map((annotation) => {
        const screenX = annotation.x * viewport.zoom + viewport.panX
        const screenY = annotation.y * viewport.zoom + viewport.panY
        const isInViewport = screenX > -50 && screenX < window.innerWidth + 50 && screenY > -50 && screenY < window.innerHeight + 50
        if (!isInViewport) return null
        return (
          <div
            key={annotation.id}
            className={`annotation-marker ${annotation.status}`}
            style={{ left: screenX, top: screenY }}
            title={annotation.content}
          >
            {annotation.status === 'resolved' ? '✓' : annotation.replies.length > 0 ? annotation.replies.length + 1 : '#'}
          </div>
        )
      })}

      <div className="canvas-info">
        <span className="info-zoom">{Math.round(viewport.zoom * 100)}%</span>
        <span className="info-divider">|</span>
        <span className="info-tool">{getToolLabel(activeTool)}</span>
        <span className="info-divider">|</span>
        <span className="info-shapes">{realShapes.length} 个对象</span>
        {orthoEnabled && (
          <>
            <span className="info-divider">|</span>
            <span className="info-ortho">正交</span>
          </>
        )}
        {snapEnabled && (
          <>
            <span className="info-divider">|</span>
            <span className="info-snap">捕捉</span>
          </>
        )}
      </div>

      <style>{`
        .canvas-container {
          flex: 1;
          min-width: 0;
          background: ${theme.colors.bgPrimary};
          overflow: hidden;
          position: relative;
        }

        .canvas-element {
          display: block;
          width: 100%;
          height: 100%;
        }

        .canvas-info {
          position: absolute;
          bottom: ${theme.spacing.lg};
          left: ${theme.spacing.lg};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          font-family: ${theme.fonts.mono};
          font-size: 11px;
          color: ${theme.colors.textMuted};
          user-select: none;
        }

        .info-zoom {
          color: ${theme.colors.accent};
          font-weight: 600;
        }

        .info-divider {
          color: ${theme.colors.border};
        }

        .info-tool {
          text-transform: uppercase;
          color: ${theme.colors.textSecondary};
          letter-spacing: 0.5px;
        }

        .info-shapes {
          color: ${theme.colors.textMuted};
        }

        .info-ortho,
        .info-snap {
          color: ${theme.colors.accent};
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .canvas-container {
            left: 48px;
            right: 0;
            bottom: 60px;
          }
          
          .canvas-info {
            bottom: ${theme.spacing.sm};
            left: ${theme.spacing.sm};
            font-size: 10px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .canvas-container {
            right: 260px;
          }
        }

        .annotation-marker {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #6366f1;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
          transition: all 0.15s;
          z-index: 10;
          pointer-events: auto;
        }

        .annotation-marker:hover {
          transform: translate(-50%, -50%) scale(1.15);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.6);
        }

        .annotation-marker.resolved {
          background: #22c55e;
          box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4);
        }

        .annotation-marker.resolved:hover {
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.6);
        }
      `}</style>
    </div>
  )
}

function getToolLabel(tool: string): string {
  const labels: Record<string, string> = {
    select: '选择',
    pan: '平移',
    rectangle: '矩形',
    circle: '圆形',
    line: '直线',
    polygon: '多边形',
    text: '文字',
    erase: '删除',
    ellipse: '椭圆',
    polyline: '多段线',
    arc: '圆弧',
    measure: '测量',
    formatpainter: '格式刷',
    trim: '修剪',
    offset: '偏移',
    mirror: '镜像',
    rotate: '旋转',
    scale: '缩放',
    array: '阵列',
  }
  return labels[tool] || tool
}
