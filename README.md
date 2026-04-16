# NutriScan - 智能食物识别与营养记录应用

## 项目简介

NutriScan 是一款基于 React Native 开发的跨平台移动应用，通过 AI 技术帮助用户快速识别食物、自动计算营养成分，并提供个性化的饮食建议。应用支持 Android 和 iOS 平台。

## 主要功能

- **AI 食物识别**：支持多种 AI 模型（OpenAI、DeepSeek、Google Vision、Clarifai、Anthropic、阿里通义千问、智谱清言、小米 MiMo 等）进行食物识别
- **营养数据记录**：自动计算食物营养成分，支持热量、蛋白质、脂肪、碳水化合物等关键指标
- **个性化配置**：根据用户年龄、性别、体重、活动水平计算每日热量需求
- **数据可视化**：图表展示营养摄入趋势和分布
- **本地数据存储**：使用 SQLite 确保数据安全，支持离线使用
- **智能提醒**：每日饮食记录提醒功能
- **多语言支持**：完整的中文界面和提示

## 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn
- Android Studio (Android 开发)
- Xcode (iOS 开发，仅 macOS)

### 安装步骤

1. **克隆仓库**

   ```bash
   git clone https://github.com/xinyvpeng/NutriScan.git
   cd NutriScan
   ```

2. **安装依赖**

   ```bash
   npm install
   ```

3. **启动 Metro 打包器**

   ```bash
   npm start
   ```

4. **运行应用**
   - Android:
     ```bash
     npm run android
     ```
   - iOS (需要 macOS):
     ```bash
     npm run ios
     ```

### 配置 API 密钥

应用支持多种 AI 识别模型，如需使用真实识别功能，需配置相应 API 密钥：

1. 打开应用，进入「设置」页面
2. 选择「AI 模型设置」
3. 选择需要的模型并输入 API 密钥
4. 点击「测试连接」验证配置

各模型 API 密钥获取方式：

- **Google Vision**: [Google Cloud Console](https://console.cloud.google.com/)
- **Clarifai**: [Clarifai 官网](https://clarifai.com/)
- **OpenAI**: [OpenAI Platform](https://platform.openai.com/)
- **DeepSeek**: [DeepSeek 开放平台](https://platform.deepseek.com/)
- 其他模型请参考各官方文档

## 项目结构

```
NutriScan/
├── android/          # Android 原生代码
├── ios/              # iOS 原生代码
├── src/              # 应用源代码
│   ├── components/   # 可复用组件
│   ├── screens/      # 页面组件
│   ├── services/     # 业务逻辑服务
│   ├── store/        # 状态管理 (Redux)
│   ├── theme/        # 主题和样式
│   ├── utils/        # 工具函数
│   └── assets/       # 静态资源
├── __tests__/        # 测试文件
├── __mocks__/        # 模拟文件
└── 配置文件          # 各种配置文件
```

## 开发命令

```bash
# 开发
npm start                 # 启动 Metro 打包器
npm run android           # 运行 Android 应用
npm run ios               # 运行 iOS 应用

# 测试与验证
npm run lint             # ESLint 代码检查
npm run typecheck        # TypeScript 类型检查
npm test                 # 运行测试
npm run test:watch       # 测试监听模式
npm run test:coverage    # 生成测试覆盖率报告

# 构建
npm run build:android    # 构建 Android 发布包
```

## 技术栈

- **前端框架**: React Native 0.74.7, TypeScript 5.4.5
- **状态管理**: Redux Toolkit 2.11.2
- **导航**: React Navigation (Bottom Tabs + Native Stack)
- **UI 组件**: React Native Paper, React Native Vector Icons
- **数据存储**: SQLite (react-native-sqlite-storage), React Native Keychain
- **图表**: React Native Chart Kit
- **图片处理**: React Native Image Picker
- **通知**: React Native Push Notification

## 数据库设计

应用使用 SQLite 本地数据库，主要包含以下表：

- `users`: 用户信息
- `food_records`: 饮食记录
- `food_nutrition`: 营养数据库

## 注意事项

1. **API 密钥安全**: 所有 API 密钥均通过 React Native Keychain 安全存储，不会硬编码在代码中
2. **离线支持**: 应用在无网络环境下仍可使用本地数据库和基础功能
3. **隐私保护**: 所有用户数据存储在设备本地，不会上传到远程服务器
4. **兼容性**: 支持 Android 10+ 和 iOS 13+ 系统

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 联系方式

- 项目仓库: [https://github.com/xinyvpeng/NutriScan](https://github.com/xinyvpeng/NutriScan)
- 问题反馈: [GitHub Issues](https://github.com/xinyvpeng/NutriScan/issues)

---

**让 AI 技术赋能健康生活，让营养管理变得简单智能！**
