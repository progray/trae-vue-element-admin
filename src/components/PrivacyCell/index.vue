<template>
  <div 
    class="privacy-sensitive-cell"
    :class="cellClasses"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <span class="privacy-content">
      <slot>{{ displayValue }}</slot>
    </span>
    
    <div 
      v-if="isMasked && !isTemporarilyVisible" 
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
    
    <el-tooltip
      ref="tooltip"
      :visible-arrow="true"
      placement="top"
      :manual="true"
      :visible="showTooltip"
      popper-class="privacy-tooltip"
    >
      <template slot="content">
        <div class="privacy-tooltip-content">
          <div class="privacy-tooltip-title">
            🔒 隐私保护
          </div>
          <div class="privacy-tooltip-desc">
            该字段已受隐私保护，仅授权用户可查看
          </div>
          <div v-if="isAdmin" class="privacy-tooltip-btn">
            <el-button
              size="mini"
              :loading="isLoading"
              @click.stop="handleRequestView"
              :disabled="isTemporarilyVisible"
            >
              <svg v-if="!isLoading" class="privacy-eye-svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
              {{ isTemporarilyVisible ? '已解密（5秒）' : '申请临时查看' }}
            </el-button>
          </div>
        </div>
      </template>
      
      <div style="display: none;"></div>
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
  data() {
    return {
      showTooltip: false,
      tooltipTimer: null
    }
  },
  computed: {
    cellId() {
      return this.generateCellId(this.rowIndex, this.field)
    },
    isMasked() {
      return this.isFieldMasked(this.row, this.field) || this.globalBlurEnabled
    },
    isTemporarilyVisible() {
      return this.isCellTemporarilyVisible(this.cellId)
    },
    isLoading() {
      return this.isCellLoading(this.cellId)
    },
    displayValue() {
      if (this.isTemporarilyVisible) {
        return this.getOriginalValue(this.row, this.field)
      }
      return this.value || this.row[this.field] || ''
    },
    cellClasses() {
      const classes = []
      
      if (this.isMasked && !this.isTemporarilyVisible) {
        classes.push('privacy-masked')
      }
      
      if (this.isTemporarilyVisible) {
        classes.push('privacy-temporarily-visible')
      }
      
      if (this.isLoading) {
        classes.push('privacy-loading')
      }
      
      if (this.globalBlurEnabled) {
        classes.push('global-blur-active')
      }
      
      return classes.join(' ')
    }
  },
  methods: {
    handleMouseEnter() {
      if (this.isMasked && !this.isTemporarilyVisible) {
        this.tooltipTimer = setTimeout(() => {
          this.showTooltip = true
        }, 300)
      }
    },
    handleMouseLeave() {
      if (this.tooltipTimer) {
        clearTimeout(this.tooltipTimer)
        this.tooltipTimer = null
      }
      this.showTooltip = false
    },
    async handleRequestView() {
      if (this.isLoading || this.isTemporarilyVisible) return
      await this.handleRequestTemporaryView(this.cellId)
      this.showTooltip = false
    }
  },
  beforeDestroy() {
    if (this.tooltipTimer) {
      clearTimeout(this.tooltipTimer)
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
  
  .privacy-content {
    display: block;
    width: 100%;
    height: 100%;
    line-height: 32px;
  }
  
  .privacy-lock-icon {
    position: absolute;
    top: 50%;
    right: 8px;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    color: #909399;
    z-index: 10;
    cursor: pointer;
    transition: color 0.3s ease;
    
    &:hover {
      color: #409EFF;
    }
  }
  
  &.privacy-masked {
    .privacy-content {
      filter: blur(8px);
      user-select: none;
      pointer-events: none;
      transition: filter 0.3s ease;
    }
    
    .privacy-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.6);
      backdrop-filter: blur(4px);
      border-radius: 4px;
      cursor: pointer;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(240, 242, 245, 0.8);
      }
    }
  }
  
  &.privacy-temporarily-visible {
    .privacy-content {
      filter: none;
      user-select: auto;
      pointer-events: auto;
      animation: privacy-reveal 0.5s ease-out;
    }
    
    .privacy-overlay {
      display: none;
    }
  }
  
  &.privacy-loading {
    .privacy-overlay {
      background: rgba(255, 255, 255, 0.9);
      
      &::after {
        content: '';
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
