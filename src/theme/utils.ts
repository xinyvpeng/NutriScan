/**
 * NutriScan 主题工具函数
 * 提供在组件中使用主题的便捷工具
 */

import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { borderRadius } from './borderRadius';
import { shadows } from './shadows';

/**
 * 创建样式表，自动注入主题值
 * @param styles 样式对象或样式创建函数
 * @returns 编译后的样式表
 */
export function createStyles<
  T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>,
>(styles: T | ((theme: typeof colors) => T)): T {
  const styleObj = typeof styles === 'function' ? styles(colors) : styles;
  return StyleSheet.create(styleObj);
}

/**
 * 组合多个样式对象
 * @param styles 多个样式对象
 * @returns 合并后的样式数组
 */
export function composeStyles<T>(
  ...styles: (T | null | undefined | false)[]
): T[] {
  return styles.filter(Boolean) as T[];
}

/**
 * 根据条件应用样式
 * @param condition 条件
 * @param trueStyle 条件为真时的样式
 * @param falseStyle 条件为假时的样式（可选）
 * @returns 应用的样式
 */
export function conditionalStyle<T>(
  condition: boolean,
  trueStyle: T,
  falseStyle?: T,
): T | null {
  if (condition) {
    return trueStyle;
  }
  return falseStyle || null;
}

/**
 * 创建卡片样式
 * @param options 卡片选项
 * @returns 卡片样式对象
 */
export function createCardStyle(options?: {
  padding?: number;
  borderRadius?: number;
  backgroundColor?: string;
  shadow?: keyof typeof shadows;
}) {
  const {
    padding = spacing.cardPadding,
    borderRadius: radius = borderRadius.card,
    backgroundColor = colors.surface,
    shadow = 'md',
  } = options || {};

  return {
    backgroundColor,
    borderRadius: radius,
    padding,
    ...shadows[shadow],
  };
}

/**
 * 创建按钮样式
 * @param variant 按钮变体
 * @returns 按钮样式对象
 */
export function createButtonStyle(
  variant: 'primary' | 'secondary' | 'outline' | 'text' = 'primary',
) {
  const baseStyle = {
    borderRadius: borderRadius.button,
    paddingVertical: spacing.buttonPaddingVertical,
    paddingHorizontal: spacing.buttonPaddingHorizontal,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  };

  switch (variant) {
    case 'primary':
      return {
        ...baseStyle,
        backgroundColor: colors.primary,
        ...shadows.sm,
      };
    case 'secondary':
      return {
        ...baseStyle,
        backgroundColor: colors.secondary,
        ...shadows.sm,
      };
    case 'outline':
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.outline,
      };
    case 'text':
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
      };
    default:
      return baseStyle;
  }
}

/**
 * 创建输入框样式
 * @param options 输入框选项
 * @returns 输入框样式对象
 */
export function createInputStyle(options?: {
  hasError?: boolean;
  isFocused?: boolean;
  isDisabled?: boolean;
}) {
  const {
    hasError = false,
    isFocused = false,
    isDisabled = false,
  } = options || {};

  let borderColor = colors.outline;
  let backgroundColor = colors.background;

  if (hasError) {
    borderColor = colors.error;
  } else if (isFocused) {
    borderColor = colors.primary;
    backgroundColor = colors.surface;
  } else if (isDisabled) {
    borderColor = colors.outlineVariant;
    backgroundColor = colors.background;
  }

  return {
    backgroundColor,
    borderRadius: borderRadius.input,
    borderWidth: 1,
    borderColor,
    paddingHorizontal: spacing.inputPaddingHorizontal,
    paddingVertical: spacing.inputPaddingVertical,
    ...typography.body1,
    color: isDisabled ? colors.disabled : colors.onSurface,
  };
}

/**
 * 创建文本样式
 * @param variant 文本变体
 * @returns 文本样式对象
 */
export function createTextStyle(variant: keyof typeof typography) {
  return typography[variant];
}

/**
 * 获取颜色值，支持主题颜色和自定义颜色
 * @param colorKey 颜色键名或自定义颜色值
 * @returns 颜色值
 */
export function getColor(colorKey: keyof typeof colors | string): string {
  if (colorKey in colors) {
    return colors[colorKey as keyof typeof colors];
  }
  return colorKey;
}

/**
 * 生成间距工具类
 */
export const spacingUtils = {
  m: (value: number) => ({ margin: value }),
  mx: (value: number) => ({ marginHorizontal: value }),
  my: (value: number) => ({ marginVertical: value }),
  mt: (value: number) => ({ marginTop: value }),
  mr: (value: number) => ({ marginRight: value }),
  mb: (value: number) => ({ marginBottom: value }),
  ml: (value: number) => ({ marginLeft: value }),
  p: (value: number) => ({ padding: value }),
  px: (value: number) => ({ paddingHorizontal: value }),
  py: (value: number) => ({ paddingVertical: value }),
  pt: (value: number) => ({ paddingTop: value }),
  pr: (value: number) => ({ paddingRight: value }),
  pb: (value: number) => ({ paddingBottom: value }),
  pl: (value: number) => ({ paddingLeft: value }),
};
