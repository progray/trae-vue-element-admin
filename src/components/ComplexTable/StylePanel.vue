<template>
  <div class="style-panel">
    <div class="style-panel-header">
      <span class="title">样式定制</span>
      <el-divider />
    </div>

    <div class="style-panel-body">
      <div class="style-item">
        <div class="style-label">
          <span>整体透明度</span>
          <span class="style-value">{{ (opacity * 100).toFixed(0) }}%</span>
        </div>
        <el-slider
          v-model="opacity"
          :min="0.5"
          :max="1"
          :step="0.1"
          :show-tooltip="false"
          @input="emitStyleChange"
        />
      </div>

      <div class="style-item">
        <div class="style-label">
          <span>单元格内边距</span>
        </div>
        <el-radio-group v-model="cellPadding" @change="emitStyleChange" size="mini">
          <el-radio-button label="6px">紧凑</el-radio-button>
          <el-radio-button label="10px">标准</el-radio-button>
          <el-radio-button label="16px">宽松</el-radio-button>
        </el-radio-group>
      </div>

      <div class="style-item">
        <div class="style-label">
          <span>线框粗细</span>
        </div>
        <el-radio-group v-model="borderWidth" @change="emitStyleChange" size="mini">
          <el-radio-button label="0px">无框</el-radio-button>
          <el-radio-button label="1px">细</el-radio-button>
          <el-radio-button label="2px">中</el-radio-button>
          <el-radio-button label="3px">粗</el-radio-button>
        </el-radio-group>
      </div>

      <div class="style-item">
        <div class="style-label">
          <span>列头渐变色</span>
        </div>
        <div class="color-picker-group">
          <div class="color-picker-item">
            <span class="color-label">起始色</span>
            <el-color-picker
              v-model="headerGradientStart"
              :predefine="predefineColors"
              @change="emitStyleChange"
              size="small"
            />
          </div>
          <div class="color-picker-item">
            <span class="color-label">结束色</span>
            <el-color-picker
              v-model="headerGradientEnd"
              :predefine="predefineColors"
              @change="emitStyleChange"
              size="small"
            />
          </div>
        </div>
        <div class="gradient-preview" :style="gradientPreviewStyle">
          <span>预览</span>
        </div>
      </div>

      <div class="style-item preset-themes">
        <div class="style-label">
          <span>预设主题</span>
        </div>
        <div class="theme-list">
          <div
            v-for="(theme, index) in presetThemes"
            :key="index"
            class="theme-item"
            :class="{ active: isCurrentTheme(theme) }"
            @click="applyTheme(theme)"
          >
            <div class="theme-preview" :style="getThemeStyle(theme)">
              <div class="theme-header" :style="{ background: `linear-gradient(180deg, ${theme.start} 0%, ${theme.end} 100%)` }">
                <div class="theme-col" v-for="n in 3" :key="n" />
              </div>
              <div class="theme-body">
                <div class="theme-row" v-for="n in 2" :key="n">
                  <div class="theme-col" v-for="m in 3" :key="m" />
                </div>
              </div>
            </div>
            <span class="theme-name">{{ theme.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="style-panel-footer">
      <el-button size="mini" @click="$emit('reset')">
        重置默认
      </el-button>
      <el-button size="mini" type="primary" @click="$emit('save')">
        保存配置
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StylePanel',
  props: {
    currentStyle: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      opacity: 1,
      cellPadding: '10px',
      borderWidth: '1px',
      headerGradientStart: '#409EFF',
      headerGradientEnd: '#66B1FF',
      predefineColors: [
        '#409EFF',
        '#67C23A',
        '#E6A23C',
        '#F56C6C',
        '#909399',
        '#00D4FF',
        '#722ED1',
        '#F5A623'
      ],
      presetThemes: [
        {
          name: '经典蓝',
          start: '#409EFF',
          end: '#66B1FF',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        },
        {
          name: '清新绿',
          start: '#67C23A',
          end: '#85CE61',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        },
        {
          name: '活力橙',
          start: '#E6A23C',
          end: '#EBBD65',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        },
        {
          name: '热情红',
          start: '#F56C6C',
          end: '#F78989',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        },
        {
          name: '深邃紫',
          start: '#722ED1',
          end: '#9F7AEA',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        },
        {
          name: '商务灰',
          start: '#303133',
          end: '#606266',
          opacity: 1,
          cellPadding: '10px',
          borderWidth: '1px'
        }
      ]
    }
  },
  computed: {
    gradientPreviewStyle() {
      return {
        background: `linear-gradient(180deg, ${this.headerGradientStart} 0%, ${this.headerGradientEnd} 100%)`
      }
    }
  },
  watch: {
    currentStyle: {
      handler(newStyle) {
        if (newStyle) {
          this.opacity = newStyle.opacity ?? 1
          this.cellPadding = newStyle.cellPadding ?? '10px'
          this.borderWidth = newStyle.borderWidth ?? '1px'
          this.headerGradientStart = newStyle.headerGradientStart ?? '#409EFF'
          this.headerGradientEnd = newStyle.headerGradientEnd ?? '#66B1FF'
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    emitStyleChange() {
      this.$emit('style-change', {
        opacity: this.opacity,
        cellPadding: this.cellPadding,
        borderWidth: this.borderWidth,
        headerGradientStart: this.headerGradientStart,
        headerGradientEnd: this.headerGradientEnd
      })
    },
    isCurrentTheme(theme) {
      return (
        this.headerGradientStart === theme.start &&
        this.headerGradientEnd === theme.end
      )
    },
    applyTheme(theme) {
      this.opacity = theme.opacity
      this.cellPadding = theme.cellPadding
      this.borderWidth = theme.borderWidth
      this.headerGradientStart = theme.start
      this.headerGradientEnd = theme.end
      this.emitStyleChange()
    },
    getThemeStyle(theme) {
      return {
        borderWidth: theme.borderWidth
      }
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
:root {
  --style-panel-title-color: #303133;
  --style-panel-label-color: #606266;
  --style-panel-secondary: #909399;
  --style-panel-primary: #409eff;
  --style-panel-item-bg: #f5f7fa;
  --style-panel-border: #dcdfe6;
  --style-panel-border-light: #ebeef5;
  --style-panel-body-bg: #fff;
  --style-panel-col-border: #ebeef5;
}

@media (prefers-color-scheme: dark) {
  :root {
    --style-panel-title-color: #e5e7eb;
    --style-panel-label-color: #d1d5db;
    --style-panel-secondary: #9ca3af;
    --style-panel-primary: #60a5fa;
    --style-panel-item-bg: #1f2937;
    --style-panel-border: #374151;
    --style-panel-border-light: #1f2937;
    --style-panel-body-bg: #111827;
    --style-panel-col-border: #374151;
  }
}

[data-theme='dark'] {
  --style-panel-title-color: #e5e7eb;
  --style-panel-label-color: #d1d5db;
  --style-panel-secondary: #9ca3af;
  --style-panel-primary: #60a5fa;
  --style-panel-item-bg: #1f2937;
  --style-panel-border: #374151;
  --style-panel-border-light: #1f2937;
  --style-panel-body-bg: #111827;
  --style-panel-col-border: #374151;
}

.style-panel {
  min-height: 400px;
  display: flex;
  flex-direction: column;

  .style-panel-header {
    .title {
      font-weight: bold;
      font-size: 14px;
      color: var(--style-panel-title-color);
    }
  }

  .style-panel-body {
    flex: 1;
    overflow-y: auto;
    padding-right: 4px;

    .style-item {
      margin-bottom: 20px;

      .style-label {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        font-size: 13px;
        color: var(--style-panel-label-color);

        .style-value {
          color: var(--style-panel-primary);
          font-weight: bold;
        }
      }

      .color-picker-group {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;

        .color-picker-item {
          display: flex;
          flex-direction: column;
          align-items: center;

          .color-label {
            font-size: 12px;
            color: var(--style-panel-secondary);
            margin-bottom: 6px;
          }
        }
      }

      .gradient-preview {
        height: 36px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 12px;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }
    }

    .style-item.preset-themes {
      .theme-list {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;

        .theme-item {
          width: calc(33.33% - 7px);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 4px;
          border-radius: 4px;
          border: 2px solid transparent;
          transition: all 0.2s ease;

          &:hover {
            background-color: var(--style-panel-item-bg);
          }

          &.active {
            border-color: var(--style-panel-primary);
          }

          .theme-preview {
            width: 100%;
            height: 40px;
            border-radius: 2px;
            overflow: hidden;
            border: 1px solid var(--style-panel-border);

            .theme-header {
              height: 16px;
              display: flex;

              .theme-col {
                flex: 1;
                border-right: 1px solid rgba(255, 255, 255, 0.3);

                &:last-child {
                  border-right: none;
                }
              }
            }

            .theme-body {
              height: 24px;
              background: var(--style-panel-body-bg);

              .theme-row {
                height: 12px;
                display: flex;

                .theme-col {
                  flex: 1;
                  border-right: 1px solid var(--style-panel-col-border);
                  border-bottom: 1px solid var(--style-panel-col-border);

                  &:last-child {
                    border-right: none;
                  }
                }
              }
            }
          }

          .theme-name {
            font-size: 11px;
            color: var(--style-panel-secondary);
            margin-top: 4px;
          }
        }
      }
    }
  }

  .style-panel-footer {
    display: flex;
    justify-content: space-between;
    padding-top: 12px;
    margin-top: 12px;
    border-top: 1px solid var(--style-panel-border-light);
  }
}
</style>
