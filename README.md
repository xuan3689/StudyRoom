# 自习室管理系统

一个现代化的智能自习室解决方案，支持微信小程序、App和H5网页版。

## 🚀 项目概述

### 功能特性
- 📱 多平台支持（微信小程序、App、H5）
- 🏢 自习室管理
- 📅 座位预订
- 💳 在线支付
- 📱 二维码签到
- 👤 用户管理
- 📊 数据统计

### 技术栈
- **前端**: uni-app (Vue 3) + uni-ui + Pinia
- **后端**: Node.js + Express + MySQL + Redis
- **支付**: 微信支付/支付宝支付
- **部署**: 云服务器 + CDN

## 📁 项目结构

```
StudyRoom/
├── src/                    # 前端源码
│   ├── pages/             # 页面
│   ├── components/        # 组件
│   ├── store/             # 状态管理
│   ├── api/               # API接口
│   ├── utils/             # 工具函数
│   └── static/            # 静态资源
├── study-room-server/      # 后端源码
│   ├── config/            # 配置文件
│   ├── controllers/       # 控制器
│   ├── models/            # 数据模型
│   ├── routes/            # 路由
│   ├── middleware/        # 中间件
│   └── utils/             # 工具函数
├── document.md            # 设计文档
├── development-plan.md    # 开发计划
└── README.md              # 项目说明
```

## 🛠️ 开发环境搭建

### 前端开发

1. **安装依赖**
```bash
npm install
```

2. **运行开发服务器**
```bash
# H5开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin

# App开发
npm run dev:app
```

3. **构建生产版本**
```bash
# H5构建
npm run build:h5

# 微信小程序构建
npm run build:mp-weixin
```

### 后端开发

1. **进入后端目录**
```bash
cd study-room-server
```

2. **安装依赖**
```bash
npm install
```

3. **配置数据库**
   - 创建MySQL数据库：`study_room_db`
   - 执行数据库建表脚本（参考 `document.md`）

4. **配置环境变量**
```bash
# 创建 .env 文件
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=study_room_db
JWT_SECRET=your_jwt_secret
```

5. **运行开发服务器**
```bash
npm run dev
```

## 📋 开发计划

### 第一阶段 (4周) - 基础功能
- [x] 项目环境搭建
- [x] 用户模块开发
- [ ] 自习室模块开发
- [ ] 基础UI界面

### 第二阶段 (4周) - 核心功能
- [ ] 预订模块开发
- [ ] 支付模块集成
- [ ] 二维码功能开发
- [ ] 管理后台开发

### 第三阶段 (2周) - 优化上线
- [ ] 系统测试
- [ ] 性能优化
- [ ] 安全加固
- [ ] 部署上线

## 🔧 配置说明

### 数据库配置
项目使用MySQL数据库，需要创建以下表：
- `users` - 用户表
- `study_rooms` - 自习室表
- `seats` - 座位表
- `orders` - 订单表
- `payments` - 支付记录表
- `user_behaviors` - 用户行为记录表
- `favorites` - 收藏表
- `reviews` - 评价表

详细的建表语句请参考 `document.md` 文档。

### 微信小程序配置
1. 在微信公众平台注册小程序
2. 配置服务器域名
3. 获取AppID和AppSecret
4. 配置支付相关参数

### 支付配置
1. 微信支付商户号配置
2. 支付宝应用配置
3. 支付回调地址配置

## 🚀 部署说明

### 前端部署
1. **H5部署**
   - 构建H5版本
   - 上传到Web服务器
   - 配置HTTPS

2. **小程序部署**
   - 构建小程序版本
   - 上传到微信开发者工具
   - 提交审核发布

3. **App部署**
   - 构建App版本
   - 打包生成安装包
   - 上传到应用商店

### 后端部署
1. **服务器配置**
   - 购买云服务器
   - 安装Node.js和MySQL
   - 配置Nginx反向代理

2. **数据库部署**
   - 安装MySQL
   - 创建数据库和表
   - 配置数据库连接

3. **应用部署**
   - 上传代码到服务器
   - 安装依赖
   - 配置PM2进程管理
   - 启动服务

## 📱 API接口

### 用户相关接口
- `POST /api/user/wx-login` - 微信登录
- `POST /api/user/phone-login` - 手机号登录
- `POST /api/user/send-sms` - 发送验证码
- `GET /api/user/profile` - 获取用户信息
- `PUT /api/user/profile` - 更新用户信息
- `POST /api/user/verify` - 实名认证

详细的API文档请参考 `document.md` 文档。

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 ISC 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 邮箱：your-email@example.com
- 微信：your-wechat-id

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和用户！ 