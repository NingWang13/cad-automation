const COMMON_FONTS = [
  'Arial', 'Arial Black', 'Bahnschrift', 'Calibri', 'Cambria', 'Cambria Math',
  'Candara', 'Comic Sans MS', 'Consolas', 'Constantia', 'Corbel', 'Courier New',
  'Ebrima', 'Franklin Gothic Medium', 'Gabriola', 'Gadugi', 'Georgia',
  'HoloLens MDL2 Assets', 'Impact', 'Ink Free', 'Javanese Text', 'Leelawadee UI',
  'Lucida Console', 'Lucida Sans Unicode', 'Malgun Gothic', 'Marlett',
  'Microsoft Himalaya', 'Microsoft JhengHei', 'Microsoft New Tai Lue',
  'Microsoft PhagsPa', 'Microsoft Sans Serif', 'Microsoft Tai Le',
  'Microsoft YaHei', 'Microsoft Yi Baiti', 'MingLiU-ExtB', 'Mongolian Baiti',
  'MS Gothic', 'MV Boli', 'Myanmar Text', 'Nirmala UI', 'Palatino Linotype',
  'Segoe MDL2 Assets', 'Segoe Print', 'Segoe Script', 'Segoe UI',
  'Segoe UI Historic', 'Segoe UI Emoji', 'Segoe UI Symbol', 'SimSun',
  'Sitka Banner', 'Sitka Display', 'Sitka Heading', 'Sitka Small', 'Sitka Text',
  'Sylfaen', 'Symbol', 'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Verdana',
  'Webdings', 'Wingdings', 'Yu Gothic',

  'Helvetica', 'Helvetica Neue', 'Menlo', 'Monaco', 'Optica', 'San Francisco',
  'SF Pro Display', 'SF Pro Text', 'SF Mono', 'Avenir', 'Avenir Next',
  'Futura', 'Gill Sans', 'Baskerville', 'Cochin', 'Didot', 'Geneva',
  'Hoefler Text', 'Marker Felt', 'Noteworthy', 'Optima', 'Papyrus',
  'Rockwell', 'Thonburi', 'Trattatello', 'Zapfino', 'Apple Color Emoji',
  'PingFang SC', 'PingFang TC', 'PingFang HK', 'Hiragino Sans GB',
  'Hiragino Kaku Gothic Pro', 'Hiragino Maru Gothic Pro',

  'DejaVu Sans', 'DejaVu Serif', 'DejaVu Sans Mono', 'Liberation Sans',
  'Liberation Serif', 'Liberation Mono', 'Ubuntu', 'Ubuntu Mono',
  'Ubuntu Condensed', 'Droid Sans', 'Droid Sans Mono', 'Droid Serif',
  'Noto Sans', 'Noto Serif', 'Noto Sans CJK SC', 'Noto Sans CJK TC',
  'Noto Serif CJK SC', 'WenQuanYi Micro Hei', 'WenQuanYi Zen Hei',
  'Source Han Sans SC', 'Source Han Serif SC', 'Source Han Sans TC',
  'Fira Sans', 'Fira Mono', 'Fira Code', 'Roboto', 'Roboto Mono',
  'Roboto Slab', 'Open Sans', 'Lato', 'Montserrat', 'Oxygen',
  'Cantarell', 'Noto Sans Mono', 'Noto Color Emoji',

  'SimHei', 'KaiTi', 'FangSong', 'YouYuan', 'STSong', 'STKaiti',
  'STFangsong', 'STXihei', 'STHupo', 'STLiti', 'STCaiyun', 'STXingkai',
  'NSimSun', 'MingLiU', 'PMingLiU',
]

const TEST_STRING = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

const BASE_FONTS = ['monospace', 'sans-serif', 'serif']

function measureTextWidth(font: string): number {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return 0
  ctx.font = `16px ${font}, ${BASE_FONTS[0]}`
  return ctx.measureText(TEST_STRING).width
}

let detectedFontsCache: string[] | null = null
let detectionPromise: Promise<string[]> | null = null

export function detectInstalledFonts(): Promise<string[]> {
  if (detectedFontsCache) {
    return Promise.resolve(detectedFontsCache)
  }

  if (detectionPromise) {
    return detectionPromise
  }

  detectionPromise = new Promise((resolve) => {
    requestIdleCallback
      ? requestIdleCallback(() => resolve(runDetection()))
      : setTimeout(() => resolve(runDetection()), 0)
  })

  return detectionPromise
}

function runDetection(): string[] {
  const baseWidths = BASE_FONTS.map((f) => measureTextWidth(f))
  const installed: string[] = []

  for (const font of COMMON_FONTS) {
    const width = measureTextWidth(`"${font}", ${BASE_FONTS[0]}`)
    const isDetected = BASE_FONTS.some(
      (base, i) => Math.abs(width - baseWidths[i]) > 0.1
    )
    if (isDetected) {
      installed.push(font)
    }
  }

  detectedFontsCache = installed
  return installed
}

export function clearFontCache(): void {
  detectedFontsCache = null
  detectionPromise = null
}

export function getFontFallback(fontFamily: string): string {
  const lower = fontFamily.toLowerCase()
  if (['simhei', 'simsum', 'microsoft yahei', 'kaiTi', 'fangsong'].includes(lower)) {
    return `"${fontFamily}", "Microsoft YaHei", "PingFang SC", sans-serif`
  }
  if (['arial', 'helvetica', 'tahoma', 'verdana', 'trebuchet ms'].includes(lower)) {
    return `"${fontFamily}", "Segoe UI", sans-serif`
  }
  if (['times new roman', 'georgia', 'palatino linotype', 'baskerville'].includes(lower)) {
    return `"${fontFamily}", "Times New Roman", serif`
  }
  if (['courier new', 'consolas', 'monaco', 'menlo'].includes(lower)) {
    return `"${fontFamily}", "Courier New", monospace`
  }
  return `"${fontFamily}", sans-serif`
}
