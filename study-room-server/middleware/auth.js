const jwt = require('jsonwebtoken')
const User = require('../models/User.js')

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// JWT认证中间件
const authMiddleware = async (req, res, next) => {
  try {
    // 从请求头获取token
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: '未提供认证令牌'
      })
    }
    
    const token = authHeader.substring(7) // 去掉 'Bearer ' 前缀
    
    // 验证token
    const decoded = jwt.verify(token, JWT_SECRET)
    
    // 查找用户
    const user = await User.findByPk(decoded.userId)
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在'
      })
    }
    
    if (user.status === 0) {
      return res.status(401).json({
        success: false,
        message: '用户已被禁用'
      })
    }
    
    // 将用户信息添加到请求对象
    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: '无效的认证令牌'
      })
    } else if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '认证令牌已过期'
      })
    } else {
      console.error('认证中间件错误:', error)
      return res.status(500).json({
        success: false,
        message: '服务器内部错误'
      })
    }
  }
}

// 生成JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    JWT_SECRET,
    { expiresIn: '7d' } // 7天过期
  )
}

// 可选认证中间件（不强制要求登录）
const optionalAuthMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7)
      const decoded = jwt.verify(token, JWT_SECRET)
      const user = await User.findByPk(decoded.userId)
      if (user && user.status === 1) {
        req.user = user
      }
    }
    next()
  } catch (error) {
    // 可选认证失败不影响请求继续
    next()
  }
}

module.exports = {
  authMiddleware,
  optionalAuthMiddleware,
  generateToken
} 