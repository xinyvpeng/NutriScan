/**
 * NutriScan 字体系统
 * 统一字体大小、字重和行高定义
 */

import { TextStyle } from 'react-native';

export interface TypographyScale {
  fontSize: number;
  fontWeight: TextStyle['fontWeight'];
  lineHeight: number;
  letterSpacing?: number;
  textDecorationLine?: TextStyle['textDecorationLine'];
}

export const typography: Record<string, TypographyScale> = {
  // ========== 标题层级 ==========
  /** H1 - 页面主标题 */
  h1: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: -0.2,
  },

  /** H2 - 模块标题 */
  h2: {
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.1,
  },

  /** H3 - 卡片标题、小节标题 */
  h3: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },

  // ========== 正文层级 ==========
  /** Body1 - 主要正文文本 */
  body1: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 22,
  },

  /** Body2 - 次要正文文本 */
  body2: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },

  // ========== 辅助文本 ==========
  /** Caption - 说明文字、图片标注 */
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },

  /** Overline - 上划线文本、标签文字 */
  overline: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 12,
    letterSpacing: 0.5,
  },

  // ========== 交互文本 ==========
  /** Button - 按钮文字 */
  button: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
  },

  /** Link - 链接文字 */
  link: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 22,
    textDecorationLine: 'underline' as const,
  },

  // ========== 特殊用途 ==========
  /** Display - 大数字显示 */
  display: {
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 44,
  },

  /** DisplaySmall - 中等数字显示 */
  displaySmall: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 34,
  },
};

/** 字体类型定义 */
export type Typography = typeof typography;
export type TypographyKey = keyof Typography;
