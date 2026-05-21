export type LineType = 'solid' | 'dashed' | 'dotted' | 'dashdot'

export type FillType = 'solid' | 'gradient' | 'pattern' | 'none'

export type GradientDirection = 'horizontal' | 'vertical' | 'diagonal' | 'radial'

export type ArrowStyle = 'none' | 'arrow' | 'dot' | 'diamond' | 'open' | 'closed'

export type TextAlign = 'left' | 'center' | 'right'

export type TextVerticalAlign = 'top' | 'middle' | 'bottom'

export interface ShapeProperties {
  color: string
  strokeWidth: number
  fill: string
  lineType: LineType
  width?: number
  height?: number
  radius?: number
  radiusX?: number
  radiusY?: number
  text?: string
  layer?: string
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
  fillType?: FillType
  gradientStartColor?: string
  gradientEndColor?: string
  gradientDirection?: GradientDirection
  patternType?: string
  arrowStart?: ArrowStyle
  arrowEnd?: ArrowStyle
  arrowSize?: number
  fontSize?: number
  fontFamily?: string
  textAlign?: TextAlign
  textVerticalAlign?: TextVerticalAlign
  fontWeight?: 'normal' | 'bold' | 'lighter'
  fontStyle?: 'normal' | 'italic'
  textDecoration?: 'none' | 'underline' | 'line-through'
  letterSpacing?: number
  lineHeight?: number
  startCap?: 'butt' | 'round' | 'square'
  endCap?: 'butt' | 'round' | 'square'
  dashOffset?: number
}

export const DEFAULT_PROPERTIES: ShapeProperties = {
  color: '#e8e6f0',
  strokeWidth: 2,
  fill: 'rgba(245, 158, 11, 0.08)',
  lineType: 'solid',
  fillType: 'solid',
  gradientStartColor: '#f59e0b',
  gradientEndColor: '#3b82f6',
  gradientDirection: 'horizontal',
  patternType: 'grid',
  arrowStart: 'none',
  arrowEnd: 'none',
  arrowSize: 10,
  fontSize: 14,
  fontFamily: 'Arial',
  textAlign: 'left',
  textVerticalAlign: 'middle',
  fontWeight: 'normal',
  fontStyle: 'normal',
  textDecoration: 'none',
  letterSpacing: 0,
  lineHeight: 1.5,
  startCap: 'butt',
  endCap: 'butt',
  dashOffset: 0,
}

export const LINE_ONLY_PROPERTIES: ShapeProperties = {
  ...DEFAULT_PROPERTIES,
  fill: 'transparent',
  strokeWidth: 2,
}

export const VALID_LINE_TYPES: LineType[] = ['solid', 'dashed', 'dotted', 'dashdot']

export const VALID_FILL_TYPES: FillType[] = ['solid', 'gradient', 'pattern', 'none']

export const VALID_GRADIENT_DIRECTIONS: GradientDirection[] = ['horizontal', 'vertical', 'diagonal', 'radial']

export const VALID_ARROW_STYLES: ArrowStyle[] = ['none', 'arrow', 'dot', 'diamond', 'open', 'closed']

export const VALID_TEXT_FONTS = ['Arial', 'Helvetica', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Microsoft YaHei', 'SimSun']

export const VALID_TEXT_ALIGNS: TextAlign[] = ['left', 'center', 'right']

export const VALID_TEXT_VERTICAL_ALIGNS: TextVerticalAlign[] = ['top', 'middle', 'bottom']

export const VALID_LINE_CAPS = ['butt', 'round', 'square']

export const COLOR_PRESETS = [
  '#e8e6f0',
  '#ffffff',
  '#22c55e',
  '#ef4444',
  '#f59e0b',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316',
]

export const STROKE_WIDTH_PRESETS = [0.5, 1, 1.5, 2, 3, 5, 8]

export const FILL_PRESETS = [
  'rgba(245, 158, 11, 0.08)',
  'rgba(34, 197, 94, 0.08)',
  'rgba(59, 130, 246, 0.08)',
  'rgba(239, 68, 68, 0.08)',
  'rgba(139, 92, 246, 0.08)',
  'transparent',
]

export function validateColor(value: string): string {
  if (typeof value !== 'string') return DEFAULT_PROPERTIES.color
  const trimmed = value.trim()
  if (!trimmed) return DEFAULT_PROPERTIES.color
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed
  if (/^rgba?\(/.test(trimmed)) return trimmed
  return DEFAULT_PROPERTIES.color
}

export function validateStrokeWidth(value: number): number {
  if (typeof value !== 'number' || isNaN(value)) return DEFAULT_PROPERTIES.strokeWidth
  const clamped = Math.max(0.5, Math.min(20, value))
  return Math.round(clamped * 10) / 10
}

export function validateFill(value: string): string {
  if (typeof value !== 'string') return DEFAULT_PROPERTIES.fill
  const trimmed = value.trim()
  if (!trimmed) return DEFAULT_PROPERTIES.fill
  if (trimmed === 'transparent') return 'transparent'
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed
  if (/^rgba?\(/.test(trimmed)) return trimmed
  return DEFAULT_PROPERTIES.fill
}

export function validateLineType(value: string): LineType {
  if (typeof value !== 'string') return DEFAULT_PROPERTIES.lineType
  const trimmed = value.trim().toLowerCase()
  if (VALID_LINE_TYPES.includes(trimmed as LineType)) return trimmed as LineType
  return DEFAULT_PROPERTIES.lineType
}

export function validateDimension(value: number): number {
  if (typeof value !== 'number' || isNaN(value)) return 0
  return Math.max(0, value)
}

export function mergeProperties(
  base: Partial<ShapeProperties>,
  overrides: Partial<ShapeProperties>
): ShapeProperties {
  return {
    color: validateColor(overrides.color ?? base.color ?? DEFAULT_PROPERTIES.color),
    strokeWidth: validateStrokeWidth(overrides.strokeWidth ?? base.strokeWidth ?? DEFAULT_PROPERTIES.strokeWidth),
    fill: validateFill(overrides.fill ?? base.fill ?? DEFAULT_PROPERTIES.fill),
    lineType: validateLineType(overrides.lineType ?? base.lineType ?? DEFAULT_PROPERTIES.lineType),
    width: overrides.width !== undefined ? validateDimension(overrides.width) : base.width,
    height: overrides.height !== undefined ? validateDimension(overrides.height) : base.height,
    radius: overrides.radius !== undefined ? validateDimension(overrides.radius) : base.radius,
    radiusX: overrides.radiusX !== undefined ? validateDimension(overrides.radiusX) : base.radiusX,
    radiusY: overrides.radiusY !== undefined ? validateDimension(overrides.radiusY) : base.radiusY,
    text: overrides.text ?? base.text,
    layer: overrides.layer ?? base.layer,
    rotation: overrides.rotation ?? base.rotation,
    scale: overrides.scale ?? base.scale,
    flipX: overrides.flipX ?? base.flipX,
    flipY: overrides.flipY ?? base.flipY,
    opacity: overrides.opacity ?? base.opacity,
    cornerRadius: overrides.cornerRadius ?? base.cornerRadius,
    shadow: overrides.shadow ?? base.shadow,
    shadowBlur: overrides.shadowBlur ?? base.shadowBlur,
    shadowOffsetX: overrides.shadowOffsetX ?? base.shadowOffsetX,
    shadowOffsetY: overrides.shadowOffsetY ?? base.shadowOffsetY,
    shadowColor: overrides.shadowColor ?? base.shadowColor,
  }
}

export function getPropertiesForTool(tool: string, custom?: Partial<ShapeProperties>): ShapeProperties {
  const base = tool === 'line' ? LINE_ONLY_PROPERTIES : DEFAULT_PROPERTIES
  return custom ? mergeProperties(base, custom) : base
}
