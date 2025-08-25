<template>
  <view class="index-container">
    <!-- 顶部搜索栏 -->
    <view class="search-section">
      <view class="search-box">
        <uni-icons type="search" size="16" color="#999"></uni-icons>
        <input 
          class="search-input" 
          placeholder="搜索附近的自习室" 
          v-model="searchKeyword"
          @confirm="handleSearch"
        />
      </view>
    </view>
    
    <!-- 轮播图 -->
    <view class="banner-section">
      <swiper class="banner-swiper" indicator-dots autoplay circular>
        <swiper-item v-for="(banner, index) in banners" :key="index">
          <image :src="banner.image" class="banner-image" mode="aspectFill"></image>
        </swiper-item>
      </swiper>
    </view>
    
    <!-- 快捷功能 -->
    <view class="quick-actions">
      <view class="action-item" @click="navigateToRooms">
        <view class="action-icon">
          <uni-icons type="home" size="24" color="#3cc51f"></uni-icons>
        </view>
        <text class="action-text">自习室</text>
      </view>
      <view class="action-item" @click="navigateToOrders">
        <view class="action-icon">
          <uni-icons type="list" size="24" color="#007aff"></uni-icons>
        </view>
        <text class="action-text">我的订单</text>
      </view>
      <view class="action-item" @click="scanQRCode">
        <view class="action-icon">
          <uni-icons type="scan" size="24" color="#ff9500"></uni-icons>
        </view>
        <text class="action-text">扫码签到</text>
      </view>
      <view class="action-item" @click="navigateToProfile">
        <view class="action-icon">
          <uni-icons type="person" size="24" color="#5856d6"></uni-icons>
        </view>
        <text class="action-text">个人中心</text>
      </view>
    </view>

    <!-- 固定自习室 -->
    <view class="recommend-section">
      <view class="section-header">
        <text class="section-title">自习室</text>
      </view>
      <view class="room-list">
        <view 
          class="room-item" 
          @click="navigateToRoomDetail(fixedRoom.id)"
        >
          <image :src="fixedRoom.images[0]" class="room-image" mode="aspectFill"></image>
          <view class="room-info">
            <text class="room-name">{{ fixedRoom.name }}</text>
            <text class="room-address">{{ fixedRoom.address }}</text>
            <view class="room-meta">
              <text class="room-price">¥{{ fixedRoom.pricePerHour }}/小时</text>
              <text class="room-status" :class="fixedRoom.status === 1 ? 'open' : 'closed'">
                {{ fixedRoom.status === 1 ? '营业中' : '已关闭' }}
              </text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/store/user.js'

const userStore = useUserStore()

// 响应式数据
const searchKeyword = ref('')
const banners = ref([
  { image: '/static/images/banner1.jpg' },
  { image: '/static/images/banner2.jpg' },
  { image: '/static/images/banner3.jpg' }
])

// 固定自习室（仅展示一个）
const fixedRoom = ref({
  id: 1,
  name: '静心自习室',
  address: '哈尔滨市南岗区学府路88号',
  images: ['/static/images/room1.jpg'],
  pricePerHour: 15,
  status: 1
})

// 方法
const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    uni.navigateTo({
      url: `/pages/study-rooms/study-rooms?keyword=${encodeURIComponent(searchKeyword.value)}`
    })
  }
}

const navigateToRooms = () => {
  // 直接进入固定自习室详情
  navigateToRoomDetail(fixedRoom.value.id)
}

const navigateToOrders = () => {
  uni.switchTab({
    url: '/pages/orders/orders'
  })
}

const navigateToProfile = () => {
  uni.switchTab({
    url: '/pages/profile/profile'
  })
}

const navigateToRoomDetail = (roomId) => {
  uni.navigateTo({
    url: `/pages/study-room-detail/study-room-detail?id=${roomId}`
  })
}

const scanQRCode = () => {
  uni.scanCode({
    success: (res) => {
      console.log('扫码结果:', res.result)
      handleQRCodeResult(res.result)
    },
    fail: () => {
      uni.showToast({
        title: '扫码失败',
        icon: 'none'
      })
    }
  })
}

const handleQRCodeResult = (result) => {
  try {
    const data = JSON.parse(result)
    if (data.type === 'seat') {
      uni.navigateTo({
        url: `/pages/booking/booking?seatId=${data.seatId}&action=checkin`
      })
    }
  } catch (error) {
    uni.showToast({
      title: '无效的二维码',
      icon: 'none'
    })
  }
}

// 生命周期
onMounted(() => {
  userStore.checkLoginStatus()
})
</script>

<style scoped>
.index-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.search-section {
  padding: 20rpx;
  background-color: #fff;
}

.search-box {
  display: flex;
  align-items: center;
  background-color: #f8f8f8;
  border-radius: 25rpx;
  padding: 15rpx 20rpx;
}

.search-input {
  flex: 1;
  margin-left: 15rpx;
  font-size: 28rpx;
}

.banner-section {
  margin: 20rpx;
}

.banner-swiper {
  height: 300rpx;
  border-radius: 15rpx;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.quick-actions {
  display: flex;
  justify-content: space-around;
  padding: 40rpx 20rpx;
  background-color: #fff;
  margin: 20rpx;
  border-radius: 15rpx;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.action-icon {
  width: 80rpx;
  height: 80rpx;
  background-color: #f8f8f8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15rpx;
}

.action-text {
  font-size: 24rpx;
  color: #333;
}

.recommend-section {
  margin: 20rpx;
  background-color: #fff;
  border-radius: 15rpx;
  padding: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.room-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.room-item {
  display: flex;
  background-color: #f8f8f8;
  border-radius: 10rpx;
  padding: 20rpx;
}

.room-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
  margin-right: 20rpx;
}

.room-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.room-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.room-address {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
}

.room-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.room-price {
  font-size: 26rpx;
  color: #ff6b35;
  font-weight: bold;
}

.room-status {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  border-radius: 10rpx;
}

.room-status.open {
  background-color: #e8f5e8;
  color: #52c41a;
}

.room-status.closed {
  background-color: #fff2f0;
  color: #ff4d4f;
}
</style>
