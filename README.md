# NutriScan - 智能饮食记录与营养分析应用

NutriScan 是一款基于 React Native 开发的移动端智能饮食记录与营养分析应用。用户可通过拍照或手动输入记录饮食，应用自动分析营养摄入并提供个性化建议。

## 功能特性

### 核心功能
- 📸 **拍照识别食物**：拍摄食物照片自动识别（模拟数据）
- 📝 **手动记录**：搜索或分类选择常见食物
- 📊 **营养分析**：实时计算卡路里、蛋白质、碳水化合物、脂肪
- 📈 **数据统计**：日报、周报、趋势图表可视化
- ⚙️ **个性化设置**：用户档案、目标设定、饮食偏好

### 技术特性
- ⚛️ **React Native**：跨平台 iOS/Android 支持
- 🏗️ **TypeScript**：类型安全开发
- 🗃️ **Redux Toolkit**：状态管理
- 💾 **SQLite**：本地数据持久化
- 📊 **React Native Chart Kit**：数据可视化
- 🎨 **React Native Paper**：Material Design 组件

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn
- Android Studio / Xcode (用于模拟器)
- React Native 开发环境

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd NutriScan
```

2. **安装依赖**
```bash
npm install
# 或
yarn install
```

3. **启动开发服务器**
```bash
npm start
# 或
yarn start
```

4. **运行应用**
```bash
# Android
npm run android

# iOS
npm run ios
```

### 开发脚本
```bash
# 运行测试
npm test

# 类型检查
npm run typecheck

# 代码检查
npm run lint

# 构建发布版本
npm run build:android
npm run build:ios
```

## 项目结构

```
NutriScan/
├── src/
│   ├── components/     # 可复用UI组件
│   ├── screens/       # 页面组件
│   ├── services/      # 业务逻辑服务
│   ├── store/         # Redux状态管理
│   ├── utils/         # 工具函数
│   └── assets/        # 静态资源
├── __tests__/         # 测试文件
└── docs/              # 文档
```

## 核心组件

### 1. ProgressRing
环形进度条组件，用于显示目标完成度。

### 2. NutrientChart
营养分布饼图组件，显示三大营养素比例。

### 3. FoodCard
食物记录卡片组件，显示食物信息和热量。

### 4. MealTimeCard
用餐时间卡片组件，显示各餐总热量。

## 数据模型

### 用户表 (users)
存储用户个人资料和目标信息。

### 饮食记录表 (food_records)
存储用户饮食记录，包含营养信息。

### 营养数据库表 (food_nutrition)
存储常见食物营养信息，用于计算。

## 开发计划

### 已完成
- [x] 项目初始化与配置
- [x] 导航结构搭建
- [x] Redux状态管理
- [x] 数据库服务层
- [x] Dashboard界面
- [x] 记录食物功能
- [x] 统计分析界面
- [x] 设置页面
- [x] 数据持久化集成

### 待实现
- [ ] 拍照识别真实API集成
- [ ] 云端数据同步
- [ ] 社交分享功能
- [ ] 更多食物数据库
- [ ] 饮食建议算法

## 测试

```bash
# 运行所有测试
npm test

# 运行特定测试文件
npm test -- Dashboard.test.tsx

# 测试覆盖率报告
npm run test:coverage
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：
- 项目 Issues: [GitHub Issues](<repository-url>/issues)
- 电子邮件: your-email@example.com

---

*NutriScan v1.0.0 - 让健康饮食变得更简单*