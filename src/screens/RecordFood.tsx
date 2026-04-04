import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Card, Button, IconButton } from 'react-native-paper';
import SearchBar from '../components/SearchBar';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ImageLibraryOptions, ImagePickerResponse } from 'react-native-image-picker';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { recognizeFoodFromImage } from '../services/foodRecognition';




type Props = NativeStackScreenProps<any, 'RecordFood'>;

const RecordFood = ({ route, navigation }: Props) => {

  const [_searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([
    '米饭', '鸡胸肉', '鸡蛋', '牛奶', '苹果', '香蕉', '西兰花', '面包',
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const mealTimeFromRoute = route.params?.mealTime;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      const filtered = suggestions.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.length > 0 ? filtered : ['未找到匹配食物']);
    } else {
      setSuggestions(['米饭', '鸡胸肉', '鸡蛋', '牛奶', '苹果', '香蕉', '西兰花', '面包']);
    }
  };

  const handleSelectSuggestion = (item: string) => {
    if (item === '未找到匹配食物') return;
    navigation.navigate({ 
      name: 'FoodDetail', 
      params: { 
        foodName: item, 
        mealTime: mealTimeFromRoute || 'lunch' 
      } 
    });
  };

  const handleQuickAdd = (foodName: string, mealTime: string) => {
    navigation.navigate({ name: 'FoodDetail', params: { foodName, mealTime } });
  };

  const handleTakePhoto = () => {
    Alert.alert(
      '选择图片',
      '请选择图片来源',
      [
        { text: '取消', style: 'cancel' },
        { text: '拍照', onPress: () => handleImageSelection('camera') },
        { text: '从相册选择', onPress: () => handleImageSelection('library') },
      ]
    );
  };

  const handleImageSelection = async (source: 'camera' | 'library') => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 1024,
      maxHeight: 1024,
    };

    try {
      setIsLoading(true);
      let response: ImagePickerResponse;

      if (source === 'camera') {
        response = await launchCamera(options);
      } else {
        response = await launchImageLibrary(options);
      }

      if (response.didCancel) {
        return;
      }

      if (response.errorCode || response.errorMessage) {
        Alert.alert('错误', `图片选择失败: ${response.errorMessage || response.errorCode}`);
        return;
      }

      if (!response.assets || response.assets.length === 0) {
        Alert.alert('错误', '未选择图片');
        return;
      }

      const imageUri = response.assets[0].uri;
      if (!imageUri) {
        Alert.alert('错误', '图片URI无效');
        return;
      }

      // 识别食物
      const recognitionResults = await recognizeFoodFromImage(imageUri);

      // 导航到识别结果页面
      navigation.navigate({
        name: 'FoodRecognitionResult',
        params: {
          imageUri,
          results: recognitionResults,
          mealTime: mealTimeFromRoute || 'lunch',
        },
      });

    } catch (error) {
      console.error('图片选择或识别错误:', error);
      Alert.alert('错误', '处理图片时发生错误');
    } finally {
      setIsLoading(false);
    }
  };

  const quickFoods = [
    { name: '米饭', icon: 'food-rice', color: '#FFB74D' },
    { name: '鸡胸肉', icon: 'food-drumstick-outline', color: '#F44336' },
    { name: '鸡蛋', icon: 'egg', color: '#FFEB3B' },
    { name: '牛奶', icon: 'cup', color: '#2196F3' },
    { name: '苹果', icon: 'apple', color: '#4CAF50' },
    { name: '香蕉', icon: 'banana', color: '#FFC107' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.photoCard}>
        <Card.Content style={styles.photoContent}>
          {isLoading ? (
            <ActivityIndicator size="large" color="#fff" style={styles.cameraButton} />
          ) : (
            <IconButton
              icon="camera"
              size={40}
              onPress={handleTakePhoto}
              style={styles.cameraButton}
              disabled={isLoading}
            />
          )}
          <Text style={styles.photoText}>拍照识别食物</Text>
          <Text style={styles.photoSubtext}>自动分析营养成分</Text>
        </Card.Content>
      </Card>

      <SearchBar
        onSearch={handleSearch}
        suggestions={suggestions}
        onSelectSuggestion={handleSelectSuggestion}
        placeholder="搜索食物名称..."
      />

      <View style={styles.quickSection}>
        <Text style={styles.sectionTitle}>快速添加</Text>
        <View style={styles.quickGrid}>
          {quickFoods.map((food, _index) => (
            <TouchableOpacity
              key={_index}
              style={styles.quickItem}
              onPress={() => handleQuickAdd(food.name, 'lunch')}
            >
              <View style={[styles.quickIcon, { backgroundColor: food.color }]}>
                <IconButton
                  icon={food.icon as any}
                  size={24}
                  iconColor="#fff"
                  style={styles.iconButton}
                />
              </View>
              <Text style={styles.quickLabel}>{food.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.mealTimeSection}>
        <Text style={styles.sectionTitle}>按用餐时间添加</Text>
        {['breakfast', 'lunch', 'dinner', 'snack'].map((mealTime, _index) => {
          const labels = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐', snack: '加餐' };
          const icons = { breakfast: 'weather-sunny', lunch: 'food', dinner: 'moon-waning-crescent', snack: 'food-apple' };
          
          return (
            <TouchableOpacity
              key={mealTime}
              style={styles.mealTimeButton}
               onPress={() => navigation.navigate({ name: 'FoodDetail', params: { mealTime } })}
            >
              <IconButton
                icon={icons[mealTime as keyof typeof icons] as any}
                size={24}
                iconColor="#4CAF50"
              />
              <Text style={styles.mealTimeLabel}>{labels[mealTime as keyof typeof labels]}</Text>
              <IconButton
                icon="chevron-right"
                size={24}
                iconColor="#999"
                style={styles.chevron}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate({ name: 'FoodDetail', params: {} })}
        style={styles.customButton}
      >
        手动输入自定义食物
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  photoCard: {
    margin: 10,
    backgroundColor: '#4CAF50',
  },
  photoContent: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  cameraButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  photoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  photoSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  quickSection: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
  },
  quickIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconButton: {
    margin: 0,
  },
  quickLabel: {
    fontSize: 14,
    textAlign: 'center',
  },
  mealTimeSection: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
  mealTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
  },
  mealTimeLabel: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  chevron: {
    margin: 0,
  },
  customButton: {
    margin: 20,
    borderColor: '#4CAF50',
  },
});

export default RecordFood;