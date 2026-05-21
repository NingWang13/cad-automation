import { create } from 'zustand'
import { ShapeProperties, DEFAULT_PROPERTIES, validateColor, validateStrokeWidth, validateFill, validateLineType } from '../types/properties'

const STORAGE_KEY = 'draw-properties'

function loadSavedProperties(): Partial<ShapeProperties> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch {
    // ignore
  }
  return {}
}

function saveProperties(props: Partial<ShapeProperties>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(props))
  } catch {
    // ignore
  }
}

interface DrawPropertiesStore {
  color: string
  strokeWidth: number
  fill: string
  lineType: ShapeProperties['lineType']
  fillType: ShapeProperties['fillType']
  gradientStartColor: string
  gradientEndColor: string
  gradientDirection: ShapeProperties['gradientDirection']
  patternType: string
  arrowStart: ShapeProperties['arrowStart']
  arrowEnd: ShapeProperties['arrowEnd']
  arrowSize: number
  fontSize: number
  fontFamily: string
  textAlign: ShapeProperties['textAlign']
  textVerticalAlign: ShapeProperties['textVerticalAlign']
  fontWeight: ShapeProperties['fontWeight']
  fontStyle: ShapeProperties['fontStyle']
  textDecoration: ShapeProperties['textDecoration']
  letterSpacing: number
  lineHeight: number
  startCap: ShapeProperties['startCap']
  endCap: ShapeProperties['endCap']
  dashOffset: number

  setColor: (color: string) => void
  setStrokeWidth: (width: number) => void
  setFill: (fill: string) => void
  setLineType: (lineType: ShapeProperties['lineType']) => void
  setFillType: (type: ShapeProperties['fillType']) => void
  setGradientStartColor: (color: string) => void
  setGradientEndColor: (color: string) => void
  setGradientDirection: (dir: ShapeProperties['gradientDirection']) => void
  setPatternType: (type: string) => void
  setArrowStart: (style: ShapeProperties['arrowStart']) => void
  setArrowEnd: (style: ShapeProperties['arrowEnd']) => void
  setArrowSize: (size: number) => void
  setFontSize: (size: number) => void
  setFontFamily: (family: string) => void
  setTextAlign: (align: ShapeProperties['textAlign']) => void
  setTextVerticalAlign: (align: ShapeProperties['textVerticalAlign']) => void
  setFontWeight: (weight: ShapeProperties['fontWeight']) => void
  setFontStyle: (style: ShapeProperties['fontStyle']) => void
  setTextDecoration: (decoration: ShapeProperties['textDecoration']) => void
  setLetterSpacing: (spacing: number) => void
  setLineHeight: (height: number) => void
  setStartCap: (cap: ShapeProperties['startCap']) => void
  setEndCap: (cap: ShapeProperties['endCap']) => void
  setDashOffset: (offset: number) => void
  resetToDefaults: () => void
  getCurrentProperties: () => ShapeProperties
}

const saved = loadSavedProperties()

export const useDrawPropertiesStore = create<DrawPropertiesStore>((set, get) => ({
  color: validateColor(saved.color ?? DEFAULT_PROPERTIES.color),
  strokeWidth: validateStrokeWidth(saved.strokeWidth ?? DEFAULT_PROPERTIES.strokeWidth),
  fill: validateFill(saved.fill ?? DEFAULT_PROPERTIES.fill),
  lineType: validateLineType(saved.lineType ?? DEFAULT_PROPERTIES.lineType),
  fillType: (saved.fillType ?? DEFAULT_PROPERTIES.fillType) as ShapeProperties['fillType'],
  gradientStartColor: (saved.gradientStartColor ?? DEFAULT_PROPERTIES.gradientStartColor) as string,
  gradientEndColor: (saved.gradientEndColor ?? DEFAULT_PROPERTIES.gradientEndColor) as string,
  gradientDirection: (saved.gradientDirection ?? DEFAULT_PROPERTIES.gradientDirection) as ShapeProperties['gradientDirection'],
  patternType: (saved.patternType ?? DEFAULT_PROPERTIES.patternType) as string,
  arrowStart: (saved.arrowStart ?? DEFAULT_PROPERTIES.arrowStart) as ShapeProperties['arrowStart'],
  arrowEnd: (saved.arrowEnd ?? DEFAULT_PROPERTIES.arrowEnd) as ShapeProperties['arrowEnd'],
  arrowSize: (saved.arrowSize ?? DEFAULT_PROPERTIES.arrowSize) as number,
  fontSize: (saved.fontSize ?? DEFAULT_PROPERTIES.fontSize) as number,
  fontFamily: (saved.fontFamily ?? DEFAULT_PROPERTIES.fontFamily) as string,
  textAlign: (saved.textAlign ?? DEFAULT_PROPERTIES.textAlign) as ShapeProperties['textAlign'],
  textVerticalAlign: (saved.textVerticalAlign ?? DEFAULT_PROPERTIES.textVerticalAlign) as ShapeProperties['textVerticalAlign'],
  fontWeight: (saved.fontWeight ?? DEFAULT_PROPERTIES.fontWeight) as ShapeProperties['fontWeight'],
  fontStyle: (saved.fontStyle ?? DEFAULT_PROPERTIES.fontStyle) as ShapeProperties['fontStyle'],
  textDecoration: (saved.textDecoration ?? DEFAULT_PROPERTIES.textDecoration) as ShapeProperties['textDecoration'],
  letterSpacing: (saved.letterSpacing ?? DEFAULT_PROPERTIES.letterSpacing) as number,
  lineHeight: (saved.lineHeight ?? DEFAULT_PROPERTIES.lineHeight) as number,
  startCap: (saved.startCap ?? DEFAULT_PROPERTIES.startCap) as ShapeProperties['startCap'],
  endCap: (saved.endCap ?? DEFAULT_PROPERTIES.endCap) as ShapeProperties['endCap'],
  dashOffset: (saved.dashOffset ?? DEFAULT_PROPERTIES.dashOffset) as number,

  setColor: (color: string) => {
    const validated = validateColor(color)
    set({ color: validated })
    saveProperties({ ...get(), color: validated })
  },

  setStrokeWidth: (width: number) => {
    const validated = validateStrokeWidth(width)
    set({ strokeWidth: validated })
    saveProperties({ ...get(), strokeWidth: validated })
  },

  setFill: (fill: string) => {
    const validated = validateFill(fill)
    set({ fill: validated })
    saveProperties({ ...get(), fill: validated })
  },

  setLineType: (lineType: ShapeProperties['lineType']) => {
    const validated = validateLineType(lineType)
    set({ lineType: validated })
    saveProperties({ ...get(), lineType: validated })
  },

  setFillType: (fillType: ShapeProperties['fillType']) => {
    set({ fillType })
    saveProperties({ ...get(), fillType })
  },

  setGradientStartColor: (gradientStartColor: string) => {
    set({ gradientStartColor })
    saveProperties({ ...get(), gradientStartColor })
  },

  setGradientEndColor: (gradientEndColor: string) => {
    set({ gradientEndColor })
    saveProperties({ ...get(), gradientEndColor })
  },

  setGradientDirection: (gradientDirection: ShapeProperties['gradientDirection']) => {
    set({ gradientDirection })
    saveProperties({ ...get(), gradientDirection })
  },

  setPatternType: (patternType: string) => {
    set({ patternType })
    saveProperties({ ...get(), patternType })
  },

  setArrowStart: (arrowStart: ShapeProperties['arrowStart']) => {
    set({ arrowStart })
    saveProperties({ ...get(), arrowStart })
  },

  setArrowEnd: (arrowEnd: ShapeProperties['arrowEnd']) => {
    set({ arrowEnd })
    saveProperties({ ...get(), arrowEnd })
  },

  setArrowSize: (arrowSize: number) => {
    set({ arrowSize })
    saveProperties({ ...get(), arrowSize })
  },

  setFontSize: (fontSize: number) => {
    set({ fontSize })
    saveProperties({ ...get(), fontSize })
  },

  setFontFamily: (fontFamily: string) => {
    set({ fontFamily })
    saveProperties({ ...get(), fontFamily })
  },

  setTextAlign: (textAlign: ShapeProperties['textAlign']) => {
    set({ textAlign })
    saveProperties({ ...get(), textAlign })
  },

  setTextVerticalAlign: (textVerticalAlign: ShapeProperties['textVerticalAlign']) => {
    set({ textVerticalAlign })
    saveProperties({ ...get(), textVerticalAlign })
  },

  setFontWeight: (fontWeight: ShapeProperties['fontWeight']) => {
    set({ fontWeight })
    saveProperties({ ...get(), fontWeight })
  },

  setFontStyle: (fontStyle: ShapeProperties['fontStyle']) => {
    set({ fontStyle })
    saveProperties({ ...get(), fontStyle })
  },

  setTextDecoration: (textDecoration: ShapeProperties['textDecoration']) => {
    set({ textDecoration })
    saveProperties({ ...get(), textDecoration })
  },

  setLetterSpacing: (letterSpacing: number) => {
    set({ letterSpacing })
    saveProperties({ ...get(), letterSpacing })
  },

  setLineHeight: (lineHeight: number) => {
    set({ lineHeight })
    saveProperties({ ...get(), lineHeight })
  },

  setStartCap: (startCap: ShapeProperties['startCap']) => {
    set({ startCap })
    saveProperties({ ...get(), startCap })
  },

  setEndCap: (endCap: ShapeProperties['endCap']) => {
    set({ endCap })
    saveProperties({ ...get(), endCap })
  },

  setDashOffset: (dashOffset: number) => {
    set({ dashOffset })
    saveProperties({ ...get(), dashOffset })
  },

  resetToDefaults: () => {
    set({
      color: DEFAULT_PROPERTIES.color,
      strokeWidth: DEFAULT_PROPERTIES.strokeWidth,
      fill: DEFAULT_PROPERTIES.fill,
      lineType: DEFAULT_PROPERTIES.lineType,
      fillType: DEFAULT_PROPERTIES.fillType,
      gradientStartColor: DEFAULT_PROPERTIES.gradientStartColor,
      gradientEndColor: DEFAULT_PROPERTIES.gradientEndColor,
      gradientDirection: DEFAULT_PROPERTIES.gradientDirection,
      patternType: DEFAULT_PROPERTIES.patternType,
      arrowStart: DEFAULT_PROPERTIES.arrowStart,
      arrowEnd: DEFAULT_PROPERTIES.arrowEnd,
      arrowSize: DEFAULT_PROPERTIES.arrowSize,
      fontSize: DEFAULT_PROPERTIES.fontSize,
      fontFamily: DEFAULT_PROPERTIES.fontFamily,
      textAlign: DEFAULT_PROPERTIES.textAlign,
      textVerticalAlign: DEFAULT_PROPERTIES.textVerticalAlign,
      fontWeight: DEFAULT_PROPERTIES.fontWeight,
      fontStyle: DEFAULT_PROPERTIES.fontStyle,
      textDecoration: DEFAULT_PROPERTIES.textDecoration,
      letterSpacing: DEFAULT_PROPERTIES.letterSpacing,
      lineHeight: DEFAULT_PROPERTIES.lineHeight,
      startCap: DEFAULT_PROPERTIES.startCap,
      endCap: DEFAULT_PROPERTIES.endCap,
      dashOffset: DEFAULT_PROPERTIES.dashOffset,
    })
    saveProperties({})
  },

  getCurrentProperties: () => {
    const state = get()
    return {
      color: state.color,
      strokeWidth: state.strokeWidth,
      fill: state.fill,
      lineType: state.lineType,
      fillType: state.fillType,
      gradientStartColor: state.gradientStartColor,
      gradientEndColor: state.gradientEndColor,
      gradientDirection: state.gradientDirection,
      patternType: state.patternType,
      arrowStart: state.arrowStart,
      arrowEnd: state.arrowEnd,
      arrowSize: state.arrowSize,
      fontSize: state.fontSize,
      fontFamily: state.fontFamily,
      textAlign: state.textAlign,
      textVerticalAlign: state.textVerticalAlign,
      fontWeight: state.fontWeight,
      fontStyle: state.fontStyle,
      textDecoration: state.textDecoration,
      letterSpacing: state.letterSpacing,
      lineHeight: state.lineHeight,
      startCap: state.startCap,
      endCap: state.endCap,
      dashOffset: state.dashOffset,
    }
  },
}))
