import { create } from 'zustand'
import { CanvasState, CADShape, Point, Tool, ViewportState, Layer, SnapMode, CommandEntry } from '../types/canvas'
import { getPropertiesForTool, LINE_ONLY_PROPERTIES, DEFAULT_PROPERTIES } from '../types/properties'
import { useDrawPropertiesStore } from './drawPropertiesStore'
import { track } from '../utils/analytics'
import { addOperationLiteral } from '../components/OperationHistoryPanel'

const generateId = () => `shape_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

const SHAPE_TYPE_LABELS: Record<string, string> = {
  line: '直线',
  rectangle: '矩形',
  circle: '圆',
  ellipse: '椭圆',
  arc: '圆弧',
  polygon: '多边形',
  polyline: '多段线',
  spline: '样条曲线',
  text: '文字',
  hatch: '填充',
  dimension: '标注',
  block: '图块',
}

function getShapeTypeLabel(type: string): string {
  return SHAPE_TYPE_LABELS[type] || type
}

const defaultLayers: Layer[] = [
  { id: 'layer_0', name: '0', color: '#ffffff', visible: true, locked: false, lineWeight: 1 },
  { id: 'layer_dim', name: '标注', color: '#22c55e', visible: true, locked: false, lineWeight: 1 },
  { id: 'layer_center', name: '中心线', color: '#ef4444', visible: true, locked: false, lineWeight: 1 },
  { id: 'layer_hidden', name: '隐藏线', color: '#9896a8', visible: true, locked: false, lineWeight: 1 },
]

interface CanvasStore extends CanvasState {
  setTool: (tool: Tool) => void
  addShape: (shape: CADShape) => void
  updateShape: (id: string, updates: Partial<CADShape>) => void
  deleteShape: (id: string) => void
  deleteShapes: (ids: string[]) => void
  selectShape: (id: string, multi?: boolean) => void
  deselectAll: () => void
  setViewport: (viewport: Partial<ViewportState>) => void
  resetViewport: () => void
  startDrawing: (point: Point) => void
  updateDrawing: (point: Point) => void
  finishDrawing: () => void
  undo: () => void
  redo: () => void
  pushHistory: () => void
  clearAll: () => void
  duplicateShape: (id: string) => void
  duplicateSelected: () => void
  getTempShape: () => CADShape | undefined
  removeTempShape: () => void
  addLayer: (name: string, color: string) => void
  deleteLayer: (id: string) => void
  toggleLayerVisibility: (id: string) => void
  toggleLayerLock: (id: string) => void
  setActiveLayer: (id: string) => void
  toggleSnap: (mode: SnapMode) => void
  setSnapEnabled: (enabled: boolean) => void
  setOrthoEnabled: (enabled: boolean) => void
  setPolarEnabled: (enabled: boolean) => void
  setGridEnabled: (enabled: boolean) => void
  setGridSize: (size: number) => void
  setUnitSystem: (unit: string) => void
  setPrecision: (precision: number) => void
  setDefaultLineWidth: (width: number) => void
  setDefaultLineType: (type: 'solid' | 'dashed' | 'dotted' | 'dashdot') => void
  setCanvasBgColor: (color: string) => void
  setShowLineWidth: (show: boolean) => void
  setShowFill: (show: boolean) => void
  setAutoSaveInterval: (interval: number) => void
  setMaxUndoSteps: (steps: number) => void
  setShowGridCoords: (show: boolean) => void
  setCrosshairSize: (size: number) => void
  addCommand: (entry: Omit<CommandEntry, 'timestamp'>) => void
  clearCommands: () => void
  getVisibleShapes: () => CADShape[]
  moveSelectedShapes: (dx: number, dy: number) => void
  alignShapes: (alignment: 'left' | 'right' | 'top' | 'bottom' | 'center-h' | 'center-v') => void
  setFormatPainterSource: (id: string | null) => void
  applyFormatPainter: (targetId: string) => void
  setMeasureStart: (point: Point | null) => void
  setMeasureEnd: (point: Point | null) => void
  clearMeasure: () => void
  mirrorSelectedShapes: (axisPoint1: Point, axisPoint2: Point) => void
  offsetShape: (id: string, distance: number) => void
  filletSelected: (radius: number) => void
  chamferSelected: (dist1: number, dist2: number) => void
  arraySelectedShapes: (type: 'rectangular' | 'polar', rows: number, cols: number, spacingX: number, spacingY: number, center?: Point, angle?: number) => void
  addDimension: (type: 'linear' | 'aligned' | 'radius' | 'diameter' | 'angular', point1: Point, point2: Point, textPos: Point) => void
  rotateSelectedShapes: (center: Point, angleDeg: number) => void
  scaleSelectedShapes: (center: Point, factor: number) => void
  stretchSelectedShapes: (basePoint: Point, newPoint: Point) => void
  breakShape: (id: string, breakPoint: Point) => void
  joinShapes: () => void
  getSnapshot: () => string
  restoreFromSnapshot: (snapshot: string) => { success: boolean; message: string }
}

const defaultViewport: ViewportState = {
  zoom: 1,
  panX: 0,
  panY: 0,
}

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  shapes: [],
  selectedIds: [],
  activeTool: 'select',
  viewport: defaultViewport,
  isDrawing: false,
  drawStart: null,
  history: [[]],
  historyIndex: 0,
  layers: defaultLayers,
  activeLayerId: 'layer_0',
  snapModes: ['endpoint', 'midpoint', 'center', 'intersection'],
  snapEnabled: true,
  orthoEnabled: false,
  polarEnabled: false,
  gridEnabled: true,
  gridSize: 20,
  unitSystem: 'mm',
  precision: 2,
  commands: [],
  formatPainterSource: null,
  measureStart: null,
  measureEnd: null,
  defaultLineWidth: 1,
  defaultLineType: 'solid',
  canvasBgColor: '#1a1a2e',
  showLineWidth: true,
  showFill: true,
  autoSaveInterval: 300,
  maxUndoSteps: 50,
  showGridCoords: false,
  crosshairSize: 15,

  setTool: (tool: Tool) => {
    set({ activeTool: tool })
    track('tool_use', { tool })
  },

  addShape: (shape: CADShape) => {
    set((state) => {
      const activeLayer = state.layers.find(l => l.id === state.activeLayerId)
      const props = useDrawPropertiesStore.getState().getCurrentProperties()
      const shapeWithLayer = {
        ...shape,
        properties: {
          ...shape.properties,
          color: shape.properties.color || props.color,
          strokeWidth: shape.properties.strokeWidth || props.strokeWidth,
          fill: shape.properties.fill || props.fill,
          lineType: shape.properties.lineType || props.lineType,
          layer: activeLayer?.name || '0',
        },
      }
      const newShapes = [...state.shapes, shapeWithLayer]
      return {
        shapes: newShapes,
        selectedIds: [shape.id],
      }
    })
    get().pushHistory()
    addOperationLiteral('draw', `绘制了${getShapeTypeLabel(shape.type)}`, get().shapes.length)
  },

  updateShape: (id: string, updates: Partial<CADShape>) => {
    set((state) => ({
      shapes: state.shapes.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
    }))
  },

  deleteShape: (id: string) => {
    const deleted = get().shapes.find((s) => s.id === id)
    set((state) => {
      const newShapes = state.shapes.filter((s) => s.id !== id)
      return {
        shapes: newShapes,
        selectedIds: state.selectedIds.filter((sid) => sid !== id),
      }
    })
    get().pushHistory()
    track('delete_shape', { id })
    if (deleted) {
      addOperationLiteral('delete', `删除了${getShapeTypeLabel(deleted.type)}`, get().shapes.length)
    }
  },

  deleteShapes: (ids: string[]) => {
    const count = ids.length
    set((state) => ({
      shapes: state.shapes.filter((s) => !ids.includes(s.id)),
      selectedIds: state.selectedIds.filter((sid) => !ids.includes(sid)),
    }))
    get().pushHistory()
    addOperationLiteral('delete', `批量删除了${count}个图形`, get().shapes.length)
  },

  selectShape: (id: string, multi = false) => {
    set((state) => {
      if (multi) {
        const exists = state.selectedIds.includes(id)
        return {
          selectedIds: exists
            ? state.selectedIds.filter((sid) => sid !== id)
            : [...state.selectedIds, id],
        }
      }
      return { selectedIds: [id] }
    })
  },

  deselectAll: () => {
    set({ selectedIds: [] })
  },

  setViewport: (viewport: Partial<ViewportState>) => {
    set((state) => ({
      viewport: { ...state.viewport, ...viewport },
    }))
  },

  resetViewport: () => {
    set({ viewport: defaultViewport })
  },

  startDrawing: (point: Point) => {
    set({ isDrawing: true, drawStart: point })
  },

  updateDrawing: (point: Point) => {
    const { drawStart, activeTool } = get()
    if (!drawStart) return

    get().removeTempShape()

    let adjustedPoint = point
    if (get().orthoEnabled && drawStart) {
      const dx = Math.abs(point.x - drawStart.x)
      const dy = Math.abs(point.y - drawStart.y)
      if (dx > dy) {
        adjustedPoint = { x: point.x, y: drawStart.y }
      } else {
        adjustedPoint = { x: drawStart.x, y: point.y }
      }
    }

    const width = Math.abs(adjustedPoint.x - drawStart.x)
    const height = Math.abs(adjustedPoint.y - drawStart.y)

    const props = getPropertiesForTool(activeTool, useDrawPropertiesStore.getState().getCurrentProperties())

    let tempShape: CADShape = {
      id: 'temp_drawing',
      type: activeTool as CADShape['type'],
      points: [drawStart, adjustedPoint],
      properties: {
        width,
        height,
        ...props,
      },
      selected: false,
      locked: false,
      visible: true,
    }

    if (activeTool === 'circle') {
      tempShape = {
        ...tempShape,
        properties: {
          ...tempShape.properties,
          radius: Math.max(width, height) / 2,
        },
      }
    }

    set((state) => ({
      shapes: [...state.shapes, tempShape],
    }))
  },

  finishDrawing: () => {
    const { shapes, drawStart } = get()
    const tempShape = shapes.find((s) => s.id === 'temp_drawing')
    
    if (tempShape && drawStart) {
      const props = useDrawPropertiesStore.getState().getCurrentProperties()
      const finalShape: CADShape = {
        ...tempShape,
        id: generateId(),
        properties: {
          ...tempShape.properties,
          color: props.color,
          strokeWidth: props.strokeWidth,
          fill: props.fill,
          lineType: props.lineType,
        },
      }
      
      set((state) => ({
        shapes: [...state.shapes.filter((s) => s.id !== 'temp_drawing'), finalShape],
        selectedIds: [finalShape.id],
        isDrawing: false,
        drawStart: null,
      }))
      get().pushHistory()
    } else {
      set({ isDrawing: false, drawStart: null })
    }
  },

  removeTempShape: () => {
    set((state) => ({
      shapes: state.shapes.filter((s) => s.id !== 'temp_drawing'),
    }))
  },

  getTempShape: () => {
    return get().shapes.find((s) => s.id === 'temp_drawing')
  },

  pushHistory: () => {
    const { shapes, history, historyIndex } = get()
    const realShapes = shapes.filter((s) => s.id !== 'temp_drawing')
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(JSON.parse(JSON.stringify(realShapes)))
    if (newHistory.length > 50) {
      newHistory.shift()
    }
    set({ history: newHistory, historyIndex: newHistory.length - 1 })
  },

  undo: () => {
    const { history, historyIndex } = get()
    if (historyIndex <= 0) return
    const newIndex = historyIndex - 1
    set({
      shapes: JSON.parse(JSON.stringify(history[newIndex])),
      historyIndex: newIndex,
      selectedIds: [],
    })
    track('undo')
    addOperationLiteral('undo', '撤销了上一步操作', get().shapes.length)
  },

  redo: () => {
    const { history, historyIndex } = get()
    if (historyIndex >= history.length - 1) return
    const newIndex = historyIndex + 1
    set({
      shapes: JSON.parse(JSON.stringify(history[newIndex])),
      historyIndex: newIndex,
      selectedIds: [],
    })
    track('redo')
    addOperationLiteral('redo', '重做了上一步操作', get().shapes.length)
  },

  clearAll: () => {
    get().pushHistory()
    set({ shapes: [], selectedIds: [] })
    track('delete_shape', { count: 'all' })
    addOperationLiteral('clear', '清空了画布', 0)
  },

  duplicateShape: (id: string) => {
    const shape = get().shapes.find((s) => s.id === id)
    if (!shape) return
    
    const newShape: CADShape = {
      ...JSON.parse(JSON.stringify(shape)),
      id: generateId(),
      points: shape.points.map((p) => ({ x: p.x + 20, y: p.y + 20 })),
      selected: true,
    }
    
    set((state) => ({
      shapes: [...state.shapes, newShape],
      selectedIds: [newShape.id],
    }))
    get().pushHistory()
    addOperationLiteral('duplicate', '复制了一个图形', get().shapes.length)
  },

  duplicateSelected: () => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0) return
    
    const newShapes: CADShape[] = []
    selectedIds.forEach((id) => {
      const shape = shapes.find((s) => s.id === id)
      if (shape) {
        newShapes.push({
          ...JSON.parse(JSON.stringify(shape)),
          id: generateId(),
          points: shape.points.map((p) => ({ x: p.x + 20, y: p.y + 20 })),
        })
      }
    })
    
    set((state) => ({
      shapes: [...state.shapes, ...newShapes],
      selectedIds: newShapes.map((s) => s.id),
    }))
    get().pushHistory()
    addOperationLiteral('duplicate', `复制了${selectedIds.length}个图形`, get().shapes.length)
  },

  addLayer: (name: string, color: string) => {
    const newLayer: Layer = {
      id: `layer_${Date.now()}`,
      name,
      color,
      visible: true,
      locked: false,
      lineWeight: 1,
    }
    set((state) => ({
      layers: [...state.layers, newLayer],
    }))
  },

  deleteLayer: (id: string) => {
    if (id === 'layer_0') return
    set((state) => ({
      layers: state.layers.filter((l) => l.id !== id),
      activeLayerId: state.activeLayerId === id ? 'layer_0' : state.activeLayerId,
    }))
  },

  toggleLayerVisibility: (id: string) => {
    set((state) => ({
      layers: state.layers.map((l) =>
        l.id === id ? { ...l, visible: !l.visible } : l
      ),
    }))
  },

  toggleLayerLock: (id: string) => {
    set((state) => ({
      layers: state.layers.map((l) =>
        l.id === id ? { ...l, locked: !l.locked } : l
      ),
    }))
  },

  setActiveLayer: (id: string) => {
    set({ activeLayerId: id })
  },

  toggleSnap: (mode: SnapMode) => {
    set((state) => {
      const exists = state.snapModes.includes(mode)
      return {
        snapModes: exists
          ? state.snapModes.filter((m) => m !== mode)
          : [...state.snapModes, mode],
      }
    })
  },

  setSnapEnabled: (enabled: boolean) => {
    set({ snapEnabled: enabled })
  },

  setOrthoEnabled: (enabled: boolean) => {
    set({ orthoEnabled: enabled })
  },

  setPolarEnabled: (enabled: boolean) => {
    set({ polarEnabled: enabled })
  },

  setGridEnabled: (enabled: boolean) => {
    set({ gridEnabled: enabled })
  },

  setGridSize: (size: number) => {
    set({ gridSize: size })
  },

  setUnitSystem: (unit: string) => {
    set({ unitSystem: unit })
  },

  setPrecision: (precision: number) => {
    set({ precision })
  },

  setDefaultLineWidth: (width: number) => {
    set({ defaultLineWidth: width })
  },

  setDefaultLineType: (type: 'solid' | 'dashed' | 'dotted' | 'dashdot') => {
    set({ defaultLineType: type })
  },

  setCanvasBgColor: (color: string) => {
    set({ canvasBgColor: color })
  },

  setShowLineWidth: (show: boolean) => {
    set({ showLineWidth: show })
  },

  setShowFill: (show: boolean) => {
    set({ showFill: show })
  },

  setAutoSaveInterval: (interval: number) => {
    set({ autoSaveInterval: interval })
  },

  setMaxUndoSteps: (steps: number) => {
    set({ maxUndoSteps: steps })
  },

  setShowGridCoords: (show: boolean) => {
    set({ showGridCoords: show })
  },

  setCrosshairSize: (size: number) => {
    set({ crosshairSize: size })
  },

  addCommand: (entry: Omit<CommandEntry, 'timestamp'>) => {
    set((state) => ({
      commands: [...state.commands, { ...entry, timestamp: Date.now() }],
    }))
  },

  clearCommands: () => {
    set({ commands: [] })
  },

  getVisibleShapes: () => {
    const { shapes, layers } = get()
    const visibleLayerNames = layers.filter((l) => l.visible).map((l) => l.name)
    return shapes.filter((s) => {
      if (!s.visible) return false
      const shapeLayer = s.properties.layer || '0'
      return visibleLayerNames.includes(shapeLayer)
    })
  },

  moveSelectedShapes: (dx: number, dy: number) => {
    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (!state.selectedIds.includes(s.id)) return s
        return {
          ...s,
          points: s.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
        }
      }),
    }))
    get().pushHistory()
  },

  alignShapes: (alignment: 'left' | 'right' | 'top' | 'bottom' | 'center-h' | 'center-v') => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length < 2) return

    const selectedShapes = shapes.filter((s) => selectedIds.includes(s.id))
    
    let referenceValue: number
    switch (alignment) {
      case 'left':
        referenceValue = Math.min(...selectedShapes.flatMap(s => s.points.map(p => p.x)))
        break
      case 'right':
        referenceValue = Math.max(...selectedShapes.flatMap(s => s.points.map(p => p.x)))
        break
      case 'top':
        referenceValue = Math.min(...selectedShapes.flatMap(s => s.points.map(p => p.y)))
        break
      case 'bottom':
        referenceValue = Math.max(...selectedShapes.flatMap(s => s.points.map(p => p.y)))
        break
      case 'center-h': {
        const minX = Math.min(...selectedShapes.flatMap(s => s.points.map(p => p.x)))
        const maxX = Math.max(...selectedShapes.flatMap(s => s.points.map(p => p.x)))
        referenceValue = (minX + maxX) / 2
        break
      }
      case 'center-v': {
        const minY = Math.min(...selectedShapes.flatMap(s => s.points.map(p => p.y)))
        const maxY = Math.max(...selectedShapes.flatMap(s => s.points.map(p => p.y)))
        referenceValue = (minY + maxY) / 2
        break
      }
      default:
        return
    }

    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (!state.selectedIds.includes(s.id)) return s
        const shapeMinX = Math.min(...s.points.map(p => p.x))
        const shapeMaxX = Math.max(...s.points.map(p => p.x))
        const shapeMinY = Math.min(...s.points.map(p => p.y))
        const shapeMaxY = Math.max(...s.points.map(p => p.y))
        
        let dx = 0, dy = 0
        switch (alignment) {
          case 'left': dx = referenceValue - shapeMinX; break
          case 'right': dx = referenceValue - shapeMaxX; break
          case 'top': dy = referenceValue - shapeMinY; break
          case 'bottom': dy = referenceValue - shapeMaxY; break
          case 'center-h': {
            const shapeCenterX = (shapeMinX + shapeMaxX) / 2
            dx = referenceValue - shapeCenterX
            break
          }
          case 'center-v': {
            const shapeCenterY = (shapeMinY + shapeMaxY) / 2
            dy = referenceValue - shapeCenterY
            break
          }
        }
        
        return {
          ...s,
          points: s.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
        }
      }),
    }))
    get().pushHistory()
  },

  setFormatPainterSource: (id: string | null) => {
    set({ formatPainterSource: id })
  },

  applyFormatPainter: (targetId: string) => {
    const { shapes, formatPainterSource } = get()
    if (!formatPainterSource) return

    const sourceShape = shapes.find(s => s.id === formatPainterSource)
    if (!sourceShape) return

    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (s.id !== targetId) return s
        return {
          ...s,
          properties: {
            ...s.properties,
            color: sourceShape.properties.color,
            strokeWidth: sourceShape.properties.strokeWidth,
            fill: sourceShape.properties.fill,
            lineType: sourceShape.properties.lineType,
          },
        }
      }),
    }))
    get().pushHistory()
  },

  setMeasureStart: (point: Point | null) => {
    set({ measureStart: point })
  },

  setMeasureEnd: (point: Point | null) => {
    set({ measureEnd: point })
  },

  clearMeasure: () => {
    set({ measureStart: null, measureEnd: null })
  },

  mirrorSelectedShapes: (axisPoint1: Point, axisPoint2: Point) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0) return

    const dx = axisPoint2.x - axisPoint1.x
    const dy = axisPoint2.y - axisPoint1.y
    const lenSq = dx * dx + dy * dy
    if (lenSq === 0) return

    const newShapes: CADShape[] = []
    selectedIds.forEach((id) => {
      const shape = shapes.find((s) => s.id === id)
      if (!shape) return

      const mirroredPoints = shape.points.map((p) => {
        const px = p.x - axisPoint1.x
        const py = p.y - axisPoint1.y
        const proj = (px * dx + py * dy) / lenSq
        const projX = axisPoint1.x + proj * dx
        const projY = axisPoint1.y + proj * dy
        return {
          x: 2 * projX - p.x,
          y: 2 * projY - p.y,
        }
      })

      newShapes.push({
        ...JSON.parse(JSON.stringify(shape)),
        id: generateId(),
        points: mirroredPoints,
      })
    })

    set((state) => ({
      shapes: [...state.shapes, ...newShapes],
      selectedIds: newShapes.map((s) => s.id),
    }))
    get().pushHistory()
  },

  offsetShape: (id: string, distance: number) => {
    const { shapes } = get()
    const shape = shapes.find((s) => s.id === id)
    if (!shape) return

    const newShapes: CADShape[] = []

    if (shape.type === 'circle') {
      const newRadius = (shape.properties.radius || 0) + distance
      if (newRadius > 0) {
        newShapes.push({
          ...JSON.parse(JSON.stringify(shape)),
          id: generateId(),
          properties: {
            ...shape.properties,
            radius: newRadius,
          },
        })
      }
    } else if (shape.type === 'line' || shape.type === 'polyline') {
      const pts = shape.points
      if (pts.length >= 2) {
        const dx = pts[1].x - pts[0].x
        const dy = pts[1].y - pts[0].y
        const len = Math.sqrt(dx * dx + dy * dy)
        if (len > 0) {
          const nx = -dy / len * distance
          const ny = dx / len * distance
          newShapes.push({
            ...JSON.parse(JSON.stringify(shape)),
            id: generateId(),
            points: pts.map((p) => ({ x: p.x + nx, y: p.y + ny })),
          })
        }
      }
    } else if (shape.type === 'rectangle') {
      const pts = shape.points
      if (pts.length >= 2) {
        const cx = (pts[0].x + pts[1].x) / 2
        const cy = (pts[0].y + pts[1].y) / 2
        const w = Math.abs(pts[1].x - pts[0].x) + distance * 2
        const h = Math.abs(pts[1].y - pts[0].y) + distance * 2
        newShapes.push({
          ...JSON.parse(JSON.stringify(shape)),
          id: generateId(),
          points: [{ x: cx - w / 2, y: cy - h / 2 }, { x: cx + w / 2, y: cy + h / 2 }],
          properties: {
            ...shape.properties,
            width: w,
            height: h,
          },
        })
      }
    }

    if (newShapes.length > 0) {
      set((state) => ({
        shapes: [...state.shapes, ...newShapes],
        selectedIds: newShapes.map((s) => s.id),
      }))
      get().pushHistory()
    }
  },

  filletSelected: (radius: number) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length < 2) return

    const selectedShapes = selectedIds.map((id) => shapes.find((s) => s.id === id)).filter(Boolean) as CADShape[]
    if (selectedShapes.length < 2) return

    const s1 = selectedShapes[0]
    const s2 = selectedShapes[1]

    if (s1.points.length < 2 || s2.points.length < 2) return

    const p1 = s1.points[s1.points.length - 1]
    const p2 = s2.points[0]

    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < radius * 2) return

    const t = radius / dist
    const arcPoint1 = { x: p1.x + dx * t, y: p1.y + dy * t }
    const arcPoint2 = { x: p2.x - dx * t, y: p2.y - dy * t }

    const arcShape: CADShape = {
      id: generateId(),
      type: 'arc',
      points: [arcPoint1, arcPoint2],
      properties: {
        radius: radius,
        color: '#e8e6f0',
        strokeWidth: 1,
        layer: s1.properties.layer,
      },
      selected: false,
      locked: false,
      visible: true,
    }

    set((state) => ({
      shapes: [...state.shapes, arcShape],
      selectedIds: [arcShape.id],
    }))
    get().pushHistory()
  },

  chamferSelected: (dist1: number, dist2: number) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length < 2) return

    const selectedShapes = selectedIds.map((id) => shapes.find((s) => s.id === id)).filter(Boolean) as CADShape[]
    if (selectedShapes.length < 2) return

    const s1 = selectedShapes[0]
    const s2 = selectedShapes[1]

    if (s1.points.length < 2 || s2.points.length < 2) return

    const p1 = s1.points[s1.points.length - 1]
    const p2 = s2.points[0]

    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < dist1 + dist2) return

    const t1 = dist1 / dist
    const t2 = dist2 / dist
    const chamferP1 = { x: p1.x + dx * t1, y: p1.y + dy * t1 }
    const chamferP2 = { x: p2.x - dx * t2, y: p2.y - dy * t2 }

    const chamferLine: CADShape = {
      id: generateId(),
      type: 'line',
      points: [chamferP1, chamferP2],
      properties: {
        color: '#e8e6f0',
        strokeWidth: 1,
        layer: s1.properties.layer,
      },
      selected: false,
      locked: false,
      visible: true,
    }

    set((state) => ({
      shapes: [...state.shapes, chamferLine],
      selectedIds: [chamferLine.id],
    }))
    get().pushHistory()
  },

  arraySelectedShapes: (type: 'rectangular' | 'polar', rows: number, cols: number, spacingX: number, spacingY: number, center?: Point, angle?: number) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0) return

    const newShapes: CADShape[] = []

    selectedIds.forEach((id) => {
      const shape = shapes.find((s) => s.id === id)
      if (!shape) return

      if (type === 'rectangular') {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (r === 0 && c === 0) continue
            const dx = c * spacingX
            const dy = r * spacingY
            newShapes.push({
              ...JSON.parse(JSON.stringify(shape)),
              id: generateId(),
              points: shape.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
            })
          }
        }
      } else if (type === 'polar' && center && angle) {
        const totalAngle = angle * (Math.PI / 180)
        const count = cols
        for (let i = 1; i < count; i++) {
          const a = (totalAngle / (count - 1)) * i
          const cosA = Math.cos(a)
          const sinA = Math.sin(a)
          newShapes.push({
            ...JSON.parse(JSON.stringify(shape)),
            id: generateId(),
            points: shape.points.map((p) => ({
              x: center.x + (p.x - center.x) * cosA - (p.y - center.y) * sinA,
              y: center.y + (p.x - center.x) * sinA + (p.y - center.y) * cosA,
            })),
          })
        }
      }
    })

    if (newShapes.length > 0) {
      set((state) => ({
        shapes: [...state.shapes, ...newShapes],
        selectedIds: newShapes.map((s) => s.id),
      }))
      get().pushHistory()
    }
  },

  addDimension: (type: 'linear' | 'aligned' | 'radius' | 'diameter' | 'angular', point1: Point, point2: Point, textPos: Point) => {
    const dimShape: CADShape = {
      id: generateId(),
      type: 'line',
      points: [point1, point2, textPos],
      properties: {
        color: '#22c55e',
        strokeWidth: 1,
        text: type === 'linear' ? `${Math.abs(point2.x - point1.x).toFixed(1)}` :
              type === 'aligned' ? `${Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2).toFixed(1)}` :
              type === 'radius' ? `R${(Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2)).toFixed(1)}` :
              type === 'diameter' ? `Ø${(Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2) * 2).toFixed(1)}` :
              `${(Math.atan2(point2.y - point1.y, point2.x - point1.x) * 180 / Math.PI).toFixed(1)}°`,
        layer: '标注',
      },
      selected: false,
      locked: false,
      visible: true,
    }

    set((state) => ({
      shapes: [...state.shapes, dimShape],
      selectedIds: [dimShape.id],
    }))
    get().pushHistory()
  },

  rotateSelectedShapes: (center: Point, angleDeg: number) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0) return

    const angle = angleDeg * (Math.PI / 180)
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)

    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (!state.selectedIds.includes(s.id)) return s
        return {
          ...s,
          points: s.points.map((p) => ({
            x: center.x + (p.x - center.x) * cosA - (p.y - center.y) * sinA,
            y: center.y + (p.x - center.x) * sinA + (p.y - center.y) * cosA,
          })),
        }
      }),
    }))
    get().pushHistory()
  },

  scaleSelectedShapes: (center: Point, factor: number) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0 || factor <= 0) return

    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (!state.selectedIds.includes(s.id)) return s
        const newPoints = s.points.map((p) => ({
          x: center.x + (p.x - center.x) * factor,
          y: center.y + (p.y - center.y) * factor,
        }))
        const newProps = { ...s.properties }
        if (newProps.width) newProps.width *= factor
        if (newProps.height) newProps.height *= factor
        if (newProps.radius) newProps.radius *= factor
        return { ...s, points: newPoints, properties: newProps }
      }),
    }))
    get().pushHistory()
  },

  stretchSelectedShapes: (basePoint: Point, newPoint: Point) => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length === 0) return

    const dx = newPoint.x - basePoint.x
    const dy = newPoint.y - basePoint.y

    set((state) => ({
      shapes: state.shapes.map((s) => {
        if (!state.selectedIds.includes(s.id)) return s
        return {
          ...s,
          points: s.points.map((p) => ({ x: p.x + dx, y: p.y + dy })),
        }
      }),
    }))
    get().pushHistory()
  },

  breakShape: (id: string, breakPoint: Point) => {
    const { shapes } = get()
    const shape = shapes.find((s) => s.id === id)
    if (!shape || shape.points.length < 2) return

    const pts = shape.points
    let closestIdx = 0
    let closestDist = Infinity
    for (let i = 0; i < pts.length; i++) {
      const d = Math.sqrt((pts[i].x - breakPoint.x) ** 2 + (pts[i].y - breakPoint.y) ** 2)
      if (d < closestDist) {
        closestDist = d
        closestIdx = i
      }
    }

    if (closestIdx === 0 || closestIdx === pts.length - 1) return

    const part1 = pts.slice(0, closestIdx + 1)
    const part2 = pts.slice(closestIdx)

    const newShapes: CADShape[] = [
      {
        ...JSON.parse(JSON.stringify(shape)),
        id: generateId(),
        points: part1,
      },
      {
        ...JSON.parse(JSON.stringify(shape)),
        id: generateId(),
        points: part2,
      },
    ]

    set((state) => ({
      shapes: [...state.shapes.filter((s) => s.id !== id), ...newShapes],
      selectedIds: newShapes.map((s) => s.id),
    }))
    get().pushHistory()
  },

  joinShapes: () => {
    const { shapes, selectedIds } = get()
    if (selectedIds.length < 2) return

    const selectedShapes = selectedIds.map((id) => shapes.find((s) => s.id === id)).filter(Boolean) as CADShape[]
    if (selectedShapes.length < 2) return

    const allPoints = selectedShapes.flatMap((s) => s.points)
    const joinedShape: CADShape = {
      id: generateId(),
      type: 'polyline',
      points: allPoints,
      properties: {
        color: selectedShapes[0].properties.color,
        strokeWidth: selectedShapes[0].properties.strokeWidth,
        layer: selectedShapes[0].properties.layer,
      },
      selected: false,
      locked: false,
      visible: true,
    }

    const removedIds = selectedShapes.map((s) => s.id)
    set((state) => ({
      shapes: [...state.shapes.filter((s) => !removedIds.includes(s.id)), joinedShape],
      selectedIds: [joinedShape.id],
    }))
    get().pushHistory()
  },

  getSnapshot: () => {
    const state = get()
    const realShapes = state.shapes.filter((s) => s.id !== 'temp_drawing')
    return JSON.stringify({
      shapes: realShapes,
      viewport: {
        pan: { x: state.viewport.panX, y: state.viewport.panY },
        zoom: state.viewport.zoom,
      },
      width: 800,
      height: 600,
    })
  },

  restoreFromSnapshot: (snapshot: string) => {
    try {
      if (!snapshot || snapshot.trim() === '') {
        return { success: false, message: '快照数据为空' }
      }

      const data = JSON.parse(snapshot)

      if (!data.shapes || !Array.isArray(data.shapes)) {
        return { success: false, message: '快照数据格式无效：缺少 shapes 数组' }
      }

      const shapes = data.shapes.map((s: any) => ({
        ...s,
        id: s.id || generateId(),
        points: s.points || [],
        properties: {
          color: s.properties?.color || '#e8e6f0',
          strokeWidth: s.properties?.strokeWidth || 1,
          fill: s.properties?.fill || 'none',
          lineType: s.properties?.lineType || 'solid',
          layer: s.properties?.layer || '0',
          ...s.properties,
        },
        selected: false,
        locked: s.locked || false,
        visible: s.visible !== false,
      }))

      const viewport = data.viewport || {}
      const pan = viewport.pan || { x: 0, y: 0 }
      const zoom = viewport.zoom || 1

      set({
        shapes,
        selectedIds: [],
        viewport: {
          zoom: Math.max(0.1, Math.min(10, zoom)),
          panX: pan.x || 0,
          panY: pan.y || 0,
        },
        isDrawing: false,
        drawStart: null,
      })

      get().pushHistory()

      return { success: true, message: `已恢复 ${shapes.length} 个对象` }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '快照数据解析失败'
      console.error('恢复快照失败:', error)
      return { success: false, message: errorMessage }
    }
  },
}))
