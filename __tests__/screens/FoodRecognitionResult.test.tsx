import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import FoodRecognitionResult from '../../src/screens/FoodRecognitionResult';

const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
};

const mockRoute = (params = {}) => ({
  params,
});

describe('FoodRecognitionResult Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render error state when no image URI', () => {
    const route = mockRoute({});
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    expect(getByText('未找到图片')).toBeTruthy();
    expect(getByText('重新拍照')).toBeTruthy();
  });

  it('should render no results state', () => {
    const route = mockRoute({
      imageUri: 'file://test.jpg',
      results: [],
      mealTime: 'lunch',
    });
    
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    expect(getByText('未识别到食物')).toBeTruthy();
    expect(getByText('请尝试拍摄更清晰的照片')).toBeTruthy();
  });

  it('should render recognition results with image', () => {
    const mockResults = [
      { name: '苹果', confidence: 0.95, category: '水果' },
      { name: '香蕉', confidence: 0.88, category: '热带水果' },
      { name: '面包', confidence: 0.82, category: '谷物' },
    ];
    
    const route = mockRoute({
      imageUri: 'file://test.jpg',
      results: mockResults,
      mealTime: 'breakfast',
    });
    
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    expect(getByText('识别结果')).toBeTruthy();
    expect(getByText('早餐')).toBeTruthy();
    expect(getByText('识别的食物 (3)')).toBeTruthy();
    
    mockResults.forEach(food => {
      expect(getByText(food.name)).toBeTruthy();
      expect(getByText(food.category)).toBeTruthy();
      expect(getByText(`置信度: ${Math.round(food.confidence * 100)}%`)).toBeTruthy();
    });
  });

  it('should navigate to FoodDetail when food item is pressed', () => {
    const mockResults = [
      { name: '苹果', confidence: 0.95, category: 'fruits' },
    ];
    
    const route = mockRoute({
      imageUri: 'file://test.jpg',
      results: mockResults,
      mealTime: 'lunch',
    });
    
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    const foodItem = getByText('苹果');
    fireEvent.press(foodItem);

    expect(mockNavigation.navigate).toHaveBeenCalledWith('FoodDetail', {
      foodName: '苹果',
      mealTime: 'lunch',
    });
  });

  it('should go back when retake photo button is pressed', () => {
    const route = mockRoute({
      imageUri: 'file://test.jpg',
      results: [],
      mealTime: 'lunch',
    });
    
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    const retakeButton = getByText('重新拍照');
    fireEvent.press(retakeButton);

    expect(mockNavigation.goBack).toHaveBeenCalled();
  });

  it('should navigate to RecordFood when manual input button is pressed', () => {
    const mockResults = [
      { name: '苹果', confidence: 0.95, category: 'fruits' },
    ];
    
    const route = mockRoute({
      imageUri: 'file://test.jpg',
      results: mockResults,
      mealTime: 'dinner',
    });
    
    const { getByText } = render(
      <FoodRecognitionResult 
        navigation={mockNavigation as any}
        route={route as any}
      />
    );

    const manualButton = getByText('手动输入');
    fireEvent.press(manualButton);

    expect(mockNavigation.navigate).toHaveBeenCalledWith('RecordFood', {
      mealTime: 'dinner',
    });
  });

  it('should handle different meal times correctly', () => {
    const testCases = [
      { mealTime: 'breakfast', expected: '早餐' },
      { mealTime: 'lunch', expected: '午餐' },
      { mealTime: 'dinner', expected: '晚餐' },
      { mealTime: 'snack', expected: '零食' },
    ];

    testCases.forEach(({ mealTime, expected }) => {
      const route = mockRoute({
        imageUri: 'file://test.jpg',
        results: [{ name: '测试', confidence: 0.9, category: 'test' }],
        mealTime: mealTime as any,
      });

      const { getByText, unmount } = render(
        <FoodRecognitionResult 
          navigation={mockNavigation as any}
          route={route as any}
        />
      );

      expect(getByText(expected)).toBeTruthy();
      unmount();
    });
  });
});