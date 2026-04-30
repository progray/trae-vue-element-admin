import Mock from 'mockjs'

const tokens = {
  admin: {
    token: 'admin-token'
  },
  editor: {
    token: 'editor-token'
  }
}

const users = {
  'admin-token': {
    roles: ['admin'],
    avatar: Mock.Random.image('40x40', '#409EFF', 'Avatar'),
    name: 'Super Admin'
  },
  'editor-token': {
    roles: ['editor'],
    avatar: Mock.Random.image('40x40', '#409EFF', 'Avatar'),
    name: 'Editor'
  }
}

const fieldPolicies = {
  'admin-token': {
    salary: { visible: false, editable: true, maskType: 'hash', canRequestView: true },
    phone: { visible: false, editable: true, maskType: 'hash', canRequestView: true },
    email: { visible: false, editable: true, maskType: 'hash', canRequestView: true },
    idCard: { visible: false, editable: true, maskType: 'hash', canRequestView: true },
    bankCard: { visible: false, editable: true, maskType: 'hash', canRequestView: true }
  },
  'editor-token': {
    salary: { visible: false, editable: false, maskType: 'hash', canRequestView: false },
    phone: { visible: false, editable: false, maskType: 'hash', canRequestView: false },
    email: { visible: false, editable: false, maskType: 'hash', canRequestView: false },
    idCard: { visible: false, editable: false, maskType: 'hash', canRequestView: false },
    bankCard: { visible: false, editable: false, maskType: 'hash', canRequestView: false }
  }
}

const employeeData = [
  {
    id: 1,
    name: '张三',
    department: '技术部',
    position: '高级工程师',
    salary: 35000,
    phone: '13800138001',
    email: 'zhangsan@example.com',
    idCard: '110101199001011234',
    bankCard: '6222021234567890123',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20avatar%20portrait&image_size=square'
  },
  {
    id: 2,
    name: '李四',
    department: '产品部',
    position: '产品经理',
    salary: 28000,
    phone: '13900139002',
    email: 'lisi@example.com',
    idCard: '310101199203045678',
    bankCard: '6222029876543210987',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20product%20manager%20avatar&image_size=square'
  },
  {
    id: 3,
    name: '王五',
    department: '市场部',
    position: '市场总监',
    salary: 42000,
    phone: '13700137003',
    email: 'wangwu@example.com',
    idCard: '440101198805069012',
    bankCard: '6222025678901234567',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=marketing%20director%20professional%20portrait&image_size=square'
  },
  {
    id: 4,
    name: '赵六',
    department: '财务部',
    position: '财务经理',
    salary: 38000,
    phone: '13600136004',
    email: 'zhaoliu@example.com',
    idCard: '320101199107083456',
    bankCard: '6222023456789012345',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=finance%20manager%20professional%20portrait&image_size=square'
  },
  {
    id: 5,
    name: '钱七',
    department: '人力资源部',
    position: 'HR经理',
    salary: 25000,
    phone: '13500135005',
    email: 'qianqi@example.com',
    idCard: '510101198909107890',
    bankCard: '6222027890123456789',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hr%20manager%20professional%20portrait&image_size=square'
  }
]

export default [
  {
    url: '/user/login',
    type: 'post',
    response: config => {
      const { username } = config.body
      const token = tokens[username]

      if (!token) {
        return {
          code: 60204,
          message: 'Account and password are incorrect.'
        }
      }
      return {
        code: 20000,
        data: token
      }
    }
  },
  {
    url: '/user/info\.*',
    type: 'get',
    response: config => {
      const { token } = config.query
      const info = users[token]

      if (!info) {
        return {
          code: 50008,
          message: 'Login failed, unable to get user details.'
        }
      }

      return {
        code: 20000,
        data: info
      }
    }
  },
  {
    url: '/user/logout',
    type: 'post',
    response: () => {
      return {
        code: 20000,
        data: 'success'
      }
    }
  },
  {
    url: '/security/field-policy',
    type: 'get',
    response: config => {
      const { token } = config.query
      const policy = fieldPolicies[token]
      
      if (!policy) {
        return {
          code: 50008,
          message: 'Token invalid'
        }
      }
      
      return {
        code: 20000,
        data: {
          fieldPolicy: policy,
          sensitiveFields: Object.keys(policy)
        }
      }
    }
  },
  {
    url: '/employee/list',
    type: 'get',
    response: config => {
      const { token } = config.query
      const policy = fieldPolicies[token] || {}
      
      const maskedData = employeeData.map(employee => {
        const maskedEmployee = { ...employee }
        const fieldPolicy = {}
        
        Object.keys(policy).forEach(field => {
          fieldPolicy[field] = policy[field]
          
          if (!policy[field].visible) {
            if (policy[field].maskType === 'hash') {
              maskedEmployee[field] = generateHash(maskedEmployee[field])
            } else {
              maskedEmployee[field] = '****'
            }
            maskedEmployee[`_${field}_original`] = employee[field]
            maskedEmployee[`_${field}_masked`] = true
          }
        })
        
        maskedEmployee._fieldPolicy = fieldPolicy
        return maskedEmployee
      })
      
      return {
        code: 20000,
        data: {
          list: maskedData,
          total: maskedData.length,
          fieldPolicy: policy
        }
      }
    }
  }
]

function generateHash(value) {
  if (!value) return '****'
  const str = String(value)
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return 'HASH_' + Math.abs(hash).toString(16).substring(0, 8).toUpperCase()
}
