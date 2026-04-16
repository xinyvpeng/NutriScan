/**
 * NutriScan React Native Paper 主题配置
 * 集成自定义设计系统到React Native Paper
 */

import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { colors as lightColors } from './colors';
import { borderRadius } from './borderRadius';

/**
 * 扩展React Native Paper主题类型
 * 添加自定义属性
 */
declare global {
  namespace ReactNativePaper {
    interface ThemeColors {
      // 添加自定义颜色属性
      onSurfaceVariant: string;
      outline: string;
      outlineVariant: string;
      chartProtein: string;
      chartCarbs: string;
      chartFat: string;
      chartOther: string;
    }

    interface Theme {
      // 添加自定义主题属性
      spacing: {
        xs: number;
        sm: number;
        md: number;
        lg: number;
        xl: number;
        xxl: number;
      };
      borderRadius: {
        sm: number;
        md: number;
        lg: number;
        xl: number;
        xxl: number;
        full: number;
      };
      customColors: typeof lightColors;
    }
  }
}

/**
 * 深色主题颜色定义
 * 基于Material Design深色主题指南调整
 */
const darkColors = {
  // ========== 主色系 ==========
  /** 健康绿色 - 主要品牌色，用于按钮、活跃状态、进度指示 */
  primary: '#34C759',
  /** 主色浅变体 - 用于悬停状态、背景 */
  primaryLight: '#5CD97E',
  /** 主色深变体 - 用于按下状态、强调 */
  primaryDark: '#2AAE4E',

  // ========== 辅助色 ==========
  /** 系统蓝色 - 用于链接、次要操作、信息 */
  secondary: '#007AFF',
  /** 辅助色浅变体 */
  secondaryLight: '#3395FF',
  /** 辅助色深变体 */
  secondaryDark: '#0056CC',

  // ========== 功能色 ==========
  /** 强调橙色 - 用于警告、高亮、特殊状态 */
  accent: '#FF9500',
  /** 成功色 - 操作成功、完成状态 */
  success: '#34C759',
  /** 警告色 - 需要注意的状态 */
  warning: '#FF9500',
  /** 错误色 - 错误、失败状态 */
  error: '#FF3B30',
  /** 信息色 - 提示信息 */
  info: '#007AFF',

  // ========== 中性色 ==========
  /** 页面背景色 - 深色背景 */
  background: '#121212',
  /** 表面色 - 卡片、对话框、模态框背景 */
  surface: '#1E1E1E',
  /** 表面上的文字 - 主要文字内容 */
  onSurface: '#FFFFFF',
  /** 表面上的次要文字 - 描述、标签文字 */
  onSurfaceVariant: '#AEAEB2',

  // ========== 边框与分割线 ==========
  /** 轮廓色 - 边框、分割线 */
  outline: '#3A3A3C',
  /** 轮廓变体 - 较浅的边框 */
  outlineVariant: '#48484A',

  // ========== 特殊状态 ==========
  /** 禁用状态颜色 */
  disabled: '#8E8E93',
  /** 遮罩层颜色 */
  overlay: 'rgba(255,255,255,0.12)',
  /** 遮罩层深色 */
  overlayDark: 'rgba(255,255,255,0.32)',

  // ========== 图表颜色 ==========
  /** 图表颜色1 - 蛋白质 (绿色系) */
  chartProtein: '#34C759',
  /** 图表颜色2 - 碳水化合物 (蓝色系) */
  chartCarbs: '#007AFF',
  /** 图表颜色3 - 脂肪 (橙色系) */
  chartFat: '#FF9500',
  /** 图表颜色4 - 其他营养素 */
  chartOther: '#AF52DE',

  // ========== 兼容旧版颜色 (逐步迁移) ==========
  /** 旧版主色 - 兼容现有代码，逐步迁移到 primary */
  legacyPrimary: '#4CAF50',
  /** 旧版辅助色 */
  legacySecondary: '#2196F3',
  /** 旧版强调色 */
  legacyAccent: '#FF9800',
};

/**
 * 浅色主题配置
 */
export const lightTheme = {
  ...MD3LightTheme,

  // ========== 颜色配置 ==========
  colors: {
    ...MD3LightTheme.colors,

    // 覆盖Paper默认颜色
    primary: lightColors.primary,
    primaryContainer: lightColors.primaryLight,
    secondary: lightColors.secondary,
    secondaryContainer: lightColors.secondaryLight,
    surface: lightColors.surface,
    background: lightColors.background,
    error: lightColors.error,
    outline: lightColors.outline,

    // 添加自定义颜色
    onSurfaceVariant: lightColors.onSurfaceVariant,
    outlineVariant: lightColors.outlineVariant,
    chartProtein: lightColors.chartProtein,
    chartCarbs: lightColors.chartCarbs,
    chartFat: lightColors.chartFat,
    chartOther: lightColors.chartOther,
  },

  // ========== 圆角配置 ==========
  roundness: borderRadius.md,

  // ========== 自定义主题属性 ==========
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: borderRadius.sm,
    md: borderRadius.md,
    lg: borderRadius.lg,
    xl: borderRadius.xl,
    xxl: borderRadius.xxl,
    full: borderRadius.full,
  },

  customColors: lightColors,
};

/**
 * 深色主题配置
 */
export const darkTheme = {
  ...MD3DarkTheme,

  // ========== 颜色配置 ==========
  colors: {
    ...MD3DarkTheme.colors,

    // 覆盖Paper默认颜色
    primary: darkColors.primary,
    primaryContainer: darkColors.primaryLight,
    secondary: darkColors.secondary,
    secondaryContainer: darkColors.secondaryLight,
    surface: darkColors.surface,
    background: darkColors.background,
    error: darkColors.error,
    outline: darkColors.outline,

    // 添加自定义颜色
    onSurfaceVariant: darkColors.onSurfaceVariant,
    outlineVariant: darkColors.outlineVariant,
    chartProtein: darkColors.chartProtein,
    chartCarbs: darkColors.chartCarbs,
    chartFat: darkColors.chartFat,
    chartOther: darkColors.chartOther,
  },

  // ========== 圆角配置 ==========
  roundness: borderRadius.md,

  // ========== 自定义主题属性 ==========
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: borderRadius.sm,
    md: borderRadius.md,
    lg: borderRadius.lg,
    xl: borderRadius.xl,
    xxl: borderRadius.xxl,
    full: borderRadius.full,
  },

  customColors: darkColors,
};

/** 向后兼容 - 导出默认浅色主题 */
export const paperTheme = lightTheme;

/** 主题类型导出 */
export type PaperTheme = typeof lightTheme;

/** 根据主题名称获取主题 */
export const getTheme = (theme: 'light' | 'dark') => {
  return theme === 'light' ? lightTheme : darkTheme;
};
