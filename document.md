# 自习室管理系统设计文档

## 1. 项目概述

### 1.1 项目背景
自习室管理系统是一个现代化的智能自习室解决方案，旨在为用户提供便捷的自习室预订、使用和管理服务。系统支持多平台部署，包括微信小程序、App和H5网页版。

### 1.2 项目目标
- 提供便捷的自习室预订服务
- 实现智能化的座位管理
- 集成在线支付功能
- 提供用户友好的界面体验
- 支持多平台访问

### 1.3 目标用户
- 学生群体（主要用户）
- 上班族
- 考研/考证人员
- 自习室管理员

## 2. 技术架构

### 2.1 前端技术栈
- **框架**: uni-app (Vue 3)
- **UI组件**: uni-ui
- **状态管理**: Pinia
- **网络请求**: uni.request
- **地图服务**: 腾讯地图API
- **二维码**: jsQR库

### 2.2 后端技术栈
- **运行环境**: Node.js
- **Web框架**: Express.js
- **数据库**: MySQL (主数据库) + Redis (缓存)
- **ORM**: Sequelize
- **身份认证**: JWT
- **文件上传**: multer
- **支付集成**: 微信支付/支付宝支付
- **消息推送**: 微信模板消息

### 2.3 部署架构
- **前端**: 微信小程序 + H5 + App
- **后端**: 云服务器 (阿里云/腾讯云)
- **数据库**: MySQL 8.0
- **CDN**: 阿里云CDN
- **SSL证书**: Let's Encrypt

## 3. 功能模块设计

### 3.1 用户模块
#### 3.1.1 用户注册/登录
- 微信授权登录
- 手机号验证登录
- 用户信息完善

#### 3.1.2 用户中心
- 个人信息管理
- 学习记录查看
- 消费记录查询
- 意见反馈

### 3.2 自习室模块
- 自习室列表与详情（固定门店，由平台配置，不提供搜索/附近/推荐入口）
- 实时座位状态

### 3.2.1 自习室列表
- 展示固定门店入口（单门店场景可直接跳转详情）
- 自习室详情展示（价格、环境、设施）

### 3.2.2 自习室详情
- 基本信息展示
- 环境图片展示
- 设施介绍
- 用户评价
- 营业时间
- 价格信息

### 3.3 预订模块
#### 3.3.1 座位预订
- 座位选择
- 时间段选择
- 价格计算
- 预订确认

#### 3.3.2 订单管理
- 订单创建
- 订单支付
- 订单状态跟踪
- 订单取消/退款

### 3.4 支付模块
#### 3.4.1 支付功能
- 微信支付集成
- 支付宝支付集成
- 支付状态回调
- 退款处理

#### 3.4.2 钱包功能
- 余额充值
- 余额消费
- 交易记录

### 3.5 二维码模块
#### 3.5.1 二维码生成
- 座位二维码生成
- 动态二维码更新
- 二维码有效期管理

#### 3.5.2 二维码识别
- 扫码签到
- 扫码离座
- 二维码验证

### 3.6 管理后台
#### 3.6.1 自习室管理
- 自习室信息管理
- 座位配置管理
- 价格设置
- 营业时间设置

#### 3.6.2 订单管理
- 订单查询
- 订单统计
- 退款处理
- 财务报表

#### 3.6.3 用户管理
- 用户信息查看
- 用户行为分析
- 黑名单管理

## 4. 数据库设计

### 4.1 用户表 (users)
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(100) UNIQUE COMMENT '微信openid',
  unionid VARCHAR(100) COMMENT '微信unionid',
  phone VARCHAR(20) UNIQUE COMMENT '手机号',
  nickname VARCHAR(50) COMMENT '昵称',
  avatar VARCHAR(255) COMMENT '头像URL',
  real_name VARCHAR(50) COMMENT '真实姓名',
  id_card VARCHAR(20) COMMENT '身份证号',
  is_verified TINYINT(1) DEFAULT 0 COMMENT '是否实名认证 0:未认证 1:已认证',
  balance DECIMAL(10,2) DEFAULT 0.00 COMMENT '账户余额',
  points INT DEFAULT 0 COMMENT '积分',
  status TINYINT(1) DEFAULT 1 COMMENT '状态 1:正常 0:禁用',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_openid (openid),
  INDEX idx_phone (phone),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
```

### 4.2 自习室表 (study_rooms)
```sql
CREATE TABLE study_rooms (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL COMMENT '自习室名称',
  address VARCHAR(255) NOT NULL COMMENT '地址',
  longitude DECIMAL(10,7) COMMENT '经度',
  latitude DECIMAL(10,7) COMMENT '纬度',
  description TEXT COMMENT '描述',
  images JSON COMMENT '图片列表',
  facilities JSON COMMENT '设施列表',
  business_hours_open TIME COMMENT '开门时间',
  business_hours_close TIME COMMENT '关门时间',
  price_per_hour DECIMAL(8,2) NOT NULL COMMENT '每小时价格',
  status TINYINT(1) DEFAULT 1 COMMENT '状态 1:营业 0:停业',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_location (longitude, latitude),
  INDEX idx_status (status),
  INDEX idx_price (price_per_hour)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='自习室表';
```

### 4.3 座位表 (seats)
```sql
CREATE TABLE seats (
  id INT PRIMARY KEY AUTO_INCREMENT,
  study_room_id INT NOT NULL COMMENT '自习室ID',
  seat_number VARCHAR(20) NOT NULL COMMENT '座位号',
  seat_type TINYINT(1) DEFAULT 1 COMMENT '座位类型 1:普通 2:VIP 3:包间',
  qr_code VARCHAR(255) COMMENT '二维码内容',
  status TINYINT(1) DEFAULT 1 COMMENT '状态 1:可用 2:占用 3:维护',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (study_room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,
  INDEX idx_study_room_id (study_room_id),
  INDEX idx_status (status),
  UNIQUE KEY uk_room_seat (study_room_id, seat_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='座位表';
```

### 4.4 订单表 (orders)
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(50) UNIQUE NOT NULL COMMENT '订单号',
  user_id INT NOT NULL COMMENT '用户ID',
  study_room_id INT NOT NULL COMMENT '自习室ID',
  seat_id INT NOT NULL COMMENT '座位ID',
  start_time DATETIME NOT NULL COMMENT '开始时间',
  end_time DATETIME NOT NULL COMMENT '结束时间',
  duration DECIMAL(4,2) NOT NULL COMMENT '时长(小时)',
  amount DECIMAL(10,2) NOT NULL COMMENT '金额',
  pay_amount DECIMAL(10,2) NOT NULL COMMENT '实付金额',
  pay_method TINYINT(1) COMMENT '支付方式 1:微信 2:支付宝 3:余额',
  pay_status TINYINT(1) DEFAULT 1 COMMENT '支付状态 1:未支付 2:已支付 3:已退款',
  order_status TINYINT(1) DEFAULT 1 COMMENT '订单状态 1:待支付 2:使用中 3:已完成 4:已取消',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (study_room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES seats(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_order_no (order_no),
  INDEX idx_pay_status (pay_status),
  INDEX idx_order_status (order_status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';
```

### 4.5 支付记录表 (payments)
```sql
CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL COMMENT '订单ID',
  user_id INT NOT NULL COMMENT '用户ID',
  amount DECIMAL(10,2) NOT NULL COMMENT '金额',
  pay_method TINYINT(1) NOT NULL COMMENT '支付方式',
  transaction_id VARCHAR(100) COMMENT '第三方交易号',
  pay_status TINYINT(1) DEFAULT 1 COMMENT '支付状态 1:处理中 2:成功 3:失败',
  pay_time DATETIME COMMENT '支付时间',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_order_id (order_id),
  INDEX idx_user_id (user_id),
  INDEX idx_transaction_id (transaction_id),
  INDEX idx_pay_status (pay_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='支付记录表';
```

### 4.6 用户行为记录表 (user_behaviors)
```sql
CREATE TABLE user_behaviors (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL COMMENT '用户ID',
  action VARCHAR(50) NOT NULL COMMENT '行为类型',
  target_id INT COMMENT '目标ID',
  target_type VARCHAR(50) COMMENT '目标类型',
  data JSON COMMENT '行为数据',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_action (action),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户行为记录表';
```

### 4.7 收藏表 (favorites)
```sql
CREATE TABLE favorites (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL COMMENT '用户ID',
  study_room_id INT NOT NULL COMMENT '自习室ID',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (study_room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,
  UNIQUE KEY uk_user_room (user_id, study_room_id),
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收藏表';
```

### 4.8 评价表 (reviews)
```sql
CREATE TABLE reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL COMMENT '用户ID',
  study_room_id INT NOT NULL COMMENT '自习室ID',
  order_id INT NOT NULL COMMENT '订单ID',
  rating TINYINT(1) NOT NULL COMMENT '评分 1-5',
  content TEXT COMMENT '评价内容',
  images JSON COMMENT '评价图片',
  status TINYINT(1) DEFAULT 1 COMMENT '状态 1:正常 0:隐藏',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (study_room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  INDEX idx_study_room_id (study_room_id),
  INDEX idx_user_id (user_id),
  INDEX idx_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价表';
```

## 5. API接口设计

### 5.1 用户相关接口
```
POST /api/user/login          // 用户登录
POST /api/user/register       // 用户注册
GET  /api/user/profile        // 获取用户信息
PUT  /api/user/profile        // 更新用户信息
POST /api/user/verify         // 实名认证
```

### 5.2 自习室相关接口
```
GET  /api/study-rooms         // 获取自习室列表
GET  /api/study-rooms/:id     // 获取自习室详情
GET  /api/study-rooms/nearby  // 获取附近自习室
```

### 5.3 座位相关接口
```
GET  /api/seats/:studyRoomId  // 获取座位列表
GET  /api/seats/:id/status    // 获取座位状态
POST /api/seats/:id/checkin   // 座位签到
POST /api/seats/:id/checkout  // 座位离座
```

### 5.4 订单相关接口
```
POST /api/orders              // 创建订单
GET  /api/orders              // 获取订单列表
GET  /api/orders/:id          // 获取订单详情
POST /api/orders/:id/cancel   // 取消订单
POST /api/orders/:id/pay      // 支付订单
```

### 5.5 支付相关接口
```
POST /api/payments/create     // 创建支付
POST /api/payments/notify     // 支付回调
POST /api/payments/refund     // 申请退款
```

## 6. 安全设计

### 6.1 身份认证
- JWT Token认证
- Token过期机制
- 刷新Token机制

### 6.2 数据安全
- 敏感数据加密存储
- HTTPS传输加密
- SQL注入防护
- XSS攻击防护

### 6.3 支付安全
- 支付签名验证
- 支付金额校验
- 防重复支付机制

## 7. 性能优化

### 7.1 前端优化
- 图片懒加载
- 组件按需加载
- 本地缓存策略
- 网络请求优化

### 7.2 后端优化
- 数据库索引优化
- Redis缓存策略
- 接口响应优化
- 并发处理优化

## 8. 监控与运维

### 8.1 日志系统
- 访问日志记录
- 错误日志记录
- 业务日志记录

### 8.2 监控系统
- 服务器监控
- 数据库监控
- 接口响应时间监控
- 错误率监控

### 8.3 告警系统
- 服务器异常告警
- 数据库异常告警
- 支付异常告警

## 9. 开发计划

### 9.1 第一阶段 (4周)
- 项目环境搭建
- 用户模块开发
- 自习室模块开发
- 基础UI界面

### 9.2 第二阶段 (4周)
- 预订模块开发
- 支付模块集成
- 二维码功能开发
- 管理后台开发

### 9.3 第三阶段 (2周)
- 系统测试
- 性能优化
- 安全加固
- 部署上线

## 10. 风险评估

### 10.1 技术风险
- 第三方支付接口稳定性
- 微信小程序审核风险
- 服务器性能瓶颈

### 10.2 业务风险
- 用户接受度
- 竞争对手分析
- 盈利模式验证

### 10.3 风险应对
- 技术方案备选
- 业务模式调整
- 市场调研验证 