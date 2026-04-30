<template>
  <div class="drawer-container">
    <div>
      <h3 class="drawer-title">{{ $t('settings.title') }}</h3>

      <div class="drawer-item">
        <span>{{ $t('settings.theme') }}</span>
        <theme-picker style="float: right;height: 26px;margin: -3px 8px 0 0;" @change="themeChange" />
      </div>

      <div class="drawer-item">
        <span>{{ $t('settings.tagsView') }}</span>
        <el-switch v-model="tagsView" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>{{ $t('settings.fixedHeader') }}</span>
        <el-switch v-model="fixedHeader" class="drawer-switch" />
      </div>

      <div class="drawer-item">
        <span>{{ $t('settings.sidebarLogo') }}</span>
        <el-switch v-model="sidebarLogo" class="drawer-switch" />
      </div>

      <div v-if="lang === 'zh'" class="drawer-item">
        <span>菜单支持拼音搜索</span>
        <el-switch v-model="supportPinyinSearch" class="drawer-switch" />
      </div>

      <div class="security-dashboard">
        <h4 class="dashboard-title">
          <svg class="el-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
          </svg>
          安全监控仪表盘
        </h4>
        
        <div class="dashboard-item">
          <span class="item-label">
            <svg class="el-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
            当前脱敏字段数
          </span>
          <span class="item-value" :class="{'danger': maskedFieldsCount > 0}">
            {{ maskedFieldsCount }} 个
          </span>
        </div>
        
        <div class="dashboard-item">
          <span class="item-label">
            <svg class="el-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
            </svg>
            敏感字段配置
          </span>
          <span class="item-value">
            {{ sensitiveFields.length }} 个字段
          </span>
        </div>
        
        <div class="dashboard-item">
          <span class="item-label">
            <svg class="el-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            当前权限级别
          </span>
          <span class="item-value" :class="{'warning': !isAdmin}">
            {{ isAdmin ? '高级管理员' : '普通用户' }}
          </span>
        </div>
        
        <div class="global-blur-switch">
          <div class="switch-label">
            <span>
              <svg style="display: inline-block; vertical-align: middle; margin-right: 6px;" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M10 9H4L2 7l2-2h6l2 2zm8 2H6l-2 2 2 2h12l2-2zm-6 6H4l2 2h6l2-2zm8-10h-6l2-2h6l-2 2z"/>
              </svg>
              全局一键模糊
            </span>
            <el-switch
              v-model="globalBlurEnabled"
              @change="handleGlobalBlurChange"
              active-color="#67C23A"
              inactive-color="#909399"
            />
          </div>
          <div class="switch-desc">
            开启后全站所有图片和数字将进入模糊态，防止背后有人偷窥。再次点击开关即可取消。
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import ThemePicker from '@/components/ThemePicker'
import { mapGetters, mapActions } from 'vuex'

export default {
  components: {
    ThemePicker
  },
  computed: {
    ...mapGetters([
      'maskedFieldsCount',
      'sensitiveFields',
      'globalBlurEnabled',
      'isAdmin'
    ]),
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
    lang() {
      return this.$store.getters.language
    }
  },
  methods: {
    ...mapActions('privacy', [
      'setGlobalBlur'
    ]),
    themeChange(val) {
      this.$store.dispatch('settings/changeSetting', {
        key: 'theme',
        value: val
      })
    },
    handleGlobalBlurChange(val) {
      this.setGlobalBlur(val)
      
      if (val) {
        this.$message({
          message: '已开启全局模糊模式，所有图片和数字已模糊处理',
          type: 'warning',
          duration: 3000
        })
      } else {
        this.$message({
          message: '已关闭全局模糊模式',
          type: 'success',
          duration: 2000
        })
      }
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
  }

  .drawer-switch {
    float: right
  }
}
</style>
