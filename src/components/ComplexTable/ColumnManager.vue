<template>
  <div class="column-manager">
    <div class="column-manager-header">
      <span class="title">列管理</span>
      <el-divider />
    </div>

    <div class="column-manager-body">
      <div class="section-title">
        <svg-icon icon-class="eye-open" class="section-icon" />
        已显示 ({{ visibleCount }})
      </div>
      <div class="column-list">
        <div
          v-for="(column, index) in visibleColumnsInternal"
          :key="column.prop"
          class="column-item visible-item"
          :class="{
            'dragging': draggedIndex === index,
            'drag-over': dragOverIndex === index && dragOverIndex !== draggedIndex,
            'drag-over-top': dragOverIndex === index && dragPosition === 'top',
            'drag-over-bottom': dragOverIndex === index && dragPosition === 'bottom'
          }"
          draggable="true"
          @dragstart="handleDragStart($event, index)"
          @dragend="handleDragEnd($event, index)"
          @dragover.prevent="handleDragOver($event, index)"
          @dragleave="handleDragLeave($event, index)"
          @drop="handleDrop($event, index)"
        >
          <span class="drag-handle">
            <svg-icon icon-class="nested" class="drag-icon" />
          </span>
          <el-checkbox
            :checked="column.visible !== false"
            @change="(val) => handleToggleVisibility(column.prop, val)"
            class="column-checkbox"
          >
            <span class="column-label">{{ column.label }}</span>
          </el-checkbox>
        </div>
      </div>

      <div
        v-if="hiddenColumns.length > 0"
        class="section-title hidden-section"
      >
        <svg-icon icon-class="eye" class="section-icon" />
        已隐藏 ({{ hiddenColumns.length }})
      </div>
      <div
        v-for="column in hiddenColumns"
        :key="column.prop"
        class="column-item hidden-item"
      >
        <span class="drag-handle disabled">
          <svg-icon icon-class="nested" class="drag-icon" />
        </span>
        <el-checkbox
          :checked="column.visible !== false"
          @change="(val) => handleToggleVisibility(column.prop, val)"
          class="column-checkbox"
        >
          <span class="column-label hidden-label">{{ column.label }}</span>
        </el-checkbox>
      </div>
    </div>

    <div class="column-manager-footer">
      <el-button
        size="mini"
        type="text"
        @click="handleSelectAll"
        :disabled="allVisible"
      >
        显示全部
      </el-button>
      <el-button
        size="mini"
        type="text"
        @click="handleHideAll"
        :disabled="allHidden"
      >
        隐藏全部
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ColumnManager',
  props: {
    columns: {
      type: Array,
      default: () => []
    },
    visibleColumns: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      visibleColumnsInternal: [],
      draggedIndex: -1,
      dragOverIndex: -1,
      dragPosition: ''
    }
  },
  computed: {
    visibleCount() {
      return this.visibleColumnsInternal.length
    },
    hiddenColumns() {
      return this.columns.filter(col => col.visible === false)
    },
    allVisible() {
      return this.columns.every(col => col.visible !== false)
    },
    allHidden() {
      return this.columns.every(col => col.visible === false)
    }
  },
  watch: {
    visibleColumns: {
      handler(newVal) {
        this.visibleColumnsInternal = JSON.parse(JSON.stringify(newVal))
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    handleToggleVisibility(prop, visible) {
      this.$emit('toggle-visibility', prop, visible)
    },
    handleDragStart(event, index) {
      this.draggedIndex = index
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/plain', index.toString())
    },
    handleDragEnd(event, index) {
      this.draggedIndex = -1
      this.dragOverIndex = -1
      this.dragPosition = ''
    },
    handleDragOver(event, index) {
      if (this.draggedIndex === index) return
      
      this.dragOverIndex = index
      
      const rect = event.currentTarget.getBoundingClientRect()
      const offsetY = event.clientY - rect.top
      const height = rect.height
      
      if (offsetY < height / 2) {
        this.dragPosition = 'top'
      } else {
        this.dragPosition = 'bottom'
      }
      
      event.dataTransfer.dropEffect = 'move'
    },
    handleDragLeave(event, index) {
      if (this.dragOverIndex === index) {
        this.dragOverIndex = -1
        this.dragPosition = ''
      }
    },
    handleDrop(event, index) {
      event.preventDefault()
      
      if (this.draggedIndex === index) {
        this.draggedIndex = -1
        this.dragOverIndex = -1
        this.dragPosition = ''
        return
      }
      
      const draggedItem = this.visibleColumnsInternal[this.draggedIndex]
      const newColumns = [...this.visibleColumnsInternal]
      
      newColumns.splice(this.draggedIndex, 1)
      
      let insertIndex = index
      if (this.dragPosition === 'bottom' && this.draggedIndex < index) {
        insertIndex = index
      } else if (this.dragPosition === 'bottom' && this.draggedIndex > index) {
        insertIndex = index + 1
      } else if (this.dragPosition === 'top' && this.draggedIndex < index) {
        insertIndex = index - 1
      } else if (this.dragPosition === 'top' && this.draggedIndex > index) {
        insertIndex = index
      }
      
      newColumns.splice(Math.max(0, Math.min(insertIndex, newColumns.length)), 0, draggedItem)
      
      this.visibleColumnsInternal = newColumns
      
      this.draggedIndex = -1
      this.dragOverIndex = -1
      this.dragPosition = ''
      
      this.emitReorderedColumns()
    },
    emitReorderedColumns() {
      const reorderedColumns = []
      let order = 0

      for (const col of this.visibleColumnsInternal) {
        reorderedColumns.push({
          ...col,
          order: order++,
          visible: true
        })
      }

      for (const col of this.hiddenColumns) {
        reorderedColumns.push({
          ...col,
          order: order++,
          visible: false
        })
      }

      this.$emit('reorder-columns', reorderedColumns)
    },
    handleSelectAll() {
      this.columns.forEach(col => {
        if (col.visible === false) {
          this.$emit('toggle-visibility', col.prop, true)
        }
      })
    },
    handleHideAll() {
      this.visibleColumnsInternal.forEach(col => {
        this.$emit('toggle-visibility', col.prop, false)
      })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
:root {
  --column-manager-title-color: #303133;
  --column-manager-section-color: #909399;
  --column-manager-border-color: #dcdfe6;
  --column-manager-border-light: #ebeef5;
  --column-manager-item-bg: #f5f7fa;
  --column-manager-item-active: #ecf5ff;
  --column-manager-label-color: #606266;
  --column-manager-icon-color: #c0c4cc;
  --column-manager-primary: #409eff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --column-manager-title-color: #e5e7eb;
    --column-manager-section-color: #9ca3af;
    --column-manager-border-color: #374151;
    --column-manager-border-light: #1f2937;
    --column-manager-item-bg: #1f2937;
    --column-manager-item-active: #1e3a5f;
    --column-manager-label-color: #d1d5db;
    --column-manager-icon-color: #6b7280;
    --column-manager-primary: #60a5fa;
  }
}

[data-theme='dark'] {
  --column-manager-title-color: #e5e7eb;
  --column-manager-section-color: #9ca3af;
  --column-manager-border-color: #374151;
  --column-manager-border-light: #1f2937;
  --column-manager-item-bg: #1f2937;
  --column-manager-item-active: #1e3a5f;
  --column-manager-label-color: #d1d5db;
  --column-manager-icon-color: #6b7280;
  --column-manager-primary: #60a5fa;
}

.column-manager {
  min-height: 300px;
  max-height: 450px;
  display: flex;
  flex-direction: column;

  .column-manager-header {
    .title {
      font-weight: bold;
      font-size: 14px;
      color: var(--column-manager-title-color);
    }
  }

  .column-manager-body {
    flex: 1;
    overflow-y: auto;
    padding-right: 4px;

    .section-title {
      font-size: 12px;
      color: var(--column-manager-section-color);
      margin: 8px 0;
      display: flex;
      align-items: center;

      .section-icon {
        width: 14px;
        height: 14px;
        margin-right: 4px;
      }

      &.hidden-section {
        margin-top: 16px;
        padding-top: 12px;
        border-top: 1px dashed var(--column-manager-border-color);
      }
    }

    .column-list {
      min-height: 40px;
    }

    .column-item {
      display: flex;
      align-items: center;
      padding: 6px 8px;
      margin: 2px 0;
      border-radius: 4px;
      transition: all 0.2s ease;
      user-select: none;
      position: relative;

      &:hover {
        background-color: var(--column-manager-item-bg);
      }

      &.dragging {
        opacity: 0.5;
        background-color: var(--column-manager-item-active);
      }

      &.drag-over {
        background-color: var(--column-manager-item-active);
      }

      &.drag-over-top::before,
      &.drag-over-bottom::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        height: 2px;
        background-color: var(--column-manager-primary);
      }

      &.drag-over-top::before {
        top: 0;
      }

      &.drag-over-bottom::after {
        bottom: 0;
      }

      .drag-handle {
        cursor: move;
        margin-right: 8px;
        color: var(--column-manager-icon-color);
        display: flex;
        align-items: center;
        padding: 2px;

        &:hover {
          color: var(--column-manager-primary);
        }

        &.disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }

        .drag-icon {
          width: 14px;
          height: 14px;
        }
      }

      .column-checkbox {
        flex: 1;

        .column-label {
          font-size: 13px;
          color: var(--column-manager-label-color);

          &.hidden-label {
            color: var(--column-manager-icon-color);
            text-decoration: line-through;
          }
        }
      }
    }
  }

  .column-manager-footer {
    display: flex;
    justify-content: space-between;
    padding-top: 12px;
    margin-top: 12px;
    border-top: 1px solid var(--column-manager-border-light);
  }
}
</style>
