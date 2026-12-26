import { createStore } from 'vuex'
import { localSave, localRead, getBreadCrumbList, getMenuByRouter } from '@/libs/util'
import routers from '@/router/routers'

import type { MenuItem, RouteMeta } from '@/types'

import { setSettings } from './module/settings'

export default createStore({
  state: {
    breadCrumbList: [] as MenuItem[],
    local: localRead('local'),
    cfg: {} as Record<string, unknown>,
    gestures: {} as Record<string, string>
  },

  getters: {
    breadCrumbList: state => state.breadCrumbList,
    local: state => state.local,
    menuList: _state => getMenuByRouter(routers, []),
    cfg: state => state.cfg,
    gestures: state => state.gestures
  },

  mutations: {
    setBreadCrumb (state, route: { matched?: Array<{ name?: string; meta?: RouteMeta }> }) {
      state.breadCrumbList = getBreadCrumbList(route)
    },
    setLocal (state, lang) {
      let normalizedLang = lang
      if (normalizedLang === 'zh') normalizedLang = 'zh-CN'
      if (normalizedLang === 'en') normalizedLang = 'en-US'
      if (!['zh-CN', 'zh-TW', 'en-US'].includes(normalizedLang)) {
        normalizedLang = 'zh-CN'
      }

      localSave('local', normalizedLang)
      state.local = normalizedLang
    },
    setSettings,
    updateConfig (state, payload: { key: string; value: unknown }) {
      if (state.cfg && typeof state.cfg === 'object') {
        state.cfg = { ...state.cfg, [payload.key]: payload.value }
      }
    }
  },

  actions: {
    setBreadCrumb ({ commit }, route: { matched?: Array<{ name?: string; meta?: RouteMeta }> }) {
      commit('setBreadCrumb', route)
    },
    setLocal ({ commit }, lang) {
      commit('setLocal', lang)
    },
    setSettings ({ commit }, settings: { cfg: Record<string, unknown>; gestures: Record<string, string> }) {
      commit('setSettings', settings)
    }
  }
})
