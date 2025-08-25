// 基础配置
const BASE_URL = 'http://localhost:3000' // 开发环境
// const BASE_URL = 'https://your-domain.com' // 生产环境

// 请求拦截器
const requestInterceptor = (config) => {
  // 添加token
  const token = uni.getStorageSync('token')
  if (token) {
    config.header = {
      ...config.header,
      'Authorization': `Bearer ${token}`
    }
  }
  
  // 添加基础URL
  if (!config.url.startsWith('http')) {
    config.url = BASE_URL + config.url
  }
  
  return config
}

// 响应拦截器
const responseInterceptor = (response) => {
  const { statusCode, data } = response
  
  if (statusCode === 200) {
    return data
  } else if (statusCode === 401) {
    // token过期，跳转登录
    uni.removeStorageSync('token')
    uni.showToast({
      title: '登录已过期，请重新登录',
      icon: 'none'
    })
    uni.reLaunch({
      url: '/pages/login/login'
    })
    return Promise.reject(new Error('登录已过期'))
  } else {
    uni.showToast({
      title: data.message || '请求失败',
      icon: 'none'
    })
    return Promise.reject(new Error(data.message || '请求失败'))
  }
}

// 统一请求方法
const request = (options) => {
  return new Promise((resolve, reject) => {
    const config = requestInterceptor(options)
    
    uni.request({
      ...config,
      success: (res) => {
        try {
          const result = responseInterceptor(res)
          resolve(result)
        } catch (error) {
          reject(error)
        }
      },
      fail: (error) => {
        uni.showToast({
          title: '网络错误，请检查网络连接',
          icon: 'none'
        })
        reject(error)
      }
    })
  })
}

// 封装常用请求方法
export const http = {
  get: (url, params = {}) => {
    return request({
      url,
      method: 'GET',
      data: params
    })
  },
  
  post: (url, data = {}) => {
    return request({
      url,
      method: 'POST',
      data
    })
  },
  
  put: (url, data = {}) => {
    return request({
      url,
      method: 'PUT',
      data
    })
  },
  
  delete: (url, data = {}) => {
    return request({
      url,
      method: 'DELETE',
      data
    })
  }
}

export default request 