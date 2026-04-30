import { getTableConfig, saveTableConfig } from '@/api/tableConfig'

const state = {
  configs: {},
  currentTableKey: null
}

const mutations = {
  SET_TABLE_CONFIG: (state, { tableKey, config }) => {
    state.configs[tableKey] = config
  },
  SET_CURRENT_TABLE_KEY: (state, tableKey) => {
    state.currentTableKey = tableKey
  },
  UPDATE_COLUMN_VISIBILITY: (state, { tableKey, prop, visible }) => {
    if (state.configs[tableKey]) {
      const column = state.configs[tableKey].columns.find(c => c.prop === prop)
      if (column) {
        column.visible = visible
      }
    }
  },
  UPDATE_COLUMNS_ORDER: (state, { tableKey, columns }) => {
    if (state.configs[tableKey]) {
      state.configs[tableKey].columns = columns
    }
  },
  UPDATE_STYLE: (state, { tableKey, style }) => {
    if (state.configs[tableKey]) {
      state.configs[tableKey].style = { ...state.configs[tableKey].style, ...style }
    }
  }
}

const actions = {
  fetchTableConfig({ commit, state }, tableKey) {
    return new Promise((resolve, reject) => {
      if (state.configs[tableKey]) {
        resolve(state.configs[tableKey])
        return
      }
      getTableConfig(tableKey).then(response => {
        const { data } = response
        commit('SET_TABLE_CONFIG', { tableKey, config: data })
        commit('SET_CURRENT_TABLE_KEY', tableKey)
        resolve(data)
      }).catch(error => {
        reject(error)
      })
    })
  },
  saveTableConfig({ state }, tableKey) {
    return new Promise((resolve, reject) => {
      const config = state.configs[tableKey]
      if (!config) {
        reject(new Error('No config found for table: ' + tableKey))
        return
      }
      saveTableConfig(config).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateColumnVisibility({ commit }, { tableKey, prop, visible }) {
    commit('UPDATE_COLUMN_VISIBILITY', { tableKey, prop, visible })
  },
  updateColumnsOrder({ commit }, { tableKey, columns }) {
    commit('UPDATE_COLUMNS_ORDER', { tableKey, columns })
  },
  updateStyle({ commit }, { tableKey, style }) {
    commit('UPDATE_STYLE', { tableKey, style })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
