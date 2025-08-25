const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController.js')
const { authMiddleware } = require('../middleware/auth.js')

// 用户相关路由
router.post('/wx-login', userController.wxLogin)           // 微信登录
router.post('/phone-login', userController.phoneLogin)     // 手机号登录
router.post('/send-sms', userController.sendSmsCode)       // 发送验证码
router.get('/profile', authMiddleware, userController.getUserInfo)        // 获取用户信息
router.put('/profile', authMiddleware, userController.updateUserInfo)     // 更新用户信息
router.post('/verify', authMiddleware, userController.verifyIdentity)     // 实名认证
router.get('/balance', authMiddleware, userController.getBalance)         // 获取余额

module.exports = router 