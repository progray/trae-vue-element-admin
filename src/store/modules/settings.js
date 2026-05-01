import variables from '@/styles/element-variables.scss'
import defaultSettings from '@/settings'
import { getUserSettings, saveUserSettings } from '@/api/userSettings'

const {
  showSettings, tagsView, fixedHeader, sidebarLogo, supportPinyinSearch,
  layoutMode, sidebarPosition, uiDensity, borderRadius, showBreadcrumb,
  baseButtonPadding, baseTableRowHeight, baseInputPadding, baseBorderRadius
} = defaultSettings

const state = {
  theme: variables.theme,
  showSettings,
  tagsView,
  fixedHeader,
  sidebarLogo: sidebarLogo,
  supportPinyinSearch,
  layoutMode,
  sidebarPosition,
  uiDensity,
  borderRadius,
  showBreadcrumb,
  buttonPadding: baseButtonPadding,
  tableRowHeight: baseTableRowHeight,
  inputPadding: baseInputPadding,
  cardBorderRadius: baseBorderRadius,
  settingsLoaded: false
}

const mutations = {
  CHANGE_SETTING: (state, { key, value }) => {
    // eslint-disable-next-line no-prototype-builtins
    if (state.hasOwnProperty(key)) {
      state[key] = value
    }
  },
  SET_ALL_SETTINGS: (state, settings) => {
    Object.keys(settings).forEach(key => {
      // eslint-disable-next-line no-prototype-builtins
      if (state.hasOwnProperty(key)) {
        state[key] = settings[key]
      }
    })
    state.settingsLoaded = true
  },
  SET_SETTINGS_LOADED: (state, loaded) => {
    state.settingsLoaded = loaded
  }
}

const actions = {
  changeSetting({ commit, state, rootState }, data) {
    commit('CHANGE_SETTING', data)
    const token = rootState.user.token
    if (token) {
      saveUserSettings(token, {
        theme: state.theme,
        tagsView: state.tagsView,
        fixedHeader: state.fixedHeader,
        sidebarLogo: state.sidebarLogo,
        supportPinyinSearch: state.supportPinyinSearch,
        layoutMode: state.layoutMode,
        sidebarPosition: state.sidebarPosition,
        uiDensity: state.uiDensity,
        borderRadius: state.borderRadius,
        showBreadcrumb: state.showBreadcrumb,
        buttonPadding: state.buttonPadding,
        tableRowHeight: state.tableRowHeight,
        inputPadding: state.inputPadding,
        cardBorderRadius: state.cardBorderRadius
      })
    }
  },
  async loadUserSettings({ commit, rootState }) {
    const token = rootState.user.token
    if (token) {
      try {
        const response = await getUserSettings(token)
        if (response.code === 20000 && response.data) {
          commit('SET_ALL_SETTINGS', response.data)
        } else {
          commit('SET_SETTINGS_LOADED', true)
        }
      } catch (error) {
        commit('SET_SETTINGS_LOADED', true)
      }
    } else {
      commit('SET_SETTINGS_LOADED', true)
    }
  },
  resetSettings({ commit }) {
    commit('SET_ALL_SETTINGS', {
      theme: variables.theme,
      showSettings,
      tagsView,
      fixedHeader,
      sidebarLogo,
      supportPinyinSearch,
      layoutMode,
      sidebarPosition,
      uiDensity,
      borderRadius,
      showBreadcrumb,
      buttonPadding: baseButtonPadding,
      tableRowHeight: baseTableRowHeight,
      inputPadding: baseInputPadding,
      cardBorderRadius: baseBorderRadius
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
