/**
 * NutriScan 阴影系统
 * 统一的阴影定义，确保视觉层次感
 */

import { ViewStyle } from 'react-native';
import { colors } from './colors';

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export const shadows: Record<string, ViewStyle> = {
  // ========== 基础阴影 ==========
  /** 无阴影 - 用于平面元素 */
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  /** 小阴影 - 用于按钮、标签 */
  sm: {
    shadowColor: colors.overlay,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  /** 中等阴影 - 用于卡片、输入框 */
  md: {
    shadowColor: colors.overlay,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  /** 大阴影 - 用于模态框、弹出菜单 */
  lg: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },

  /** 特大阴影 - 用于底部导航栏、顶部栏 */
  xl: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },

  // ========== 特殊阴影 ==========
  /** 内部阴影 - 用于凹陷效果 */
  inner: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: -4,
    elevation: 0,
  },

  /** 浮起阴影 - 用于悬浮按钮 */
  floating: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 12,
  },

  /** 底部阴影 - 用于底部导航栏 */
  bottom: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 16,
  },

  /** 顶部阴影 - 用于顶部导航栏 */
  top: {
    shadowColor: colors.overlayDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
};

/** 阴影类型定义 */
export type Shadows = typeof shadows;
export type ShadowKey = keyof Shadows;

/** 获取阴影样式的工具函数 */
export function getShadow(key: ShadowKey): ViewStyle {
  return shadows[key];
}

/** 创建自定义阴影 */
export function createShadow(
  offset: { width: number; height: number },
  radius: number,
  opacity: number,
  elevation: number,
): ViewStyle {
  return {
    shadowColor: colors.overlay,
    shadowOffset: offset,
    shadowOpacity: opacity,
    shadowRadius: radius,
    elevation,
  };
}
