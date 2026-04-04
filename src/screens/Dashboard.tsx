import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import ProgressRing from '../components/ProgressRing';
import NutrientChart from '../components/NutrientChart';
import MealTimeCard from '../components/MealTimeCard';
import FoodCard from '../components/FoodCard';
import { RootState } from '../store/store';

const Dashboard = ({ navigation }: any) => {
  const user = useSelector((state: RootState) => state.user);
  const foodRecords = useSelector((state: RootState) => state.food.records);

  const [todayCalories, setTodayCalories] = useState(0);
  const [nutrients, setNutrients] = useState({ protein: 0, carbs: 0, fat: 0 });

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecords = foodRecords.filter(record => record.recordDate === today);
    
    const totalCalories = todayRecords.reduce((sum, record) => sum + record.calories, 0);
    const totalProtein = todayRecords.reduce((sum, record) => sum + record.protein, 0);
    const totalCarbs = todayRecords.reduce((sum, record) => sum + record.carbs, 0);
    const totalFat = todayRecords.reduce((sum, record) => sum + record.fat, 0);

    setTodayCalories(totalCalories);
    setNutrients({ protein: totalProtein, carbs: totalCarbs, fat: totalFat });
  }, [foodRecords]);

  const targetCalories = user.targetCalories || 2000;
  const progress = targetCalories > 0 ? (todayCalories / targetCalories) * 100 : 0;

  const getMealTimeRecords = (mealTime: string) => {
    const today = new Date().toISOString().split('T')[0];
    return foodRecords.filter(
      record => record.recordDate === today && record.mealTime === mealTime
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user.name || 'User'}</Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('zh-CN', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>今日热量</Text>
        <View style={styles.progressRow}>
          <ProgressRing
            value={progress}
            label="完成度"
            color="#4CAF50"
          />
          <View style={styles.calorieInfo}>
            <Text style={styles.calorieNumber}>{todayCalories}</Text>
            <Text style={styles.calorieLabel}>已摄入</Text>
            <Text style={styles.targetCalories}>目标: {targetCalories} kcal</Text>
          </View>
        </View>
      </View>

      <NutrientChart
        protein={nutrients.protein}
        carbs={nutrients.carbs}
        fat={nutrients.fat}
      />

      <View style={styles.mealSection}>
        <Text style={styles.sectionTitle}>今日饮食</Text>
        {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(mealTime => {
          const records = getMealTimeRecords(mealTime);
          const totalCalories = records.reduce((sum, record) => sum + record.calories, 0);
          
          return (
            <MealTimeCard
              key={mealTime}
              mealTime={mealTime}
              totalCalories={totalCalories}
              foodCount={records.length}
              onPress={() => navigation.navigate('Record', { mealTime })}
            />
          );
        })}
      </View>

      <View style={styles.recentSection}>
        <Text style={styles.sectionTitle}>最近记录</Text>
        {foodRecords.slice(0, 3).map(record => (
          <FoodCard
            key={record.id}
            foodName={record.foodName}
            calories={record.calories}
            mealTime={record.mealTime}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressSection: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calorieInfo: {
    flex: 1,
    marginLeft: 20,
  },
  calorieNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  calorieLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  targetCalories: {
    fontSize: 14,
    color: '#999',
  },
  mealSection: {
    marginTop: 10,
  },
  recentSection: {
    marginTop: 10,
    paddingBottom: 20,
  },
});

export default Dashboard;