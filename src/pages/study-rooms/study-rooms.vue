<template>
  <view class="rooms-container">
    <view class="header">
      <text class="title">自习室</text>
    </view>

    <view class="room-card" @click="goDetail(fixedRoom.id)">
      <image :src="fixedRoom.images[0]" class="cover" mode="aspectFill" />
      <view class="info">
        <text class="name">{{ fixedRoom.name }}</text>
        <text class="addr">{{ fixedRoom.address }}</text>
        <view class="meta">
          <text class="price">¥{{ fixedRoom.pricePerHour }}/小时</text>
          <text class="status" :class="fixedRoom.status===1?'open':'closed'">
            {{ fixedRoom.status===1 ? '营业中' : '已关闭' }}
          </text>
        </view>
      </view>
    </view>

    <view class="tips">当前平台仅提供固定门店预约服务</view>
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const fixedRoom = ref({
  id: 1,
  name: '静心自习室',
  address: '北京市朝阳区建国路88号',
  images: ['/static/images/room1.jpg'],
  pricePerHour: 15,
  status: 1
})

const goDetail = (id) => {
  uni.navigateTo({ url: `/pages/study-room-detail/study-room-detail?id=${id}` })
}

onMounted(() => {
  // 如仅一个门店，也可直接跳转详情，按需启用
  // goDetail(fixedRoom.value.id)
})
</script>

<style scoped>
.rooms-container{min-height:100vh;background:#f5f5f5;padding:20rpx}
.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20rpx}
.title{font-size:34rpx;font-weight:700;color:#333}
.room-card{display:flex;background:#fff;border-radius:16rpx;overflow:hidden}
.cover{width:240rpx;height:180rpx}
.info{flex:1;padding:20rpx;display:flex;flex-direction:column;justify-content:space-between}
.name{font-size:30rpx;font-weight:700;color:#333}
.addr{font-size:24rpx;color:#666;margin:8rpx 0}
.meta{display:flex;align-items:center;justify-content:space-between}
.price{font-size:26rpx;color:#ff6b35;font-weight:700}
.status{font-size:22rpx;padding:4rpx 12rpx;border-radius:10rpx}
.status.open{background:#e8f5e8;color:#52c41a}
.status.closed{background:#fff2f0;color:#ff4d4f}
.tips{margin-top:24rpx;font-size:24rpx;color:#999;text-align:center}
</style> 