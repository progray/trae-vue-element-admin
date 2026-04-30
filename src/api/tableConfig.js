import request from '@/utils/request'

export function getTableConfig(tableKey) {
  return request({
    url: '/table-config/get',
    method: 'get',
    params: { tableKey }
  })
}

export function saveTableConfig(data) {
  return request({
    url: '/table-config/save',
    method: 'post',
    data
  })
}
