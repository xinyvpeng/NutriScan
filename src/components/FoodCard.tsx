import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';

interface FoodCardProps {
  foodName: string;
  calories: number;
  mealTime: string;
  onPress?: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ foodName, calories, mealTime, onPress }) => {
  const getMealTimeColor = (time: string) => {
    switch (time) {
      case 'breakfast': return '#FFB74D';
      case 'lunch': return '#4CAF50';
      case 'dinner': return '#2196F3';
      default: return '#9E9E9E';
    }
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <View style={styles.leftSection}>
            <Text style={styles.foodName}>{foodName}</Text>
            <Text style={styles.calories}>{calories} kcal</Text>
          </View>
          <View style={[styles.mealTimeBadge, { backgroundColor: getMealTimeColor(mealTime) }]}>
            <Text style={styles.mealTimeText}>
              {mealTime === 'breakfast' ? '早餐' : 
               mealTime === 'lunch' ? '午餐' : 
               mealTime === 'dinner' ? '晚餐' : '加餐'}
            </Text>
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
  foodName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  calories: {
    fontSize: 14,
    color: '#666',
  },
  mealTimeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mealTimeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default FoodCard;