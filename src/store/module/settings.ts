import type { Module } from 'vuex'

interface State {
  cfg: Record<string, unknown>
  gestures: Record<string, string>
}

const gestureDefaults = {
  Open: false,
  StartDistance: 10,
  Timeout: 1000,
  RestoreEvent: false,
  AddMode: false,
  RandColor: false,
  FailColor: '#CAD0D3',
  DrawColor: '#E47542',
  DrawResult: true,
  DrawTrace: true,
  TraceWidth: 3,
  FontSize: 26,
  Offset: 150,
  TraceArrow: true,
  Sensitive: 50,
  WheelSwitch: false
}

const keycastDefaults = {
  IgnoreSingle: false,
  Open: false,
  Fade: 5,
  FontSize: 24,
  Space: 10,
  Y: 84,
  X: 40,
  TextColor: '#FFFFFF',
  TextShadowColor: '#141414',
  BackgroundColor: '#353535'
}

const section = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}

export function normalizeConfig(input: Record<string, unknown>): Record<string, unknown> {
  const cfg = { ...input }
  if (cfg.OcrService === undefined) cfg.OcrService = 0
  cfg.MouseGesture = { ...gestureDefaults, ...section(input.MouseGesture) }
  cfg.Keycast = { ...keycastDefaults, ...section(input.Keycast) }
  const clipboard = section(input.ClipboardManager)
  cfg.ClipboardManager = { Open: false, ...clipboard, Menu: clipboard.Menu ?? [] }

  const edges = section(input.WheelEdge)
  cfg.WheelEdge = {
    Open: false, ...edges,
    Left: edges.Left ?? {}, Right: edges.Right ?? {},
    Top: edges.Top ?? {}, Bottom: edges.Bottom ?? {}
  }
  const corners = section(input.HotCorner)
  cfg.HotCorner = input.HotCorner ? {
    Open: false, ...corners,
    TopLeft: corners.TopLeft ?? {}, TopRight: corners.TopRight ?? {},
    BottomLeft: corners.BottomLeft ?? {}, BottomRight: corners.BottomRight ?? {}
  } : {
    Open: false,
    TopLeft: { Actions: [['SendKeys', 'Win+Tab']], Name: '切换桌面', Valid: true },
    TopRight: { Actions: [['SendKeys', 'Alt+F4']], Name: '关闭程序', Valid: false },
    BottomLeft: { Actions: [['SendKeys', 'Win']], Name: '开始菜单', Valid: true },
    BottomRight: { Actions: [['SendKeys', 'Win+D']], Name: '显示桌面', Valid: true }
  }
  return cfg
}

export function setSettings(state: State, settings: State) {
  state.cfg = normalizeConfig(settings.cfg)
  const { placeholder = '' } = settings.gestures
  state.gestures = { WheelSwitchUp: placeholder, WheelSwitchDown: placeholder, ...settings.gestures }
}

export default {
  state: {
    cfg: {
    },
    gestures: {
    }
  },
  getters: {
    cfg: state => state.cfg,
    gestures: state => state.gestures
  },
  mutations: {
    setSettings,
    updateConfig (state, payload: { key: string; value: unknown }) {
      if (state.cfg && typeof state.cfg === 'object') {
        state.cfg[payload.key] = payload.value
      }
    }
  }
} satisfies Module<State, unknown>
