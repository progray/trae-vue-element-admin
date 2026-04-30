const getters = {
  sidebar: state => state.app.sidebar,
  device: state => state.app.device,
  language: state => state.app.language,
  size: state => state.app.size,
  visitedViews: state => state.tagsView.visitedViews,
  cachedViews: state => state.tagsView.cachedViews,
  token: state => state.user.token,
  name: state => state.user.name,
  roles: state => state.user.roles,
  avatar: state => state.user.avatar,
  permission_routes: state => state.permission.routes,
  addRoutes: state => state.permission.addRoutes,
  tableConfigs: state => state.tableConfig.configs,
  currentTableKey: state => state.tableConfig.currentTableKey
}

export default getters
