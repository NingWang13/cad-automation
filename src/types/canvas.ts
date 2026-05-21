export interface Point {
  x: number
  y: number
}

export type ShapeType = 'rectangle' | 'circle' | 'line' | 'polygon' | 'arc' | 'text' | 'ellipse' | 'polyline' | 'spline' | 'donut' | 'hatch' | 'region' | 'table' | 'point'

export interface CADShape {
  id: string
  type: ShapeType
  points: Point[]
  properties: {
    width?: number
    height?: number
    radius?: number
    radiusX?: number
    radiusY?: number
    color: string
    strokeWidth: number
    fill?: string
    text?: string
    layer?: string
    lineType?: 'solid' | 'dashed' | 'dotted' | 'dashdot'
    rotation?: number
    scale?: number
    flipX?: boolean
    flipY?: boolean
    opacity?: number
    cornerRadius?: number
    shadow?: boolean
    shadowBlur?: number
    shadowOffsetX?: number
    shadowOffsetY?: number
    shadowColor?: string
  }
  selected: boolean
  locked: boolean
  visible: boolean
}

export type Tool =
  // 选择工具
  | 'select'
  // 绘图工具
  | 'line' | 'rectangle' | 'circle' | 'ellipse' | 'arc' | 'polygon' | 'polyline' | 'text' | 'spline' | 'point' | 'donut' | 'hatch' | 'region' | 'table'
  // 修改工具
  | 'move' | 'copy' | 'rotate' | 'scale' | 'mirror' | 'trim' | 'extend' | 'offset' | 'array' | 'fillet' | 'chamfer' | 'break' | 'join' | 'stretch' | 'erase'
  // 标注工具
  | 'dimlinear' | 'dimaligned' | 'dimradius' | 'dimdiameter' | 'dimangular' | 'dimordinate' | 'dimquick' | 'dimbaseline' | 'dimcontinue' | 'leader' | 'tolerance'
  // 辅助工具
  | 'pan' | 'zoom' | 'measure' | 'formatpainter' | 'layer' | 'properties' | 'list' | 'dist' | 'area' | 'id'

export interface ViewportState {
  zoom: number
  panX: number
  panY: number
}

export interface Layer {
  id: string
  name: string
  color: string
  visible: boolean
  locked: boolean
  lineWeight: number
}

export type SnapMode = 'endpoint' | 'midpoint' | 'center' | 'intersection' | 'quadrant' | 'tangent' | 'perpendicular' | 'nearest' | 'grid'

export interface SnapPoint extends Point {
  type: SnapMode
  parentId?: string
}

export interface CommandEntry {
  text: string
  timestamp: number
  type: 'input' | 'output' | 'error' | 'prompt'
}

export interface CanvasState {
  shapes: CADShape[]
  selectedIds: string[]
  activeTool: Tool
  viewport: ViewportState
  isDrawing: boolean
  drawStart: Point | null
  history: CADShape[][]
  historyIndex: number
  layers: Layer[]
  activeLayerId: string
  snapModes: SnapMode[]
  snapEnabled: boolean
  orthoEnabled: boolean
  polarEnabled: boolean
  gridEnabled: boolean
  gridSize: number
  unitSystem: string
  precision: number
  commands: CommandEntry[]
  formatPainterSource: string | null
  measureStart: Point | null
  measureEnd: Point | null
  defaultLineWidth: number
  defaultLineType: 'solid' | 'dashed' | 'dotted' | 'dashdot'
  canvasBgColor: string
  showLineWidth: boolean
  showFill: boolean
  autoSaveInterval: number
  maxUndoSteps: number
  showGridCoords: boolean
  crosshairSize: number
}
