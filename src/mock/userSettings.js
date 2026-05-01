const userSettings = {
  'admin-token': null,
  'editor-token': null
}

export default [
  {
    url: '/user/settings\.*',
    type: 'get',
    response: config => {
      const { token } = config.query
      const settings = userSettings[token]

      return {
        code: 20000,
        data: settings
      }
    }
  },
  {
    url: '/user/settings',
    type: 'post',
    response: config => {
      const { token, settings } = config.body
      userSettings[token] = settings

      return {
        code: 20000,
        data: 'success'
      }
    }
  }
]
