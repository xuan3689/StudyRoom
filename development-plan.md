# 自习室管理系统开发计划

## 📋 开发概览

### 技术栈
- **前端**: uni-app (Vue 3) + uni-ui + Pinia
- **后端**: Node.js + Express + MySQL + Redis
- **支付**: 微信支付/支付宝支付
- **部署**: 云服务器 + CDN

### 开发周期
- **总周期**: 10周
- **第一阶段**: 4周 (基础功能)
- **第二阶段**: 4周 (核心功能)
- **第三阶段**: 2周 (优化上线)

## 🚀 第一阶段：项目基础搭建 (4周)

### 第1周：环境搭建与基础架构

#### 1.1 前端项目初始化
```bash
# 1. 安装依赖
npm install pinia @dcloudio/uni-ui
npm install jsqr qrcode

# 2. 创建项目结构
src/
├── components/          # 公共组件
├── pages/              # 页面
├── store/              # 状态管理
├── utils/              # 工具函数
├── api/                # API接口
├── static/             # 静态资源
└── styles/             # 样式文件
```

#### 1.2 后端项目初始化
```bash
# 1. 创建后端项目
mkdir study-room-server
cd study-room-server
npm init -y

# 2. 安装依赖
npm install express mysql2 sequelize redis jsonwebtoken multer cors helmet
npm install nodemon --save-dev

# 3. 创建项目结构
server/
├── config/             # 配置文件
├── controllers/        # 控制器
├── models/             # 数据模型
├── routes/             # 路由
├── middleware/         # 中间件
├── utils/              # 工具函数
└── uploads/            # 上传文件
```

#### 1.3 数据库初始化
```sql
-- 1. 创建数据库
CREATE DATABASE study_room_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. 执行数据库建表脚本
-- (使用document.md中的SQL语句)
```

### 第2周：用户模块开发

#### 2.1 前端用户模块
- 登录页面 (`pages/login/login.vue`)
- 用户信息页面 (`pages/profile/profile.vue`)
- 用户状态管理 (`store/user.js`)
- API接口封装 (`api/user.js`)

#### 2.2 后端用户模块
- 用户模型 (`models/User.js`)
- 用户控制器 (`controllers/userController.js`)
- 用户路由 (`routes/userRoutes.js`)
- JWT认证中间件 (`middleware/auth.js`)

#### 2.3 微信登录集成
- 微信小程序登录
- 获取用户信息
- 生成JWT Token

### 第3周：自习室模块开发

#### 3.1 前端自习室模块
- 自习室列表页面 (`pages/study-rooms/study-rooms.vue`)
- 自习室详情页面 (`pages/study-room-detail/study-room-detail.vue`)
- 自习室状态管理 (`store/studyRoom.js`)
- 地图集成 (腾讯地图API)

#### 3.2 后端自习室模块
- 自习室模型 (`models/StudyRoom.js`)
- 座位模型 (`models/Seat.js`)
- 自习室控制器 (`controllers/studyRoomController.js`)
- 自习室路由 (`routes/studyRoomRoutes.js`)

### 第4周：基础UI与导航

#### 4.1 前端UI组件
- 公共组件开发 (`components/`)
- TabBar导航
- 页面布局优化
- 样式统一

#### 4.2 后端基础功能
- 错误处理中间件
- 日志系统
- 数据库连接配置
- 基础API测试

## 🔧 第二阶段：核心功能开发 (4周)

### 第5周：预订模块开发

#### 5.1 前端预订功能
- 座位选择页面 (`pages/booking/booking.vue`)
- 时间段选择组件
- 价格计算逻辑
- 预订确认流程

#### 5.2 后端预订功能
- 订单模型 (`models/Order.js`)
- 预订控制器 (`controllers/bookingController.js`)
- 座位状态管理
- 时间冲突检测

### 第6周：支付模块集成

#### 6.1 前端支付功能
- 支付页面开发
- 微信支付集成
- 支付宝支付集成
- 支付状态处理

#### 6.2 后端支付功能
- 支付模型 (`models/Payment.js`)
- 支付控制器 (`controllers/paymentController.js`)
- 微信支付SDK集成
- 支付宝支付SDK集成
- 支付回调处理

### 第7周：二维码功能开发

#### 7.1 前端二维码功能
- 二维码生成组件
- 扫码功能集成
- 签到/离座流程

#### 7.2 后端二维码功能
- 二维码生成服务
- 扫码验证逻辑
- 座位状态更新

### 第8周：订单管理模块

#### 8.1 前端订单管理
- 订单列表页面 (`pages/orders/orders.vue`)
- 订单详情页面
- 订单状态跟踪
- 取消/退款功能

#### 8.2 后端订单管理
- 订单查询接口
- 订单状态管理
- 退款处理逻辑
- 订单统计功能

## ⚡ 第三阶段：优化与上线 (2周)

### 第9周：性能优化与测试

#### 9.1 前端优化
- 图片懒加载
- 组件按需加载
- 网络请求优化
- 缓存策略

#### 9.2 后端优化
- 数据库索引优化
- Redis缓存集成
- 接口响应优化
- 并发处理优化

#### 9.3 系统测试
- 功能测试
- 性能测试
- 安全测试
- 兼容性测试

### 第10周：部署上线

#### 10.1 服务器部署
- 云服务器配置
- 数据库部署
- Nginx配置
- SSL证书配置

#### 10.2 小程序发布
- 微信小程序审核
- 版本发布
- 监控配置
- 日志收集

## 📁 项目文件结构

### 前端结构
```
src/
├── pages/
│   ├── index/                 # 首页
│   ├── login/                 # 登录页
│   ├── study-rooms/           # 自习室列表
│   ├── study-room-detail/     # 自习室详情
│   ├── booking/               # 预订页面
│   ├── orders/                # 订单页面
│   └── profile/               # 个人中心
├── components/
│   ├── SeatCard.vue           # 座位卡片
│   ├── StudyRoomCard.vue      # 自习室卡片
│   ├── OrderCard.vue          # 订单卡片
│   ├── QRCodeScanner.vue      # 二维码扫描
│   └── PaymentModal.vue       # 支付弹窗
├── store/
│   ├── user.js                # 用户状态
│   ├── studyRoom.js           # 自习室状态
│   ├── order.js               # 订单状态
│   └── index.js               # 状态管理入口
├── api/
│   ├── user.js                # 用户API
│   ├── studyRoom.js           # 自习室API
│   ├── order.js               # 订单API
│   └── payment.js             # 支付API
├── utils/
│   ├── request.js             # 网络请求
│   ├── auth.js                # 认证工具
│   ├── qrcode.js              # 二维码工具
│   └── date.js                # 日期工具
└── static/
    ├── tabbar/                # TabBar图标
    ├── images/                # 图片资源
    └── icons/                 # 图标资源
```

### 后端结构
```
server/
├── config/
│   ├── database.js            # 数据库配置
│   ├── redis.js               # Redis配置
│   └── app.js                 # 应用配置
├── models/
│   ├── User.js                # 用户模型
│   ├── StudyRoom.js           # 自习室模型
│   ├── Seat.js                # 座位模型
│   ├── Order.js               # 订单模型
│   └── Payment.js             # 支付模型
├── controllers/
│   ├── userController.js      # 用户控制器
│   ├── studyRoomController.js # 自习室控制器
│   ├── bookingController.js   # 预订控制器
│   ├── orderController.js     # 订单控制器
│   └── paymentController.js   # 支付控制器
├── routes/
│   ├── userRoutes.js          # 用户路由
│   ├── studyRoomRoutes.js     # 自习室路由
│   ├── orderRoutes.js         # 订单路由
│   └── paymentRoutes.js       # 支付路由
├── middleware/
│   ├── auth.js                # 认证中间件
│   ├── errorHandler.js        # 错误处理
│   └── upload.js              # 文件上传
├── utils/
│   ├── jwt.js                 # JWT工具
│   ├── qrcode.js              # 二维码工具
│   └── payment.js             # 支付工具
└── app.js                     # 应用入口
```

## 🛠️ 开发工具与环境

### 前端开发环境
- HBuilderX / VS Code
- 微信开发者工具
- Chrome DevTools

### 后端开发环境
- VS Code
- Postman (API测试)
- MySQL Workbench
- Redis Desktop Manager

### 版本控制
- Git
- GitHub/GitLab

## 📋 开发检查清单

### 第一阶段检查项
- [ ] 项目环境搭建完成
- [ ] 数据库表结构创建
- [ ] 用户登录功能
- [ ] 自习室列表展示
- [ ] 基础UI组件

### 第二阶段检查项
- [ ] 座位预订功能
- [ ] 支付功能集成
- [ ] 二维码功能
- [ ] 订单管理
- [ ] 用户中心

### 第三阶段检查项
- [ ] 性能优化
- [ ] 安全加固
- [ ] 系统测试
- [ ] 部署上线
- [ ] 监控配置

## 🚨 注意事项

1. **代码规范**: 使用ESLint + Prettier保持代码风格一致
2. **安全考虑**: 所有用户输入都要验证和过滤
3. **性能优化**: 注意图片压缩、接口缓存、数据库查询优化
4. **兼容性**: 确保在不同设备和微信版本上的兼容性
5. **用户体验**: 注重页面加载速度和交互流畅性

这个开发计划为你提供了清晰的开发路径，你可以按照这个计划逐步实现自习室管理系统的各个功能模块。 