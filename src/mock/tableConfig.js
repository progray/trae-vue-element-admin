import Mock from 'mockjs'

const tableConfigs = {}

const defaultTableConfig = {
  tableKey: 'user-management',
  style: {
    opacity: 1,
    cellPadding: '10px',
    borderWidth: '1px',
    headerGradientStart: '#409EFF',
    headerGradientEnd: '#66B1FF'
  },
  columns: [
    {
      prop: 'id',
      label: 'ID',
      width: '80',
      visible: true,
      order: 0
    },
    {
      prop: 'username',
      label: '用户名',
      width: '150',
      visible: true,
      order: 1
    },
    {
      prop: 'email',
      label: '邮箱',
      width: '200',
      visible: true,
      order: 2
    },
    {
      prop: 'phone',
      label: '电话',
      width: '150',
      visible: true,
      order: 3
    },
    {
      prop: 'status',
      label: '状态',
      width: '100',
      visible: true,
      order: 4
    },
    {
      prop: 'createTime',
      label: '创建时间',
      width: '180',
      visible: true,
      order: 5
    },
    {
      prop: 'action',
      label: '操作',
      width: '200',
      visible: true,
      order: 6
    }
  ]
}

tableConfigs['user-management'] = JSON.parse(JSON.stringify(defaultTableConfig))

export default [
  {
    url: '/table-config/get',
    type: 'get',
    response: config => {
      const { tableKey } = config.query
      const configData = tableConfigs[tableKey] || defaultTableConfig
      return {
        code: 20000,
        data: configData
      }
    }
  },
  {
    url: '/table-config/save',
    type: 'post',
    response: config => {
      const { tableKey, style, columns } = config.body
      tableConfigs[tableKey] = {
        tableKey,
        style,
        columns
      }
      return {
        code: 20000,
        data: 'success'
      }
    }
  }
]
