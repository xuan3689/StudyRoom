import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: null,
    isLogin: false
  }),
  
  getters: {
    getUserInfo: (state) => state.userInfo,
    getToken: (state) => state.token,
    getIsLogin: (state) => state.isLogin
  },
  
  actions: {
    // 设置用户信息
    setUserInfo(userInfo) {
      this.userInfo = userInfo
      this.isLogin = true
    },
    
    // 设置token
    setToken(token) {
      this.token = token
      uni.setStorageSync('token', token)
    },
    
    // 登录
    async login(loginData) {
      try {
        // 这里调用登录API
        const response = await uni.request({
          url: '/api/user/login',
          method: 'POST',
          data: loginData
        })
        
        if (response.data.success) {
          this.setUserInfo(response.data.userInfo)
          this.setToken(response.data.token)
          return { success: true }
        } else {
          return { success: false, message: response.data.message }
        }
      } catch (error) {
        console.error('登录失败:', error)
        return { success: false, message: '登录失败，请重试' }
      }
    },
    
    // 登出
    logout() {
      this.userInfo = null
      this.token = null
      this.isLogin = false
      uni.removeStorageSync('token')
      uni.reLaunch({
        url: '/pages/login/login'
      })
    },
    
    // 检查登录状态
    checkLoginStatus() {
      const token = uni.getStorageSync('token')
      if (token) {
        this.token = token
        this.isLogin = true
        return true
      }
      return false
    }
  }
}) 