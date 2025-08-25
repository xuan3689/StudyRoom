<template>
  <view class="login-container">
    <!-- 顶部Logo -->
    <view class="logo-section">
      <image src="/static/logo.png" class="logo" mode="aspectFit"></image>
      <text class="app-name">自习室</text>
      <text class="app-slogan">专注学习，高效自习</text>
    </view>
    
    <!-- 登录表单 -->
    <view class="login-form">
      <!-- 微信登录 -->
      <button 
        class="login-btn wechat-btn" 
        @click="handleWechatLogin"
        :loading="wechatLoading"
      >
        <uni-icons type="weixin" size="20" color="#fff"></uni-icons>
        <text>微信一键登录</text>
      </button>
      
      <!-- 分割线 -->
      <view class="divider">
        <text class="divider-text">或</text>
      </view>
      
      <!-- 手机号登录 -->
      <view class="phone-login">
        <view class="input-group">
          <uni-icons type="phone" size="20" color="#999"></uni-icons>
          <input 
            class="phone-input" 
            type="number" 
            placeholder="请输入手机号" 
            v-model="phone"
            maxlength="11"
          />
        </view>
        
        <view class="input-group">
          <uni-icons type="locked" size="20" color="#999"></uni-icons>
          <input 
            class="code-input" 
            type="number" 
            placeholder="请输入验证码" 
            v-model="code"
            maxlength="6"
          />
          <button 
            class="send-code-btn" 
            @click="sendCode"
            :disabled="countdown > 0"
          >
            {{ countdown > 0 ? `${countdown}s` : '发送验证码' }}
          </button>
        </view>
        
        <button 
          class="login-btn phone-login-btn" 
          @click="handlePhoneLogin"
          :loading="phoneLoading"
          :disabled="!phone || !code"
        >
          手机号登录
        </button>
      </view>
    </view>
    
    <!-- 底部协议 -->
    <view class="agreement">
      <text class="agreement-text">
        登录即表示同意
        <text class="link" @click="showAgreement">《用户协议》</text>
        和
        <text class="link" @click="showPrivacy">《隐私政策》</text>
      </text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/store/user.js'
import { userApi } from '@/api/user.js'

const userStore = useUserStore()

// 响应式数据
const phone = ref('')
const code = ref('')
const wechatLoading = ref(false)
const phoneLoading = ref(false)
const countdown = ref(0)

// 微信登录
const handleWechatLogin = async () => {
  wechatLoading.value = true
  
  try {
    // 获取微信登录code
    const loginResult = await uni.login({
      provider: 'weixin'
    })
    
    if (loginResult.code) {
      // 调用后端微信登录接口
      const response = await userApi.wxLogin(loginResult.code)
      
      if (response.success) {
        userStore.setUserInfo(response.data.userInfo)
        userStore.setToken(response.data.token)
        
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        })
        
        // 跳转到首页
        setTimeout(() => {
          uni.switchTab({
            url: '/pages/index/index'
          })
        }, 1500)
      } else {
        uni.showToast({
          title: response.message || '登录失败',
          icon: 'none'
        })
      }
    } else {
      uni.showToast({
        title: '微信登录失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('微信登录失败:', error)
    uni.showToast({
      title: '登录失败，请重试',
      icon: 'none'
    })
  } finally {
    wechatLoading.value = false
  }
}

// 发送验证码
const sendCode = async () => {
  if (!phone.value) {
    uni.showToast({
      title: '请输入手机号',
      icon: 'none'
    })
    return
  }
  
  if (!/^1[3-9]\d{9}$/.test(phone.value)) {
    uni.showToast({
      title: '请输入正确的手机号',
      icon: 'none'
    })
    return
  }
  
  try {
    const response = await userApi.sendSmsCode(phone.value)
    
    if (response.success) {
      uni.showToast({
        title: '验证码已发送',
        icon: 'success'
      })
      
      // 开始倒计时
      countdown.value = 60
      const timer = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    } else {
      uni.showToast({
        title: response.message || '发送失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('发送验证码失败:', error)
    uni.showToast({
      title: '发送失败，请重试',
      icon: 'none'
    })
  }
}

// 手机号登录
const handlePhoneLogin = async () => {
  if (!phone.value || !code.value) {
    uni.showToast({
      title: '请输入手机号和验证码',
      icon: 'none'
    })
    return
  }
  
  phoneLoading.value = true
  
  try {
    const response = await userApi.phoneLogin(phone.value, code.value)
    
    if (response.success) {
      userStore.setUserInfo(response.data.userInfo)
      userStore.setToken(response.data.token)
      
      uni.showToast({
        title: '登录成功',
        icon: 'success'
      })
      
      // 跳转到首页
      setTimeout(() => {
        uni.switchTab({
          url: '/pages/index/index'
        })
      }, 1500)
    } else {
      uni.showToast({
        title: response.message || '登录失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('手机号登录失败:', error)
    uni.showToast({
      title: '登录失败，请重试',
      icon: 'none'
    })
  } finally {
    phoneLoading.value = false
  }
}

// 显示用户协议
const showAgreement = () => {
  uni.navigateTo({
    url: '/pages/agreement/agreement'
  })
}

// 显示隐私政策
const showPrivacy = () => {
  uni.navigateTo({
    url: '/pages/privacy/privacy'
  })
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  padding: 0 40rpx;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0 80rpx;
}

.logo {
  width: 120rpx;
  height: 120rpx;
  margin-bottom: 30rpx;
}

.app-name {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 15rpx;
}

.app-slogan {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.login-form {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  margin-bottom: 40rpx;
}

.login-btn {
  width: 100%;
  height: 90rpx;
  border-radius: 45rpx;
  border: none;
  font-size: 32rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.wechat-btn {
  background-color: #07c160;
  color: #fff;
}

.wechat-btn text {
  margin-left: 15rpx;
}

.phone-login-btn {
  background-color: #007aff;
  color: #fff;
}

.phone-login-btn:disabled {
  background-color: #ccc;
  color: #999;
}

.divider {
  position: relative;
  text-align: center;
  margin: 40rpx 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1rpx;
  background-color: #e5e5e5;
}

.divider-text {
  background-color: #fff;
  padding: 0 30rpx;
  color: #999;
  font-size: 26rpx;
}

.input-group {
  display: flex;
  align-items: center;
  background-color: #f8f8f8;
  border-radius: 45rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
  height: 90rpx;
}

.phone-input,
.code-input {
  flex: 1;
  margin-left: 20rpx;
  font-size: 28rpx;
}

.send-code-btn {
  background-color: #007aff;
  color: #fff;
  border: none;
  border-radius: 25rpx;
  padding: 15rpx 30rpx;
  font-size: 24rpx;
  margin-left: 20rpx;
}

.send-code-btn:disabled {
  background-color: #ccc;
  color: #999;
}

.agreement {
  text-align: center;
  padding-bottom: 40rpx;
}

.agreement-text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
}

.link {
  color: #fff;
  text-decoration: underline;
}
</style> 