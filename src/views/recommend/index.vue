<template>
  <div class="app-container">
    <div class="filter-container">
      <el-button type="primary" @click="handleAddGoods">
        添加商品
      </el-button>
      <el-button type="success" @click="handleSaveSort">
        保存排序
      </el-button>
    </div>

    <el-table
      v-loading="listLoading"
      :data="goodsList"
      border
      style="width: 100%"
      row-key="id"
      :row-class-name="getRowClassName"
    >
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column label="商品图" width="100" align="center">
        <template slot-scope="">
          <el-image
            :src="getPlaceholderImage"
            fit="cover"
            style="width: 80px; height: 80px"
          />
        </template>
      </el-table-column>
      <el-table-column prop="title" label="标题" min-width="200">
        <template slot-scope="{ row }">
          <span>{{ row.title }}</span>
          <span v-if="!row.status" class="offline-tag">(已下线)</span>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="当前状态" width="120" align="center">
        <template slot-scope="{ row }">
          <el-switch
            v-model="row.status"
            active-color="#13ce66"
            inactive-color="#ff4949"
            @change="handleStatusChange(row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120" align="center">
        <template slot-scope="{ row }">
          <el-button type="text" size="small" @click="handleDelete(row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import Sortable from 'sortablejs'

export default {
  name: 'RecommendConfig',
  data() {
    return {
      listLoading: false,
      goodsList: [
        { id: 1, title: '商品1', status: true, sort: 1 },
        { id: 2, title: '商品2', status: true, sort: 2 },
        { id: 3, title: '商品3', status: false, sort: 3 },
        { id: 4, title: '商品4', status: true, sort: 4 },
        { id: 5, title: '商品5', status: true, sort: 5 }
      ]
    }
  },
  computed: {
    getPlaceholderImage() {
      return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20placeholder%20image&image_size=square`
    }
  },
  mounted() {
    this.initSortable()
  },
  methods: {
    initSortable() {
      const el = this.$el.querySelectorAll('.el-table__body-wrapper > table > tbody')[0]
      Sortable.create(el, {
        handle: '.el-table__row',
        animation: 150,
        onEnd: (evt) => {
          const { oldIndex, newIndex } = evt
          if (oldIndex !== newIndex) {
            const movedItem = this.goodsList.splice(oldIndex, 1)[0]
            this.goodsList.splice(newIndex, 0, movedItem)
            // 更新排序值
            this.goodsList.forEach((item, index) => {
              item.sort = index + 1
            })
          }
        }
      })
    },
    getRowClassName({ row }) {
      return row.status ? '' : 'offline-row'
    },
    handleAddGoods() {
      this.$message.success('添加商品成功')
    },
    handleSaveSort() {
      this.$message.success('排序保存成功')
    },
    handleStatusChange(row) {
      this.$message.success('状态更新成功')
    },
    handleDelete(row) {
      this.$confirm('确定要删除该商品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.goodsList.findIndex(item => item.id === row.id)
        if (index !== -1) {
          this.goodsList.splice(index, 1)
          this.$message.success('删除成功')
        }
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.filter-container {
  margin-bottom: 20px;
}

.el-table__row.offline-row {
  color: #c0c4cc !important;
}

.offline-tag {
  color: #ff4949;
  margin-left: 8px;
}
</style>
