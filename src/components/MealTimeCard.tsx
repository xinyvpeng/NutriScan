import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';

interface MealTimeCardProps {
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  totalCalories: number;
  foodCount: number;
  onPress: () => void;
}

const MealTimeCard: React.FC<MealTimeCardProps> = ({
  mealTime,
  totalCalories,
  foodCount,
  onPress,
}) => {
  const getMealTimeLabel = (time: string) => {
    switch (time) {
      case 'breakfast': return '早餐';
      case 'lunch': return '午餐';
      case 'dinner': return '晚餐';
      default: return '加餐';
    }
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <View style={styles.leftSection}>
            <Text style={styles.mealTimeLabel}>{getMealTimeLabel(mealTime)}</Text>
            <Text style={styles.foodCount}>{foodCount} 项食物</Text>
          </View>
          <View style={styles.rightSection}>
            <Text style={styles.calories}>{totalCalories} kcal</Text>
            <Text style={styles.plusIcon}>+</Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 5,
    marginHorizontal: 10,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
  },
  mealTimeLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  foodCount: {
    fontSize: 14,
    color: '#666',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  calories: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 4,
  },
  plusIcon: {
    fontSize: 20,
    color: '#2196F3',
    fontWeight: 'bold',
  },
});

export default MealTimeCard;