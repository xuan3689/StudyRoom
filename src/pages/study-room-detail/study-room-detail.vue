<template>
  <view class="detail-container">
    <view class="header">
      <text class="title">自习室详情</text>
    </view>

    <view class="card">
      <image class="banner" src="/static/images/room1.jpg" mode="aspectFill" />
      <view class="info">
        <text class="name">静心自习室</text>
        <text class="addr">哈尔滨市南岗区学府路88号</text>
        <view class="meta">
          <text class="price">¥{{ pricePerHour }}/小时</text>
          <text class="status" :class="isOpen ? 'open' : 'closed'">{{ isOpen ? '营业中' : '已关闭' }}</text>
        </view>
      </view>
    </view>

    <view class="card">
      <view class="section-title">选择日期</view>
      <picker mode="date" :value="selectedDate" :start="minDate" :end="maxDate" @change="onDateChange">
        <view class="picker">
          <text>{{ selectedDate }}</text>
          <uni-icons type="right" size="16" color="#999" />
        </view>
      </picker>
    </view>

    <view class="card">
      <view class="section-title">选择时段</view>
      <view class="slots">
        <view v-for="slot in timeSlots" :key="slot" class="slot" :class="{ active: selectedSlot===slot }" @click="selectedSlot=slot">
          {{ slot }}
        </view>
      </view>
    </view>

    <view class="card">
      <view class="section-title">选择座位</view>
      <view class="seats-grid">
        <view v-for="seat in seats" :key="seat.id" class="seat" :class="seatClass(seat)" @click="selectSeat(seat)">
          {{ seat.label }}
        </view>
      </view>
      <view class="legend">
        <view class="legend-item"><view class="dot free" /> 可选</view>
        <view class="legend-item"><view class="dot busy" /> 已占</view>
        <view class="legend-item"><view class="dot picked" /> 已选</view>
      </view>
    </view>

    <view class="action-bar">
      <view class="summary">
        <text>已选：{{ selectedSeat ? selectedSeat.label : '未选择' }} · {{ selectedSlot || '未选择' }}</text>
      </view>
      <button class="reserve-btn" :disabled="!canReserve" @click="goReserve">去预约</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const pricePerHour = 15
const isOpen = true

const today = new Date()
const pad = (n)=> (n<10? '0'+n : ''+n)
const toDateStr = (d)=> `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`

const selectedDate = ref(toDateStr(today))
const minDate = toDateStr(today)
const maxDate = toDateStr(new Date(today.getFullYear(), today.getMonth(), today.getDate()+14))
const onDateChange = (e)=> { selectedDate.value = e.detail.value }

const timeSlots = ref(['09:00-12:00','12:00-15:00','15:00-18:00','18:00-21:00'])
const selectedSlot = ref('')

const seats = ref(Array.from({length: 20}).map((_,i)=>({
  id: i+1,
  label: `A${i+1}`,
  status: i%7===0 ? 'busy' : 'free'
})))
const selectedSeat = ref(null)

const selectSeat = (seat)=>{
  if (seat.status==='busy') return
  selectedSeat.value = seat
}

const seatClass = (seat)=> ({
  free: seat.status==='free' && (!selectedSeat.value || selectedSeat.value.id!==seat.id),
  busy: seat.status==='busy',
  picked: selectedSeat.value && selectedSeat.value.id===seat.id
})

const canReserve = computed(()=> !!(selectedSeat.value && selectedSlot.value && selectedDate.value))

const goReserve = ()=>{
  const q = `?roomId=1&roomName=${encodeURIComponent('静心自习室')}`
    + `&seatId=${selectedSeat.value.id}&seatLabel=${encodeURIComponent(selectedSeat.value.label)}`
    + `&date=${selectedDate.value}&slot=${encodeURIComponent(selectedSlot.value)}`
    + `&pricePerHour=${pricePerHour}`
  uni.navigateTo({ url: `/pages/booking/booking${q}` })
}
</script>

<style scoped>
.detail-container{min-height:100vh;background:#f5f5f5;padding:20rpx;padding-bottom:120rpx}
.header{margin-bottom:20rpx}
.title{font-size:34rpx;font-weight:700;color:#333}
.card{background:#fff;border-radius:16rpx;padding:24rpx;margin-bottom:20rpx}
.banner{width:100%;height:300rpx;border-radius:12rpx}
.info{margin-top:16rpx}
.name{font-size:30rpx;font-weight:700;color:#333}
.addr{font-size:24rpx;color:#666;margin-top:8rpx}
.meta{display:flex;justify-content:space-between;align-items:center;margin-top:12rpx}
.price{font-size:26rpx;color:#ff6b35;font-weight:700}
.status{font-size:22rpx;padding:4rpx 12rpx;border-radius:10rpx}
.status.open{background:#e8f5e8;color:#52c41a}
.status.closed{background:#fff2f0;color:#ff4d4f}
.section-title{font-size:28rpx;font-weight:700;color:#333;margin-bottom:12rpx}
.picker{display:flex;justify-content:space-between;align-items:center;background:#f8f8f8;border-radius:12rpx;padding:20rpx}
.slots{display:flex;flex-wrap:wrap;gap:16rpx}
.slot{padding:12rpx 20rpx;border-radius:10rpx;background:#f0f0f0;color:#333;font-size:24rpx}
.slot.active{background:#3cc51f;color:#fff}
.seats-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12rpx}
.seat{height:90rpx;display:flex;align-items:center;justify-content:center;border-radius:10rpx;font-size:24rpx}
.seat.free{background:#f0f9eb;color:#52c41a;border:1rpx solid #b7eb8f}
.seat.busy{background:#fff1f0;color:#ff4d4f;border:1rpx solid #ffa39e}
.seat.picked{background:#3cc51f;color:#fff}
.legend{display:flex;gap:20rpx;margin-top:16rpx;color:#666;font-size:22rpx}
.legend-item{display:flex;align-items:center;gap:8rpx}
.dot{width:20rpx;height:20rpx;border-radius:50%}
.dot.free{background:#52c41a}
.dot.busy{background:#ff4d4f}
.dot.picked{background:#3cc51f}
.action-bar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1rpx solid #eee;padding:16rpx 20rpx;display:flex;align-items:center;gap:16rpx}
.summary{flex:1;color:#333;font-size:24rpx}
.reserve-btn{background:#3cc51f;color:#fff;border:none;border-radius:28rpx;height:80rpx;line-height:80rpx;padding:0 32rpx}
.reserve-btn:disabled{background:#ddd;color:#999}
</style> 