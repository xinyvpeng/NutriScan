/**
 * NutriScan 间距系统
 * 统一的间距定义，确保视觉一致性
 */

export const spacing = {
  // ========== 基础间距 ==========
  /** 特小间距 - 4px */
  xs: 4,
  /** 小间距 - 8px */
  sm: 8,
  /** 中等间距 - 16px */
  md: 16,
  /** 大间距 - 24px */
  lg: 24,
  /** 特大间距 - 32px */
  xl: 32,
  /** 超大间距 - 48px */
  xxl: 48,

  // ========== 特殊间距 ==========
  /** 屏幕边距 - 页面内容与屏幕边缘的距离 */
  screenPadding: 20,
  /** 卡片内边距 - 卡片内容与卡片边缘的距离 */
  cardPadding: 20,
  /** 按钮垂直内边距 */
  buttonPaddingVertical: 14,
  /** 按钮水平内边距 */
  buttonPaddingHorizontal: 24,
  /** 输入框垂直内边距 */
  inputPaddingVertical: 14,
  /** 输入框水平内边距 */
  inputPaddingHorizontal: 16,
  /** 列表项内边距 */
  listItemPadding: 16,
  /** 图标与文字间距 */
  iconTextSpacing: 8,

  // ========== 组件特定间距 ==========
  /** 卡片之间的垂直间距 */
  cardGap: 12,
  /** 表单字段之间的间距 */
  formFieldGap: 20,
  /** 按钮之间的间距 */
  buttonGap: 12,
  /** 标签与内容的间距 */
  labelContentGap: 8,
  /** 标题与内容的间距 */
  titleContentGap: 12,
};

/** 间距类型定义 */
export type Spacing = typeof spacing;
export type SpacingKey = keyof Spacing;

/** 获取间距值的工具函数 */
export function getSpacing(key: SpacingKey): number {
  return spacing[key];
}

/** 生成水平间距样式 */
export function horizontalSpacing(value: number) {
  return { marginHorizontal: value };
}

/** 生成垂直间距样式 */
export function verticalSpacing(value: number) {
  return { marginVertical: value };
}

/** 生成四周间距样式 */
export function allSpacing(value: number) {
  return { margin: value };
}
