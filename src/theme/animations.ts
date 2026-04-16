/**
 * NutriScan 动画系统
 * 提供统一的交互动效定义
 */

import { Animated } from 'react-native';

/**
 * 创建缩放动画值
 */
export const createScaleAnimation = (initialValue: number = 1) => {
  return new Animated.Value(initialValue);
};

/**
 * 按压缩放动画 - 点击时缩小，释放时恢复
 */
export const animatePressIn = (scaleValue: Animated.Value) => {
  Animated.spring(scaleValue, {
    toValue: 0.95,
    useNativeDriver: true,
    tension: 150,
    friction: 3,
  }).start();
};

/**
 * 释放缩放动画 - 恢复原大小
 */
export const animatePressOut = (scaleValue: Animated.Value) => {
  Animated.spring(scaleValue, {
    toValue: 1,
    useNativeDriver: true,
    tension: 150,
    friction: 3,
  }).start();
};

/**
 * 按压缩放动画 - 快速版本（用于快速交互）
 */
export const animatePressInFast = (scaleValue: Animated.Value) => {
  Animated.timing(scaleValue, {
    toValue: 0.96,
    duration: 100,
    useNativeDriver: true,
  }).start();
};

export const animatePressOutFast = (scaleValue: Animated.Value) => {
  Animated.timing(scaleValue, {
    toValue: 1,
    duration: 100,
    useNativeDriver: true,
  }).start();
};

/**
 * 淡入动画
 */
export const fadeIn = (
  opacityValue: Animated.Value,
  duration: number = 300,
) => {
  Animated.timing(opacityValue, {
    toValue: 1,
    duration,
    useNativeDriver: true,
  }).start();
};

/**
 * 淡出动画
 */
export const fadeOut = (
  opacityValue: Animated.Value,
  duration: number = 300,
) => {
  Animated.timing(opacityValue, {
    toValue: 0,
    duration,
    useNativeDriver: true,
  }).start();
};

/**
 * 上下移动动画
 */
export const moveUp = (
  translateYValue: Animated.Value,
  distance: number = -10,
  duration: number = 200,
) => {
  Animated.timing(translateYValue, {
    toValue: distance,
    duration,
    useNativeDriver: true,
  }).start();
};

export const moveDown = (
  translateYValue: Animated.Value,
  distance: number = 0,
  duration: number = 200,
) => {
  Animated.timing(translateYValue, {
    toValue: distance,
    duration,
    useNativeDriver: true,
  }).start();
};

/**
 * 摇动动画（用于错误提示）
 */
export const shake = (translateXValue: Animated.Value) => {
  Animated.sequence([
    Animated.timing(translateXValue, {
      toValue: 10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateXValue, {
      toValue: -10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateXValue, {
      toValue: 10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateXValue, {
      toValue: -10,
      duration: 50,
      useNativeDriver: true,
    }),
    Animated.timing(translateXValue, {
      toValue: 0,
      duration: 50,
      useNativeDriver: true,
    }),
  ]).start();
};

/**
 * 缩放动画样式生成器
 */
export const getScaleStyle = (scaleValue: Animated.Value) => ({
  transform: [{ scale: scaleValue }],
});

/**
 * 透明度动画样式生成器
 */
export const getOpacityStyle = (opacityValue: Animated.Value) => ({
  opacity: opacityValue,
});

/**
 * 移动动画样式生成器
 */
export const getTranslateStyle = (
  translateXValue: Animated.Value,
  translateYValue: Animated.Value,
) => ({
  transform: [{ translateX: translateXValue }, { translateY: translateYValue }],
});

/**
 * 组合动画样式
 */
export const combineStyles = (...styles: any[]) => {
  return styles.reduce((combined, style) => {
    if (style.transform) {
      if (!combined.transform) {
        combined.transform = [];
      }
      combined.transform = [...combined.transform, ...style.transform];
    }
    if (style.opacity !== undefined) {
      combined.opacity = style.opacity;
    }
    return combined;
  }, {});
};
