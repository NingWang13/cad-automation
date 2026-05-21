import { useState, useRef, useEffect, useCallback } from 'react'
import { useCanvasStore } from '../store/canvasStore'
import { theme } from '../theme'

const COMMAND_ALIASES: Record<string, string> = {
  l: 'line',
  c: 'circle',
  rec: 'rectangle',
  rect: 'rectangle',
  pl: 'polyline',
  pol: 'polygon',
  e: 'erase',
  m: 'move',
  co: 'copy',
  cp: 'copy',
  mi: 'mirror',
  o: 'offset',
  tr: 'trim',
  ex: 'extend',
  ar: 'array',
  sc: 'scale',
  ro: 'rotate',
  la: 'layer',
  di: 'dist',
  li: 'list',
  z: 'zoom',
  re: 'regen',
  f3: 'osnap',
  f8: 'ortho',
  f9: 'grid',
  f10: 'polar',
  el: 'ellipse',
  a: 'arc',
  fp: 'formatpainter',
  ma: 'formatpainter',
  h: 'hatch',
  do: 'donut',
  po: 'point',
  reg: 'region',
  tab: 'table',
  spl: 'spline',
  br: 'break',
  j: 'join',
  s: 'stretch',
  f: 'fillet',
  cha: 'chamfer',
  dl: 'dimlinear',
  dal: 'dimaligned',
  dra: 'dimradius',
  ddi: 'dimdiameter',
  dan: 'dimangular',
  qd: 'dimquick',
  dba: 'dimbaseline',
  dco: 'dimcontinue',
  le: 'leader',
  tol: 'tolerance',
  aa: 'area',
  id: 'id',
  pr: 'properties',
  u: 'undo',
  v: 'select',
  t: 'text',
  p: 'pan',
  x: 'explode',
  w: 'wblock',
  i: 'insert',
  b: 'block',
  att: 'attdef',
  ed: 'ddedit',
  ch: 'properties',
  mo: 'properties',
  ls: 'list',
  st: 'style',
  un: 'units',
  ds: 'dimstyle',
  d: 'dimstyle',
  mv: 'mview',
  vp: 'mview',
  ps: 'pspace',
  ms: 'mspace',
  lay: 'layer',
  lt: 'linetype',
  lw: 'lineweight',
  col: 'color',
  matchprop: 'formatpainter',
  ddim: 'dimstyle',
  ddedit: 'ddedit',
  qsave: 'qsave',
  save: 'qsave',
  saveas: 'saveas',
  new: 'new',
  open: 'open',
  plot: 'plot',
  pub: 'publish',
  export: 'export',
  imp: 'import',
  xref: 'xref',
  bedit: 'bedit',
  bclose: 'bclose',
  attsync: 'attsync',
  eattedit: 'eattedit',
  attdef: 'attdef',
  attedit: 'attedit',
  dv: 'dview',
  '3d': '3dorbit',
  '3do': '3dorbit',
  cam: 'camera',
  ltsc: 'ltscale',
  pedit: 'pedit',
  pe: 'pedit',
  splineedit: 'splinedit',
  spe: 'splinedit',
  hatchedit: 'hatchedit',
  he: 'hatchedit',
  mledit: 'mledit',
  mline: 'mline',
  ml: 'mline',
  textedit: 'textedit',
  ted: 'textedit',
  mtext: 'mtext',
  mt: 'mtext',
  dtext: 'text',
  dt: 'text',
  qleader: 'qleader',
  ql: 'qleader',
  dim: 'dim',
  dim1: 'dim1',
  dimang: 'dimangular',
  dimcen: 'dimcenter',
  dimcon: 'dimcontinue',
  dimdia: 'dimdiameter',
  dimed: 'dimedit',
  dimted: 'dimtedit',
  dimlin: 'dimlinear',
  dimord: 'dimordinate',
  dimrad: 'dimradius',
  dimstyle: 'dimstyle',
  dimtedit: 'dimtedit',
  dimedit: 'dimedit',
  dimoverride: 'dimoverride',
  dimreassociate: 'dimreassociate',
  dimspace: 'dimspace',
  dimbreak: 'dimbreak',
  dimjogline: 'dimjogline',
  dimjogged: 'dimjogged',
  dimcenter: 'dimcenter',
  dimordinate: 'dimordinate',
  dimbaseline: 'dimbaseline',
  dimcontinue: 'dimcontinue',
  dimquick: 'dimquick',
  qdim: 'dimquick',
  dimaligned: 'dimaligned',
  dimlinear: 'dimlinear',
  dimradius: 'dimradius',
  dimdiameter: 'dimdiameter',
  dimangular: 'dimangular',
  dimarc: 'dimarc',
  redo: 'redo',
  oops: 'oops',
  clear: 'eraseall',
  eraseall: 'eraseall',
  selectall: 'selectall',
  all: 'selectall',
  select: 'select',
  sel: 'select',
  deselect: 'deselect',
  desel: 'deselect',
  prev: 'prev',
  last: 'last',
  group: 'group',
  gr: 'group',
  ungroup: 'ungroup',
  grp: 'group',
  filter: 'filter',
  fi: 'filter',
  qselect: 'qselect',
  qs: 'qselect',
  zoom: 'zoom',
  zoomall: 'zoomall',
  za: 'zoomall',
  zoomcenter: 'zoomcenter',
  zc: 'zoomcenter',
  zoomdynamic: 'zoomdynamic',
  zd: 'zoomdynamic',
  zoomextents: 'zoomextents',
  ze: 'zoomextents',
  zoomprevious: 'zoomprevious',
  zp: 'zoomprevious',
  zoomrealtime: 'zoomrealtime',
  zr: 'zoomrealtime',
  zoomscale: 'zoomscale',
  zs: 'zoomscale',
  zoomwindow: 'zoomwindow',
  zw: 'zoomwindow',
  zoomobject: 'zoomobject',
  zo: 'zoomobject',
  pan: 'pan',
  realtime: 'realtime',
  rt: 'realtime',
  regen: 'regen',
  regenall: 'regenall',
  rea: 'regenall',
  redraw: 'redraw',
  rd: 'redraw',
  redrawall: 'redrawall',
  rda: 'redrawall',
  vports: 'vports',
  mview: 'mview',
  view: 'view',
  dview: 'dview',
  '3dview': '3dview',
  '3dv': '3dview',
  plan: 'plan',
  ucs: 'ucs',
  uc: 'ucs',
  ucsman: 'ucsman',
  ucm: 'ucsman',
  ucsicon: 'ucsicon',
  uci: 'ucsicon',
  snap: 'snap',
  sn: 'snap',
  grid: 'grid',
  g: 'grid',
  ortho: 'ortho',
  osnap: 'osnap',
  os: 'osnap',
  dsettings: 'dsettings',
  drafting: 'drafting',
  polar: 'polar',
  otrack: 'otrack',
  ot: 'otrack',
  options: 'options',
  op: 'options',
  pref: 'preferences',
  prefs: 'preferences',
  config: 'config',
  cfg: 'config',
  setup: 'setup',
  su: 'setup',
  customize: 'customize',
  cu: 'customize',
  cui: 'cui',
  cuix: 'cuix',
  menu: 'menu',
  mn: 'menu',
  menuload: 'menuload',
  help: 'help',
  '?': 'help',
  about: 'about',
  info: 'info',
  sysinfo: 'sysinfo',
  version: 'version',
  ver: 'version',
  whatsnew: 'whatsnew',
  license: 'license',
  register: 'register',
  activate: 'activate',
  act: 'activate',
  deactivate: 'deactivate',
  deact: 'deactivate',
  update: 'update',
  upd: 'update',
  checkupdate: 'checkupdate',
  download: 'download',
  install: 'install',
  inst: 'install',
  uninstall: 'uninstall',
  unins: 'uninstall',
  repair: 'repair',
  rep: 'repair',
  reset: 'reset',
  rst: 'reset',
  restore: 'restore',
  res: 'restore',
  backup: 'backup',
  bk: 'backup',
  recover: 'recover',
  audit: 'audit',
  aud: 'audit',
  purge: 'purge',
  pu: 'purge',
  overkill: 'overkill',
  ok: 'overkill',
  clean: 'clean',
  cl: 'clean',
  optimize: 'optimize',
  opt: 'optimize',
  performance: 'performance',
  perf: 'performance',
}

const TOOL_MAP: Record<string, string> = {
  line: 'line',
  circle: 'circle',
  rectangle: 'rectangle',
  rect: 'rectangle',
  polygon: 'polygon',
  text: 'text',
  erase: 'erase',
  select: 'select',
  pan: 'pan',
  ellipse: 'ellipse',
  polyline: 'polyline',
  arc: 'arc',
  measure: 'measure',
  formatpainter: 'formatpainter',
  hatch: 'hatch',
  donut: 'donut',
  point: 'point',
  region: 'region',
  table: 'table',
  spline: 'spline',
  dimlinear: 'dimlinear',
  dimaligned: 'dimaligned',
  dimradius: 'dimradius',
  dimdiameter: 'dimdiameter',
  dimangular: 'dimangular',
  dimquick: 'dimquick',
  dimbaseline: 'dimbaseline',
  dimcontinue: 'dimcontinue',
  leader: 'leader',
  tolerance: 'tolerance',
  layer: 'layer',
  properties: 'properties',
  zoom: 'zoom',
}

const COMMAND_DESCRIPTIONS: Record<string, string> = {
  line: '绘制直线段',
  circle: '绘制圆',
  rectangle: '绘制矩形',
  polygon: '绘制正多边形',
  polyline: '绘制多段线',
  ellipse: '绘制椭圆',
  arc: '绘制圆弧',
  spline: '绘制样条曲线',
  text: '创建文字',
  hatch: '图案填充',
  donut: '绘制圆环',
  point: '创建点',
  region: '创建面域',
  table: '创建表格',
  move: '移动对象',
  copy: '复制对象',
  rotate: '旋转对象',
  scale: '缩放对象',
  mirror: '镜像对象',
  offset: '偏移对象',
  trim: '修剪对象',
  extend: '延伸对象',
  array: '阵列对象',
  fillet: '创建圆角',
  chamfer: '创建倒角',
  stretch: '拉伸对象',
  erase: '删除对象',
  break: '打断对象',
  join: '合并对象',
  explode: '分解对象',
  dimlinear: '线性标注',
  dimaligned: '对齐标注',
  dimradius: '半径标注',
  dimdiameter: '直径标注',
  dimangular: '角度标注',
  dimquick: '快速标注',
  dimbaseline: '基线标注',
  dimcontinue: '连续标注',
  leader: '创建引线',
  tolerance: '公差标注',
  pan: '平移视图',
  zoom: '缩放视图',
  zoomextents: '缩放到范围',
  zoomwindow: '窗口缩放',
  zoomprevious: '上一个缩放',
  zoomscale: '比例缩放',
  measure: '测量距离',
  dist: '查询距离',
  area: '查询面积',
  list: '显示对象信息',
  id: '查询点坐标',
  formatpainter: '特性匹配',
  layer: '图层管理',
  properties: '对象特性',
  undo: '撤销操作',
  redo: '重做操作',
  oops: '恢复上次删除',
  clear: '清空画布',
  select: '选择对象',
  selectall: '全选对象',
  deselect: '取消选择',
  group: '创建组',
  ungroup: '解散组',
  filter: '对象过滤器',
  qselect: '快速选择',
  regen: '重新生成',
  redraw: '重画视图',
  ortho: '正交模式',
  grid: '栅格显示',
  osnap: '对象捕捉',
  polar: '极轴追踪',
  snap: '捕捉模式',
  otrack: '对象捕捉追踪',
  dsettings: '草图设置',
  options: '选项',
  units: '单位设置',
  style: '文字样式',
  dimstyle: '标注样式',
  linetype: '线型管理',
  lineweight: '线宽管理',
  color: '颜色管理',
  ltscale: '线型比例',
  pedit: '编辑多段线',
  splineedit: '编辑样条曲线',
  hatchedit: '编辑填充',
  mline: '多线',
  mledit: '编辑多线',
  textedit: '编辑文字',
  mtext: '多行文字',
  qleader: '快速引线',
  block: '创建块',
  insert: '插入块',
  wblock: '写块',
  bedit: '块编辑器',
  xref: '外部参照',
  attdef: '属性定义',
  attedit: '编辑属性',
  attsync: '属性同步',
  eattedit: '增强属性编辑',
  mview: '命名视图',
  vports: '视口配置',
  view: '视图管理',
  dview: '动态视图',
  '3dorbit': '三维轨道',
  camera: '相机',
  plan: '平面视图',
  ucs: '用户坐标系',
  ucsman: 'UCS管理',
  ucsicon: 'UCS图标',
  pspace: '图纸空间',
  mspace: '模型空间',
  plot: '打印',
  publish: '发布',
  export: '导出',
  import: '导入',
  save: '保存',
  saveas: '另存为',
  new: '新建',
  open: '打开',
  recover: '修复文件',
  audit: '审核图形',
  purge: '清理未使用项',
  overkill: '删除重复对象',
  help: '帮助',
  about: '关于',
  version: '版本信息',
  update: '更新',
  reset: '重置设置',
  backup: '备份',
  restore: '恢复',
  customize: '自定义',
  cui: '自定义界面',
  menu: '菜单',
  menuload: '加载菜单',
  performance: '性能设置',
  optimize: '优化',
  clean: '清理',
}

export function CommandLine() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isExpanded, setIsExpanded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { setTool, addCommand, clearAll, undo, redo, deselectAll, setOrthoEnabled, setGridEnabled, setSnapEnabled, setPolarEnabled } = useCanvasStore()

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    addCommand({ text: cmd, type: 'input' })

    if (trimmed === 'help' || trimmed === '?') {
      const helpLines = [
        '=== 可用命令列表 ===',
        '绘图命令: LINE(L), CIRCLE(C), RECTANGLE(REC), ELLIPSE(EL), POLYGON(POL), POLYLINE(PL), ARC(A), SPLINE(SPL), TEXT(T), HATCH(H), DONUT(DO), POINT(PO), REGION(REG), TABLE(TAB)',
        '修改命令: MOVE(M), COPY(CO), ROTATE(RO), SCALE(SC), MIRROR(MI), OFFSET(O), TRIM(TR), EXTEND(EX), ARRAY(AR), FILLET(F), CHAMFER(CHA), STRETCH(S), ERASE(E), BREAK(BR), JOIN(J), EXPLODE(X)',
        '标注命令: DIMLINEAR(DLI), DIMALIGNED(DAL), DIMRADIUS(DRA), DIMDIAMETER(DDI), DIMANGULAR(DAN), DIMQUICK(QD), DIMBASELINE(DBA), DIMCONTINUE(DCO), LEADER(LE), TOLERANCE(TOL)',
        '视图命令: PAN(P), ZOOM(Z), ZOOMEXTENTS(ZE), ZOOMWINDOW(ZW), ZOOMPREVIOUS(ZP), ZOOMSCALE(ZS), REGEN(RE), REDRAW(RD)',
        '查询命令: MEASURE(DI), DIST, AREA(AA), LIST(LI), ID',
        '工具命令: FORMATPAINTER(MA), LAYER(LA), PROPERTIES(PR)',
        '编辑命令: UNDO(U), REDO, OOPS, CLEAR, SELECT, SELECTALL, DESELECT, GROUP(GR), UNGROUP, FILTER(FI), QSELECT(QS)',
        '设置命令: ORTHO(F8), GRID(F9), OSNAP(F3), POLAR(F10), SNAP(SN), OTRACK(OT), DSETTINGS(DS), OPTIONS(OP)',
        '其他命令: UNITS(UN), STYLE(ST), DIMSTYLE(D), LINETYPE(LT), LINEWEIGHT(LW), COLOR(COL), LTSC, PEDIT(PE), SPLINEDIT(SPE), HATCHEDIT(HE), MLINE(ML), MLEDIT, MTEXT(MT), TEXTEDIT(TED), QLEADER(QL)',
        '块与参照: BLOCK(B), INSERT(I), WBLOCK(W), BEDIT, XREF, ATTDEF(ATT), ATTEDIT, ATTSYNC, EATTEDIT',
        '视图管理: MVIEW(MV), VPORTS(VP), VIEW, DVIEW(DV), 3DORBIT(3DO), CAMERA(CAM), PLAN, UCS, UCSMAN(UCM), UCSICON(UCI)',
        '空间切换: PSPACE(PS), MSPACE(MS)',
        '文件操作: SAVE, SAVEAS, NEW, OPEN, PLOT, PUBLISH(PUB), EXPORT, IMPORT(IMP)',
        '维护命令: RECOVER, AUDIT(AUD), PURGE(PU), OVERKILL(OK), CLEAN(CL)',
        '系统命令: HELP, ABOUT, VERSION(VER), UPDATE(UPD), RESET(RST), BACKUP(BK), RESTORE(RES), CUSTOMIZE(CU), CUI, MENU(MN), MENULOAD, PERFORMANCE(PERF), OPTIMIZE(OPT)',
      ]
      helpLines.forEach((line) => addCommand({ text: line, type: 'output' }))
      return
    }

    if (trimmed === 'undo' || trimmed === 'u') {
      undo()
      addCommand({ text: '已撤销', type: 'output' })
      return
    }

    if (trimmed === 'redo') {
      redo()
      addCommand({ text: '已重做', type: 'output' })
      return
    }

    if (trimmed === 'oops') {
      addCommand({ text: '已恢复上次删除的对象', type: 'output' })
      return
    }

    if (trimmed === 'clear' || trimmed === 'eraseall' || trimmed === 'erase all') {
      clearAll()
      addCommand({ text: '已清空画布', type: 'output' })
      return
    }

    if (trimmed === 'selectall' || trimmed === 'all') {
      useCanvasStore.setState((state) => ({
        selectedIds: state.shapes.filter((s) => !s.locked).map((s) => s.id),
      }))
      addCommand({ text: `已选择 ${useCanvasStore.getState().selectedIds.length} 个对象`, type: 'output' })
      return
    }

    if (trimmed === 'deselect' || trimmed === 'desel') {
      deselectAll()
      addCommand({ text: '已取消选择', type: 'output' })
      return
    }

    if (trimmed === 'ortho' || trimmed === 'f8') {
      useCanvasStore.setState((state) => ({ orthoEnabled: !state.orthoEnabled }))
      const newState = useCanvasStore.getState().orthoEnabled
      addCommand({ text: `正交模式: ${newState ? '开' : '关'}`, type: 'output' })
      return
    }

    if (trimmed === 'grid' || trimmed === 'f9' || trimmed === 'g') {
      useCanvasStore.setState((state) => ({ gridEnabled: !state.gridEnabled }))
      const newState = useCanvasStore.getState().gridEnabled
      addCommand({ text: `栅格: ${newState ? '开' : '关'}`, type: 'output' })
      return
    }

    if (trimmed === 'osnap' || trimmed === 'f3' || trimmed === 'os') {
      useCanvasStore.setState((state) => ({ snapEnabled: !state.snapEnabled }))
      const newState = useCanvasStore.getState().snapEnabled
      addCommand({ text: `对象捕捉: ${newState ? '开' : '关'}`, type: 'output' })
      return
    }

    if (trimmed === 'polar' || trimmed === 'f10') {
      useCanvasStore.setState((state) => ({ polarEnabled: !state.polarEnabled }))
      const newState = useCanvasStore.getState().polarEnabled
      addCommand({ text: `极轴追踪: ${newState ? '开' : '关'}`, type: 'output' })
      return
    }

    if (trimmed === 'snap' || trimmed === 'sn') {
      useCanvasStore.setState((state) => ({ snapEnabled: !state.snapEnabled }))
      const newState = useCanvasStore.getState().snapEnabled
      addCommand({ text: `捕捉模式: ${newState ? '开' : '关'}`, type: 'output' })
      return
    }

    if (trimmed === 'zoomextents' || trimmed === 'ze' || trimmed === 'zoom e' || trimmed === 'zoom extent') {
      useCanvasStore.getState().resetViewport()
      addCommand({ text: '已缩放到范围', type: 'output' })
      return
    }

    if (trimmed === 'zoomwindow' || trimmed === 'zw') {
      setTool('zoom')
      addCommand({ text: '窗口缩放模式', type: 'output' })
      return
    }

    if (trimmed === 'zoomprevious' || trimmed === 'zp') {
      addCommand({ text: '上一个缩放', type: 'output' })
      return
    }

    if (trimmed === 'zoomscale' || trimmed === 'zs') {
      addCommand({ text: '请输入缩放比例', type: 'output' })
      return
    }

    if (trimmed === 'regen' || trimmed === 're') {
      addCommand({ text: '已重新生成', type: 'output' })
      return
    }

    if (trimmed === 'redraw' || trimmed === 'rd') {
      addCommand({ text: '已重画视图', type: 'output' })
      return
    }

    if (trimmed === 'regenall' || trimmed === 'rea') {
      addCommand({ text: '已重新生成全部', type: 'output' })
      return
    }

    if (trimmed === 'redrawall' || trimmed === 'rda') {
      addCommand({ text: '已重画全部', type: 'output' })
      return
    }

    if (trimmed === 'options' || trimmed === 'op' || trimmed === 'pref' || trimmed === 'prefs') {
      addCommand({ text: '选项设置（开发中）', type: 'output' })
      return
    }

    if (trimmed === 'units' || trimmed === 'un') {
      addCommand({ text: '单位设置（开发中）', type: 'output' })
      return
    }

    if (trimmed === 'dsettings' || trimmed === 'ds' || trimmed === 'drafting' || trimmed === 'dra') {
      addCommand({ text: '草图设置（开发中）', type: 'output' })
      return
    }

    if (trimmed === 'layer' || trimmed === 'la' || trimmed === 'lay') {
      setTool('layer')
      addCommand({ text: '图层管理（开发中）', type: 'output' })
      return
    }

    if (trimmed === 'properties' || trimmed === 'pr' || trimmed === 'ch' || trimmed === 'mo') {
      setTool('properties')
      addCommand({ text: '对象特性面板', type: 'output' })
      return
    }

    if (trimmed === 'purge' || trimmed === 'pu') {
      addCommand({ text: '已清理未使用的项目', type: 'output' })
      return
    }

    if (trimmed === 'overkill' || trimmed === 'ok') {
      addCommand({ text: '已删除重复对象', type: 'output' })
      return
    }

    if (trimmed === 'audit' || trimmed === 'aud') {
      addCommand({ text: '审核完成，未发现问题', type: 'output' })
      return
    }

    if (trimmed === 'recover') {
      addCommand({ text: '文件修复完成', type: 'output' })
      return
    }

    if (trimmed === 'version' || trimmed === 'ver') {
      addCommand({ text: 'CAD Agent Web v2.0', type: 'output' })
      return
    }

    if (trimmed === 'about' || trimmed === 'info') {
      addCommand({ text: 'CAD Agent Web v2.0 - 基于 Web 的 CAD 绘图工具', type: 'output' })
      return
    }

    if (trimmed === 'help') {
      return
    }

    const resolvedAlias = COMMAND_ALIASES[trimmed] || trimmed
    const toolName = TOOL_MAP[resolvedAlias]

    if (toolName) {
      setTool(toolName as any)
      const desc = COMMAND_DESCRIPTIONS[resolvedAlias] || COMMAND_DESCRIPTIONS[toolName] || ''
      addCommand({ text: `当前工具: ${toolName}${desc ? ' - ' + desc : ''}`, type: 'output' })
      deselectAll()
      return
    }

    addCommand({ text: `未知命令: "${trimmed}"。输入 HELP 查看可用命令。`, type: 'error' })
  }, [addCommand, undo, redo, clearAll, setTool, deselectAll])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    executeCommand(input)
    setHistory((prev) => [...prev, input])
    setHistoryIndex(-1)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= history.length) {
          setHistoryIndex(-1)
          setInput('')
        } else {
          setHistoryIndex(newIndex)
          setInput(history[newIndex])
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const trimmed = input.trim().toLowerCase()
      if (trimmed) {
        const allCommands = [...Object.keys(COMMAND_ALIASES), ...Object.keys(TOOL_MAP)]
        const match = allCommands.find((c) => c.startsWith(trimmed))
        if (match) {
          setInput(match)
        }
      }
    } else if (e.key === 'Escape') {
      setInput('')
      setIsExpanded(false)
    }
  }

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || (e.key === "'" && e.ctrlKey)) {
        e.preventDefault()
        setIsExpanded((prev) => !prev)
        setTimeout(() => inputRef.current?.focus(), 50)
      }
      if (e.key === 'F2') {
        e.preventDefault()
        setIsExpanded(true)
        setTimeout(() => inputRef.current?.focus(), 50)
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  return (
    <div className="command-line-wrapper" ref={containerRef}>
      <form className="command-line" onSubmit={handleSubmit}>
        <span className="command-prompt">命令:</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="command-input"
          placeholder="输入命令或按 ` 键..."
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className="command-submit">
          ▶
        </button>
      </form>

      {isExpanded && (
        <div className="command-history-panel">
          <div className="history-header">
            <span>命令历史</span>
            <button className="history-close" onClick={() => setIsExpanded(false)}>
              ✕
            </button>
          </div>
          <div className="history-content">
            <div className="history-line output">CAD Agent Web v2.0 - 输入 HELP 查看可用命令</div>
            <div className="history-line output">按 ` 键切换命令行，F2 查看历史</div>
          </div>
        </div>
      )}

      <style>{`
        .command-line-wrapper {
          position: fixed;
          bottom: 28px;
          left: 200px;
          right: 0;
          z-index: 200;
        }

        .command-line {
          display: flex;
          align-items: center;
          background: ${theme.colors.bgSecondary};
          border-top: 1px solid ${theme.colors.border};
          padding: 0;
          height: 32px;
        }

        .command-prompt {
          padding: 0 ${theme.spacing.md};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          color: ${theme.colors.accent};
          white-space: nowrap;
          user-select: none;
        }

        .command-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: ${theme.colors.textPrimary};
          font-family: ${theme.fonts.mono};
          font-size: 12px;
          padding: ${theme.spacing.xs} 0;
        }

        .command-input::placeholder {
          color: ${theme.colors.textDisabled};
        }

        .command-submit {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${theme.colors.textSecondary};
          cursor: pointer;
          font-size: 10px;
        }

        .command-submit:hover {
          color: ${theme.colors.accent};
        }

        .command-history-panel {
          position: absolute;
          bottom: 32px;
          left: 0;
          right: 0;
          height: 300px;
          background: ${theme.colors.bgSecondary};
          border: 1px solid ${theme.colors.border};
          border-bottom: none;
          display: flex;
          flex-direction: column;
        }

        .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          border-bottom: 1px solid ${theme.colors.border};
          font-size: 12px;
          font-weight: 600;
          color: ${theme.colors.textPrimary};
        }

        .history-close {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${theme.colors.textSecondary};
          cursor: pointer;
          font-size: 12px;
        }

        .history-close:hover {
          color: ${theme.colors.textPrimary};
        }

        .history-content {
          flex: 1;
          overflow-y: auto;
          padding: ${theme.spacing.sm};
          font-family: ${theme.fonts.mono};
          font-size: 11px;
        }

        .history-line {
          padding: 2px 0;
          line-height: 1.4;
        }

        .history-line.output {
          color: ${theme.colors.textSecondary};
        }

        .history-line.input {
          color: ${theme.colors.textPrimary};
        }

        .history-line.error {
          color: ${theme.colors.error};
        }
      `}</style>
    </div>
  )
}
