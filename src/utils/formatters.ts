export const formatCalories = (calories: number): string => {
  return calories.toLocaleString('zh-CN') + ' kcal';
};

export const formatWeight = (weight: number, unit: 'metric' | 'imperial' = 'metric'): string => {
  if (unit === 'imperial') {
    const pounds = weight * 2.20462;
    return pounds.toFixed(1) + ' lb';
  }
  return weight.toFixed(1) + ' kg';
};

export const formatHeight = (height: number, unit: 'metric' | 'imperial' = 'metric'): string => {
  if (unit === 'imperial') {
    const feet = Math.floor(height / 30.48);
    const inches = ((height % 30.48) / 2.54).toFixed(0);
    return `${feet}'${inches}"`;
  }
  return height.toFixed(0) + ' cm';
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};