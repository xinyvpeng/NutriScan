/**
 * NutriScan 圆角系统
 * 统一的圆角定义，确保视觉一致性
 */

export const borderRadius = {
  // ========== 基础圆角 ==========
  /** 小圆角 - 4px，用于小按钮、标签 */
  sm: 4,
  /** 中等圆角 - 8px，用于标准按钮、输入框 */
  md: 8,
  /** 大圆角 - 12px，用于卡片、对话框 */
  lg: 12,
  /** 特大圆角 - 16px，用于大卡片、头像 */
  xl: 16,
  /** 超大圆角 - 20px，用于特殊卡片 */
  xxl: 20,
  /** 全圆角 - 999px，用于圆形元素 */
  full: 999,

  // ========== 组件特定圆角 ==========
  /** 按钮圆角 */
  button: 12,
  /** 输入框圆角 */
  input: 12,
  /** 卡片圆角 */
  card: 16,
  /** 头像/图标圆角 */
  avatar: 999,
  /** 标签圆角 */
  badge: 6,
  /** 模态框圆角 */
  modal: 20,
  /** 底部工作表圆角 */
  bottomSheet: 20,
};

/** 圆角类型定义 */
export type BorderRadius = typeof borderRadius;
export type BorderRadiusKey = keyof BorderRadius;

/** 获取圆角值的工具函数 */
export function getBorderRadius(key: BorderRadiusKey): number {
  return borderRadius[key];
}
