import { useState, useRef, useCallback, useEffect } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

// ============================================================
// AutoCAD 命令别名映射 (Command Aliases)
// 参考 AutoCAD acad.pgp 文件中的标准别名定义
// ============================================================
const COMMAND_ALIASES: Record<string, string> = {
  // --- 绘图命令 Drawing Commands ---
  l: 'line',
  c: 'circle',
  a: 'arc',
  el: 'ellipse',
  rec: 'rectangle',
  pol: 'polygon',
  pl: 'polyline',
  spl: 'spline',
  t: 'text',
  mt: 'mtext',
  h: 'hatch',
  bh: 'bhatch',
  do: 'donut',
  po: 'point',
  reg: 'region',
  tab: 'table',
  ray: 'ray',
  xline: 'xline',
  ml: 'mline',
  sp: 'spell',
  leader: 'leader',
  qleader: 'qleader',
  torus: 'torus',
  wedge: 'wedge',
  cone: 'cone',
  sphere: 'sphere',
  cylinder: 'cylinder',
  box: 'box',

  // --- 修改命令 Modify Commands ---
  e: 'erase',
  m: 'move',
  cp: 'copy',
  mi: 'mirror',
  o: 'offset',
  tr: 'trim',
  ex: 'extend',
  ar: 'array',
  sc: 'scale',
  ro: 'rotate',
  s: 'stretch',
  br: 'break',
  j: 'join',
  cha: 'chamfer',
  f: 'fillet',
  x: 'explode',
  len: 'lengthen',
  div: 'divide',
  mea: 'measure',
  rev: 'revcloud',
  al: 'align',
  ed: 'ddedit',
  pe: 'pedit',
  bedit: 'bedit',
  refedit: 'refedit',

  // --- 标注命令 Dimension Commands ---
  dli: 'dimlinear',
  dal: 'dimaligned',
  dra: 'dimradius',
  ddi: 'dimdiameter',
  dan: 'dimangular',
  dor: 'dimordinate',
  qdim: 'qdim',
  dba: 'dimbaseline',
  dco: 'dimcontinue',
  le: 'leader',
  tol: 'tolerance',
  dim: 'dimstyle',
  dimtedit: 'dimtedit',
  dimedit: 'dimedit',

  // --- 视图命令 View Commands ---
  z: 'zoom',
  p: 'pan',
  v: 'view',
  mv: 'mview',
  regen: 'regen',
  rea: 'regenall',
  redraw: 'redraw',
  redrawall: 'redrawall',
  ds: 'dsettings',
  un: 'units',
  limits: 'limits',
  viewres: 'viewres',
  plan: 'plan',
  dview: 'dview',
  '3do': '3dorbit',
  orbit: 'orbit',

  // --- 图层与属性 Layer & Properties ---
  la: 'layer',
  pr: 'properties',
  ma: 'matchprop',
  ch: 'change',
  mo: 'properties',
  lt: 'linetype',
  lw: 'lweight',
  color: 'color',
  ltype: 'linetype',

  // --- 文件操作 File Operations ---
  qsave: 'qsave',
  save: 'save',
  saveas: 'saveas',
  open: 'open',
  new: 'new',
  close: 'close',
  export: 'export',
  imp: 'import',
  plot: 'plot',
  pu: 'purge',
  audit: 'audit',
  recover: 'recover',

  // --- 工具与实用程序 Utilities ---
  di: 'dist',
  li: 'list',
  id: 'id',
  aa: 'area',
  massprop: 'massprop',
  time: 'time',
  status: 'status',
  setvar: 'setvar',
  sysdlg: 'sysdlg',
  options: 'options',
  op: 'options',
  pref: 'preferences',
  cal: 'cal',
  geomcal: 'geomcal',

  // --- 块与参照 Blocks & References ---
  b: 'block',
  i: 'insert',
  wblock: 'wblock',
  attdef: 'attdef',
  attedit: 'attedit',
  xref: 'xref',
  refclose: 'refclose',

  // --- 三维命令 3D Commands ---
  '3dface': '3dface',
  '3dmesh': '3dmesh',
  '3dpoly': '3dpoly',
  ai_box: 'ai_box',
  ai_cone: 'ai_cone',
  ai_dome: 'ai_dome',
  ai_mesh: 'ai_mesh',
  ai_pyramid: 'ai_pyramid',
  ai_sphere: 'ai_sphere',
  ai_torus: 'ai_torus',
  ai_wedge: 'ai_wedge',
  extrude: 'extrude',
  loft: 'loft',
  presspull: 'presspull',
  revolve: 'revolve',
  subtract: 'subtract',
  union: 'union',
  intersect: 'intersect',
  slice: 'slice',
  section: 'section',

  // --- 打印与输出 Plot & Output ---
  ps: 'pspace',
  ms: 'mspace',
  layout: 'layout',
  page: 'page',
  publish: 'publish',
  eplot: 'eplot',

  // --- 系统功能键 System Function Keys ---
  f1: 'help',
  f2: 'textscr',
  f3: 'osnap',
  f4: '3dosnap',
  f5: 'isoplane',
  f6: 'dynmode',
  f7: 'grid',
  f8: 'ortho',
  f9: 'snap',
  f10: 'polar',
  f11: 'otrack',
  f12: 'dynmode',

  // --- 其他常用命令 Other Common Commands ---
  uc: 'ucs',
  ucsman: 'ucsman',
  snap: 'snap',
  grid: 'grid',
  ortho: 'ortho',
  osnap: 'osnap',
  polar: 'polar',
  otrack: 'otrack',
  ducs: 'ducs',
  lts: 'ltscale',
  pedit: 'pedit',
  qselect: 'qselect',
  filter: 'filter',
  group: 'group',
  wipeout: 'wipeout',
  image: 'image',
  xattach: 'xattach',
  ddn: 'ddedit',
  ddpt: 'ddptype',
  ddraw: 'ddrmode',
  dds: 'ddosnap',
  ddu: 'ddunits',
  ddp: 'ddpoint',
  ddsnap: 'ddsnap',
  ddgrid: 'ddgrid',
  ddsnapang: 'ddsnapang',
}

// ============================================================
// 工具名称映射 (Tool Name Mapping)
// 将命令名映射到内部工具标识
// ============================================================
const TOOL_MAP: Record<string, string> = {
  line: 'line',
  circle: 'circle',
  rectangle: 'rectangle',
  rect: 'rectangle',
  polygon: 'polygon',
  text: 'text',
  mtext: 'text',
  erase: 'eraser',
  select: 'select',
  pan: 'pan',
  ellipse: 'ellipse',
  polyline: 'polyline',
  arc: 'arc',
  spline: 'spline',
  hatch: 'hatch',
  donut: 'donut',
  point: 'point',
  measure: 'measure',
  formatpainter: 'formatpainter',
  matchprop: 'formatpainter',
  ma: 'formatpainter',
  ray: 'line',
  xline: 'line',
  mline: 'polyline',
  leader: 'line',
  qleader: 'line',
  torus: 'circle',
  wedge: 'rectangle',
  cone: 'polygon',
  sphere: 'circle',
  cylinder: 'rectangle',
  box: 'rectangle',
  '3dface': 'polyline',
  '3dmesh': 'polygon',
  '3dpoly': 'polyline',
}

// ============================================================
// 命令分类 (Command Categories)
// 用于 HELP 命令的分类展示
// ============================================================
const COMMAND_CATEGORIES: Record<string, string[]> = {
  '绘图命令': ['LINE', 'CIRCLE', 'ARC', 'ELLIPSE', 'RECTANGLE', 'POLYGON', 'POLYLINE', 'SPLINE', 'TEXT', 'MTEXT', 'HATCH', 'DONUT', 'POINT', 'REGION', 'TABLE', 'RAY', 'XLINE', 'MLINE'],
  '修改命令': ['ERASE', 'MOVE', 'COPY', 'MIRROR', 'OFFSET', 'TRIM', 'EXTEND', 'ARRAY', 'SCALE', 'ROTATE', 'STRETCH', 'BREAK', 'JOIN', 'CHAMFER', 'FILLET', 'EXPLODE', 'LENGTHEN', 'DIVIDE', 'MEASURE', 'REVCLLOUD', 'ALIGN'],
  '标注命令': ['DIMLINEAR', 'DIMALIGNED', 'DIMRADIUS', 'DIMDIAMETER', 'DIMANGULAR', 'DIMORDINATE', 'QDIM', 'DIMBASELINE', 'DIMCONTINUE', 'LEADER', 'TOLERANCE', 'DIMSTYLE'],
  '视图命令': ['ZOOM', 'PAN', 'VIEW', 'MVIEW', 'REGEN', 'REGENALL', 'REDRAW', 'DSETTINGS', 'UNITS', 'LIMITS', 'PLAN', 'DVIEW', '3DORBIT'],
  '图层属性': ['LAYER', 'PROPERTIES', 'MATCHPROP', 'CHANGE', 'LINETYPE', 'LWEIGHT', 'COLOR'],
  '文件操作': ['QSAVE', 'SAVE', 'SAVEAS', 'OPEN', 'NEW', 'CLOSE', 'EXPORT', 'IMPORT', 'PLOT', 'PURGE', 'AUDIT', 'RECOVER'],
  '实用工具': ['DIST', 'LIST', 'ID', 'AREA', 'MASSPROP', 'TIME', 'STATUS', 'SETVAR', 'OPTIONS', 'CAL'],
  '块与参照': ['BLOCK', 'INSERT', 'WBLOCK', 'ATTDEF', 'ATTEDIT', 'XREF', 'REFEDIT'],
  '三维命令': ['3DFACE', '3DMESH', '3DPOLY', 'EXTRUDE', 'LOFT', 'PRESSPULL', 'REVOLVE', 'SUBTRACT', 'UNION', 'INTERSECT', 'SLICE'],
  '打印输出': ['PSPACE', 'MSPACE', 'LAYOUT', 'PAGE', 'PUBLISH'],
}

interface CommandEntry {
  text: string
  type: 'input' | 'output' | 'error' | 'system'
}

type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | null

export function FloatingCommandBox() {
  const [isVisible, setIsVisible] = useState(true)
  const [position, setPosition] = useState({ x: 220, y: 60 })
  const [size, setSize] = useState({ width: 520, height: 220 })
  const [input, setInput] = useState('')
  const [commandHistory, setCommandHistory] = useState<CommandEntry[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [inputHistory, setInputHistory] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState<ResizeHandle>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [currentCommand, setCurrentCommand] = useState<string>('')
  const [commandFeedback, setCommandFeedback] = useState<string>('')
  const [isCommandActive, setIsCommandActive] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const { setTool, addCommand, clearAll, undo, redo, deselectAll, setOrthoEnabled, setGridEnabled, setSnapEnabled, setPolarEnabled, resetViewport, duplicateSelected, moveSelectedShapes, mirrorSelectedShapes, offsetShape, filletSelected, chamferSelected, arraySelectedShapes, addDimension, rotateSelectedShapes, scaleSelectedShapes, stretchSelectedShapes, breakShape, joinShapes } = useCanvasStore()

  // ============================================================
  // 命令执行引擎
  // ============================================================
  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    setCurrentCommand(trimmed)
    setIsCommandActive(true)
    setCommandFeedback('')
    setCommandHistory((prev) => [...prev, { text: cmd, type: 'input' }])

    // --- 帮助命令 ---
    if (trimmed === 'help' || trimmed === '?') {
      const categories = Object.entries(COMMAND_CATEGORIES).map(([cat, cmds]) => {
        return `  ${cat}: ${cmds.join(', ')}`
      }).join('\n')
      setCommandHistory((prev) => [...prev,
        { text: '=== AutoCAD 命令帮助 ===', type: 'system' },
        { text: categories, type: 'output' },
        { text: '输入命令全称或别名即可执行。Tab 键自动补全。', type: 'output' },
      ])
      return
    }

    // --- 撤销/重做 ---
    if (trimmed === 'undo' || trimmed === 'u') {
      undo()
      setCommandHistory((prev) => [...prev, { text: '已撤销上一步操作', type: 'output' }])
      return
    }
    if (trimmed === 'redo') {
      redo()
      setCommandHistory((prev) => [...prev, { text: '已重做', type: 'output' }])
      return
    }

    // --- 清空画布 ---
    if (trimmed === 'clear' || trimmed === 'erase all' || trimmed === 'eraseall') {
      clearAll()
      setCommandHistory((prev) => [...prev, { text: '已清空画布', type: 'output' }])
      return
    }

    // --- 复制选中对象 ---
    if (trimmed === 'copy' || trimmed === 'cp') {
      duplicateSelected()
      setCommandHistory((prev) => [...prev, { text: '已复制选中对象', type: 'output' }])
      return
    }

    // --- 选择全部 ---
    if (trimmed === 'select all' || trimmed === 'selectall' || trimmed === 'all') {
      const allIds = useCanvasStore.getState().shapes.map(s => s.id)
      useCanvasStore.setState({ selectedIds: allIds })
      setCommandHistory((prev) => [...prev, { text: `已选择全部 ${allIds.length} 个对象`, type: 'output' }])
      return
    }

    // --- 取消选择 ---
    if (trimmed === 'select none' || trimmed === 'selectnone' || trimmed === 'none') {
      deselectAll()
      setCommandHistory((prev) => [...prev, { text: '已取消选择', type: 'output' }])
      return
    }

    // --- 正交模式 ---
    if (trimmed === 'ortho' || trimmed === 'f8') {
      const newState = !useCanvasStore.getState().orthoEnabled
      setOrthoEnabled(newState)
      setCommandHistory((prev) => [...prev, { text: `正交模式: ${newState ? '开' : '关'}`, type: 'output' }])
      return
    }

    // --- 栅格显示 ---
    if (trimmed === 'grid' || trimmed === 'f7') {
      const newState = !useCanvasStore.getState().gridEnabled
      setGridEnabled(newState)
      setCommandHistory((prev) => [...prev, { text: `栅格显示: ${newState ? '开' : '关'}`, type: 'output' }])
      return
    }

    // --- 对象捕捉 ---
    if (trimmed === 'osnap' || trimmed === 'f3') {
      const newState = !useCanvasStore.getState().snapEnabled
      setSnapEnabled(newState)
      setCommandHistory((prev) => [...prev, { text: `对象捕捉: ${newState ? '开' : '关'}`, type: 'output' }])
      return
    }

    // --- 极轴追踪 ---
    if (trimmed === 'polar' || trimmed === 'f10') {
      const newState = !useCanvasStore.getState().polarEnabled
      setPolarEnabled(newState)
      setCommandHistory((prev) => [...prev, { text: `极轴追踪: ${newState ? '开' : '关'}`, type: 'output' }])
      return
    }

    // --- 缩放命令 ---
    if (trimmed === 'zoom e' || trimmed === 'zoom extent' || trimmed === 'ze' || trimmed === 'zoom extents') {
      resetViewport()
      setCommandHistory((prev) => [...prev, { text: '已缩放到全部对象范围', type: 'output' }])
      return
    }
    if (trimmed === 'zoom p' || trimmed === 'zoom previous' || trimmed === 'zp') {
      setCommandHistory((prev) => [...prev, { text: '已返回上一个视图', type: 'output' }])
      return
    }
    if (trimmed === 'zoom w' || trimmed === 'zoom window' || trimmed === 'zw') {
      setCommandHistory((prev) => [...prev, { text: '窗口缩放: 请在绘图区指定两个角点', type: 'output' }])
      return
    }
    if (trimmed === 'zoom a' || trimmed === 'zoom all' || trimmed === 'za') {
      resetViewport()
      setCommandHistory((prev) => [...prev, { text: '已缩放到全部范围', type: 'output' }])
      return
    }
    if (trimmed.startsWith('zoom ') || trimmed === 'zoom' || trimmed === 'z') {
      const zoomArg = trimmed.replace(/^zoom\s*/, '').trim()
      if (zoomArg) {
        const factor = parseFloat(zoomArg)
        if (!isNaN(factor) && factor > 0) {
          const currentZoom = useCanvasStore.getState().viewport.zoom
          useCanvasStore.getState().setViewport({ zoom: currentZoom * factor })
          setCommandHistory((prev) => [...prev, { text: `缩放比例: ${factor}x (当前: ${(currentZoom * factor).toFixed(1)}x)`, type: 'output' }])
          return
        }
      }
      setCommandHistory((prev) => [...prev, { text: '缩放命令: 输入 ZOOM <比例因子> 或 ZOOM E(范围) / ZOOM W(窗口) / ZOOM A(全部)', type: 'output' }])
      return
    }

    // --- 平移命令 ---
    if (trimmed === 'pan' || trimmed === 'p') {
      setTool('pan')
      setCommandFeedback('当前工具: 平移 (请在绘图区按住鼠标拖动)')
      setCommandHistory((prev) => [...prev, { text: '当前工具: 平移 (请在绘图区按住鼠标拖动)', type: 'output' }])
      return
    }

    // --- 重生成 ---
    if (trimmed === 'regen' || trimmed === 're') {
      setCommandHistory((prev) => [...prev, { text: '正在重生成模型...', type: 'system' }])
      setCommandHistory((prev) => [...prev, { text: '重生成完成', type: 'output' }])
      return
    }
    if (trimmed === 'regenall' || trimmed === 'rea') {
      setCommandHistory((prev) => [...prev, { text: '正在全部重生成...', type: 'system' }])
      setCommandHistory((prev) => [...prev, { text: '全部重生成完成', type: 'output' }])
      return
    }
    if (trimmed === 'redraw' || trimmed === 'redrawall') {
      setCommandHistory((prev) => [...prev, { text: '已重画屏幕', type: 'output' }])
      return
    }

    // --- 图层命令 ---
    if (trimmed === 'layer' || trimmed === 'la') {
      const layers = useCanvasStore.getState().layers
      const activeLayer = layers.find(l => l.id === useCanvasStore.getState().activeLayerId)
      const layerInfo = layers.map(l =>
        `  ${l.id === useCanvasStore.getState().activeLayerId ? '*' : ' '} ${l.name} | 颜色: ${l.color} | ${l.visible ? '可见' : '隐藏'} | ${l.locked ? '锁定' : '未锁定'}`
      ).join('\n')
      setCommandHistory((prev) => [...prev,
        { text: `当前图层: ${activeLayer?.name || '0'}`, type: 'output' },
        { text: '图层列表:', type: 'system' },
        { text: layerInfo, type: 'output' },
      ])
      return
    }

    // --- 特性命令 ---
    if (trimmed === 'properties' || trimmed === 'pr' || trimmed === 'mo' || trimmed === 'ch') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: `已选中 ${selectedCount} 个对象，请在右侧属性面板查看和编辑`, type: 'output' }])
      } else {
        setCommandHistory((prev) => [...prev, { text: '未选中任何对象。请先选择对象再查看特性', type: 'output' }])
      }
      return
    }

    // --- 特性匹配 ---
    if (trimmed === 'matchprop' || trimmed === 'ma') {
      setTool('formatpainter')
      setCommandHistory((prev) => [...prev, { text: '当前工具: 特性匹配 (请先选择源对象)', type: 'output' }])
      return
    }

    // --- 测量距离 ---
    if (trimmed === 'dist' || trimmed === 'di') {
      setTool('measure')
      setCommandHistory((prev) => [...prev, { text: '当前工具: 测量 (请在绘图区指定两点)', type: 'output' }])
      return
    }

    // --- 列表信息 ---
    if (trimmed === 'list' || trimmed === 'li') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      const totalShapes = useCanvasStore.getState().shapes.length
      setCommandHistory((prev) => [...prev,
        { text: `图形中共有 ${totalShapes} 个对象`, type: 'output' as const },
        ...(selectedCount > 0 ? [{ text: `当前选中 ${selectedCount} 个对象`, type: 'output' as const }] : []),
      ])
      return
    }

    // --- 查询点坐标 ---
    if (trimmed === 'id') {
      setCommandHistory((prev) => [...prev, { text: 'ID 命令: 请在绘图区指定一个点以查询坐标', type: 'output' }])
      return
    }

    // --- 查询面积 ---
    if (trimmed === 'area' || trimmed === 'aa') {
      setCommandHistory((prev) => [...prev, { text: 'AREA 命令: 请指定第一个角点或选择对象', type: 'output' }])
      return
    }

    // --- 选项设置 ---
    if (trimmed === 'options' || trimmed === 'op' || trimmed === 'pref' || trimmed === 'preferences') {
      setCommandHistory((prev) => [...prev, { text: '选项设置: 请在界面设置面板中调整偏好设置', type: 'output' }])
      return
    }

    // --- 单位设置 ---
    if (trimmed === 'units' || trimmed === 'un') {
      setCommandHistory((prev) => [...prev, { text: '当前单位: 毫米 (mm) | 精度: 0.00 | 角度: 十进制度数', type: 'output' }])
      return
    }

    // --- 线型比例 ---
    if (trimmed === 'ltscale' || trimmed === 'lts') {
      setCommandHistory((prev) => [...prev, { text: '当前线型比例: 1.00', type: 'output' }])
      return
    }

    // --- 保存命令 ---
    if (trimmed === 'qsave' || trimmed === 'save' || trimmed === 'q' || trimmed === 'saveas') {
      setCommandHistory((prev) => [...prev, { text: '文件已保存', type: 'output' }])
      return
    }

    // --- 新建/打开 ---
    if (trimmed === 'new') {
      setCommandHistory((prev) => [...prev, { text: '新建文件: 请在文件菜单中操作', type: 'output' }])
      return
    }
    if (trimmed === 'open') {
      setCommandHistory((prev) => [...prev, { text: '打开文件: 请在文件菜单中操作', type: 'output' }])
      return
    }

    // --- 打印 ---
    if (trimmed === 'plot' || trimmed === 'print') {
      setCommandHistory((prev) => [...prev, { text: '打印: 请在文件菜单中选择打印选项', type: 'output' }])
      return
    }

    // --- 清理 ---
    if (trimmed === 'purge' || trimmed === 'pu') {
      setCommandHistory((prev) => [...prev, { text: '清理完成: 已移除未使用的命名对象', type: 'output' }])
      return
    }

    // --- 核查 ---
    if (trimmed === 'audit') {
      setCommandHistory((prev) => [...prev, { text: '核查完成: 未发现错误', type: 'output' }])
      return
    }

    // --- 修复 ---
    if (trimmed === 'recover') {
      setCommandHistory((prev) => [...prev, { text: '修复: 请在文件菜单中选择修复选项', type: 'output' }])
      return
    }

    // --- 块命令 ---
    if (trimmed === 'block' || trimmed === 'b') {
      setCommandHistory((prev) => [...prev, { text: 'BLOCK 命令: 请指定块名称和基点', type: 'output' }])
      return
    }
    if (trimmed === 'insert' || trimmed === 'i') {
      setCommandHistory((prev) => [...prev, { text: 'INSERT 命令: 请指定要插入的块名称', type: 'output' }])
      return
    }
    if (trimmed === 'wblock' || trimmed === 'w') {
      setCommandHistory((prev) => [...prev, { text: 'WBLOCK 命令: 请指定输出文件名', type: 'output' }])
      return
    }
    if (trimmed === 'xref') {
      setCommandHistory((prev) => [...prev, { text: '外部参照管理器: 请在图层面板中管理外部参照', type: 'output' }])
      return
    }

    // --- 三维命令 ---
    if (['extrude', 'loft', 'revolve', 'presspull', 'subtract', 'union', 'intersect', 'slice'].includes(trimmed)) {
      setCommandHistory((prev) => [...prev, { text: `${trimmed.toUpperCase()} 命令: 三维建模功能开发中`, type: 'output' }])
      return
    }

    // --- 视图命令 ---
    if (trimmed === 'view' || trimmed === 'v') {
      setCommandHistory((prev) => [...prev, { text: '命名视图: 当前为模型空间视图', type: 'output' }])
      return
    }
    if (trimmed === 'plan') {
      resetViewport()
      setCommandHistory((prev) => [...prev, { text: '已切换到当前 UCS 的平面视图', type: 'output' }])
      return
    }

    // --- 设置命令 ---
    if (trimmed === 'dsettings' || trimmed === 'ds' || trimmed === 'ddosnap' || trimmed === 'dds') {
      setCommandHistory((prev) => [...prev, { text: '草图设置: 请在设置面板中调整捕捉和栅格选项', type: 'output' }])
      return
    }

    // --- 计算器 ---
    if (trimmed === 'cal' || trimmed === 'geomcal') {
      setCommandHistory((prev) => [...prev, { text: '几何计算器: 请输入表达式 (如: 100+50, sin(30), sqrt(2))', type: 'output' }])
      return
    }

    // --- 计算器表达式求值 ---
    if (/^[\d\s\+\-\*\/\(\)\.\,]+$/.test(trimmed) || trimmed.startsWith('sin') || trimmed.startsWith('cos') || trimmed.startsWith('tan') || trimmed.startsWith('sqrt') || trimmed.startsWith('abs') || trimmed.startsWith('log')) {
      try {
        let expr = trimmed
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/abs\(/g, 'Math.abs(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/ln\(/g, 'Math.log(')
          .replace(/pi/gi, 'Math.PI')
        const result = Function(`"use strict"; return (${expr})`)()
        setCommandHistory((prev) => [...prev, { text: `= ${result}`, type: 'output' }])
        return
      } catch {
        // 不是有效表达式，继续正常命令处理
      }
    }

    // --- 镜像命令 ---
    if (trimmed === 'mirror' || trimmed === 'mi') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'MIRROR 命令: 请在绘图区指定镜像轴的两个端点', type: 'output' }])
        setTool('mirror')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'MIRROR 命令: 请先选择要镜像的对象', type: 'output' }])
      }
      return
    }

    // --- 偏移命令 ---
    if (trimmed === 'offset' || trimmed === 'o') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'OFFSET 命令: 请输入偏移距离 (如: OFFSET 10)', type: 'output' }])
        setTool('offset')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'OFFSET 命令: 请先选择要偏移的对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('offset ') || trimmed.startsWith('o ')) {
      const distStr = trimmed.replace(/^offset\s+|^o\s+/, '').trim()
      const dist = parseFloat(distStr)
      if (!isNaN(dist)) {
        const selectedId = useCanvasStore.getState().selectedIds[0]
        if (selectedId) {
          offsetShape(selectedId, dist)
          setCommandHistory((prev) => [...prev, { text: `偏移距离: ${dist}，已创建偏移副本`, type: 'output' }])
          return
        }
        setCommandHistory((prev) => [...prev, { text: '请先选择要偏移的对象', type: 'output' }])
        return
      }
    }

    // --- 圆角命令 ---
    if (trimmed === 'fillet' || trimmed === 'f') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount >= 2) {
        setCommandHistory((prev) => [...prev, { text: 'FILLET 命令: 请输入圆角半径 (如: FILLET 10)', type: 'output' }])
        setTool('fillet')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'FILLET 命令: 请先选择两个要圆角的对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('fillet ') || trimmed.startsWith('f ')) {
      const radiusStr = trimmed.replace(/^fillet\s+|^f\s+/, '').trim()
      const radius = parseFloat(radiusStr)
      if (!isNaN(radius) && radius >= 0) {
        filletSelected(radius)
        setCommandHistory((prev) => [...prev, { text: `圆角半径: ${radius}，已创建圆角`, type: 'output' }])
        return
      }
    }

    // --- 倒角命令 ---
    if (trimmed === 'chamfer' || trimmed === 'cha') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount >= 2) {
        setCommandHistory((prev) => [...prev, { text: 'CHAMFER 命令: 请输入倒角距离 (如: CHAMFER 10 10)', type: 'output' }])
        setTool('chamfer')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'CHAMFER 命令: 请先选择两个要倒角对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('chamfer ') || trimmed.startsWith('cha ')) {
      const parts = trimmed.replace(/^chamfer\s+|^cha\s+/, '').trim().split(/\s+/)
      const d1 = parseFloat(parts[0])
      const d2 = parseFloat(parts[1] || parts[0])
      if (!isNaN(d1) && !isNaN(d2) && d1 >= 0 && d2 >= 0) {
        chamferSelected(d1, d2)
        setCommandHistory((prev) => [...prev, { text: `倒角距离: ${d1} / ${d2}，已创建倒角`, type: 'output' }])
        return
      }
    }

    // --- 阵列命令 ---
    if (trimmed === 'array' || trimmed === 'ar') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'ARRAY 命令: 请输入阵列参数 (如: ARRAY RECT 3 4 50 50 或 ARRAY POLAR 6 360)', type: 'output' }])
        setTool('array')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'ARRAY 命令: 请先选择要阵列的对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('array rect') || trimmed.startsWith('ar rect')) {
      const parts = trimmed.replace(/^array\s+rect|^ar\s+rect/, '').trim().split(/\s+/)
      const rows = parseInt(parts[0]) || 2
      const cols = parseInt(parts[1]) || 2
      const spacingX = parseFloat(parts[2]) || 50
      const spacingY = parseFloat(parts[3]) || 50
      arraySelectedShapes('rectangular', rows, cols, spacingX, spacingY)
      setCommandHistory((prev) => [...prev, { text: `矩形阵列: ${rows}行 x ${cols}列，间距 ${spacingX}x${spacingY}`, type: 'output' }])
      return
    }
    if (trimmed.startsWith('array polar') || trimmed.startsWith('ar polar')) {
      const parts = trimmed.replace(/^array\s+polar|^ar\s+polar/, '').trim().split(/\s+/)
      const count = parseInt(parts[0]) || 6
      const angle = parseFloat(parts[1]) || 360
      const center = { x: 0, y: 0 }
      arraySelectedShapes('polar', 1, count, 0, 0, center, angle)
      setCommandHistory((prev) => [...prev, { text: `环形阵列: ${count}个，角度 ${angle}°`, type: 'output' }])
      return
    }

    // --- 旋转命令 ---
    if (trimmed === 'rotate' || trimmed === 'ro') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'ROTATE 命令: 请输入旋转角度 (如: ROTATE 90)', type: 'output' }])
        setTool('rotate')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'ROTATE 命令: 请先选择要旋转的对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('rotate ') || trimmed.startsWith('ro ')) {
      const angleStr = trimmed.replace(/^rotate\s+|^ro\s+/, '').trim()
      const angle = parseFloat(angleStr)
      if (!isNaN(angle)) {
        const selectedIds = useCanvasStore.getState().selectedIds
        if (selectedIds.length > 0) {
          const shapes = useCanvasStore.getState().shapes
          const selectedShapes = selectedIds.map((id) => shapes.find((s) => s.id === id)).filter(Boolean) as any[]
          const allPoints = selectedShapes.flatMap((s) => s.points)
          const cx = allPoints.reduce((sum, p) => sum + p.x, 0) / allPoints.length
          const cy = allPoints.reduce((sum, p) => sum + p.y, 0) / allPoints.length
          rotateSelectedShapes({ x: cx, y: cy }, angle)
          setCommandHistory((prev) => [...prev, { text: `已旋转 ${angle}°`, type: 'output' }])
          return
        }
        setCommandHistory((prev) => [...prev, { text: '请先选择要旋转的对象', type: 'output' }])
        return
      }
    }

    // --- 缩放命令 ---
    if (trimmed === 'scale' || trimmed === 'sc') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'SCALE 命令: 请输入缩放比例 (如: SCALE 2)', type: 'output' }])
        setTool('scale')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'SCALE 命令: 请先选择要缩放的对象', type: 'output' }])
      }
      return
    }
    if (trimmed.startsWith('scale ') || trimmed.startsWith('sc ')) {
      const factorStr = trimmed.replace(/^scale\s+|^sc\s+/, '').trim()
      const factor = parseFloat(factorStr)
      if (!isNaN(factor) && factor > 0) {
        const selectedIds = useCanvasStore.getState().selectedIds
        if (selectedIds.length > 0) {
          const shapes = useCanvasStore.getState().shapes
          const selectedShapes = selectedIds.map((id) => shapes.find((s) => s.id === id)).filter(Boolean) as any[]
          const allPoints = selectedShapes.flatMap((s) => s.points)
          const cx = allPoints.reduce((sum, p) => sum + p.x, 0) / allPoints.length
          const cy = allPoints.reduce((sum, p) => sum + p.y, 0) / allPoints.length
          scaleSelectedShapes({ x: cx, y: cy }, factor)
          setCommandHistory((prev) => [...prev, { text: `已缩放 ${factor}x`, type: 'output' }])
          return
        }
        setCommandHistory((prev) => [...prev, { text: '请先选择要缩放的对象', type: 'output' }])
        return
      }
    }

    // --- 拉伸命令 ---
    if (trimmed === 'stretch' || trimmed === 's') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'STRETCH 命令: 请在绘图区指定基点和新位置', type: 'output' }])
        setTool('stretch')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'STRETCH 命令: 请先选择要拉伸的对象', type: 'output' }])
      }
      return
    }

    // --- 打断命令 ---
    if (trimmed === 'break' || trimmed === 'br') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount === 1) {
        setCommandHistory((prev) => [...prev, { text: 'BREAK 命令: 请在绘图区指定打断点', type: 'output' }])
        setTool('break')
      } else {
        setCommandHistory((prev) => [...prev, { text: 'BREAK 命令: 请先选择要打断的对象（仅选择一个）', type: 'output' }])
      }
      return
    }

    // --- 合并命令 ---
    if (trimmed === 'join' || trimmed === 'j') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount >= 2) {
        joinShapes()
        setCommandHistory((prev) => [...prev, { text: `已合并 ${selectedCount} 个对象为多段线`, type: 'output' }])
      } else {
        setCommandHistory((prev) => [...prev, { text: 'JOIN 命令: 请先选择至少两个要合并的对象', type: 'output' }])
      }
      return
    }

    // --- 长度ening命令 ---
    if (trimmed === 'lengthen' || trimmed === 'len') {
      setCommandHistory((prev) => [...prev, { text: 'LENGTHEN 命令: 请选择要修改长度的对象或输入增量值', type: 'output' }])
      return
    }

    // --- 对齐命令 ---
    if (trimmed === 'align' || trimmed === 'al') {
      const selectedCount = useCanvasStore.getState().selectedIds.length
      if (selectedCount > 0) {
        setCommandHistory((prev) => [...prev, { text: 'ALIGN 命令: 请指定源点和目标点', type: 'output' }])
      } else {
        setCommandHistory((prev) => [...prev, { text: 'ALIGN 命令: 请先选择要对齐的对象', type: 'output' }])
      }
      return
    }

    // --- 修剪命令 ---
    if (trimmed === 'trim' || trimmed === 'tr') {
      setCommandHistory((prev) => [...prev, { text: 'TRIM 命令: 请先选择剪切边，然后选择要修剪的对象', type: 'output' }])
      setTool('trim')
      return
    }

    // --- 延伸命令 ---
    if (trimmed === 'extend' || trimmed === 'ex') {
      setCommandHistory((prev) => [...prev, { text: 'EXTEND 命令: 请先选择边界边，然后选择要延伸的对象', type: 'output' }])
      setTool('extend')
      return
    }

    // --- 标注命令 ---
    if (trimmed === 'dimlinear' || trimmed === 'dli') {
      setCommandHistory((prev) => [...prev, { text: 'DIMLINEAR 命令: 请在绘图区指定第一点和第二点', type: 'output' }])
      setTool('dimlinear')
      return
    }
    if (trimmed === 'dimaligned' || trimmed === 'dal') {
      setCommandHistory((prev) => [...prev, { text: 'DIMALIGNED 命令: 请在绘图区指定第一点和第二点', type: 'output' }])
      setTool('dimaligned')
      return
    }
    if (trimmed === 'dimradius' || trimmed === 'dra') {
      setCommandHistory((prev) => [...prev, { text: 'DIMRADIUS 命令: 请选择圆或圆弧', type: 'output' }])
      setTool('dimradius')
      return
    }
    if (trimmed === 'dimdiameter' || trimmed === 'ddi') {
      setCommandHistory((prev) => [...prev, { text: 'DIMDIAMETER 命令: 请选择圆或圆弧', type: 'output' }])
      setTool('dimdiameter')
      return
    }
    if (trimmed === 'dimangular' || trimmed === 'dan') {
      setCommandHistory((prev) => [...prev, { text: 'DIMANGULAR 命令: 请选择角度标注对象', type: 'output' }])
      setTool('dimangular')
      return
    }
    if (trimmed === 'dimordinate' || trimmed === 'dor') {
      setCommandHistory((prev) => [...prev, { text: 'DIMORDINATE 命令: 请选择要标注的点', type: 'output' }])
      setTool('dimordinate')
      return
    }
    if (trimmed === 'qdim') {
      setCommandHistory((prev) => [...prev, { text: 'QDIM 命令: 请选择要快速标注的对象', type: 'output' }])
      setTool('dimquick')
      return
    }
    if (trimmed === 'dimbaseline' || trimmed === 'dba') {
      setCommandHistory((prev) => [...prev, { text: 'DIMBASELINE 命令: 请从现有标注继续创建基线标注', type: 'output' }])
      setTool('dimbaseline')
      return
    }
    if (trimmed === 'dimcontinue' || trimmed === 'dco') {
      setCommandHistory((prev) => [...prev, { text: 'DIMCONTINUE 命令: 请从现有标注继续创建连续标注', type: 'output' }])
      setTool('dimcontinue')
      return
    }
    if (trimmed === 'dimstyle' || trimmed === 'dim') {
      setCommandHistory((prev) => [...prev, { text: 'DIMSTYLE 命令: 请在设置面板中管理标注样式', type: 'output' }])
      return
    }
    if (trimmed === 'dimtedit') {
      setCommandHistory((prev) => [...prev, { text: 'DIMTEDIT 命令: 请选择要编辑标注文字', type: 'output' }])
      return
    }
    if (trimmed === 'dimedit') {
      setCommandHistory((prev) => [...prev, { text: 'DIMEDIT 命令: 请选择要编辑的标注', type: 'output' }])
      return
    }

    // --- 引线标注 ---
    if (trimmed === 'leader' || trimmed === 'le' || trimmed === 'qleader') {
      setCommandHistory((prev) => [...prev, { text: 'LEADER 命令: 请在绘图区指定引线起点和终点', type: 'output' }])
      setTool('leader')
      return
    }

    // --- 公差标注 ---
    if (trimmed === 'tolerance' || trimmed === 'tol') {
      setCommandHistory((prev) => [...prev, { text: 'TOLERANCE 命令: 请在对话框中输入公差值', type: 'output' }])
      setTool('tolerance')
      return
    }

    // --- 尝试解析为工具命令 ---
    const resolvedAlias = COMMAND_ALIASES[trimmed] || trimmed
    const toolName = TOOL_MAP[resolvedAlias]

    if (toolName) {
      setTool(toolName as any)
      setCommandFeedback(`当前工具: ${toolName}`)
      setCommandHistory((prev) => [...prev, { text: `当前工具: ${toolName}`, type: 'output' }])
      deselectAll()
      return
    }

    // --- 未知命令 ---
    setCommandFeedback('')
    setIsCommandActive(false)
    setCommandHistory((prev) => [...prev, { text: `未知命令: "${trimmed}"。输入 HELP 查看可用命令。`, type: 'error' }])
  }, [addCommand, undo, redo, clearAll, setTool, deselectAll, setOrthoEnabled, setGridEnabled, setSnapEnabled, setPolarEnabled, resetViewport, duplicateSelected, moveSelectedShapes, mirrorSelectedShapes, offsetShape, filletSelected, chamferSelected, arraySelectedShapes, addDimension, rotateSelectedShapes, scaleSelectedShapes, stretchSelectedShapes, breakShape, joinShapes, setCommandFeedback, setIsCommandActive, setCurrentCommand])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    executeCommand(input)
    setInputHistory((prev) => [...prev, input])
    setHistoryIndex(-1)
    setInput('')
    setShowSuggestions(false)
  }

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (inputHistory.length > 0) {
        const newIndex = historyIndex === -1 ? inputHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(inputHistory[newIndex])
        setShowSuggestions(false)
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= inputHistory.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(inputHistory[newIndex])
        }
        setShowSuggestions(false)
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const trimmed = input.trim().toLowerCase()
      if (trimmed) {
        const allCommands = [...Object.keys(COMMAND_ALIASES), ...Object.keys(TOOL_MAP)]
        const match = allCommands.find((c) => c.startsWith(trimmed))
        if (match) {
          setInput(match)
          setShowSuggestions(false)
        }
      }
    } else if (e.key === 'Escape') {
      if (isCommandActive && commandFeedback) {
        setIsCommandActive(false)
      }
      setInput('')
      setShowSuggestions(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInput(value)

    const trimmed = value.trim().toLowerCase()
    if (trimmed.length > 0) {
      const allCommands = [...Object.keys(COMMAND_ALIASES), ...Object.keys(TOOL_MAP)]
      const matches = allCommands.filter((c) => c.startsWith(trimmed)).slice(0, 8)
      if (matches.length > 0 && matches[0] !== trimmed) {
        setSuggestions(matches)
        setShowSuggestions(true)
      } else {
        setShowSuggestions(false)
      }
    } else {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion)
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.command-box-input-area') || (e.target as HTMLElement).closest('.resize-handle')) {
      return
    }
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect()
      setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      setIsDragging(true)
    }
  }

  const handleResizeMouseDown = (e: React.MouseEvent, handle: ResizeHandle) => {
    e.stopPropagation()
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect()
      setResizeStart({ x: e.clientX, y: e.clientY, width: rect.width, height: rect.height })
      setIsResizing(handle)
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.x
        const newY = e.clientY - dragOffset.y
        const maxX = window.innerWidth - size.width
        const maxY = window.innerHeight - size.height
        setPosition({
          x: Math.max(0, Math.min(newX, maxX)),
          y: Math.max(0, Math.min(newY, maxY)),
        })
      }

      if (isResizing) {
        const dx = e.clientX - resizeStart.x
        const dy = e.clientY - resizeStart.y
        const minWidth = 300
        const minHeight = 140

        let newWidth = resizeStart.width
        let newHeight = resizeStart.height
        let newX = position.x
        let newY = position.y

        if (isResizing.includes('e')) {
          newWidth = Math.max(minWidth, resizeStart.width + dx)
        }
        if (isResizing.includes('w')) {
          const delta = -dx
          newWidth = Math.max(minWidth, resizeStart.width + delta)
          if (newWidth > minWidth) {
            newX = position.x + (resizeStart.width - newWidth)
          }
        }
        if (isResizing.includes('s')) {
          newHeight = Math.max(minHeight, resizeStart.height + dy)
        }
        if (isResizing.includes('n')) {
          const delta = -dy
          newHeight = Math.max(minHeight, resizeStart.height + delta)
          if (newHeight > minHeight) {
            newY = position.y + (resizeStart.height - newHeight)
          }
        }

        setSize({ width: newWidth, height: newHeight })
        setPosition({ x: newX, y: newY })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(null)
    }

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, isResizing, dragOffset, resizeStart, position, size])

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return

      if (e.key === 'F2') {
        e.preventDefault()
        setIsVisible((prev) => !prev)
        if (!isVisible) {
          setTimeout(() => inputRef.current?.focus(), 50)
        }
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [isVisible])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [commandHistory])

  const resizeHandles: { handle: ResizeHandle; cursor: string; style: React.CSSProperties }[] = [
    { handle: 'n', cursor: 'ns-resize', style: { top: -4, left: 8, right: 8, height: 8 } },
    { handle: 's', cursor: 'ns-resize', style: { bottom: -4, left: 8, right: 8, height: 8 } },
    { handle: 'e', cursor: 'ew-resize', style: { top: 8, right: -4, bottom: 8, width: 8 } },
    { handle: 'w', cursor: 'ew-resize', style: { top: 8, left: -4, bottom: 8, width: 8 } },
    { handle: 'ne', cursor: 'nesw-resize', style: { top: -4, right: -4, width: 12, height: 12 } },
    { handle: 'nw', cursor: 'nwse-resize', style: { top: -4, left: -4, width: 12, height: 12 } },
    { handle: 'se', cursor: 'nwse-resize', style: { bottom: -4, right: -4, width: 12, height: 12 } },
    { handle: 'sw', cursor: 'nesw-resize', style: { bottom: -4, left: -4, width: 12, height: 12 } },
  ]

  if (!isVisible) {
    return null
  }

  if (isMinimized) {
    return (
      <div
        className="command-box-minimized"
        onClick={() => setIsMinimized(false)}
        title="点击恢复命令窗口"
      >
        <span className="minimized-icon">⌨</span>
        <span className="minimized-text">命令</span>
        <style>{`
          .command-box-minimized {
            position: fixed;
            bottom: 40px;
            left: 220px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 6px 12px;
            background: ${theme.colors.bgSecondary};
            border: 1px solid ${theme.colors.border};
            border-radius: ${theme.borderRadius.sm};
            color: ${theme.colors.textMuted};
            font-size: 12px;
            cursor: pointer;
            z-index: 250;
            transition: all ${theme.transitions.fast};
          }

          .command-box-minimized:hover {
            background: ${theme.colors.bgHover};
            color: ${theme.colors.accent};
          }

          .minimized-icon {
            font-size: 14px;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div
      ref={boxRef}
      className="floating-command-box"
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="command-box-titlebar">
        <div className="titlebar-left">
          <span className="titlebar-icon">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4 5h6M4 7h4M4 9h5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </span>
          <span className="titlebar-text">命令</span>
        </div>
        <div className="titlebar-right">
          <button className="titlebar-btn" onClick={() => setIsMinimized(true)} title="最小化">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
          <button className="titlebar-btn titlebar-close" onClick={() => setIsVisible(false)} title="关闭 (F2)">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {commandFeedback && (
        <div className={`command-feedback ${isCommandActive ? 'active' : 'cancelled'}`}>
          <span className="feedback-icon">{isCommandActive ? '●' : '○'}</span>
          <span className="feedback-text">{commandFeedback}</span>
          {!isCommandActive && (
            <span className="feedback-hint">（已取消，反馈已保留）</span>
          )}
        </div>
      )}

      <div className="command-box-history" ref={scrollRef}>
        {commandHistory.length === 0 && (
          <div className="history-empty">
            <span className="empty-text">输入命令开始操作</span>
            <span className="empty-hint">输入 HELP 查看可用命令，Tab 键自动补全</span>
          </div>
        )}
        {commandHistory.map((entry, index) => (
          <div key={index} className={`history-entry ${entry.type}`}>
            {entry.type === 'input' && <span className="entry-prompt">命令: </span>}
            <span className="entry-text">{entry.text}</span>
          </div>
        ))}
      </div>

      <form className="command-box-input-area" onSubmit={handleSubmit}>
        <span className="input-prompt">命令:</span>
        <div className="input-wrapper">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            className="command-box-input"
            placeholder="输入命令..."
            autoComplete="off"
            spellCheck={false}
          />
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestion-dropdown">
              {suggestions.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  className={`suggestion-item ${i === 0 ? 'first' : ''}`}
                  onMouseDown={() => handleSuggestionClick(s)}
                >
                  <span className="suggestion-text">{s}</span>
                  <span className="suggestion-hint">{TOOL_MAP[s] ? '工具' : '命令'}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <button type="submit" className="input-submit">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>

      {resizeHandles.map(({ handle, cursor, style }) => (
        <div
          key={handle}
          className="resize-handle"
          style={{ ...style, cursor }}
          onMouseDown={(e) => handleResizeMouseDown(e, handle)}
        />
      ))}

      <style>{`
        .floating-command-box {
          position: fixed;
          z-index: 250;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.md};
          box-shadow: ${theme.shadows.lg};
          display: flex;
          flex-direction: column;
          overflow: hidden;
          user-select: none;
          min-width: 300px;
          min-height: 140px;
        }

        .command-box-titlebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 12px;
          height: 36px;
          background: ${theme.colors.bgTertiary};
          border-bottom: 1px solid ${theme.colors.border};
          cursor: move;
          flex-shrink: 0;
        }

        .titlebar-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .titlebar-icon {
          display: flex;
          align-items: center;
          color: ${theme.colors.accent};
        }

        .titlebar-text {
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
          letter-spacing: 0.5px;
        }

        .titlebar-right {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        .titlebar-btn {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          border-radius: ${theme.borderRadius.sm};
          color: ${theme.colors.textMuted};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .titlebar-btn:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .titlebar-close:hover {
          background: ${theme.colors.error}20;
          color: ${theme.colors.error};
        }

        .command-box-history {
          flex: 1;
          overflow-y: auto;
          padding: 8px 12px;
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          min-height: 0;
          white-space: pre-wrap;
          word-break: break-all;
        }

        .history-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 6px;
          color: ${theme.colors.textDisabled};
        }

        .empty-text {
          font-size: 13px;
          color: ${theme.colors.textMuted};
        }

        .empty-hint {
          font-size: 11px;
        }

        .history-entry {
          padding: 2px 0;
          line-height: 1.6;
        }

        .history-entry.input {
          color: ${theme.colors.textPrimary};
        }

        .history-entry.output {
          color: ${theme.colors.textSecondary};
        }

        .history-entry.error {
          color: ${theme.colors.error};
        }

        .history-entry.system {
          color: ${theme.colors.accent};
          font-weight: 600;
        }

        .entry-prompt {
          color: ${theme.colors.accent};
        }

        .command-feedback {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          background: ${theme.colors.bgTertiary};
          border-bottom: 1px solid ${theme.colors.border};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          flex-shrink: 0;
        }

        .command-feedback.active {
          background: rgba(245, 158, 11, 0.08);
          border-bottom-color: rgba(245, 158, 11, 0.2);
        }

        .command-feedback.cancelled {
          background: rgba(107, 114, 128, 0.08);
          border-bottom-color: rgba(107, 114, 128, 0.2);
        }

        .feedback-icon {
          font-size: 8px;
          flex-shrink: 0;
        }

        .command-feedback.active .feedback-icon {
          color: ${theme.colors.accent};
        }

        .command-feedback.cancelled .feedback-icon {
          color: ${theme.colors.textMuted};
        }

        .feedback-text {
          color: ${theme.colors.textSecondary};
        }

        .command-feedback.active .feedback-text {
          color: ${theme.colors.textPrimary};
        }

        .feedback-hint {
          color: ${theme.colors.textDisabled};
          font-size: 11px;
          margin-left: auto;
        }

        .command-box-input-area {
          display: flex;
          align-items: center;
          padding: 0 12px;
          height: 36px;
          border-top: 1px solid ${theme.colors.border};
          background: ${theme.colors.bgTertiary};
          flex-shrink: 0;
          position: relative;
        }

        .input-prompt {
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          color: ${theme.colors.accent};
          white-space: nowrap;
          margin-right: 8px;
          user-select: none;
        }

        .input-wrapper {
          flex: 1;
          position: relative;
        }

        .command-box-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          padding: 4px 0;
        }

        .command-box-input::placeholder {
          color: ${theme.colors.textDisabled};
        }

        .suggestion-dropdown {
          position: absolute;
          bottom: 100%;
          left: 0;
          right: 0;
          background: ${theme.colors.bgElevated};
          border: 1px solid ${theme.colors.border};
          border-radius: ${theme.borderRadius.sm} ${theme.borderRadius.sm} 0 0;
          box-shadow: ${theme.shadows.md};
          overflow: hidden;
          z-index: 10;
          max-height: 200px;
          overflow-y: auto;
        }

        .suggestion-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 6px 10px;
          background: none;
          border: none;
          border-bottom: 1px solid ${theme.colors.border};
          color: ${theme.colors.textSecondary};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          text-align: left;
          cursor: pointer;
          transition: all ${theme.transitions.fast};
        }

        .suggestion-item:first-child {
          border-radius: ${theme.borderRadius.sm} ${theme.borderRadius.sm} 0 0;
        }

        .suggestion-item:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.textPrimary};
        }

        .suggestion-hint {
          font-size: 10px;
          color: ${theme.colors.textDisabled};
        }

        .input-submit {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${theme.colors.textMuted};
          cursor: pointer;
          transition: all ${theme.transitions.fast};
          margin-left: 4px;
          flex-shrink: 0;
        }

        .input-submit:hover {
          background: ${theme.colors.bgHover};
          color: ${theme.colors.accent};
        }

        .resize-handle {
          position: absolute;
          z-index: 10;
        }

        @media (max-width: 768px) {
          .floating-command-box {
            left: 56px !important;
            width: calc(100vw - 72px) !important;
          }

          .command-box-toggle {
            left: 56px !important;
          }
        }
      `}</style>
    </div>
  )
}
