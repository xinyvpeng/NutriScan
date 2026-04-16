/**
 * 统一图片路径管理
 * 集中管理所有图片引用，便于预加载和优化
 */

// 标签栏图标
export const TAB_ICONS = {
  home: require('./images/home.png'),
  record: require('./images/record.png'),
  statistics: require('./images/statistics.png'),
  settings: require('./images/settings.png'),
  camera: require('./images/camera.png'),
};

// 食物图标
export const FOOD_ICONS = {
  rice: require('./images/rice.png'),
  chicken: require('./images/chicken.png'),
  egg: require('./images/egg.png'),
  milk: require('./images/milk.png'),
  apple: require('./images/apple.png'),
  banana: require('./images/banana.png'),
};

// AI模型图标
export const AI_MODEL_ICONS = {
  mock: require('./images/MOCK.png'),
  deepseek: require('./images/deepseek.png'),
  mimo: require('./images/image.png'), // xiaomimimo的替代图片
  'google-vision': require('./images/Google.png'),
  clarifai: require('./images/clarifai.png'),
  openai: require('./images/GPT.png'),
  anthropic: require('./images/Claude.png'),
  qwen: require('./images/qwen.png'),
  glm: require('./images/GLM.png'),
  xiaomimimo: require('./images/xiaomimimo.png'),
};

// 所有图片的集合，用于预加载
export const ALL_IMAGES = {
  ...TAB_ICONS,
  ...FOOD_ICONS,
  ...AI_MODEL_ICONS,
};

/**
 * 获取AI模型图标
 * @param providerId 提供者ID
 * @returns 对应的图片资源
 */
export const getAIModelIcon = (providerId: string) => {
  return (
    AI_MODEL_ICONS[providerId as keyof typeof AI_MODEL_ICONS] ||
    AI_MODEL_ICONS.mock
  );
};

/**
 * 获取食物图标
 * @param foodName 食物名称
 * @returns 对应的图片资源
 */
export const getFoodIcon = (foodName: string) => {
  return FOOD_ICONS[foodName as keyof typeof FOOD_ICONS] || null;
};
