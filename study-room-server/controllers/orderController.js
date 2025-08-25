const Order = require('../models/Order.js')
const { Op } = require('sequelize')

const genOrderNo = ()=> 'SO' + Date.now() + Math.floor(Math.random()*1000)

const orderController = {
  create: async (req, res) => {
    try {
      const user = req.user
      const { studyRoomId, seatId, reserveDate, timeSlot, duration, amount } = req.body
      if (!studyRoomId || !seatId || !reserveDate || !timeSlot || !duration || !amount) {
        return res.status(400).json({ success: false, message: '参数不完整' })
      }
      // 冲突校验：同门店/座位/日期/时段唯一
      const exists = await Order.findOne({ where: { study_room_id: studyRoomId, seat_id: seatId, reserve_date: reserveDate, time_slot: timeSlot, order_status: { [Op.ne]: 4 } } })
      if (exists) {
        return res.status(409).json({ success: false, message: '该时段已被预约' })
      }
      const order = await Order.create({
        order_no: genOrderNo(),
        user_id: user.id,
        study_room_id: studyRoomId,
        seat_id: seatId,
        reserve_date: reserveDate,
        time_slot: timeSlot,
        duration,
        amount,
        pay_amount: amount,
        pay_status: 1,
        order_status: 1
      })
      res.json({ success: true, data: order })
    } catch (e) {
      console.error('创建订单失败', e)
      res.status(500).json({ success: false, message: '创建订单失败' })
    }
  },

  list: async (req, res) => {
    try {
      const user = req.user
      const orders = await Order.findAll({ where: { user_id: user.id }, order: [['id','DESC']] })
      res.json({ success: true, data: orders })
    } catch (e) {
      console.error('获取订单列表失败', e)
      res.status(500).json({ success: false, message: '获取订单列表失败' })
    }
  },

  detail: async (req, res) => {
    try {
      const { id } = req.params
      const user = req.user
      const order = await Order.findOne({ where: { id, user_id: user.id } })
      if (!order) return res.status(404).json({ success: false, message: '订单不存在' })
      res.json({ success: true, data: order })
    } catch (e) {
      console.error('获取订单详情失败', e)
      res.status(500).json({ success: false, message: '获取订单详情失败' })
    }
  },

  cancel: async (req, res) => {
    try {
      const { id } = req.params
      const user = req.user
      const order = await Order.findOne({ where: { id, user_id: user.id } })
      if (!order) return res.status(404).json({ success: false, message: '订单不存在' })
      if (order.order_status !== 1) return res.status(400).json({ success: false, message: '仅能取消待支付订单' })
      await order.update({ order_status: 4 })
      res.json({ success: true, message: '已取消' })
    } catch (e) {
      console.error('取消订单失败', e)
      res.status(500).json({ success: false, message: '取消失败' })
    }
  },

  pay: async (req, res) => {
    try {
      // 预留：对接微信/支付宝
      return res.json({ success: true, message: '支付占位接口' })
    } catch (e) {
      res.status(500).json({ success: false, message: '支付失败' })
    }
  }
}

module.exports = orderController 