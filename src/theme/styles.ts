/**
 * NutriScan 通用样式定义
 * 预定义的通用样式，可直接在组件中使用
 */

import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { borderRadius } from './borderRadius';
import { shadows } from './shadows';

export const commonStyles = StyleSheet.create({
  // ========== 布局样式 ==========
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  screenContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.screenPadding,
  },

  scrollContainer: {
    flexGrow: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },

  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ========== 卡片样式 ==========
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    padding: spacing.cardPadding,
    marginVertical: spacing.sm,
    ...shadows.md,
  },

  cardFlat: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    padding: spacing.cardPadding,
    marginVertical: spacing.sm,
  },

  cardElevated: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.card,
    padding: spacing.cardPadding,
    marginVertical: spacing.sm,
    ...shadows.lg,
  },

  // ========== 按钮样式 ==========
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.button,
    paddingVertical: spacing.buttonPaddingVertical,
    paddingHorizontal: spacing.buttonPaddingHorizontal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },

  buttonPrimaryText: {
    ...typography.button,
    color: colors.surface,
    fontWeight: '600',
  },

  buttonSecondary: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.button,
    paddingVertical: spacing.buttonPaddingVertical,
    paddingHorizontal: spacing.buttonPaddingHorizontal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },

  buttonSecondaryText: {
    ...typography.button,
    color: colors.surface,
    fontWeight: '600',
  },

  buttonOutline: {
    backgroundColor: 'transparent',
    borderRadius: borderRadius.button,
    borderWidth: 1,
    borderColor: colors.outline,
    paddingVertical: spacing.buttonPaddingVertical,
    paddingHorizontal: spacing.buttonPaddingHorizontal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonOutlineText: {
    ...typography.button,
    color: colors.primary,
    fontWeight: '600',
  },

  buttonText: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonTextText: {
    ...typography.button,
    color: colors.primary,
    fontWeight: '500',
  },

  // ========== 表单样式 ==========
  inputContainer: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.input,
    borderWidth: 1,
    borderColor: colors.outline,
    paddingHorizontal: spacing.inputPaddingHorizontal,
    paddingVertical: spacing.inputPaddingVertical,
  },

  input: {
    ...typography.body1,
    color: colors.onSurface,
    padding: 0,
    margin: 0,
  },

  inputLabel: {
    ...typography.body2,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xs,
  },

  inputError: {
    borderColor: colors.error,
  },

  inputErrorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
  },

  // ========== 文本样式 ==========
  textH1: {
    ...typography.h1,
    color: colors.onSurface,
  },

  textH2: {
    ...typography.h2,
    color: colors.onSurface,
  },

  textH3: {
    ...typography.h3,
    color: colors.onSurface,
  },

  textBody1: {
    ...typography.body1,
    color: colors.onSurface,
  },

  textBody2: {
    ...typography.body2,
    color: colors.onSurface,
  },

  textCaption: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },

  textButton: {
    ...typography.button,
    color: colors.primary,
  },

  textLink: {
    ...typography.link,
    color: colors.primary,
  },

  // ========== 列表样式 ==========
  listItem: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.screenPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.outline,
  },

  listItemFirst: {
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
  },

  listItemLast: {
    borderBottomLeftRadius: borderRadius.md,
    borderBottomRightRadius: borderRadius.md,
    borderBottomWidth: 0,
  },

  // ========== 分割线样式 ==========
  divider: {
    height: 1,
    backgroundColor: colors.outline,
    marginVertical: spacing.md,
  },

  dividerThin: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: spacing.sm,
  },

  // ========== 图标样式 ==========
  iconSmall: {
    width: 20,
    height: 20,
    tintColor: colors.onSurfaceVariant,
  },

  iconMedium: {
    width: 24,
    height: 24,
    tintColor: colors.onSurface,
  },

  iconLarge: {
    width: 32,
    height: 32,
    tintColor: colors.primary,
  },

  // ========== 徽章样式 ==========
  badge: {
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.badge,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },

  badgeText: {
    ...typography.overline,
    color: colors.primaryDark,
  },

  // ========== 进度指示器 ==========
  progressContainer: {
    height: 8,
    backgroundColor: colors.outlineVariant,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },

  progressBar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
  },

  // ========== 加载状态 ==========
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },

  loadingText: {
    ...typography.body2,
    color: colors.onSurfaceVariant,
    marginTop: spacing.md,
  },
});

/** 通用样式类型导出 */
export type CommonStyles = typeof commonStyles;
