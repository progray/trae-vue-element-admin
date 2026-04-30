import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters([
      'fieldPolicy',
      'sensitiveFields',
      'globalBlurEnabled',
      'maskedFieldsCount',
      'temporaryVisibleCells',
      'loadingCells',
      'isAdmin'
    ])
  },
  methods: {
    ...mapActions('privacy', [
      'requestTemporaryView',
      'toggleGlobalBlur',
      'setGlobalBlur',
      'updateMaskedCount',
      'resetMaskedCount'
    ]),
    
    isFieldMasked(row, field) {
      if (!row || !field) return false
      return row[`_${field}_masked`] === true
    },
    
    getOriginalValue(row, field) {
      if (!row || !field) return ''
      return row[`_${field}_original`] || row[field]
    },
    
    isCellTemporarilyVisible(cellId) {
      return this.temporaryVisibleCells[cellId] === true
    },
    
    isCellLoading(cellId) {
      return this.loadingCells[cellId] === true
    },
    
    generateCellId(rowIndex, field) {
      return `cell_${rowIndex}_${field}`
    },
    
    async handleRequestTemporaryView(cellId) {
      if (this.isCellLoading(cellId)) return
      await this.requestTemporaryView({ cellId, duration: 5000 })
    },
    
    shouldBlurImage() {
      return this.globalBlurEnabled
    },
    
    shouldBlurNumber() {
      return this.globalBlurEnabled
    },
    
    getSensitiveFieldClass(row, field, rowIndex) {
      const cellId = this.generateCellId(rowIndex, field)
      const isMasked = this.isFieldMasked(row, field)
      const isTemporarilyVisible = this.isCellTemporarilyVisible(cellId)
      const isLoading = this.isCellLoading(cellId)
      
      const classes = ['privacy-sensitive-cell']
      
      if (isMasked && !isTemporarilyVisible) {
        classes.push('privacy-masked')
      }
      
      if (isTemporarilyVisible) {
        classes.push('privacy-temporarily-visible')
      }
      
      if (isLoading) {
        classes.push('privacy-loading')
      }
      
      if (this.globalBlurEnabled) {
        classes.push('global-blur-active')
      }
      
      return classes.join(' ')
    }
  }
}
