export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; message: string } => {
  if (password.length < 8) {
    return { valid: false, message: '密码至少8个字符' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: '密码至少包含一个大写字母' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: '密码至少包含一个数字' };
  }
  return { valid: true, message: '' };
};

export const validateAge = (age: number): boolean => {
  return age >= 0 && age <= 150;
};

export const validateWeight = (weight: number): boolean => {
  return weight >= 0 && weight <= 500;
};

export const validateHeight = (height: number): boolean => {
  return height >= 0 && height <= 300;
};