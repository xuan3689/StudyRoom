import { http } from '@/utils/request.js'

// 用户相关API
export const userApi = {
  // 微信登录
  wxLogin: (code) => {
    return http.post('/api/user/wx-login', { code })
  },
  
  // 手机号登录
  phoneLogin: (phone, code) => {
    return http.post('/api/user/phone-login', { phone, code })
  },
  
  // 发送验证码
  sendSmsCode: (phone) => {
    return http.post('/api/user/send-sms', { phone })
  },
  
  // 获取用户信息
  getUserInfo: () => {
    return http.get('/api/user/profile')
  },
  
  // 更新用户信息
  updateUserInfo: (userInfo) => {
    return http.put('/api/user/profile', userInfo)
  },
  
  // 实名认证
  verifyIdentity: (realName, idCard) => {
    return http.post('/api/user/verify', { realName, idCard })
  },
  
  // 获取用户余额
  getBalance: () => {
    return http.get('/api/user/balance')
  },
  
  // 充值
  recharge: (amount, payMethod) => {
    return http.post('/api/user/recharge', { amount, payMethod })
  }
} 