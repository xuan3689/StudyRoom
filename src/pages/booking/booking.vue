<template>
  <view class="booking-container">
    <view class="header">
      <text class="title">预约确认</text>
    </view>

    <view class="card">
      <view class="row"><text class="label">自习室</text><text class="val">{{ roomName }}</text></view>
      <view class="row"><text class="label">座位</text><text class="val">{{ seatLabel }}</text></view>
      <view class="row"><text class="label">日期</text><text class="val">{{ date }}</text></view>
      <view class="row"><text class="label">时段</text><text class="val">{{ slot }}</text></view>
    </view>

    <view class="card">
      <view class="section-title">费用明细</view>
      <view class="row"><text class="label">单价</text><text class="val">¥{{ pricePerHour }}/小时</text></view>
      <view class="row"><text class="label">时长</text><text class="val">{{ durationHours }} 小时</text></view>
      <view class="row total"><text class="label">合计</text><text class="val">¥{{ totalAmount }}</text></view>
    </view>

    <view class="action-bar">
      <view class="summary">应付：<text class="amount">¥{{ totalAmount }}</text></view>
      <button class="pay-btn" @click="confirmBooking" :loading="loading">确认预约</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onLoad } from 'vue'
import { orderApi } from '@/api/order.js'

const roomId = ref('')
const roomName = ref('')
const seatId = ref('')
const seatLabel = ref('')
const date = ref('')
const slot = ref('')
const pricePerHour = ref(15)
const loading = ref(false)

onLoad((query)=>{
  roomId.value = query.roomId || '1'
  roomName.value = decodeURIComponent(query.roomName || '静心自习室')
  seatId.value = query.seatId || ''
  seatLabel.value = decodeURIComponent(query.seatLabel || '')
  date.value = query.date || ''
  slot.value = decodeURIComponent(query.slot || '')
  if (query.pricePerHour) pricePerHour.value = Number(query.pricePerHour)
})

const durationHours = computed(()=>{
  if (!slot.value || slot.value.indexOf('-')===-1) return 0
  const [s,e] = slot.value.split('-')
  const [sh,sm] = s.split(':').map(Number)
  const [eh,em] = e.split(':').map(Number)
  return Math.max(0, (eh*60+em - (sh*60+sm)) / 60)
})

const totalAmount = computed(()=> (durationHours.value * pricePerHour.value).toFixed(2))

const confirmBooking = async () => {
  if (!seatId.value || !date.value || !slot.value) {
    uni.showToast({ title: '信息不完整', icon: 'none' })
    return
  }
  loading.value = true
  try {
    const payload = {
      studyRoomId: Number(roomId.value),
      seatId: Number(seatId.value),
      reserveDate: date.value,
      timeSlot: slot.value,
      duration: Number(durationHours.value),
      amount: Number(totalAmount.value)
    }
    const res = await orderApi.create(payload)
    if (res.success) {
      uni.showToast({ title: '预约成功', icon: 'success' })
      setTimeout(()=>{
        uni.switchTab({ url: '/pages/orders/orders' })
      }, 800)
    } else {
      uni.showToast({ title: res.message || '预约失败', icon: 'none' })
    }
  } catch (e) {
    uni.showToast({ title: e.message || '预约失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.booking-container{min-height:100vh;background:#f5f5f5;padding:20rpx;padding-bottom:120rpx}
.header{margin-bottom:20rpx}
.title{font-size:34rpx;font-weight:700;color:#333}
.card{background:#fff;border-radius:16rpx;padding:24rpx;margin-bottom:20rpx}
.section-title{font-size:28rpx;font-weight:700;color:#333;margin-bottom:12rpx}
.row{display:flex;align-items:center;justify-content:space-between;padding:12rpx 0}
.label{font-size:26rpx;color:#666}
.val{font-size:26rpx;color:#333}
.total .label,.total .val{font-weight:700;color:#333}
.action-bar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1rpx solid #eee;padding:16rpx 20rpx;display:flex;align-items:center;gap:16rpx}
.summary{flex:1;color:#333;font-size:26rpx}
.amount{color:#ff6b35;font-weight:700}
.pay-btn{background:#007aff;color:#fff;border:none;border-radius:28rpx;height:80rpx;line-height:80rpx;padding:0 32rpx}
</style> 