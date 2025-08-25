const User = require('../models/User.js')
const { generateToken } = require('../middleware/auth.js')

// 用户控制器
const userController = {
  // 微信登录
  wxLogin: async (req, res) => {
    try {
      const { code } = req.body
      
      if (!code) {
        return res.status(400).json({
          success: false,
          message: '缺少微信登录code'
        })
      }
      
      // 这里应该调用微信API获取用户信息
      // 由于需要微信小程序配置，这里先模拟
      const mockWxUserInfo = {
        openid: 'mock_openid_' + Date.now(),
        unionid: 'mock_unionid_' + Date.now(),
        nickname: '微信用户',
        avatar: 'https://example.com/default-avatar.png'
      }
      
      // 查找或创建用户
      let user = await User.findOne({
        where: { openid: mockWxUserInfo.openid }
      })
      
      if (!user) {
        // 创建新用户
        user = await User.create({
          openid: mockWxUserInfo.openid,
          unionid: mockWxUserInfo.unionid,
          nickname: mockWxUserInfo.nickname,
          avatar: mockWxUserInfo.avatar
        })
      }
      
      // 生成token
      const token = generateToken(user.id)
      
      res.json({
        success: true,
        message: '登录成功',
        data: {
          token,
          userInfo: {
            id: user.id,
            nickname: user.nickname,
            avatar: user.avatar,
            phone: user.phone,
            isVerified: user.is_verified,
            balance: user.balance,
            points: user.points
          }
        }
      })
    } catch (error) {
      console.error('微信登录失败:', error)
      res.status(500).json({
        success: false,
        message: '登录失败，请重试'
      })
    }
  },
  
  // 手机号登录
  phoneLogin: async (req, res) => {
    try {
      const { phone, code } = req.body
      
      if (!phone || !code) {
        return res.status(400).json({
          success: false,
          message: '缺少手机号或验证码'
        })
      }
      
      // 这里应该验证短信验证码
      // 由于需要短信服务配置，这里先模拟验证成功
      if (code !== '123456') {
        return res.status(400).json({
          success: false,
          message: '验证码错误'
        })
      }
      
      // 查找或创建用户
      let user = await User.findOne({
        where: { phone }
      })
      
      if (!user) {
        // 创建新用户
        user = await User.create({
          phone,
          nickname: `用户${phone.substring(7)}`
        })
      }
      
      // 生成token
      const token = generateToken(user.id)
      
      res.json({
        success: true,
        message: '登录成功',
        data: {
          token,
          userInfo: {
            id: user.id,
            nickname: user.nickname,
            avatar: user.avatar,
            phone: user.phone,
            isVerified: user.is_verified,
            balance: user.balance,
            points: user.points
          }
        }
      })
    } catch (error) {
      console.error('手机号登录失败:', error)
      res.status(500).json({
        success: false,
        message: '登录失败，请重试'
      })
    }
  },
  
  // 发送短信验证码
  sendSmsCode: async (req, res) => {
    try {
      const { phone } = req.body
      
      if (!phone) {
        return res.status(400).json({
          success: false,
          message: '缺少手机号'
        })
      }
      
      // 验证手机号格式
      const phoneRegex = /^1[3-9]\d{9}$/
      if (!phoneRegex.test(phone)) {
        return res.status(400).json({
          success: false,
          message: '手机号格式不正确'
        })
      }
      
      // 这里应该调用短信服务发送验证码
      // 由于需要短信服务配置，这里先模拟发送成功
      console.log(`向手机号 ${phone} 发送验证码: 123456`)
      
      res.json({
        success: true,
        message: '验证码已发送'
      })
    } catch (error) {
      console.error('发送验证码失败:', error)
      res.status(500).json({
        success: false,
        message: '发送失败，请重试'
      })
    }
  },
  
  // 获取用户信息
  getUserInfo: async (req, res) => {
    try {
      const user = req.user
      
      res.json({
        success: true,
        data: {
          id: user.id,
          nickname: user.nickname,
          avatar: user.avatar,
          phone: user.phone,
          realName: user.real_name,
          isVerified: user.is_verified,
          balance: user.balance,
          points: user.points
        }
      })
    } catch (error) {
      console.error('获取用户信息失败:', error)
      res.status(500).json({
        success: false,
        message: '获取用户信息失败'
      })
    }
  },
  
  // 更新用户信息
  updateUserInfo: async (req, res) => {
    try {
      const user = req.user
      const { nickname, avatar, realName } = req.body
      
      // 更新用户信息
      const updateData = {}
      if (nickname) updateData.nickname = nickname
      if (avatar) updateData.avatar = avatar
      if (realName) updateData.real_name = realName
      
      await user.update(updateData)
      
      res.json({
        success: true,
        message: '更新成功',
        data: {
          id: user.id,
          nickname: user.nickname,
          avatar: user.avatar,
          phone: user.phone,
          realName: user.real_name,
          isVerified: user.is_verified,
          balance: user.balance,
          points: user.points
        }
      })
    } catch (error) {
      console.error('更新用户信息失败:', error)
      res.status(500).json({
        success: false,
        message: '更新失败，请重试'
      })
    }
  },
  
  // 实名认证
  verifyIdentity: async (req, res) => {
    try {
      const user = req.user
      const { realName, idCard } = req.body
      
      if (!realName || !idCard) {
        return res.status(400).json({
          success: false,
          message: '缺少真实姓名或身份证号'
        })
      }
      
      // 这里应该调用实名认证服务
      // 由于需要实名认证服务配置，这里先模拟验证成功
      
      // 更新用户信息
      await user.update({
        real_name: realName,
        id_card: idCard,
        is_verified: true
      })
      
      res.json({
        success: true,
        message: '实名认证成功'
      })
    } catch (error) {
      console.error('实名认证失败:', error)
      res.status(500).json({
        success: false,
        message: '认证失败，请重试'
      })
    }
  },
  
  // 获取用户余额
  getBalance: async (req, res) => {
    try {
      const user = req.user
      
      res.json({
        success: true,
        data: {
          balance: user.balance
        }
      })
    } catch (error) {
      console.error('获取余额失败:', error)
      res.status(500).json({
        success: false,
        message: '获取余额失败'
      })
    }
  }
}

module.exports = userController 