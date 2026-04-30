<template>
  <div 
    class="privacy-sensitive-cell"
    :class="cellClasses"
  >
    <el-tooltip
      :disabled="!shouldShowTooltip"
      placement="top"
      effect="dark"
      popper-class="privacy-tooltip"
    >
      <div class="cell-wrapper" @click="handleCellClick">
        <span class="privacy-content">
          <template v-if="isTemporarilyVisible">
            <span class="revealed-value">{{ formattedOriginalValue }}</span>
          </template>
          <slot v-else>{{ displayValue }}</slot>
        </span>
        
        <div 
          v-if="isFieldMaskedLocally && !isTemporarilyVisible" 
          class="privacy-overlay"
        >
          <svg 
            v-if="!isLoading" 
            class="privacy-lock-icon" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
          </svg>
        </div>
        
        <div 
          v-if="isLoading" 
          class="privacy-loading-overlay"
        >
          <div class="loading-spinner"></div>
        </div>
      </div>
      
      <template slot="content">
        <div class="privacy-tooltip-content">
          <div class="privacy-tooltip-title">
            🔒 隐私保护
          </div>
          <div class="privacy-tooltip-desc">
            该字段已受隐私保护，仅授权用户可查看
          </div>
          <div v-if="canRequestView" class="privacy-tooltip-btn">
            <el-button
              size="mini"
              :loading="isLoading"
              @click.stop="handleRequestView"
              :disabled="isTemporarilyVisible"
              type="primary"
            >
              <svg v-if="!isLoading" class="privacy-eye-svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              {{ isTemporarilyVisible ? '已解密（5秒）' : '申请临时查看' }}
            </el-button>
          </div>
        </div>
      </template>
    </el-tooltip>
  </div>
</template>

<script>
import privacyMixin from '@/mixins/privacy'

export default {
  name: 'PrivacyCell',
  mixins: [privacyMixin],
  props: {
    row: {
      type: Object,
      default: () => ({})
    },
    field: {
      type: String,
      default: ''
    },
    rowIndex: {
      type: Number,
      default: 0
    },
    value: {
      type: [String, Number],
      default: ''
    }
  },
  computed: {
    cellId() {
      return this.generateCellId(this.rowIndex, this.field)
    },
    isFieldMaskedLocally() {
      return this.isFieldMasked(this.row, this.field)
    },
    isMasked() {
      return this.isFieldMaskedLocally || this.globalBlurEnabled
    },
    isTemporarilyVisible() {
      return this.isCellTemporarilyVisible(this.cellId)
    },
    isLoading() {
      return this.isCellLoading(this.cellId)
    },
    shouldShowTooltip() {
      return this.isFieldMaskedLocally && !this.isTemporarilyVisible
    },
    canRequestView() {
      if (this.row && this.row._fieldPolicy && this.row._fieldPolicy[this.field]) {
        return this.row._fieldPolicy[this.field].canRequestView === true
      }
      return false
    },
    originalValue() {
      return this.getOriginalValue(this.row, this.field)
    },
    formattedOriginalValue() {
      const origVal = this.originalValue
      if (origVal === undefined || origVal === null || origVal === '') {
        return ''
      }
      if (this.field === 'salary') {
        return '¥' + origVal
      }
      return origVal
    },
    displayValue() {
      return this.value || this.row[this.field] || ''
    },
    cellClasses() {
      const classes = []
      
      if ((this.isFieldMaskedLocally || this.globalBlurEnabled) && !this.isTemporarilyVisible) {
        classes.push('privacy-masked')
      }
      
      if (this.isTemporarilyVisible) {
        classes.push('privacy-temporarily-visible')
      }
      
      if (this.isLoading) {
        classes.push('privacy-loading')
      }
      
      if (this.globalBlurEnabled && !this.isTemporarilyVisible) {
        classes.push('global-blur-active')
      }
      
      return classes.join(' ')
    }
  },
  methods: {
    handleCellClick() {
      if (this.canRequestView && this.isMasked && !this.isTemporarilyVisible && !this.isLoading) {
        this.handleRequestView()
      }
    },
    async handleRequestView() {
      if (this.isLoading || this.isTemporarilyVisible) return
      await this.handleRequestTemporaryView(this.cellId)
    }
  }
}
</script>

<style lang="scss" scoped>
.privacy-sensitive-cell {
  position: relative;
  display: inline-block;
  width: 100%;
  height: 100%;
  min-height: 32px;
  
  .cell-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    cursor: pointer;
  }
  
  .privacy-content {
    display: block;
    width: 100%;
    height: 100%;
    line-height: 32px;
    transition: filter 0.3s ease;
  }
  
  .privacy-lock-icon {
    width: 16px;
    height: 16px;
    color: rgba(0, 0, 0, 0.5);
    cursor: pointer;
    transition: color 0.3s ease;
    
    &:hover {
      color: #409EFF;
    }
  }
  
  &.privacy-masked {
    .privacy-content {
      filter: blur(5px);
      user-select: none;
      transition: filter 0.3s ease;
    }
    
    .privacy-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: transparent;
      cursor: pointer;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 8px;
      pointer-events: none;
    }
  }
  
  &.privacy-temporarily-visible {
    .privacy-content {
      filter: none !important;
      user-select: auto;
      animation: privacy-reveal 0.5s ease-out;
    }
    
    .privacy-overlay {
      display: none;
    }
    
    .revealed-value {
      filter: none !important;
      display: block;
      width: 100%;
      height: 100%;
      line-height: 32px;
    }
    
    .number-value {
      filter: none !important;
    }
  }
  
  &.privacy-loading {
    .privacy-content {
      filter: blur(5px);
    }
    
    .privacy-overlay {
      display: none;
    }
    
    .privacy-loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.7);
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .loading-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid #409EFF;
        border-top-color: transparent;
        border-radius: 50%;
        animation: privacy-spin 0.8s linear infinite;
      }
    }
  }
}

@keyframes privacy-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes privacy-reveal {
  0% {
    filter: blur(8px);
    opacity: 0.5;
  }
  100% {
    filter: none;
    opacity: 1;
  }
}
</style>

<style lang="scss">
.privacy-tooltip {
  max-width: 300px !important;
  
  .privacy-tooltip-content {
    padding: 8px 12px;
    
    .privacy-tooltip-title {
      font-weight: 600;
      color: #fff;
      margin-bottom: 8px;
      font-size: 14px;
    }
    
    .privacy-tooltip-desc {
      color: rgba(255, 255, 255, 0.9);
      font-size: 12px;
      line-height: 1.5;
    }
    
    .privacy-tooltip-btn {
      margin-top: 12px;
      text-align: center;
    }
  }
}

.privacy-eye-svg {
  width: 14px;
  height: 14px;
  display: inline-block;
  vertical-align: middle;
  margin-right: 4px;
}
</style>
