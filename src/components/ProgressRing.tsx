import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressBar } from 'react-native-paper';

interface ProgressRingProps {
  value: number; // 0-100
  label: string;
  color: string;
}

const ProgressRing: React.FC<ProgressRingProps> = ({ value, label, color }) => {
  const clampedValue = Math.max(0, Math.min(100, value));
  const normalizedValue = clampedValue / 100;

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <ProgressBar
          progress={normalizedValue}
          color={color}
          style={styles.progressBar}
        />
        <Text style={styles.percentage}>{Math.round(clampedValue)}%</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  progressContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    transform: [{ rotate: '-90deg' }],
  },
  percentage: {
    position: 'absolute',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  label: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
});

export default ProgressRing;