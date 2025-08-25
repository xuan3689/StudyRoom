const redis = require('redis')

// Redis配置
const redisClient = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || null,
  db: process.env.REDIS_DB || 0
})

// 连接Redis
redisClient.on('connect', () => {
  console.log('Redis连接成功')
})

redisClient.on('error', (err) => {
  console.error('Redis连接失败:', err)
})

// 封装Redis操作
const redisUtils = {
  // 设置缓存
  set: (key, value, expireTime = 3600) => {
    return new Promise((resolve, reject) => {
      redisClient.set(key, JSON.stringify(value), 'EX', expireTime, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  },
  
  // 获取缓存
  get: (key) => {
    return new Promise((resolve, reject) => {
      redisClient.get(key, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result ? JSON.parse(result) : null)
        }
      })
    })
  },
  
  // 删除缓存
  del: (key) => {
    return new Promise((resolve, reject) => {
      redisClient.del(key, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  },
  
  // 设置过期时间
  expire: (key, seconds) => {
    return new Promise((resolve, reject) => {
      redisClient.expire(key, seconds, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  }
}

module.exports = {
  redisClient,
  redisUtils
} 