import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Card, SegmentedButtons } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { RootState } from '../store/store';
import { getWeekDates, formatDate } from '../utils/dateHelpers';

const Statistics = () => {
  const foodRecords = useSelector((state: RootState) => state.food.records);
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
  const [selectedDate, _setSelectedDate] = useState(new Date());
  const [chartData, setChartData] = useState<any>(null);
  const [nutrientData, setNutrientData] = useState<any>(null);

  const updateNutrientData = useCallback(() => {
    const dateStr = formatDate(selectedDate);
    const todayRecords = foodRecords.filter(record => record.recordDate === dateStr);
    
    const totalProtein = todayRecords.reduce((sum, record) => sum + record.protein, 0);
    const totalCarbs = todayRecords.reduce((sum, record) => sum + record.carbs, 0);
    const totalFat = todayRecords.reduce((sum, record) => sum + record.fat, 0);
    const totalCalories = todayRecords.reduce((sum, record) => sum + record.calories, 0);

    setNutrientData({
      protein: totalProtein,
      carbs: totalCarbs,
      fat: totalFat,
      calories: totalCalories,
    });
  }, [selectedDate, foodRecords]);

  const updateWeekChartData = useCallback(() => {
    const weekDates = getWeekDates(selectedDate);
    const labels = weekDates.map(date => formatDate(date, 'ddd'));
    const caloriesData = weekDates.map(date => {
      const dateStr = formatDate(date);
      return foodRecords
        .filter(record => record.recordDate === dateStr)
        .reduce((sum, record) => sum + record.calories, 0);
    });

    setChartData({
      labels,
      datasets: [{
        data: caloriesData,
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 2,
      }],
    });
  }, [selectedDate, foodRecords]);

  const updateMonthChartData = useCallback(() => {
    const labels = ['第1周', '第2周', '第3周', '第4周'];
    const caloriesData = [0, 0, 0, 0];
    
    foodRecords.forEach(record => {
      const date = new Date(record.recordDate);
      const weekOfMonth = Math.floor((date.getDate() - 1) / 7);
      if (weekOfMonth >= 0 && weekOfMonth < 4) {
        caloriesData[weekOfMonth] += record.calories;
      }
    });

    setChartData({
      labels,
      datasets: [{
        data: caloriesData,
        color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
        strokeWidth: 2,
      }],
    });
  }, [foodRecords]);

  const updateChartData = useCallback(() => {
    if (timeRange === 'week') {
      updateWeekChartData();
    } else {
      updateMonthChartData();
    }
    updateNutrientData();
  }, [timeRange, updateWeekChartData, updateMonthChartData, updateNutrientData]);

  useEffect(() => {
    updateChartData();
  }, [updateChartData]);

  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#4CAF50',
    },
  };

  const screenWidth = Dimensions.get('window').width - 40;

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.rangeCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>统计范围</Text>
          <SegmentedButtons
            value={timeRange}
            onValueChange={setTimeRange}
            buttons={[
              { value: 'week', label: '本周' },
              { value: 'month', label: '本月' },
            ]}
            style={styles.rangeButtons}
          />
        </Card.Content>
      </Card>

      {chartData && (
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.chartTitle}>
              {timeRange === 'week' ? '本周热量摄入趋势' : '本月热量摄入趋势'}
            </Text>
            <LineChart
              data={chartData}
              width={screenWidth}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </Card.Content>
        </Card>
      )}

      {nutrientData && (
        <Card style={styles.nutrientCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>今日营养汇总</Text>
            <View style={styles.nutrientGrid}>
              <View style={styles.nutrientItem}>
                <Text style={styles.nutrientValue}>{nutrientData.calories}</Text>
                <Text style={styles.nutrientLabel}>总热量</Text>
              </View>
              <View style={styles.nutrientItem}>
                <Text style={styles.nutrientValue}>{nutrientData.protein}g</Text>
                <Text style={styles.nutrientLabel}>蛋白质</Text>
              </View>
              <View style={styles.nutrientItem}>
                <Text style={styles.nutrientValue}>{nutrientData.carbs}g</Text>
                <Text style={styles.nutrientLabel}>碳水化合物</Text>
              </View>
              <View style={styles.nutrientItem}>
                <Text style={styles.nutrientValue}>{nutrientData.fat}g</Text>
                <Text style={styles.nutrientLabel}>脂肪</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.mealBreakdownCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>各餐热量分布</Text>
          <View style={styles.mealBreakdown}>
            {['breakfast', 'lunch', 'dinner', 'snack'].map(mealTime => {
              const dateStr = formatDate(selectedDate);
              const mealRecords = foodRecords.filter(
                record => record.recordDate === dateStr && record.mealTime === mealTime
              );
              const mealCalories = mealRecords.reduce((sum, record) => sum + record.calories, 0);
              const mealLabel = mealTime === 'breakfast' ? '早餐' : 
                               mealTime === 'lunch' ? '午餐' : 
                               mealTime === 'dinner' ? '晚餐' : '加餐';
              const mealBarColor = mealTime === 'breakfast' ? '#FFB74D' : 
                                   mealTime === 'lunch' ? '#4CAF50' : 
                                   mealTime === 'dinner' ? '#2196F3' : '#9E9E9E';
              
              return (
                <View key={mealTime} style={styles.mealItem}>
                  <Text style={styles.mealLabel}>{mealLabel}</Text>
                  <View style={styles.mealBarContainer}>
                    <View 
                      style={[
                        styles.mealBar, 
                        { 
                          width: `${Math.min(mealCalories / 100, 100)}%`,
                          backgroundColor: mealBarColor,
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.mealCalories}>{mealCalories} kcal</Text>
                </View>
              );
            })}
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.summaryCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>数据统计</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{foodRecords.length}</Text>
              <Text style={styles.statLabel}>总记录数</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {Math.round(foodRecords.reduce((sum, record) => sum + record.calories, 0))}
              </Text>
              <Text style={styles.statLabel}>总热量</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {new Set(foodRecords.map(record => record.recordDate)).size}
              </Text>
              <Text style={styles.statLabel}>记录天数</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {foodRecords.length > 0 
                  ? Math.round(foodRecords.reduce((sum, record) => sum + record.calories, 0) / foodRecords.length)
                  : 0}
              </Text>
              <Text style={styles.statLabel}>平均每餐</Text>
            </View>
          </View>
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
  rangeCard: {
    margin: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  rangeButtons: {
    marginTop: 10,
  },
  chartCard: {
    margin: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  nutrientCard: {
    margin: 10,
  },
  nutrientGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  nutrientItem: {
    width: '48%',
    backgroundColor: '#f8f9fa',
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
  mealBreakdownCard: {
    margin: 10,
  },
  mealBreakdown: {
    marginTop: 10,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  mealLabel: {
    width: 50,
    fontSize: 14,
    color: '#333',
  },
  mealBarContainer: {
    flex: 1,
    height: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  mealBar: {
    height: '100%',
    borderRadius: 10,
  },
  mealCalories: {
    width: 70,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'right',
  },
  summaryCard: {
    margin: 10,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 15,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

export default Statistics;