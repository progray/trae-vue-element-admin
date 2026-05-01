<template>
  <div class="drawer-container">
    <div>
      <h3 class="drawer-title">{{ $t('settings.title') }}</h3>
      
      <el-divider content-position="left">布局设置</el-divider>
      
      <div class="drawer-item">
        <span>{{ $t('settings.theme') }}</span>
        <theme-picker style="float: right;height: 26px;margin: -3px 8px 0 0;" @change="themeChange" />
      </div>

      <div class="drawer-item layout-mode-item">
        <span class="item-label">布局模式</span>
        <div class="layout-options">
          <div 
            :class="['layout-option', { active: layoutMode === 'side' }]"
            @click="changeLayoutMode('side')"
          >
            <div class="layout-preview side-layout">
              <div class="preview-sidebar"></div>
              <div class="preview-main">
                <div class="preview-header"></div>
                <div class="preview-content"></div>
              </div>
            </div>
            <span class="layout-name">左侧菜单</span>
          </div>
          <div 
            :class="['layout-option', { active: layoutMode === 'top' }]"
            @click="changeLayoutMode('top')"
          >
            <div class="layout-preview top-layout">
              <div class="preview-header-full">
                <div class="preview-menu"></div>
              </div>
              <div class="preview-content-full"></div>
            </div>
            <span class="layout-name">顶部菜单</span>
          </div>
          <div 
            :class="['layout-option', { active: layoutMode === 'mix' }]"
            @click="changeLayoutMode('mix')"
          >
            <div class="layout-preview mix-layout">
              <div class="preview-header-mix"></div>
              <div class="preview-sidebar-mix"></div>
              <div class="preview-main-mix"></div>
            </div>
            <span class="layout-name">混合布局</span>
          </div>
        </div>
      </div>

      <div class="drawer-item" v-if="layoutMode !== 'top'">
        <span class="item-label">侧边栏位置</span>
        <div class="position-options">
          <el-radio-group v-model="sidebarPosition" size="small">
            <el-radio-button label="left">左侧</el-radio-button>
            <el-radio-button label="right">右侧</el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <el-divider content-position="left">UI 密度</el-divider>
      
      <div class="drawer-item">
        <span class="item-label">密度模式</span>
        <div class="density-options">
          <div 
            :class="['density-option', { active: uiDensity === 'compact' }]"
            @click="changeDensity('compact')"
          >
            <div class="density-preview">
              <div class="preview-row compact"></div>
              <div class="preview-row compact"></div>
              <div class="preview-row compact"></div>
            </div>
            <span class="density-name">紧凑</span>
          </div>
          <div 
            :class="['density-option', { active: uiDensity === 'default' }]"
            @click="changeDensity('default')"
          >
            <div class="density-preview">
              <div class="preview-row default"></div>
              <div class="preview-row default"></div>
              <div class="preview-row default"></div>
            </div>
            <span class="density-name">默认</span>
          </div>
          <div 
            :class="['density-option', { active: uiDensity === 'comfortable' }]"
            @click="changeDensity('comfortable')"
          >
            <div class="density-preview">
              <div class="preview-row comfortable"></div>
              <div class="preview-row comfortable"></div>
              <div class="preview-row comfortable"></div>
            </div>
            <span class="density-name">舒适</span>
          </div>
        </div>
      </div>

      <el-divider content-position="left">圆角设置</el-divider>
      
      <div class="drawer-item">
        <span class="item-label">圆角模式</span>
        <div class="radius-options">
          <div 
            :class="['radius-option', { active: borderRadius === 'square' }]"
            @click="changeBorderRadius('square')"
          >
            <div class="radius-preview square"></div>
            <span class="radius-name">直角</span>
          </div>
          <div 
            :class="['radius-option', { active: borderRadius === 'default' }]"
            @click="changeBorderRadius('default')"
          >
            <div class="radius-preview default"></div>
            <span class="radius-name">默认</span>
          </div>
          <div 
            :class="['radius-option', { active: borderRadius === 'round' }]"
            @click="changeBorderRadius('round')"
          >
            <div class="radius-preview round"></div>
            <span class="radius-name">圆角</span>
          </div>
        </div>
      </div>

      <el-divider content-position="left">显示设置</el-divider>

      <div class="drawer-item">
        <span>{{ $t('settings.tagsView') }}</span>
        <el-switch v-model="tagsView" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>面包屑导航</span>
        <el-switch v-model="showBreadcrumb" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>{{ $t('settings.sidebarLogo') }}</span>
        <el-switch v-model="sidebarLogo" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>{{ $t('settings.fixedHeader') }}</span>
        <el-switch v-model="fixedHeader" class="drawer-switch" />
      </div>

      <div v-if="lang === 'zh'" class="drawer-item">
        <span>菜单支持拼音搜索</span>
        <el-switch v-model="supportPinyinSearch" class="drawer-switch" />
      </div>

      <el-divider></el-divider>
      
      <div class="drawer-item">
        <el-button type="primary" plain @click="handleReset" style="width: 100%;">
          恢复默认设置
        </el-button>
      </div>

    </div>
  </div>
</template>

<script>
import ThemePicker from '@/components/ThemePicker'

const densityConfig = {
  compact: {
    buttonPadding: '8px 12px',
    tableRowHeight: '36px',
    inputPadding: '0 10px'
  },
  default: {
    buttonPadding: '12px 20px',
    tableRowHeight: '48px',
    inputPadding: '0 15px'
  },
  comfortable: {
    buttonPadding: '16px 28px',
    tableRowHeight: '60px',
    inputPadding: '0 20px'
  }
}

const borderRadiusConfig = {
  square: '0px',
  default: '4px',
  round: '20px'
}

export default {
  name: 'Settings',
  components: {
    ThemePicker
  },
  computed: {
    fixedHeader: {
      get() {
        return this.$store.state.settings.fixedHeader
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'fixedHeader',
          value: val
        })
      }
    },
    tagsView: {
      get() {
        return this.$store.state.settings.tagsView
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'tagsView',
          value: val
        })
      }
    },
    sidebarLogo: {
      get() {
        return this.$store.state.settings.sidebarLogo
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'sidebarLogo',
          value: val
        })
      }
    },
    showBreadcrumb: {
      get() {
        return this.$store.state.settings.showBreadcrumb
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'showBreadcrumb',
          value: val
        })
      }
    },
    supportPinyinSearch: {
      get() {
        return this.$store.state.settings.supportPinyinSearch
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'supportPinyinSearch',
          value: val
        })
      }
    },
    layoutMode: {
      get() {
        return this.$store.state.settings.layoutMode
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'layoutMode',
          value: val
        })
      }
    },
    sidebarPosition: {
      get() {
        return this.$store.state.settings.sidebarPosition
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'sidebarPosition',
          value: val
        })
      }
    },
    uiDensity: {
      get() {
        return this.$store.state.settings.uiDensity
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'uiDensity',
          value: val
        })
      }
    },
    borderRadius: {
      get() {
        return this.$store.state.settings.borderRadius
      },
      set(val) {
        this.$store.dispatch('settings/changeSetting', {
          key: 'borderRadius',
          value: val
        })
      }
    },
    lang() {
      return this.$store.getters.language
    }
  },
  watch: {
    uiDensity(newVal) {
      this.applyDensity(newVal)
    },
    borderRadius(newVal) {
      this.applyBorderRadius(newVal)
    }
  },
  mounted() {
    this.applyDensity(this.uiDensity)
    this.applyBorderRadius(this.borderRadius)
  },
  methods: {
    themeChange(val) {
      this.$store.dispatch('settings/changeSetting', {
        key: 'theme',
        value: val
      })
    },
    changeLayoutMode(mode) {
      this.layoutMode = mode
    },
    changeDensity(density) {
      this.uiDensity = density
    },
    changeBorderRadius(radius) {
      this.borderRadius = radius
    },
    applyDensity(density) {
      const config = densityConfig[density]
      this.$store.dispatch('settings/changeSetting', {
        key: 'buttonPadding',
        value: config.buttonPadding
      })
      this.$store.dispatch('settings/changeSetting', {
        key: 'tableRowHeight',
        value: config.tableRowHeight
      })
      this.$store.dispatch('settings/changeSetting', {
        key: 'inputPadding',
        value: config.inputPadding
      })
    },
    applyBorderRadius(radius) {
      this.$store.dispatch('settings/changeSetting', {
        key: 'cardBorderRadius',
        value: borderRadiusConfig[radius]
      })
    },
    handleReset() {
      this.$confirm('确定要恢复所有默认设置吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('settings/resetSettings')
        this.$message({
          type: 'success',
          message: '已恢复默认设置'
        })
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.drawer-container {
  padding: 24px;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;

  .drawer-title {
    margin-bottom: 12px;
    color: rgba(0, 0, 0, .85);
    font-size: 14px;
    line-height: 22px;
  }

  .drawer-item {
    color: rgba(0, 0, 0, .65);
    font-size: 14px;
    padding: 12px 0;
    
    .item-label {
      display: block;
      margin-bottom: 12px;
      color: #303133;
    }
  }

  .drawer-switch {
    float: right
  }
  
  // 布局模式样式
  .layout-mode-item {
    padding: 16px 0;
  }
  
  .layout-options {
    display: flex;
    gap: 16px;
    margin-top: 8px;
  }
  
  .layout-option {
    cursor: pointer;
    text-align: center;
    padding: 8px;
    border: 2px solid transparent;
    border-radius: 8px;
    transition: all 0.3s;
    
    &:hover {
      border-color: #dcdfe6;
    }
    
    &.active {
      border-color: #409eff;
      background: rgba(64, 158, 255, 0.05);
    }
  }
  
  .layout-preview {
    width: 80px;
    height: 60px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    position: relative;
    overflow: hidden;
    background: #fff;
    margin-bottom: 8px;
  }
  
  .side-layout {
    .preview-sidebar {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 25%;
      background: #304156;
    }
    
    .preview-main {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 75%;
      
      .preview-header {
        height: 15%;
        background: #fff;
        border-bottom: 1px solid #ebeef5;
      }
      
      .preview-content {
        height: 85%;
        background: #f5f7fa;
      }
    }
  }
  
  .top-layout {
    .preview-header-full {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 20%;
      background: #fff;
      border-bottom: 1px solid #ebeef5;
      
      .preview-menu {
        position: absolute;
        left: 10%;
        top: 50%;
        transform: translateY(-50%);
        height: 40%;
        width: 50%;
        background: #304156;
        border-radius: 2px;
      }
    }
    
    .preview-content-full {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 80%;
      background: #f5f7fa;
    }
  }
  
  .mix-layout {
    .preview-header-mix {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 15%;
      background: #fff;
      border-bottom: 1px solid #ebeef5;
    }
    
    .preview-sidebar-mix {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 20%;
      height: 85%;
      background: #304156;
    }
    
    .preview-main-mix {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 80%;
      height: 85%;
      background: #f5f7fa;
    }
  }
  
  .layout-name {
    font-size: 12px;
    color: #606266;
  }
  
  // 位置选项
  .position-options {
    margin-top: 8px;
  }
  
  // 密度选项
  .density-options {
    display: flex;
    gap: 16px;
    margin-top: 8px;
  }
  
  .density-option {
    cursor: pointer;
    text-align: center;
    padding: 8px;
    border: 2px solid transparent;
    border-radius: 8px;
    transition: all 0.3s;
    
    &:hover {
      border-color: #dcdfe6;
    }
    
    &.active {
      border-color: #409eff;
      background: rgba(64, 158, 255, 0.05);
    }
  }
  
  .density-preview {
    width: 60px;
    height: 60px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 4px;
    background: #fff;
    margin-bottom: 8px;
    
    .preview-row {
      width: 40px;
      background: #409eff;
      border-radius: 2px;
      
      &.compact {
        height: 8px;
      }
      
      &.default {
        height: 12px;
      }
      
      &.comfortable {
        height: 16px;
      }
    }
  }
  
  .density-name {
    font-size: 12px;
    color: #606266;
  }
  
  // 圆角选项
  .radius-options {
    display: flex;
    gap: 16px;
    margin-top: 8px;
  }
  
  .radius-option {
    cursor: pointer;
    text-align: center;
    padding: 8px;
    border: 2px solid transparent;
    border-radius: 8px;
    transition: all 0.3s;
    
    &:hover {
      border-color: #dcdfe6;
    }
    
    &.active {
      border-color: #409eff;
      background: rgba(64, 158, 255, 0.05);
    }
  }
  
  .radius-preview {
    width: 40px;
    height: 40px;
    background: #409eff;
    margin: 0 auto 8px;
    transition: all 0.3s;
    
    &.square {
      border-radius: 0;
    }
    
    &.default {
      border-radius: 4px;
    }
    
    &.round {
      border-radius: 20px;
    }
  }
  
  .radius-name {
    font-size: 12px;
    color: #606266;
  }
}
</style>
