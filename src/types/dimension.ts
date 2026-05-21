export type DimensionType = 'linear' | 'aligned' | 'radius' | 'diameter' | 'angular' | 'ordinate' | 'arc'

export type DimensionUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft'

export type ArrowStyle = 'closed_filled' | 'open' | 'dot' | 'architectural' | 'none'

export type TextPosition = 'above' | 'center' | 'below' | 'custom'

export interface DimensionStyle {
  id: string
  name: string
  textColor: string
  textSize: number
  textFont: string
  textPosition: TextPosition
  textOffset: number
  arrowStyle: ArrowStyle
  arrowSize: number
  lineColor: string
  lineWidth: number
  extensionLineExtend: number
  extensionLineOffset: number
  unit: DimensionUnit
  precision: number
  showUnit: boolean
  prefix: string
  suffix: string
  isDefault: boolean
}

export interface DimensionShape {
  id: string
  type: DimensionType
  point1: { x: number; y: number }
  point2: { x: number; y: number }
  textPosition: { x: number; y: number }
  value: number
  displayValue: string
  styleId: string
  locked: boolean
  visible: boolean
  parentId?: string
}

export const DEFAULT_DIMENSION_STYLE: DimensionStyle = {
  id: 'default',
  name: '标准样式',
  textColor: '#22c55e',
  textSize: 12,
  textFont: 'monospace',
  textPosition: 'above',
  textOffset: 5,
  arrowStyle: 'closed_filled',
  arrowSize: 8,
  lineColor: '#22c55e',
  lineWidth: 1,
  extensionLineExtend: 5,
  extensionLineOffset: 3,
  unit: 'mm',
  precision: 2,
  showUnit: true,
  prefix: '',
  suffix: '',
  isDefault: true,
}

export const UNIT_CONVERSION: Record<DimensionUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
}

export const UNIT_LABELS: Record<DimensionUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
}

export function convertValue(value: number, fromUnit: DimensionUnit, toUnit: DimensionUnit): number {
  const mmValue = value * UNIT_CONVERSION[fromUnit]
  return mmValue / UNIT_CONVERSION[toUnit]
}

export function formatDimensionValue(
  value: number,
  unit: DimensionUnit,
  precision: number,
  showUnit: boolean,
  prefix: string = '',
  suffix: string = ''
): string {
  const converted = value / UNIT_CONVERSION[unit] * UNIT_CONVERSION.mm
  const baseValue = converted / UNIT_CONVERSION[unit] * UNIT_CONVERSION.mm
  
  const unitInTarget = value
  const formatted = unitInTarget.toFixed(precision)
  const unitLabel = showUnit ? UNIT_LABELS[unit] : ''
  
  return `${prefix}${formatted}${unitLabel}${suffix}`
}
