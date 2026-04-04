import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { Card, Button, SegmentedButtons } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { addFoodRecord } from '../store/slices/foodSlice';
import { calculateNutrition } from '../services/nutritionData';
import { v4 as uuidv4 } from 'uuid';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type MealTime = 'breakfast' | 'lunch' | 'dinner' | 'snack';



type Props = NativeStackScreenProps<any, 'FoodDetail'>;

const FoodDetail: React.FC<Props> = ({ route, navigation }) => {
  const { foodName, mealTime } = route.params || {};
  const dispatch = useDispatch();

  const [selectedFood, setSelectedFood] = useState(foodName || '');
  const [amount, setAmount] = useState('100');
  const [unit, setUnit] = useState('g');
  const [selectedMealTime, setSelectedMealTime] = useState<MealTime>((mealTime as MealTime) || 'lunch');
  const [nutrition, setNutrition] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const convertToGrams = (value: number, unitParam: string): number => {
    if (unitParam === 'g') return value;
    if (unitParam === 'ml') return value; // 1 ml water = 1 g
    if (unitParam === 'piece') return value * 100; // assume 1 piece = 100g
    return value;
  };

  const fetchNutrition = useCallback(async () => {
    if (!selectedFood || !amount || isNaN(Number(amount))) return;

    setLoading(true);
    setError(null);
    try {
      const amountNum = Number(amount);
      const amountGrams = convertToGrams(amountNum, unit);
      const nutritionData = await calculateNutrition(selectedFood, amountGrams);
      if (nutritionData) {
        setNutrition(nutritionData);
      } else {
        setError('无法获取营养数据');
      }
    } catch (err) {
      console.error('Error fetching nutrition:', err);
      setError('获取营养数据时出错');
    } finally {
      setLoading(false);
    }
  }, [selectedFood, amount, unit]);

  useEffect(() => {
    if (selectedFood) {
      fetchNutrition();
    }
  }, [selectedFood, amount, fetchNutrition]);

  const handleSave = () => {
    if (!selectedFood || !nutrition) return;

    const record = {
      id: uuidv4(),
      foodName: selectedFood,
      category: 'custom',
      amount: convertToGrams(Number(amount), unit),
      calories: nutrition.calories,
      protein: nutrition.protein,
      carbs: nutrition.carbs,
      fat: nutrition.fat,
      mealTime: selectedMealTime,
      recordDate: new Date().toISOString().split('T')[0],
    };

    dispatch(addFoodRecord(record));
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>记录食物</Text>
          
          <View style={styles.section}>
            <Text style={styles.label}>食物名称</Text>
            <TextInput
              style={styles.input}
              value={selectedFood}
              onChangeText={setSelectedFood}
              placeholder="输入食物名称"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>分量</Text>
            <View style={styles.amountRow}>
              <TextInput
                style={[styles.input, styles.amountInput]}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="100"
              />
              <SegmentedButtons
                value={unit}
                onValueChange={setUnit}
                buttons={[
                  { value: 'g', label: '克' },
                  { value: 'ml', label: '毫升' },
                  { value: 'piece', label: '个' },
                ]}
                style={styles.unitButtons}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>用餐时间</Text>
            <SegmentedButtons
              value={selectedMealTime}
              onValueChange={setSelectedMealTime}
              buttons={[
                { value: 'breakfast', label: '早餐' },
                { value: 'lunch', label: '午餐' },
                { value: 'dinner', label: '晚餐' },
                { value: 'snack', label: '加餐' },
              ]}
            />
          </View>

          {error && (
            <View style={styles.errorSection}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {nutrition && (
            <View style={styles.nutritionSection}>
              <Text style={styles.nutritionTitle}>营养信息</Text>
              <View style={styles.nutritionGrid}>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientValue}>{nutrition.calories}</Text>
                  <Text style={styles.nutrientLabel}>卡路里</Text>
                </View>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientValue}>{nutrition.protein}g</Text>
                  <Text style={styles.nutrientLabel}>蛋白质</Text>
                </View>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientValue}>{nutrition.carbs}g</Text>
                  <Text style={styles.nutrientLabel}>碳水</Text>
                </View>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientValue}>{nutrition.fat}g</Text>
                  <Text style={styles.nutrientLabel}>脂肪</Text>
                </View>
              </View>
            </View>
          )}

          <Button
            mode="contained"
            onPress={handleSave}
            style={styles.saveButton}
            disabled={!selectedFood || !nutrition || loading}
            loading={loading}
          >
            保存记录
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountInput: {
    flex: 1,
    marginRight: 10,
  },
  unitButtons: {
    flex: 1,
  },
  nutritionSection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  nutritionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  nutrientItem: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  nutrientValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  nutrientLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  errorSection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#ffebee',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f44336',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
  },
  saveButton: {
    marginTop: 20,
    paddingVertical: 8,
  },
});

export default FoodDetail;