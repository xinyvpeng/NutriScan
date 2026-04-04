import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Card, Button, List } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RecognitionResult } from '../services/foodRecognition/types';

type FoodRecognitionResultParams = {
  imageUri: string;
  results: RecognitionResult[];
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'snack';
};

type Props = NativeStackScreenProps<Record<string, any>, 'FoodRecognitionResult'>;

const FoodRecognitionResult = ({ route, navigation }: Props) => {
  const { imageUri, results = [], mealTime = 'lunch' } = (route.params || {}) as FoodRecognitionResultParams;
  
  const handleSelectFood = (food: RecognitionResult) => {
    navigation.navigate('FoodDetail', {
      foodName: food.name,
      mealTime,
    });
  };

  const handleRetakePhoto = () => {
    navigation.goBack();
  };

  if (!imageUri) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>未找到图片</Text>
        <Button mode="contained" onPress={handleRetakePhoto} style={styles.button}>
          重新拍照
        </Button>
      </View>
    );
  }

  if (results.length === 0) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        <Text style={styles.title}>未识别到食物</Text>
        <Text style={styles.subtitle}>请尝试拍摄更清晰的照片</Text>
        <Button mode="contained" onPress={handleRetakePhoto} style={styles.button}>
          重新拍照
        </Button>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>识别结果</Text>
        <Text style={styles.mealTime}>
          {mealTime === 'breakfast' ? '早餐' : 
           mealTime === 'lunch' ? '午餐' : 
           mealTime === 'dinner' ? '晚餐' : '零食'}
        </Text>
      </View>

      <Image source={{ uri: imageUri }} style={styles.image} />

      <Card style={styles.resultsCard}>
        <Card.Content>
          <Text style={styles.resultsTitle}>识别的食物 ({results.length})</Text>
          <Text style={styles.resultsSubtitle}>点击选择要记录的食物</Text>
          
          {results.map((food, index) => (
            <TouchableOpacity 
              key={`${food.name}-${index}`}
              style={styles.foodItem}
              onPress={() => handleSelectFood(food)}
            >
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{food.name}</Text>
                <View style={styles.foodMeta}>
                  <Text style={styles.foodCategory}>{food.category}</Text>
                  <Text style={styles.foodConfidence}>
                    置信度: {(food.confidence * 100).toFixed(0)}%
                  </Text>
                </View>
              </View>
              <List.Icon icon="chevron-right" />
            </TouchableOpacity>
          ))}
        </Card.Content>
      </Card>

      <View style={styles.actions}>
        <Button 
          mode="outlined" 
          onPress={handleRetakePhoto}
          style={[styles.button, styles.secondaryButton]}
        >
          重新拍照
        </Button>
        <Button 
          mode="contained" 
          onPress={() => navigation.navigate('RecordFood', { mealTime })}
          style={styles.button}
        >
          手动输入
        </Button>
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
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  mealTime: {
    fontSize: 14,
    color: '#666',
  },
  image: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  resultsCard: {
    margin: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  foodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  foodMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  foodCategory: {
    fontSize: 14,
    color: '#666',
  },
  foodConfidence: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
  secondaryButton: {
    borderColor: '#2196F3',
  },
  errorText: {
    fontSize: 18,
    color: '#f44336',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default FoodRecognitionResult;