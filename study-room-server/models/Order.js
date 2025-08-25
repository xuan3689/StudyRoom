const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database.js')

const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  order_no: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  study_room_id: { type: DataTypes.INTEGER, allowNull: false },
  seat_id: { type: DataTypes.INTEGER, allowNull: false },
  reserve_date: { type: DataTypes.DATEONLY, allowNull: false },
  time_slot: { type: DataTypes.STRING(32), allowNull: false },
  duration: { type: DataTypes.DECIMAL(4,2), allowNull: false },
  amount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  pay_amount: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
  pay_method: { type: DataTypes.TINYINT, allowNull: true },
  pay_status: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }, // 1未支付 2已支付 3已退款
  order_status: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 } // 1待支付 2使用中 3已完成 4已取消
}, {
  tableName: 'orders',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['order_no'] },
    { fields: ['user_id'] },
    { fields: ['study_room_id','seat_id','reserve_date','time_slot'], unique: true, name: 'uk_room_seat_date_slot' }
  ]
})

module.exports = Order 