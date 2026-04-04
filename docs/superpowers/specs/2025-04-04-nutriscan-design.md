# NutriScan - 智能饮食记录与营养分析APP设计文档

## 项目概述
**NutriScan** 是一款基于React Native开发的移动端智能饮食记录与营养分析应用。用户可通过拍照或手动输入记录饮食，应用自动分析营养摄入并提供个性化建议。

### 项目目标
1. 提供便捷的饮食记录方式（拍照+手动）
2. 自动计算每日营养摄入量
3. 可视化展示营养数据与趋势
4. 提供个性化饮食建议

### 目标用户
- 关注健康饮食的个人
- 健身人群（减脂/增肌）
- 需要控制饮食的特定人群

## 功能设计

### 核心功能模块

#### 1. 饮食记录模块
- **拍照识别**：拍摄食物照片，自动识别食物类型（初期使用模拟数据）
- **手动输入**：搜索或分类选择常见食物
- **分量设置**：支持克/毫升/份数多种单位
- **时间分类**：早餐、午餐、晚餐、加餐

#### 2. 营养分析模块
- **实时计算**：卡路里、蛋白质、碳水化合物、脂肪
- **营养数据库**：内置500+常见食物营养信息
- **目标设定**：个性化每日热量与营养目标
- **进度展示**：环形进度条显示目标完成度

#### 3. 数据统计模块
- **日报**：当日摄入汇总与详细数据
- **周报**：7日趋势分析与营养平衡
- **图表可视化**：柱状图、折线图、饼图
- **数据导出**：支持图片分享报告

#### 4. 个性化设置模块
- **用户档案**：身高、体重、年龄、性别、活动水平
- **目标管理**：减重、增肌、维持目标设置
- **饮食偏好**：素食选项、过敏食物标记
- **提醒功能**：定时记录提醒

## 技术架构

### 技术栈选择
- **前端框架**：React Native 0.74+ (TypeScript)
- **状态管理**：Redux Toolkit + Context API
- **数据存储**：
  - SQLite (react-native-sqlite-storage)：饮食记录存储
  - AsyncStorage：用户设置存储
  - JSON文件：营养数据库预加载
- **导航**：React Navigation v6
- **UI组件库**：React Native Paper
- **图表库**：react-native-chart-kit

### 开发环境
- **Node.js** 18+
- **npm** / **yarn** 包管理
- **iOS**：Xcode (macOS) 或 Expo Go
- **Android**：Android Studio 或 Expo Go
- **Expo** (可选)：简化开发流程

### 第三方依赖
1. `react-native-image-picker`：相机/图库访问
2. `react-native-sqlite-storage`：本地数据库
3. `react-native-chart-kit`：数据图表
4. `react-navigation`：页面导航
5. `reduxjs/toolkit`：状态管理
6. `react-native-paper`：Material Design组件
7. `moment.js`：日期时间处理

### 数据流设计
```
用户操作 → 界面事件 → Action → Reducer → Store更新
    ↓
组件订阅 → 状态更新 → 界面重渲染
    ↓
数据持久化 → SQLite/AsyncStorage
```

### 模块结构
```
src/
├── components/          # 可复用UI组件
│   ├── FoodCard.js
│   ├── NutrientChart.js
│   └── ProgressRing.js
├── screens/            # 页面组件
│   ├── Dashboard.js
│   ├── RecordFood.js
│   ├── Statistics.js
│   └── Settings.js
├── services/           # 业务逻辑
│   ├── foodRecognition.js
│   ├── nutritionCalculator.js
│   └── database.js
├── store/              # Redux状态管理
│   ├── slices/
│   │   ├── foodSlice.js
│   │   ├── userSlice.js
│   │   └── settingsSlice.js
│   └── store.js
├── utils/              # 工具函数
│   ├── nutritionData.js
│   └── dateHelpers.js
└── assets/             # 静态资源
    ├── images/
    └── fonts/
```

## 界面设计

### 视觉设计原则
- **主色调**：健康绿色 (#4CAF50) 为主，辅助橙色 (#FF9800)、蓝色 (#2196F3)
- **字体**：系统默认字体，确保跨平台一致性
- **图标**：Material Design线性图标
- **间距**：8px基准网格系统

### 核心页面设计

#### 1. 主界面 (Dashboard)
```
┌─────────────────────────┐
│ [头像] 张三  04-04 周五 │
│ ─────────────────────── │
│ 今日剩余: 450 kcal      │
│ [=====------] 65%      │
│                          │
│ 营养分布                │
│ ┌─────┐ ┌─────┐ ┌─────┐ │
│ │蛋白 │ │碳水 │ │脂肪 │ │
│ │ 30% │ │ 40% │ │ 30% │ │
│ └─────┘ └─────┘ └─────┘ │
│                          │
│ [早餐] 燕麦粥 350kcal    │
│ [午餐] 鸡胸肉 450kcal    │
│ [晚餐] 未记录           │
│                          │
│ [拍照记录] [手动添加]    │
└─────────────────────────┘
```

#### 2. 记录食物界面
- **拍照模式**：相机预览 + 拍照按钮 + 图库选择
- **手动模式**：搜索框 + 分类浏览 + 分量选择器
- **识别结果**：食物名称 + 置信度 + 营养信息预览

#### 3. 统计分析界面
- **日期选择器**：切换查看不同日期
- **营养饼图**：三大营养素比例分布
- **趋势折线图**：7日热量摄入变化
- **详细表格**：每日各项营养数值
- **导出功能**：生成报告图片

#### 4. 设置界面
- **用户档案**：个人信息编辑
- **目标设置**：热量与营养目标调整
- **饮食偏好**：素食、过敏选项
- **提醒设置**：记录提醒时间
- **数据管理**：清除、导出、备份

### 用户体验流程
1. **首次启动**：引导设置用户档案与目标
2. **日常使用**：主界面查看状态 → 记录饮食 → 查看分析
3. **定期查看**：周报分析 → 调整目标 → 持续优化

## 数据库设计

### SQLite表结构

#### 1. users 用户表
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age INTEGER,
    gender TEXT, -- 'male'/'female'
    height REAL, -- cm
    weight REAL, -- kg
    activity_level TEXT, -- 'sedentary'/'light'/'moderate'/'active'
    goal TEXT, -- 'lose'/'maintain'/'gain'
    target_calories INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. food_records 饮食记录表
```sql
CREATE TABLE food_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    food_name TEXT NOT NULL,
    category TEXT, -- 'breakfast'/'lunch'/'dinner'/'snack'
    amount REAL, -- 分量（克/毫升）
    calories REAL,
    protein REAL,
    carbs REAL,
    fat REAL,
    meal_time TEXT, -- 'breakfast'/'lunch'/'dinner'/'snack'
    record_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

#### 3. food_nutrition 营养数据库表
```sql
CREATE TABLE food_nutrition (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    food_name TEXT UNIQUE NOT NULL,
    category TEXT, -- 'grains'/'vegetables'/'fruits'/'protein'/'dairy'
    calories_per_100g REAL,
    protein_per_100g REAL,
    carbs_per_100g REAL,
    fat_per_100g REAL
);
```

## 开发计划

### 第一阶段：基础框架搭建 (1-2天)
1. 项目初始化（React Native + TypeScript）
2. 基础导航结构搭建
3. Redux状态管理配置
4. SQLite数据库集成
5. 基础UI组件开发

### 第二阶段：核心功能实现 (3-4天)
1. 饮食记录功能（手动输入）
2. 营养计算逻辑
3. 数据统计与图表
4. 用户设置管理
5. 本地数据持久化

### 第三阶段：增强功能 (2-3天)
1. 拍照功能集成（模拟识别）
2. 图表可视化优化
3. 数据导出与分享
4. 提醒功能实现
5. UI/UX优化

### 第四阶段：测试与优化 (1-2天)
1. 功能测试与调试
2. 性能优化
3. 多设备适配
4. 文档编写

## 风险评估与应对

### 技术风险
1. **图像识别API**：初期使用模拟数据，后期可集成第三方API
2. **跨平台兼容性**：使用React Native官方推荐库，优先测试Android
3. **数据准确性**：使用权威营养数据库，允许用户手动修正

### 时间风险
1. **开发周期紧张**：优先实现核心功能（记录+统计），拍照识别作为增强功能
2. **学习曲线**：选择熟悉的React Native技术栈，避免新技术风险

### 功能范围控制
1. **MVP版本**：仅包含核心记录与统计功能
2. **后续迭代**：拍照识别、社交分享、云端同步等

## 验收标准

### 功能完成标准
- [ ] 用户可手动记录饮食并查看营养信息
- [ ] 系统自动计算每日营养摄入量
- [ ] 图表展示营养分布与趋势
- [ ] 用户设置可保存与修改
- [ ] 数据本地持久化存储

### 用户体验标准
- [ ] 界面响应时间 < 200ms
- [ ] 核心操作3步内完成
- [ ] 关键信息一目了然
- [ ] 错误提示清晰明确

### 技术质量标准
- [ ] 代码TypeScript覆盖率 > 80%
- [ ] 无严重性能问题
- [ ] 内存使用合理
- [ ] Android/iOS基础兼容

## 附录

### 营养计算公式
1. **基础代谢率 (BMR)**：
   - 男性：BMR = 88.362 + (13.397 × 体重kg) + (4.799 × 身高cm) - (5.677 × 年龄)
   - 女性：BMR = 447.593 + (9.247 × 体重kg) + (3.098 × 身高cm) - (4.330 × 年龄)

2. **每日总消耗 (TDEE)**：BMR × 活动系数
   - 久坐：1.2
   - 轻度活动：1.375
   - 中度活动：1.55
   - 重度活动：1.725

3. **目标热量**：
   - 减重：TDEE × 0.8
   - 维持：TDEE
   - 增肌：TDEE × 1.1

### 初始营养数据库（示例）
```json
[
  {
    "name": "米饭",
    "category": "grains",
    "calories": 130,
    "protein": 2.7,
    "carbs": 28.2,
    "fat": 0.3
  },
  {
    "name": "鸡胸肉",
    "category": "protein", 
    "calories": 165,
    "protein": 31.0,
    "carbs": 0.0,
    "fat": 3.6
  }
]
```

---
*设计文档版本：1.0*
*最后更新：2025-04-04*
*设计确认：✓ 功能设计 ✓ 技术架构 ✓ 界面设计*