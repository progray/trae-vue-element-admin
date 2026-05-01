<template>
  <div class="navbar">
    <hamburger 
      v-if="layoutMode !== 'top'" 
      :toggle-click="toggleSideBar" 
      :is-active="sidebar.opened" 
      class="hamburger-container" 
    />
    
    <transition name="fade-transition">
      <div v-if="layoutMode === 'top'" class="top-menu-container">
        <div class="logo-top" v-if="showLogo">
          <img :src="logoImg" class="logo-img" />
          <span class="logo-text">{{ title }}</span>
        </div>
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          :background-color="variables.menuBg"
          :text-color="variables.menuText"
          :active-text-color="variables.menuActiveText"
        >
          <template v-for="route in permission_routes">
            <el-menu-item
              v-if="!route.hidden && (!route.children || hasOneShowingChild(route.children))"
              :key="route.path"
              :index="resolvePath(route.path)"
              @click="handleMenuClick(route)"
            >
              <svg-icon v-if="route.meta && route.meta.icon" :icon-class="route.meta.icon" />
              <span>{{ generateTitle(route.meta && route.meta.title) }}</span>
            </el-menu-item>
            <el-submenu
              v-else-if="!route.hidden && route.children && route.children.length > 0"
              :key="route.path"
              :index="resolvePath(route.path)"
            >
              <template slot="title">
                <svg-icon v-if="route.meta && route.meta.icon" :icon-class="route.meta.icon" />
                <span>{{ generateTitle(route.meta && route.meta.title) }}</span>
              </template>
              <el-menu-item
                v-for="child in route.children"
                :key="child.path"
                :index="resolvePath(child.path)"
                @click="handleMenuClick(child)"
              >
                <span>{{ generateTitle(child.meta && child.meta.title) }}</span>
              </el-menu-item>
            </el-submenu>
          </template>
        </el-menu>
      </div>
    </transition>
    
    <breadcrumb v-if="showBreadcrumb && layoutMode !== 'top'" class="breadcrumb-container" />
    
    <div class="right-menu">
      <template v-if="device!=='mobile'">
        <search class="right-menu-item" />
        <screenfull class="right-menu-item hover-effect" />
        <el-tooltip :content="$t('navbar.size')" effect="dark" placement="bottom">
          <size-select class="right-menu-item hover-effect" />
        </el-tooltip>
        <lang-select class="right-menu-item hover-effect" />
      </template>
      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
        <div class="avatar-wrapper">
          <img :src="avatar" class="user-avatar">
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown" class="user-dropdown">
          <router-link class="inlineBlock" to="/">
            <el-dropdown-item>
              {{ $t('navbar.dashboard') }}
            </el-dropdown-item>
          </router-link>
          <el-dropdown-item divided @click.native="logout">
            <span style="display:block;">{{ $t('navbar.logOut') }}</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import path from 'path'
import { mapGetters, mapState } from 'vuex'
import Breadcrumb from '@/components/Breadcrumb'
import Hamburger from '@/components/Hamburger'
import Screenfull from '@/components/Screenfull'
import SizeSelect from '@/components/SizeSelect'
import LangSelect from '@/components/LangSelect'
import Search from '@/components/HeaderSearch'
import variables from '@/styles/variables.scss'
import defaultSettings from '@/settings'
import { generateTitle } from '@/utils/i18n'
import { isExternal } from '@/utils/validate'

export default {
  name: 'Navbar',
  components: {
    Breadcrumb,
    Hamburger,
    Screenfull,
    SizeSelect,
    LangSelect,
    Search
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'device',
      'permission_routes'
    ]),
    ...mapState({
      layoutMode: state => state.settings.layoutMode,
      showBreadcrumb: state => state.settings.showBreadcrumb,
      showLogo: state => state.settings.sidebarLogo
    }),
    variables() {
      return variables
    },
    title() {
      return defaultSettings.title
    },
    logoImg() {
      return 'https://wpimg.wallstcn.com/69a1c46c-eb1c-4b46-8bd4-e19cbaa51fa8.png'
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    }
  },
  methods: {
    generateTitle,
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    async logout() {
      await this.$store.dispatch('user/logout')
      this.$router.push(`/login?redirect=${this.$route.fullPath}`)
    },
    hasOneShowingChild(children = []) {
      if (!children || children.length === 0) return true
      const showingChildren = children.filter(item => !item.hidden)
      return showingChildren.length <= 1
    },
    resolvePath(routePath) {
      if (isExternal(routePath)) {
        return routePath
      }
      return path.resolve('/', routePath)
    },
    handleMenuClick(route) {
      if (isExternal(route.path)) {
        window.open(route.path)
      } else {
        this.$router.push(route.path)
      }
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  @import "~@/styles/variables.scss";
  
  .top-menu-container {
    display: flex;
    align-items: center;
    height: 100%;
    padding-left: 20px;
    
    .logo-top {
      display: flex;
      align-items: center;
      margin-right: 20px;
      padding-right: 20px;
      border-right: 1px solid rgba(0, 0, 0, 0.1);
      
      .logo-img {
        width: 32px;
        height: 32px;
        vertical-align: middle;
      }
      
      .logo-text {
        margin-left: 12px;
        font-size: 18px;
        font-weight: 600;
        color: #303133;
        white-space: nowrap;
      }
    }
    
    .el-menu {
      border: none;
      background: transparent !important;
      height: 100%;
    }
    
    .el-menu-item,
    .el-submenu__title {
      height: 100%;
      line-height: 50px;
      border-bottom: 3px solid transparent;
      transition: all 0.3s;
      
      &:hover {
        background-color: rgba(64, 158, 255, 0.1) !important;
      }
      
      &.is-active {
        border-bottom-color: $menuActiveText;
      }
    }
    
    .el-submenu {
      height: 100%;
      
      .el-menu {
        background: #fff !important;
      }
    }
  }
  
  .fade-transition-enter-active,
  .fade-transition-leave-active {
    transition: opacity 0.3s ease;
  }
  .fade-transition-enter,
  .fade-transition-leave-to {
    opacity: 0;
  }
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
  .navbar {
    height: 50px;
    overflow: hidden;
    position: relative;
    background: #fff;
    box-shadow: 0 1px 4px rgba(0,21,41,.08);
    .hamburger-container {
      line-height: 46px;
      height: 100%;
      float: left;
      cursor: pointer;
      transition: background .3s;
      &:hover {
        background: rgba(0, 0, 0, .025)
      }
    }
    .breadcrumb-container {
      float: left;
    }
    .errLog-container {
      display: inline-block;
      vertical-align: top;
    }
    .right-menu {
      float: right;
      height: 100%;
      line-height: 50px;
      &:focus {
        outline: none;
      }
      .right-menu-item {
        display: inline-block;
        padding: 0 8px;
        height: 100%;
        font-size: 18px;
        color: #5a5e66;
        vertical-align: text-bottom;
        &.hover-effect {
          cursor: pointer;
          transition: background .3s;
          &:hover {
            background: rgba(0, 0, 0, .025)
          }
        }
      }
      .avatar-container {
        margin-right: 30px;
        .avatar-wrapper {
          margin-top: 5px;
          position: relative;
          .user-avatar {
            cursor: pointer;
            width: 40px;
            height: 40px;
            border-radius: 10px;
          }
          .el-icon-caret-bottom {
            cursor: pointer;
            position: absolute;
            right: -20px;
            top: 25px;
            font-size: 12px;
          }
        }
      }
    }
  }
</style>
