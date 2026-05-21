import { create } from 'zustand'
import { DimensionStyle, DimensionShape, DimensionType, DimensionUnit, DEFAULT_DIMENSION_STYLE, convertValue, formatDimensionValue } from '../types/dimension'
import { Point } from '../types/canvas'

interface DimensionState {
  dimensions: DimensionShape[]
  styles: DimensionStyle[]
  activeStyleId: string
  selectedDimensionIds: string[]
  unitSystem: DimensionUnit

  addDimension: (
    type: DimensionType,
    point1: Point,
    point2: Point,
    textPosition: Point,
    rawValue?: number
  ) => void

  deleteDimension: (id: string) => void
  selectDimension: (id: string, multi?: boolean) => void
  deselectAllDimensions: () => void
  updateDimensionStyle: (id: string, updates: Partial<DimensionStyle>) => void
  createStyle: (name: string, baseStyleId?: string) => string
  deleteStyle: (id: string) => void
  setActiveStyle: (id: string) => void
  setUnitSystem: (unit: DimensionUnit) => void
  getActiveStyle: () => DimensionStyle
  getDimensionValue: (dim: DimensionShape) => string
  batchUpdateDimensions: (ids: string[], updates: Partial<DimensionShape>) => void
  exportDimensions: () => string
  importDimensions: (data: string) => boolean
}

function calculateRawValue(type: DimensionType, point1: Point, point2: Point): number {
  switch (type) {
    case 'linear':
      return Math.abs(point2.x - point1.x)
    case 'aligned':
      return Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2)
    case 'radius':
      return Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2)
    case 'diameter':
      return Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2) * 2
    case 'angular':
      return Math.atan2(point2.y - point1.y, point2.x - point1.x) * 180 / Math.PI
    case 'ordinate':
      return Math.abs(point2.y - point1.y)
    case 'arc':
      return Math.sqrt((point2.x - point1.x) ** 2 + (point2.y - point1.y) ** 2)
    default:
      return 0
  }
}

export const useDimensionStore = create<DimensionState>((set, get) => ({
  dimensions: [],
  styles: [DEFAULT_DIMENSION_STYLE],
  activeStyleId: 'default',
  selectedDimensionIds: [],
  unitSystem: 'mm',

  addDimension: (type, point1, point2, textPosition, rawValue) => {
    const { activeStyleId, unitSystem } = get()
    const style = get().styles.find((s) => s.id === activeStyleId) || DEFAULT_DIMENSION_STYLE

    const value = rawValue ?? calculateRawValue(type, point1, point2)
    const displayValue = formatDimensionValue(value, style.unit, style.precision, style.showUnit, style.prefix, style.suffix)

    const dim: DimensionShape = {
      id: `dim_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type,
      point1,
      point2,
      textPosition,
      value,
      displayValue,
      styleId: activeStyleId,
      locked: false,
      visible: true,
    }

    set((state) => ({
      dimensions: [...state.dimensions, dim],
      selectedDimensionIds: [dim.id],
    }))
  },

  deleteDimension: (id) => {
    set((state) => ({
      dimensions: state.dimensions.filter((d) => d.id !== id),
      selectedDimensionIds: state.selectedDimensionIds.filter((sid) => sid !== id),
    }))
  },

  selectDimension: (id, multi) => {
    if (multi) {
      set((state) => ({
        selectedDimensionIds: state.selectedDimensionIds.includes(id)
          ? state.selectedDimensionIds.filter((sid) => sid !== id)
          : [...state.selectedDimensionIds, id],
      }))
    } else {
      set({ selectedDimensionIds: [id] })
    }
  },

  deselectAllDimensions: () => {
    set({ selectedDimensionIds: [] })
  },

  updateDimensionStyle: (id, updates) => {
    set((state) => ({
      styles: state.styles.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }))
  },

  createStyle: (name, baseStyleId) => {
    const base = get().styles.find((s) => s.id === (baseStyleId || 'default')) || DEFAULT_DIMENSION_STYLE
    const newStyle: DimensionStyle = {
      ...base,
      id: `style_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name,
      isDefault: false,
    }
    set((state) => ({
      styles: [...state.styles, newStyle],
    }))
    return newStyle.id
  },

  deleteStyle: (id) => {
    const { styles, activeStyleId } = get()
    if (styles.find((s) => s.id === id)?.isDefault) return

    const newStyles = styles.filter((s) => s.id !== id)
    const newActiveId = activeStyleId === id ? 'default' : activeStyleId

    set({
      styles: newStyles,
      activeStyleId: newActiveId,
    })
  },

  setActiveStyle: (id) => {
    set({ activeStyleId: id })
  },

  setUnitSystem: (unit) => {
    set({ unitSystem: unit })
  },

  getActiveStyle: () => {
    const { styles, activeStyleId } = get()
    return styles.find((s) => s.id === activeStyleId) || DEFAULT_DIMENSION_STYLE
  },

  getDimensionValue: (dim) => {
    const style = get().styles.find((s) => s.id === dim.styleId) || DEFAULT_DIMENSION_STYLE
    return formatDimensionValue(dim.value, style.unit, style.precision, style.showUnit, style.prefix, style.suffix)
  },

  batchUpdateDimensions: (ids, updates) => {
    set((state) => ({
      dimensions: state.dimensions.map((d) =>
        ids.includes(d.id) ? { ...d, ...updates } : d
      ),
    }))
  },

  exportDimensions: () => {
    const { dimensions, styles } = get()
    return JSON.stringify({ dimensions, styles }, null, 2)
  },

  importDimensions: (data) => {
    try {
      const parsed = JSON.parse(data)
      if (parsed.dimensions && Array.isArray(parsed.dimensions)) {
        set({ dimensions: parsed.dimensions })
      }
      if (parsed.styles && Array.isArray(parsed.styles)) {
        set({ styles: parsed.styles })
      }
      return true
    } catch {
      return false
    }
  },
}))
