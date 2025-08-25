const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { testConnection } = require('./config/database.js')
const { redisClient } = require('./config/redis.js')

// 导入路由
const userRoutes = require('./routes/userRoutes.js')
const orderRoutes = require('./routes/orderRoutes.js')
const Order = require('./models/Order.js')

const app = express()
const PORT = process.env.PORT || 3000

// 中间件
app.use(helmet()) // 安全头
app.use(cors()) // 跨域
app.use(express.json()) // 解析JSON
app.use(express.urlencoded({ extended: true })) // 解析URL编码

// 静态文件服务
app.use('/uploads', express.static('uploads'))

// 路由
app.use('/api/user', userRoutes)
app.use('/api/orders', orderRoutes)

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: '服务运行正常',
    timestamp: new Date().toISOString()
  })
})

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在'
  })
})

// 错误处理中间件
app.use((error, req, res, next) => {
  console.error('服务器错误:', error)
  res.status(500).json({
    success: false,
    message: '服务器内部错误'
  })
})

// 启动服务器
const startServer = async () => {
  try {
    // 测试数据库连接
    await testConnection()
    
    if (process.env.NODE_ENV !== 'production') {
      await Order.sync()
    }

    // 启动服务器
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`)
      console.log('环境:', process.env.NODE_ENV || 'development')
    })
  } catch (error) {
    console.error('启动服务器失败:', error)
    process.exit(1)
  }
}

startServer()

module.exports = app 