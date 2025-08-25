<template>
  <view class="profile-container">
    <view class="header">
      <text class="title">个人中心</text>
    </view>

    <view class="card user">
      <image class="avatar" :src="user.avatar || '/static/logo.png'" mode="aspectFill" />
      <view class="uinfo">
        <text class="name">{{ user.nickname || '未登录' }}</text>
        <text class="phone">{{ user.phone || '—' }}</text>
      </view>
      <button class="login-btn" v-if="!isLogin" @click="goLogin">去登录</button>
    </view>

    <view class="card">
      <view class="row"><text class="label">账户余额</text><text class="val">¥{{ user.balance?.toFixed ? user.balance.toFixed(2) : (Number(user.balance||0)).toFixed(2) }}</text></view>
      <view class="row"><text class="label">实名认证</text><text class="val">{{ user.is_verified ? '已认证' : '未认证' }}</text></view>
    </view>

    <view class="actions">
      <button class="action" @click="goOrders">我的订单</button>
      <button class="action warn" v-if="isLogin" @click="logout">退出登录</button>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/store/user.js'

const userStore = useUserStore()
const isLogin = computed(()=> userStore.isLogin)
const user = computed(()=> userStore.userInfo || {})

const goLogin = ()=>{
  uni.reLaunch({ url: '/pages/login/login' })
}

const goOrders = ()=>{
  uni.switchTab({ url: '/pages/orders/orders' })
}

const logout = ()=>{
  userStore.logout()
}
</script>

<style scoped>
.profile-container{min-height:100vh;background:#f5f5f5;padding:20rpx}
.header{margin-bottom:20rpx}
.title{font-size:34rpx;font-weight:700;color:#333}
.card{background:#fff;border-radius:16rpx;padding:24rpx;margin-bottom:16rpx}
.user{display:flex;align-items:center;gap:16rpx}
.avatar{width:100rpx;height:100rpx;border-radius:50%}
.uinfo{flex:1}
.name{font-size:28rpx;color:#333;font-weight:700}
.phone{font-size:24rpx;color:#666;margin-top:6rpx}
.row{display:flex;align-items:center;justify-content:space-between;padding:8rpx 0}
.label{font-size:26rpx;color:#666}
.val{font-size:26rpx;color:#333}
.actions{display:flex;gap:16rpx}
.action{flex:1;height:80rpx;line-height:80rpx;text-align:center;border-radius:12rpx;background:#007aff;color:#fff}
.action.warn{background:#ff4d4f}
.login-btn{height:64rpx;line-height:64rpx;border-radius:12rpx;background:#3cc51f;color:#fff}
</style> 