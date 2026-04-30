<template>
  <div class="complex-table-container" :style="containerStyle">
    <div class="table-header-actions" v-if="isAdmin">
      <el-popover
        placement="bottom-end"
        width="320"
        trigger="click"
        v-model="columnManagerVisible"
        popper-class="column-manager-popper"
      >
        <ColumnManager
          :columns="sortedColumns"
          :visible-columns="visibleColumns"
          @toggle-visibility="handleToggleColumnVisibility"
          @reorder-columns="handleReorderColumns"
        />
        <el-button
          slot="reference"
          type="text"
          class="gear-btn"
          :class="{ 'has-hidden': hasHiddenColumns }"
        >
          <svg-icon icon-class="nested" />
        </el-button>
      </el-popover>
      <el-popover
        placement="bottom-end"
        width="350"
        trigger="click"
        v-model="stylePanelVisible"
        popper-class="style-panel-popper"
      >
        <StylePanel
          :current-style="currentStyle"
          @style-change="handleStyleChange"
          @save="handleSaveConfig"
          @reset="handleResetStyle"
        />
        <el-button
          slot="reference"
          type="text"
          class="style-btn"
        >
          <svg-icon icon-class="size" />
        </el-button>
      </el-popover>
    </div>

    <div v-if="!hasVisibleColumns" class="empty-placeholder">
      <div class="empty-icon">
        <svg-icon icon-class="eye" class="empty-svg" />
      </div>
      <div class="empty-text">当前所有列已被隐藏</div>
      <el-button
        v-if="isAdmin"
        type="primary"
        size="small"
        @click="columnManagerVisible = true"
      >
        打开设置显示列
      </el-button>
    </div>

    <el-table
      v-else
      ref="dataTable"
      :key="configVersion"
      :data="tableData"
      v-bind="$attrs"
      v-on="$listeners"
      :style="tableStyle"
      :header-cell-style="headerCellStyle"
      :cell-style="cellStyle"
      :row-style="rowStyle"
      class="customizable-table"
      @sort-change="handleSortChange"
    >
      <el-table-column
        v-for="column in visibleColumns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :min-width="column.minWidth"
        :fixed="column.fixed"
        :sortable="column.sortable"
        :align="column.align"
        :class-name="getFlashClassName(column.prop)"
        v-bind="column.columnProps"
      >
        <template
          v-if="$scopedSlots[column.prop]"
          slot-scope="scope"
        >
          <slot :name="column.prop" v-bind="scope" />
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ColumnManager from './ColumnManager'
import StylePanel from './StylePanel'

export default {
  name: 'ComplexTable',
  components: {
    ColumnManager,
    StylePanel
  },
  props: {
    tableKey: {
      type: String,
      required: true
    },
    tableData: {
      type: Array,
      default: () => []
    },
    defaultColumns: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      columnManagerVisible: false,
      stylePanelVisible: false,
      internalConfig: null,
      flashColumns: new Set(),
      configVersion: 0
    }
  },
  computed: {
    ...mapGetters(['roles', 'tableConfigs']),
    isAdmin() {
      return this.roles && this.roles.includes('admin')
    },
    currentConfig() {
      return this.tableConfigs[this.tableKey] || this.internalConfig
    },
    currentStyle() {
      if (this.currentConfig && this.currentConfig.style) {
        return {
          opacity: this.currentConfig.style.opacity ?? 1,
          cellPadding: this.currentConfig.style.cellPadding ?? '10px',
          borderWidth: this.currentConfig.style.borderWidth ?? '1px',
          headerGradientStart: this.currentConfig.style.headerGradientStart ?? '#409EFF',
          headerGradientEnd: this.currentConfig.style.headerGradientEnd ?? '#66B1FF'
        }
      }
      return {
        opacity: 1,
        cellPadding: '10px',
        borderWidth: '1px',
        headerGradientStart: '#409EFF',
        headerGradientEnd: '#66B1FF'
      }
    },
    sortedColumns() {
      if (!this.currentConfig || !this.currentConfig.columns) {
        return this.defaultColumns
      }
      const columns = [...this.currentConfig.columns]
      columns.sort((a, b) => a.order - b.order)
      return columns
    },
    visibleColumns() {
      return this.sortedColumns.filter(col => col.visible !== false)
    },
    hasHiddenColumns() {
      return this.sortedColumns.some(col => col.visible === false)
    },
    hasVisibleColumns() {
      return this.visibleColumns.length > 0
    },
    containerStyle() {
      return {
        opacity: this.currentStyle.opacity
      }
    },
    tableStyle() {
      return {
        '--table-border-width': this.currentStyle.borderWidth
      }
    }
  },
  watch: {
    tableKey: {
      handler(newKey) {
        if (newKey) {
          this.loadConfig()
        }
      },
      immediate: true
    }
  },
  created() {
    this.loadConfig()
  },
  methods: {
    async loadConfig() {
      try {
        await this.$store.dispatch('tableConfig/fetchTableConfig', this.tableKey)
      } catch (error) {
        console.warn('Failed to load table config, using defaults:', error)
        this.internalConfig = {
          tableKey: this.tableKey,
          style: {
            opacity: 1,
            cellPadding: '10px',
            borderWidth: '1px',
            headerGradientStart: '#409EFF',
            headerGradientEnd: '#66B1FF'
          },
          columns: this.defaultColumns.map((col, index) => ({
            ...col,
            order: index,
            visible: col.visible !== false
          }))
        }
      }
    },
    headerCellStyle({ row, column, rowIndex, columnIndex }) {
      const style = this.currentStyle
      return {
        background: `linear-gradient(180deg, ${style.headerGradientStart} 0%, ${style.headerGradientEnd} 100%)`,
        color: '#fff',
        fontWeight: 'bold',
        padding: style.cellPadding,
        borderWidth: style.borderWidth
      }
    },
    cellStyle({ row, column, rowIndex, columnIndex }) {
      const style = this.currentStyle
      return {
        padding: style.cellPadding,
        borderWidth: style.borderWidth
      }
    },
    rowStyle({ row, rowIndex }) {
      return {}
    },
    handleToggleColumnVisibility(prop, visible) {
      if (!visible) {
        this.$store.dispatch('tableConfig/updateColumnVisibility', {
          tableKey: this.tableKey,
          prop,
          visible
        })
      } else {
        this.flashColumns.add(prop)
        this.$store.dispatch('tableConfig/updateColumnVisibility', {
          tableKey: this.tableKey,
          prop,
          visible
        })
        setTimeout(() => {
          this.flashColumns.delete(prop)
        }, 1000)
      }
      this.configVersion++
    },
    handleReorderColumns(newColumns) {
      const columnsWithOrder = newColumns.map((col, index) => ({
        ...col,
        order: index
      }))
      this.$store.dispatch('tableConfig/updateColumnsOrder', {
        tableKey: this.tableKey,
        columns: columnsWithOrder
      })
      this.configVersion++
    },
    handleStyleChange(newStyle) {
      this.$store.dispatch('tableConfig/updateStyle', {
        tableKey: this.tableKey,
        style: newStyle
      })
      this.configVersion++
    },
    async handleSaveConfig() {
      try {
        await this.$store.dispatch('tableConfig/saveTableConfig', this.tableKey)
        this.$message.success('配置已保存')
      } catch (error) {
        this.$message.error('保存失败: ' + error.message)
      }
    },
    handleResetStyle() {
      const defaultStyle = {
        opacity: 1,
        cellPadding: '10px',
        borderWidth: '1px',
        headerGradientStart: '#409EFF',
        headerGradientEnd: '#66B1FF'
      }
      this.$store.dispatch('tableConfig/updateStyle', {
        tableKey: this.tableKey,
        style: defaultStyle
      })
      this.$message.info('样式已重置')
      this.configVersion++
    },
    getFlashClassName(prop) {
      return this.flashColumns.has(prop) ? 'column-flash' : ''
    },
    handleSortChange({ column, prop, order }) {
      this.$emit('sort-change', { column, prop, order })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss">
:root {
  --complex-table-bg: #f5f7fa;
  --complex-table-bg-hover: #e4e7ed;
  --complex-table-empty-bg: #fafafa;
  --complex-table-empty-icon-bg: #f0f2f5;
  --complex-table-empty-text-color: #909399;
  --complex-table-border-color: #dcdfe6;
  --complex-table-icon-color: #c0c4cc;
  --complex-table-primary-rgb: 64, 158, 255;
}

@media (prefers-color-scheme: dark) {
  :root {
    --complex-table-bg: #1f2937;
    --complex-table-bg-hover: #374151;
    --complex-table-empty-bg: #111827;
    --complex-table-empty-icon-bg: #1f2937;
    --complex-table-empty-text-color: #9ca3af;
    --complex-table-border-color: #374151;
    --complex-table-icon-color: #6b7280;
    --complex-table-primary-rgb: 96, 165, 250;
  }
}

[data-theme='dark'] {
  --complex-table-bg: #1f2937;
  --complex-table-bg-hover: #374151;
  --complex-table-empty-bg: #111827;
  --complex-table-empty-icon-bg: #1f2937;
  --complex-table-empty-text-color: #9ca3af;
  --complex-table-border-color: #374151;
  --complex-table-icon-color: #6b7280;
  --complex-table-primary-rgb: 96, 165, 250;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(var(--complex-table-primary-rgb), 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(var(--complex-table-primary-rgb), 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(var(--complex-table-primary-rgb), 0);
  }
}

@keyframes flashColumn {
  0%, 100% {
    background-color: transparent;
  }
  50% {
    background-color: rgba(var(--complex-table-primary-rgb), 0.2) !important;
  }
}
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
.complex-table-container {
  position: relative;
  transition: opacity 0.3s ease;
}

.complex-table-container .table-header-actions {
  position: absolute;
  top: -40px;
  right: 10px;
  z-index: 10;
  display: flex;
  gap: 8px;
}

.complex-table-container .table-header-actions .gear-btn,
.complex-table-container .table-header-actions .style-btn {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 50%;
  background: var(--complex-table-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.complex-table-container .table-header-actions .gear-btn:hover,
.complex-table-container .table-header-actions .style-btn:hover {
  background: var(--complex-table-bg-hover);
  transform: scale(1.1);
}

.complex-table-container .table-header-actions .gear-btn.has-hidden {
  animation: pulse 2s infinite;
}

.complex-table-container .empty-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  border: 1px dashed var(--complex-table-border-color);
  border-radius: 4px;
  background: var(--complex-table-empty-bg);
}

.complex-table-container .empty-placeholder .empty-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--complex-table-empty-icon-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.complex-table-container .empty-placeholder .empty-icon .empty-svg {
  width: 40px;
  height: 40px;
  color: var(--complex-table-icon-color);
}

.complex-table-container .empty-placeholder .empty-text {
  font-size: 16px;
  color: var(--complex-table-empty-text-color);
  margin-bottom: 16px;
}

.complex-table-container .customizable-table {
  width: 100%;
}
</style>

<style rel="stylesheet/scss" lang="scss">
.complex-table-container .table-header-actions .gear-btn .svg-icon,
.complex-table-container .table-header-actions .style-btn .svg-icon {
  width: 18px;
  height: 18px;
}

.complex-table-container .customizable-table .el-table__header-wrapper th {
  border-color: var(--table-border-width, 1px) !important;
}

.complex-table-container .customizable-table .el-table__body-wrapper td {
  border-color: var(--table-border-width, 1px) !important;
}

.complex-table-container .customizable-table .column-flash {
  animation: flashColumn 1s ease;
}
</style>
