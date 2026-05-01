<template>
  <div id="app" :class="{'app-loaded': settingsLoaded}">
    <router-view />
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'App',
  computed: {
    ...mapState({
      settingsLoaded: state => state.settings.settingsLoaded,
      buttonPadding: state => state.settings.buttonPadding,
      tableRowHeight: state => state.settings.tableRowHeight,
      inputPadding: state => state.settings.inputPadding,
      cardBorderRadius: state => state.settings.cardBorderRadius,
      sidebarPosition: state => state.settings.sidebarPosition,
      layoutMode: state => state.settings.layoutMode,
      uiDensity: state => state.settings.uiDensity,
      borderRadius: state => state.settings.borderRadius
    })
  },
  watch: {
    settingsLoaded: {
      immediate: true,
      handler(loaded) {
        if (loaded) {
          this.applyCssVariables()
        }
      }
    },
    buttonPadding() {
      this.applyCssVariables()
    },
    tableRowHeight() {
      this.applyCssVariables()
    },
    inputPadding() {
      this.applyCssVariables()
    },
    cardBorderRadius() {
      this.applyCssVariables()
    },
    sidebarPosition() {
      this.applyCssVariables()
    },
    layoutMode() {
      this.applyCssVariables()
    }
  },
  methods: {
    applyCssVariables() {
      const root = document.documentElement
      root.style.setProperty('--button-padding', this.buttonPadding)
      root.style.setProperty('--table-row-height', this.tableRowHeight)
      root.style.setProperty('--input-padding', this.inputPadding)
      root.style.setProperty('--card-border-radius', this.cardBorderRadius)
      root.style.setProperty('--sidebar-position', this.sidebarPosition)
      root.style.setProperty('--layout-mode', this.layoutMode)
      root.style.setProperty('--ui-density', this.uiDensity)
      root.style.setProperty('--border-radius', this.borderRadius)
    }
  }
}
</script>

<style>
:root {
  --button-padding: 12px 20px;
  --table-row-height: 48px;
  --input-padding: 0 15px;
  --card-border-radius: 4px;
  --sidebar-position: left;
  --layout-mode: side;
  --ui-density: default;
  --border-radius: default;
}
</style>
