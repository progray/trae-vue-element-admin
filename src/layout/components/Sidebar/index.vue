<template>
  <div :class="sidebarClass">
    <logo v-if="showLogo" :collapse="isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :unique-opened="false"
        :active-text-color="variables.menuActiveText"
        :collapse-transition="false"
        mode="vertical"
        :popper-append-to-body="true"
      >
        <sidebar-item v-for="route in permission_routes" :key="route.path" :item="route" :base-path="route.path" :sidebar-position="sidebarPosition" />
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.scss'

export default {
  name: 'Sidebar',
  components: {
    SidebarItem,
    Logo
  },
  computed: {
    ...mapGetters([
      'permission_routes',
      'sidebar'
    ]),
    ...mapState({
      sidebarPosition: state => state.settings.sidebarPosition,
      layoutMode: state => state.settings.layoutMode
    }),
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    },
    sidebarClass() {
      return {
        'has-logo': this.showLogo,
        'sidebar-left': this.sidebarPosition === 'left',
        'sidebar-right': this.sidebarPosition === 'right'
      }
    }
  },
  watch: {
    sidebarPosition(newVal) {
      this.updateMenuPopperDirection()
    }
  },
  mounted() {
    this.updateMenuPopperDirection()
  },
  methods: {
    updateMenuPopperDirection() {
      if (this.sidebarPosition === 'right') {
        document.documentElement.style.setProperty('--el-menu-popper-direction', 'left')
      } else {
        document.documentElement.style.setProperty('--el-menu-popper-direction', 'right')
      }
    }
  }
}
</script>
