import request from '@/utils/request'

export function getUserSettings(token) {
  return request({
    url: '/user/settings',
    method: 'get',
    params: { token }
  })
}

export function saveUserSettings(token, settings) {
  return request({
    url: '/user/settings',
    method: 'post',
    data: { token, settings }
  })
}
