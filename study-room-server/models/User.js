const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/database.js')

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  openid: {
    type: DataTypes.STRING(100),
    unique: true,
    comment: '微信openid'
  },
  unionid: {
    type: DataTypes.STRING(100),
    comment: '微信unionid'
  },
  phone: {
    type: DataTypes.STRING(20),
    unique: true,
    comment: '手机号'
  },
  nickname: {
    type: DataTypes.STRING(50),
    comment: '昵称'
  },
  avatar: {
    type: DataTypes.STRING(255),
    comment: '头像URL'
  },
  real_name: {
    type: DataTypes.STRING(50),
    comment: '真实姓名'
  },
  id_card: {
    type: DataTypes.STRING(20),
    comment: '身份证号'
  },
  is_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: '是否实名认证'
  },
  balance: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00,
    comment: '账户余额'
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: '积分'
  },
  status: {
    type: DataTypes.TINYINT(1),
    defaultValue: 1,
    comment: '状态 1:正常 0:禁用'
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      fields: ['openid']
    },
    {
      fields: ['phone']
    },
    {
      fields: ['status']
    }
  ]
})

module.exports = User 