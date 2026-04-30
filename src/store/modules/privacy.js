const state = {
  fieldPolicy: {},
  sensitiveFields: [],
  globalBlurEnabled: false,
  maskedFieldsCount: 0,
  temporaryVisibleCells: {},
  loadingCells: {},
  cellTimers: {}
}

const mutations = {
  SET_FIELD_POLICY: (state, policy) => {
    state.fieldPolicy = policy
  },
  SET_SENSITIVE_FIELDS: (state, fields) => {
    state.sensitiveFields = fields
  },
  SET_GLOBAL_BLUR: (state, enabled) => {
    state.globalBlurEnabled = enabled
  },
  SET_MASKED_FIELDS_COUNT: (state, count) => {
    state.maskedFieldsCount = count
  },
  INCREMENT_MASKED_COUNT: (state) => {
    state.maskedFieldsCount++
  },
  RESET_MASKED_COUNT: (state) => {
    state.maskedFieldsCount = 0
  },
  SET_TEMPORARY_VISIBLE: (state, { cellId, value }) => {
    state.temporaryVisibleCells = {
      ...state.temporaryVisibleCells,
      [cellId]: value
    }
  },
  REMOVE_TEMPORARY_VISIBLE: (state, cellId) => {
    const newVisibleCells = { ...state.temporaryVisibleCells }
    delete newVisibleCells[cellId]
    state.temporaryVisibleCells = newVisibleCells
  },
  SET_LOADING: (state, { cellId, loading }) => {
    state.loadingCells = {
      ...state.loadingCells,
      [cellId]: loading
    }
  },
  REMOVE_LOADING: (state, cellId) => {
    const newLoadingCells = { ...state.loadingCells }
    delete newLoadingCells[cellId]
    state.loadingCells = newLoadingCells
  },
  SET_CELL_TIMER: (state, { cellId, timerId }) => {
    state.cellTimers = {
      ...state.cellTimers,
      [cellId]: timerId
    }
  },
  REMOVE_CELL_TIMER: (state, cellId) => {
    const newTimers = { ...state.cellTimers }
    delete newTimers[cellId]
    state.cellTimers = newTimers
  }
}

const actions = {
  updateFieldPolicy({ commit }, { policy, sensitiveFields }) {
    commit('SET_FIELD_POLICY', policy)
    commit('SET_SENSITIVE_FIELDS', sensitiveFields || Object.keys(policy))
  },
  toggleGlobalBlur({ commit, state }) {
    commit('SET_GLOBAL_BLUR', !state.globalBlurEnabled)
  },
  setGlobalBlur({ commit }, enabled) {
    commit('SET_GLOBAL_BLUR', enabled)
  },
  updateMaskedCount({ commit }, count) {
    commit('SET_MASKED_FIELDS_COUNT', count)
  },
  incrementMaskedCount({ commit }) {
    commit('INCREMENT_MASKED_COUNT')
  },
  resetMaskedCount({ commit }) {
    commit('RESET_MASKED_COUNT')
  },
  requestTemporaryView({ commit, state }, { cellId, duration = 5000 }) {
    if (state.cellTimers[cellId]) {
      clearTimeout(state.cellTimers[cellId])
    }
    
    commit('SET_LOADING', { cellId, loading: true })
    
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('REMOVE_LOADING', cellId)
        commit('SET_TEMPORARY_VISIBLE', { cellId, value: true })
        
        const timerId = setTimeout(() => {
          commit('REMOVE_TEMPORARY_VISIBLE', cellId)
          commit('REMOVE_CELL_TIMER', cellId)
        }, duration)
        
        commit('SET_CELL_TIMER', { cellId, timerId })
        resolve()
      }, 1000)
    })
  },
  clearAllTimers({ commit, state }) {
    Object.values(state.cellTimers).forEach(timerId => {
      if (timerId) clearTimeout(timerId)
    })
    state.temporaryVisibleCells = {}
    state.loadingCells = {}
    state.cellTimers = {}
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
