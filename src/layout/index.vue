<template>
  <div :class="classObj" class="app-wrapper">
    <div v-if="device==='mobile'&&sidebar.opened" class="drawer-bg" @click="handleClickOutside" />
    
    <transition name="sidebar-transition" mode="out-in">
      <sidebar v-if="layoutMode !== 'top'" class="sidebar-container" :key="sidebarPosition" />
    </transition>
    
    <div :class="mainContainerClass" class="main-container">
      <div :class="{'fixed-header':fixedHeader}" class="header-wrapper">
        <navbar />
        <tags-view v-if="needTagsView" />
      </div>
      <app-main />
      <right-panel v-if="showSettings">
        <settings />
      </right-panel>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import RightPanel from '@/components/RightPanel'
import { Navbar, Sidebar, TagsView, AppMain, Settings } from './components'
import ResizeMixin from './mixin/ResizeHandler'

export default {
  name: 'Layout',
  components: {
    Navbar,
    Sidebar,
    TagsView,
    AppMain,
    RightPanel,
    Settings
  },
  mixins: [ResizeMixin],
  computed: {
    ...mapState({
      sidebar: state => state.app.sidebar,
      device: state => state.app.device,
      showSettings: state => state.settings.showSettings,
      needTagsView: state => state.settings.tagsView,
      fixedHeader: state => state.settings.fixedHeader,
      layoutMode: state => state.settings.layoutMode,
      sidebarPosition: state => state.settings.sidebarPosition
    }),
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile',
        'layout-side': this.layoutMode === 'side',
        'layout-top': this.layoutMode === 'top',
        'layout-mix': this.layoutMode === 'mix',
        'sidebar-left': this.sidebarPosition === 'left',
        'sidebar-right': this.sidebarPosition === 'right'
      }
    },
    mainContainerClass() {
      return {
        hasTagsView: this.needTagsView,
        'layout-top': this.layoutMode === 'top'
      }
    }
  },
  methods: {
    handleClickOutside() {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  @import "~@/styles/mixin.scss";
  @import "~@/styles/variables.scss";
  .app-wrapper {
    @include clearfix;
    position: relative;
    height: 100%;
    width: 100%;
    &.mobile.openSidebar{
      position: fixed;
      top: 0;
    }
    
    &.sidebar-right {
      flex-direction: row-reverse;
      .main-container {
        .fixed-header {
          left: 0;
          right: $sideBarWidth;
        }
        &.hideSidebar .fixed-header {
          right: 54px;
        }
      }
    }
    
    &.layout-top {
      flex-direction: column;
      .main-container {
        width: 100%;
        .header-wrapper {
          width: 100%;
          .fixed-header {
            width: 100%;
            left: 0;
            right: 0;
          }
        }
      }
    }
    
    &.layout-mix {
      .sidebar-container {
        width: $sideBarWidth;
      }
    }
  }
  .drawer-bg {
    background: #000;
    opacity: 0.3;
    width: 100%;
    top: 0;
    height: 100%;
    position: absolute;
    z-index: 999;
  }
  .fixed-header {
    position: fixed;
    top: 0;
    right: 0;
    z-index: 9;
    width: calc(100% - #{$sideBarWidth});
    transition: width 0.28s;
  }
  .hideSidebar .fixed-header {
    width: calc(100% - 54px)
  }
  .mobile .fixed-header {
    width: 100%;
  }
  
  .sidebar-transition-enter-active,
  .sidebar-transition-leave-active {
    transition: all 0.3s ease;
  }
  .sidebar-transition-enter,
  .sidebar-transition-leave-to {
    opacity: 0;
    transform: translateX(-20px);
  }
  
  .header-wrapper {
    transition: all 0.3s ease;
  }
</style>
