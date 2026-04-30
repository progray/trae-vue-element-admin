import Vue from 'vue'
import { getTableConfig, saveTableConfig } from '@/api/tableConfig'

const state = {
  configs: {},
  currentTableKey: null
}

const mutations = {
  SET_TABLE_CONFIG: (state, { tableKey, config }) => {
    Vue.set(state.configs, tableKey, JSON.parse(JSON.stringify(config)))
  },
  SET_CURRENT_TABLE_KEY: (state, tableKey) => {
    state.currentTableKey = tableKey
  },
  UPDATE_COLUMN_VISIBILITY: (state, { tableKey, prop, visible }) => {
    if (state.configs[tableKey]) {
      const columns = [...state.configs[tableKey].columns]
      const columnIndex = columns.findIndex(c => c.prop === prop)
      if (columnIndex !== -1) {
        Vue.set(columns, columnIndex, {
          ...columns[columnIndex],
          visible
        })
        Vue.set(state.configs[tableKey], 'columns', columns)
      }
    }
  },
  UPDATE_COLUMNS_ORDER: (state, { tableKey, columns }) => {
    if (state.configs[tableKey]) {
      Vue.set(state.configs[tableKey], 'columns', JSON.parse(JSON.stringify(columns)))
    }
  },
  UPDATE_STYLE: (state, { tableKey, style }) => {
    if (state.configs[tableKey]) {
      const newStyle = {
        ...state.configs[tableKey].style,
        ...style
      }
      Vue.set(state.configs[tableKey], 'style', newStyle)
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
