import request from '@/utils/request'

export function getFieldPolicy(token) {
  return request({
    url: '/security/field-policy',
    method: 'get',
    params: { token }
  })
}

export function getEmployeeList(token) {
  return request({
    url: '/employee/list',
    method: 'get',
    params: { token }
  })
}
