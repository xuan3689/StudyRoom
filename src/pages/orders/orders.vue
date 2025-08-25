<template>
  <view class="orders-container">
    <view class="header">
      <text class="title">我的订单</text>
    </view>

    <view v-if="loading" class="empty">加载中...</view>
    <view v-else-if="orders.length===0" class="empty">暂无订单</view>

    <view v-for="order in orders" :key="order.id" class="order-card" @click="goDetail(order)">
      <view class="row top">
        <text class="room">{{ order.study_room_id ? '静心自习室' : '自习室' }}</text>
        <text class="status" :class="statusMap[order.order_status]">{{ statusText(order.order_status) }}</text>
      </view>
      <view class="row"><text class="label">日期</text><text class="val">{{ order.reserve_date }} {{ order.time_slot }}</text></view>
      <view class="row"><text class="label">座位</text><text class="val">{{ seatLabel(order.seat_id) }}</text></view>
      <view class="row total"><text class="label">金额</text><text class="val">¥{{ Number(order.amount).toFixed(2) }}</text></view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { orderApi } from '@/api/order.js'

const orders = ref([])
const loading = ref(false)

const statusMap = { 1:'pending', 2:'paid', 3:'used', 4:'cancelled' }
const statusText = (s)=> ({ 1:'待支付', 2:'已支付', 3:'已使用', 4:'已取消' }[s] || s)
const seatLabel = (id)=> `A${id}`

const fetchOrders = async ()=>{
  loading.value = true
  try {
    const res = await orderApi.list()
    orders.value = res.data || []
  } catch (e) {
    uni.showToast({ title: '加载订单失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

onMounted(fetchOrders)

const goDetail = (order)=>{
  uni.showToast({ title: `订单#${order.id}`, icon: 'none' })
}
</script>

<style scoped>
.orders-container{min-height:100vh;background:#f5f5f5;padding:20rpx}
.header{margin-bottom:20rpx}
.title{font-size:34rpx;font-weight:700;color:#333}
.empty{color:#999;text-align:center;margin-top:60rpx}
.order-card{background:#fff;border-radius:16rpx;padding:24rpx;margin-bottom:16rpx}
.row{display:flex;align-items:center;justify-content:space-between;padding:6rpx 0}
.top{padding-bottom:12rpx;border-bottom:1rpx solid #f0f0f0;margin-bottom:12rpx}
.room{font-size:28rpx;color:#333;font-weight:700}
.status{font-size:22rpx;padding:4rpx 12rpx;border-radius:10rpx}
.status.pending{background:#fff7e6;color:#fa8c16}
.status.paid{background:#e6fffb;color:#13c2c2}
.status.used{background:#f6ffed;color:#52c41a}
.status.cancelled{background:#fff1f0;color:#ff4d4f}
.label{font-size:24rpx;color:#666}
.val{font-size:24rpx;color:#333}
.total .label,.total .val{font-weight:700}
</style> 