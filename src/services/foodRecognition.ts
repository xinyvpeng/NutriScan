// Mock food recognition service for development
// In production, this would integrate with a real image recognition API

const mockFoods = [
  { name: '苹果', confidence: 0.95, category: 'fruits' },
  { name: '香蕉', confidence: 0.92, category: 'fruits' },
  { name: '面包', confidence: 0.88, category: 'grains' },
  { name: '米饭', confidence: 0.85, category: 'grains' },
  { name: '鸡胸肉', confidence: 0.90, category: 'protein' },
  { name: '鸡蛋', confidence: 0.93, category: 'protein' },
  { name: '牛奶', confidence: 0.87, category: 'dairy' },
  { name: '西兰花', confidence: 0.80, category: 'vegetables' },
];

export const recognizeFoodFromImage = async (_imageUri: string): Promise<any[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(() => resolve(undefined), 1500));
  
  // Return mock results
  return mockFoods.map(food => ({
    ...food,
    confidence: Math.min(0.95, food.confidence + (Math.random() * 0.1 - 0.05)),
  })).sort((a, b) => b.confidence - a.confidence);
};

export const getFoodSuggestions = async (query: string): Promise<string[]> => {
  if (!query) return [];
  
  await new Promise(resolve => setTimeout(() => resolve(undefined), 300));
  
  return mockFoods
    .filter(food => food.name.toLowerCase().includes(query.toLowerCase()))
    .map(food => food.name)
    .slice(0, 5);
};