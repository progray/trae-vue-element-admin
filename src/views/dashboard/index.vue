<template>
  <div class="dashboard-container">
    <div class="dashboard-header">
      <h2>可定制表格演示</h2>
      <div class="user-info">
        <span>当前用户: {{ name }}</span>
        <el-tag v-if="isAdmin" type="primary">管理员</el-tag>
        <el-tag v-else type="info">普通用户</el-tag>
      </div>
    </div>

    <el-alert
      v-if="isAdmin"
      title="管理员提示"
      type="success"
      :closable="false"
      show-icon
      class="admin-alert"
    >
      <template slot="title">
        <span>您是管理员，可以自定义表格样式和列布局！</span>
      </template>
      <span>点击表格右上角的</span>
      <strong>齿轮图标</strong>
      <span>管理列显示/隐藏和拖拽排序，点击</span>
      <strong>尺寸图标</strong>
      <span>调整表格样式。修改完成后记得点击"保存配置"。</span>
    </el-alert>

    <el-alert
      v-else
      title="普通用户提示"
      type="info"
      :closable="false"
      show-icon
      class="user-alert"
    >
      当前表格使用管理员配置的样式和列布局。如需自定义，请使用管理员账号登录（admin/admin）。
    </el-alert>

    <div class="table-wrapper">
      <ComplexTable
        ref="complexTable"
        table-key="user-management"
        :table-data="tableData"
        :default-columns="defaultColumns"
        stripe
        border
        :default-sort="{ prop: 'id', order: 'ascending' }"
        @sort-change="handleSortChange"
      >
        <template slot="status" slot-scope="scope">
          <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
            {{ scope.row.status === 'active' ? '启用' : '禁用' }}
          </el-tag>
        </template>
        <template slot="action" slot-scope="scope">
          <el-button type="text" size="small">编辑</el-button>
          <el-button type="text" size="small" style="color: #F56C6C">删除</el-button>
        </template>
      </ComplexTable>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ComplexTable from '@/components/ComplexTable'

export default {
  name: 'Dashboard',
  components: {
    ComplexTable
  },
  data() {
    return {
      tableData: [
        {
          id: 1,
          username: '张三',
          email: 'zhangsan@example.com',
          phone: '13800138001',
          status: 'active',
          createTime: '2024-01-15 10:30:00'
        },
        {
          id: 2,
          username: '李四',
          email: 'lisi@example.com',
          phone: '13800138002',
          status: 'active',
          createTime: '2024-01-16 14:20:00'
        },
        {
          id: 3,
          username: '王五',
          email: 'wangwu@example.com',
          phone: '13800138003',
          status: 'inactive',
          createTime: '2024-01-17 09:15:00'
        },
        {
          id: 4,
          username: '赵六',
          email: 'zhaoliu@example.com',
          phone: '13800138004',
          status: 'active',
          createTime: '2024-01-18 16:45:00'
        },
        {
          id: 5,
          username: '钱七',
          email: 'qianqi@example.com',
          phone: '13800138005',
          status: 'active',
          createTime: '2024-01-19 11:20:00'
        }
      ],
      defaultColumns: [
        {
          prop: 'id',
          label: 'ID',
          width: '80',
          visible: true,
          order: 0,
          sortable: 'custom'
        },
        {
          prop: 'username',
          label: '用户名',
          width: '150',
          visible: true,
          order: 1
        },
        {
          prop: 'email',
          label: '邮箱',
          width: '200',
          visible: true,
          order: 2
        },
        {
          prop: 'phone',
          label: '电话',
          width: '150',
          visible: true,
          order: 3
        },
        {
          prop: 'status',
          label: '状态',
          width: '100',
          visible: true,
          order: 4
        },
        {
          prop: 'createTime',
          label: '创建时间',
          width: '180',
          visible: true,
          order: 5
        },
        {
          prop: 'action',
          label: '操作',
          width: '200',
          visible: true,
          order: 6,
          fixed: 'right'
        }
      ]
    }
  },
  computed: {
    ...mapGetters(['name', 'roles']),
    isAdmin() {
      return this.roles && this.roles.includes('admin')
    }
  },
  methods: {
    handleSortChange({ prop, order }) {
      console.log('Sort changed:', prop, order)
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.dashboard-container {
  margin: 20px;

  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    h2 {
      margin: 0;
      font-size: 20px;
      color: #303133;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #606266;
    }
  }

  .admin-alert,
  .user-alert {
    margin-bottom: 20px;
  }

  .table-wrapper {
    position: relative;
    padding-top: 50px;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 20px;
    padding-top: 50px;
  }
}
</style>
