<template>
  <div id="app" :class="appClass">
    <router-view />
  </div>
</template>

<script>
import { mapState } from 'vuex'

const densityConfig = {
  compact: {
    buttonPadding: '8px 12px',
    buttonMiniPadding: '4px 8px',
    buttonSmallPadding: '6px 10px',
    tableRowHeight: '36px',
    tableCellPadding: '6px 0',
    tableLineHeight: '24px',
    inputPadding: '0 10px',
    textareaPadding: '5px 7px'
  },
  default: {
    buttonPadding: '12px 20px',
    buttonMiniPadding: '7px 15px',
    buttonSmallPadding: '9px 15px',
    tableRowHeight: '48px',
    tableCellPadding: '8px 0',
    tableLineHeight: '32px',
    inputPadding: '0 15px',
    textareaPadding: '7px 10px'
  },
  comfortable: {
    buttonPadding: '16px 28px',
    buttonMiniPadding: '10px 18px',
    buttonSmallPadding: '12px 20px',
    tableRowHeight: '60px',
    tableCellPadding: '12px 0',
    tableLineHeight: '40px',
    inputPadding: '0 20px',
    textareaPadding: '10px 14px'
  }
}

const borderRadiusConfig = {
  square: '0px',
  default: '4px',
  round: '20px'
}

export default {
  name: 'App',
  data() {
    return {
      styleElement: null
    }
  },
  computed: {
    ...mapState({
      settingsLoaded: state => state.settings.settingsLoaded,
      uiDensity: state => state.settings.uiDensity,
      borderRadius: state => state.settings.borderRadius,
      sidebarPosition: state => state.settings.sidebarPosition,
      layoutMode: state => state.settings.layoutMode
    }),
    appClass() {
      const classes = []
      if (this.settingsLoaded) {
        classes.push('app-loaded')
      }
      return classes
    }
  },
  watch: {
    settingsLoaded: {
      immediate: true,
      handler(loaded) {
        if (loaded) {
          this.applyDynamicStyles()
        }
      }
    },
    uiDensity() {
      this.applyDynamicStyles()
    },
    borderRadius() {
      this.applyDynamicStyles()
    }
  },
  beforeDestroy() {
    if (this.styleElement) {
      this.styleElement.remove()
    }
  },
  methods: {
    applyDynamicStyles() {
      const density = densityConfig[this.uiDensity] || densityConfig.default
      const radius = borderRadiusConfig[this.borderRadius] || borderRadiusConfig.default

      let styleEl = document.getElementById('dynamic-theme-styles')
      if (!styleEl) {
        styleEl = document.createElement('style')
        styleEl.id = 'dynamic-theme-styles'
        document.head.appendChild(styleEl)
      }
      this.styleElement = styleEl

      const css = `
        /* 按钮样式 */
        .el-button {
          padding: ${density.buttonPadding} !important;
          border-radius: ${radius} !important;
        }
        .el-button--mini {
          padding: ${density.buttonMiniPadding} !important;
        }
        .el-button--small {
          padding: ${density.buttonSmallPadding} !important;
        }
        
        /* 表格样式 */
        .el-table td.el-table__cell,
        .el-table th.el-table__cell {
          padding: ${density.tableCellPadding} !important;
        }
        .el-table .cell {
          line-height: ${density.tableLineHeight} !important;
        }
        
        /* 输入框样式 */
        .el-input__inner {
          padding: ${density.inputPadding} !important;
          border-radius: ${radius} !important;
          height: ${density.tableRowHeight} !important;
          line-height: ${density.tableRowHeight} !important;
        }
        .el-textarea__inner {
          padding: ${density.textareaPadding} !important;
          border-radius: ${radius} !important;
        }
        .el-select .el-input__inner {
          border-radius: ${radius} !important;
        }
        
        /* 卡片样式 */
        .el-card {
          border-radius: ${radius} !important;
        }
        .el-card__header {
          border-radius: ${radius} ${radius} 0 0 !important;
        }
        
        /* 对话框样式 */
        .el-dialog {
          border-radius: ${radius} !important;
        }
        
        /* 消息框样式 */
        .el-message-box {
          border-radius: ${radius} !important;
        }
        
        /* 下拉菜单样式 */
        .el-dropdown-menu {
          border-radius: ${radius} !important;
        }
        
        /* 日期选择器样式 */
        .el-date-editor .el-input__inner {
          border-radius: ${radius} !important;
        }
        .el-picker-panel {
          border-radius: ${radius} !important;
        }
        
        /* 分页样式 */
        .el-pagination button {
          border-radius: ${radius} !important;
        }
        .el-pagination .el-pager li {
          border-radius: ${radius} !important;
        }
        
        /* 标签样式 */
        .el-tag {
          border-radius: ${radius} !important;
        }
        
        /* 警告样式 */
        .el-alert {
          border-radius: ${radius} !important;
        }
        
        /* 通知样式 */
        .el-notification {
          border-radius: ${radius} !important;
        }
        
        /* 消息样式 */
        .el-message {
          border-radius: ${radius} !important;
        }
        
        /* 气泡卡片样式 */
        .el-popover {
          border-radius: ${radius} !important;
        }
        
        /* 工具提示样式 */
        .el-tooltip__popper {
          border-radius: ${radius} !important;
        }
        
        /* 上传组件样式 */
        .el-upload-dragger {
          border-radius: ${radius} !important;
        }
        
        /* 头像样式 */
        .el-avatar {
          border-radius: ${radius} !important;
        }
        
        /* 进度条样式 */
        .el-progress-bar__inner {
          border-radius: ${radius} !important;
        }
        
        /* 开关样式 */
        .el-switch__core {
          border-radius: ${parseInt(radius) * 5}px !important;
        }
        
        /* 滑块样式 */
        .el-slider__runway,
        .el-slider__bar,
        .el-slider__button {
          border-radius: ${parseInt(radius) * 5}px !important;
        }
        
        /* 徽章样式 */
        .el-badge__content {
          border-radius: ${parseInt(radius) * 5}px !important;
        }
        
        /* 时间线样式 */
        .el-timeline-item__node {
          border-radius: ${parseInt(radius) * 5}px !important;
        }
        
        /* 级联选择器样式 */
        .el-cascader-menu {
          border-radius: ${radius} !important;
        }
        
        /* 转移框样式 */
        .el-transfer-panel {
          border-radius: ${radius} !important;
        }
        
        /* 颜色选择器样式 */
        .el-color-dropdown {
          border-radius: ${radius} !important;
        }
        
        /* 树样式 */
        .el-tree-node__content {
          height: ${density.tableRowHeight} !important;
          line-height: ${density.tableRowHeight} !important;
        }
        
        /* 表单样式 */
        .el-form-item__content {
          line-height: ${density.tableRowHeight} !important;
        }
        
        /* 步骤条样式 */
        .el-step__title {
          line-height: ${density.tableRowHeight} !important;
        }
        
        /* 抽屉样式 */
        .el-drawer {
          border-radius: ${radius} 0 0 ${radius} !important;
        }
        
        /* 加载遮罩样式 */
        .el-loading-mask {
          border-radius: ${radius} !important;
        }
      `

      styleEl.textContent = css
    }
  }
}
</script>

<style>
#app {
  height: 100%;
  opacity: 0;
  transition: opacity 0.3s ease;
}

#app.app-loaded {
  opacity: 1;
}
</style>
