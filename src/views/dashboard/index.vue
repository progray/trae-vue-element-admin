<template>
  <div class="dashboard-container" :class="{'global-blur-mode': globalBlurEnabled}">
    <div class="welcome-section">
      <h2 class="welcome-title">欢迎回来，{{ name }}！</h2>
      <p class="welcome-desc">您当前的角色：<span class="role-badge">{{ roles.join(', ') }}</span></p>
    </div>
    
    <div class="table-section">
      <h3 class="section-title">
        <svg style="display: inline-block; vertical-align: middle; margin-right: 8px;" viewBox="0 0 24 24" width="20" height="20" fill="#409EFF">
          <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
        </svg>
        员工列表（隐私保护演示）
      </h3>
      
      <div v-loading="loading" class="table-wrapper">
        <el-table
          :data="employeeList"
          border
          stripe
          style="width: 100%"
          :row-class-name="tableRowClassName"
        >
          <el-table-column
            prop="id"
            label="ID"
            width="60"
            align="center"
          />
          
          <el-table-column
            prop="name"
            label="姓名"
            width="100"
            align="center"
          />
          
          <el-table-column
            label="头像"
            width="80"
            align="center"
          >
            <template slot-scope="scope">
              <el-avatar :size="40" :src="scope.row.avatar">
                <img :src="scope.row.avatar" alt="avatar" />
              </el-avatar>
            </template>
          </el-table-column>
          
          <el-table-column
            prop="department"
            label="部门"
            width="100"
            align="center"
          />
          
          <el-table-column
            prop="position"
            label="职位"
            width="120"
            align="center"
          />
          
          <el-table-column
            prop="salary"
            label="薪资"
            width="130"
            align="center"
          >
            <template slot-scope="scope">
              <PrivacyCell
                :row="scope.row"
                :field="'salary'"
                :row-index="scope.$index"
                :value="'¥' + scope.row.salary"
              >
                <span class="number-value">¥{{ scope.row.salary }}</span>
              </PrivacyCell>
            </template>
          </el-table-column>
          
          <el-table-column
            prop="phone"
            label="手机号"
            width="150"
            align="center"
          >
            <template slot-scope="scope">
              <PrivacyCell
                :row="scope.row"
                :field="'phone'"
                :row-index="scope.$index"
                :value="scope.row.phone"
              />
            </template>
          </el-table-column>
          
          <el-table-column
            prop="email"
            label="邮箱"
            width="200"
            align="center"
          >
            <template slot-scope="scope">
              <PrivacyCell
                :row="scope.row"
                :field="'email'"
                :row-index="scope.$index"
                :value="scope.row.email"
              />
            </template>
          </el-table-column>
          
          <el-table-column
            prop="idCard"
            label="身份证号"
            width="200"
            align="center"
          >
            <template slot-scope="scope">
              <PrivacyCell
                :row="scope.row"
                :field="'idCard'"
                :row-index="scope.$index"
                :value="scope.row.idCard"
              />
            </template>
          </el-table-column>
          
          <el-table-column
            prop="bankCard"
            label="银行卡号"
            width="220"
            align="center"
          >
            <template slot-scope="scope">
              <PrivacyCell
                :row="scope.row"
                :field="'bankCard'"
                :row-index="scope.$index"
                :value="scope.row.bankCard"
              />
            </template>
          </el-table-column>
        </el-table>
      </div>
      
      <div class="table-footer">
        <el-alert
          title="隐私保护说明"
          :closable="false"
          show-icon
        >
          <template slot="default">
            <ul class="tips-list">
              <li>
                <strong>普通用户（editor）：</strong>
                薪资、手机号、邮箱、身份证、银行卡等敏感字段将被模糊处理，无法查看真实值
              </li>
              <li>
                <strong>高级管理员（admin）：</strong>
                可以查看所有敏感字段，也可以点击被模糊的单元格申请临时查看（5秒）
              </li>
              <li>
                <strong>全局模糊模式：</strong>
                点击右上角设置图标，在"安全监控仪表盘"中开启"全局一键模糊"，防止背后有人偷窥
              </li>
            </ul>
          </template>
        </el-alert>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getEmployeeList } from '@/api/privacy'
import PrivacyCell from '@/components/PrivacyCell'
import { getToken } from '@/utils/auth'

export default {
  name: 'Dashboard',
  components: {
    PrivacyCell
  },
  data() {
    return {
      loading: false,
      employeeList: []
    }
  },
  computed: {
    ...mapGetters([
      'name',
      'roles',
      'globalBlurEnabled',
      'isAdmin'
    ])
  },
  created() {
    this.fetchEmployeeList()
  },
  methods: {
    tableRowClassName({ row, rowIndex }) {
      if (rowIndex % 2 === 0) {
        return 'table-row-even'
      }
      return ''
    },
    async fetchEmployeeList() {
      this.loading = true
      try {
        const token = getToken()
        const response = await getEmployeeList(token)
        if (response.code === 20000) {
          this.employeeList = response.data.list
        }
      } catch (error) {
        console.error('获取员工列表失败:', error)
        this.$message.error('获取员工列表失败')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.dashboard-container {
  margin: 20px;
  
  &.global-blur-mode {
    img {
      filter: blur(10px) !important;
      transition: filter 0.3s ease;
    }
    
    .number-value {
      filter: blur(6px);
      transition: filter 0.3s ease;
    }
    
    .privacy-temporarily-visible {
      .number-value,
      .revealed-value {
        filter: none !important;
      }
    }
  }
}

.welcome-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 24px;
  color: #fff;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  
  .welcome-title {
    font-size: 24px;
    font-weight: 600;
    margin: 0 0 12px 0;
  }
  
  .welcome-desc {
    font-size: 16px;
    margin: 0;
    opacity: 0.9;
    
    .role-badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.2);
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 500;
      margin-left: 8px;
    }
  }
}

.table-section {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  
  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
    margin: 0 0 20px 0;
    padding-bottom: 16px;
    border-bottom: 1px solid #ebeef5;
  }
  
  .table-wrapper {
    overflow-x: auto;
  }
  
  .table-footer {
    margin-top: 24px;
    
    .tips-list {
      margin: 0;
      padding-left: 20px;
      line-height: 2;
      font-size: 14px;
      
      li:not(:last-child) {
        margin-bottom: 8px;
      }
      
      strong {
        color: #409EFF;
      }
    }
  }
}

::v-deep .el-table {
  .el-table__header-wrapper th {
    background: #f5f7fa !important;
    font-weight: 600;
    color: #606266;
  }
  
  .el-table__row {
    transition: all 0.3s ease;
    
    &:hover {
      background: #ecf5ff !important;
    }
  }
  
  .privacy-sensitive-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 36px;
  }
}
</style>
