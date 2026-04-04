import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

interface NutrientChartProps {
  protein: number;
  carbs: number;
  fat: number;
}

const NutrientChart: React.FC<NutrientChartProps> = ({ protein, carbs, fat }) => {
  const total = protein + carbs + fat;
  const proteinPercent = total > 0 ? (protein / total) * 100 : 33.3;
  const carbsPercent = total > 0 ? (carbs / total) * 100 : 33.3;
  const fatPercent = total > 0 ? (fat / total) * 100 : 33.3;

  const data = [
    {
      name: '蛋白质',
      percentage: proteinPercent,
      color: '#4CAF50',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: '碳水',
      percentage: carbsPercent,
      color: '#2196F3',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: '脂肪',
      percentage: fatPercent,
      color: '#FF9800',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ];

  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>营养分布</Text>
      <PieChart
        data={data}
        width={Dimensions.get('window').width - 40}
        height={180}
        chartConfig={chartConfig}
        accessor="percentage"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
      <View style={styles.stats}>
        <View style={styles.statItem}>
           <View style={[styles.colorDot, styles.colorDotProtein]} />
          <Text>蛋白质: {protein}g ({Math.round(proteinPercent)}%)</Text>
        </View>
        <View style={styles.statItem}>
           <View style={[styles.colorDot, styles.colorDotCarbs]} />
          <Text>碳水: {carbs}g ({Math.round(carbsPercent)}%)</Text>
        </View>
        <View style={styles.statItem}>
           <View style={[styles.colorDot, styles.colorDotFat]} />
          <Text>脂肪: {fat}g ({Math.round(fatPercent)}%)</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  stats: {
    marginTop: 10,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  colorDotProtein: {
    backgroundColor: '#4CAF50',
  },
  colorDotCarbs: {
    backgroundColor: '#2196F3',
  },
  colorDotFat: {
    backgroundColor: '#FF9800',
  },
});

export default NutrientChart;