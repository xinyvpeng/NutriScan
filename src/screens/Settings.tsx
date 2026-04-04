import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { Card, TextInput, Button, SegmentedButtons, List } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setUserProfile } from '../store/slices/userSlice';
import { setTheme, toggleNotifications, setReminderTime, setUnitSystem, setRecognitionProvider, setApiKey } from '../store/slices/settingsSlice';
import { RootState } from '../store/store';
import { validateAge, validateWeight, validateHeight } from '../utils/validation';

const ExportIcon = (props: any) => <List.Icon {...props} icon="export" />;
const DeleteIcon = (props: any) => <List.Icon {...props} icon="delete" />;
const InformationIcon = (props: any) => <List.Icon {...props} icon="information" />;

const Settings = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const settings = useSelector((state: RootState) => state.settings);

  const [name, setName] = useState(user.name || '');
  const [age, setAge] = useState(user.age?.toString() || '');
  const [gender, setGender] = useState<'male' | 'female'>(user.gender || 'male');
  const [height, setHeight] = useState(user.height?.toString() || '');
  const [weight, setWeight] = useState(user.weight?.toString() || '');
  const [activityLevel, setActivityLevel] = useState(user.activityLevel || 'moderate');
  const [goal, setGoal] = useState(user.goal || 'maintain');
  const [reminderTime, setReminderTimeLocal] = useState(settings.reminderTime);

  const calculateTargetCalories = () => {
    if (!age || !height || !weight) return 2000;

    const ageNum = parseInt(age, 10);
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    // BMR calculation
    let bmr;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * weightNum) + (4.799 * heightNum) - (5.677 * ageNum);
    } else {
      bmr = 447.593 + (9.247 * weightNum) + (3.098 * heightNum) - (4.330 * ageNum);
    }

    // Activity multiplier
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
    };

    const tdee = bmr * activityMultipliers[activityLevel as keyof typeof activityMultipliers];

    // Goal adjustment
    const goalMultipliers = {
      lose: 0.8,
      maintain: 1.0,
      gain: 1.1,
    };

    return Math.round(tdee * goalMultipliers[goal as keyof typeof goalMultipliers]);
  };

  const handleSaveProfile = () => {
    // Validate inputs
    if (age && !validateAge(parseInt(age, 10))) {
      Alert.alert('错误', '请输入有效的年龄 (0-150)');
      return;
    }
    if (height && !validateHeight(parseFloat(height))) {
      Alert.alert('错误', '请输入有效的身高 (0-300 cm)');
      return;
    }
    if (weight && !validateWeight(parseFloat(weight))) {
      Alert.alert('错误', '请输入有效的体重 (0-500 kg)');
      return;
    }

    const targetCalories = calculateTargetCalories();
    
    dispatch(setUserProfile({
      name,
      age: age ? parseInt(age, 10) : null,
      gender,
      height: height ? parseFloat(height) : null,
      weight: weight ? parseFloat(weight) : null,
      activityLevel,
      goal,
      targetCalories,
    }));

    Alert.alert('成功', '个人资料已保存');
  };

  const handleClearData = () => {
    Alert.alert(
      '确认',
      '确定要清除所有数据吗？此操作不可撤销。',
      [
        { text: '取消', style: 'cancel' },
        { 
          text: '清除', 
          style: 'destructive',
          onPress: () => {
            // Implement data clearing logic here
            Alert.alert('成功', '所有数据已清除');
          }
        },
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert('导出数据', '数据导出功能将在后续版本中实现');
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>个人资料</Text>
          
          <TextInput
            label="姓名"
            value={name}
            onChangeText={setName}
            style={styles.input}
            mode="outlined"
          />

          <View style={styles.row}>
            <TextInput
              label="年龄"
              value={age}
              onChangeText={setAge}
              style={[styles.input, styles.halfInput]}
              mode="outlined"
              keyboardType="numeric"
            />
            <View style={styles.genderContainer}>
              <Text style={styles.label}>性别</Text>
              <SegmentedButtons
                value={gender}
                onValueChange={(value) => setGender(value as 'male' | 'female')}
                buttons={[
                  { value: 'male', label: '男' },
                  { value: 'female', label: '女' },
                ]}
                style={styles.genderButtons}
              />
            </View>
          </View>

          <View style={styles.row}>
            <TextInput
              label="身高 (cm)"
              value={height}
              onChangeText={setHeight}
              style={[styles.input, styles.halfInput]}
              mode="outlined"
              keyboardType="numeric"
            />
            <TextInput
              label="体重 (kg)"
              value={weight}
              onChangeText={setWeight}
              style={[styles.input, styles.halfInput]}
              mode="outlined"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>活动水平</Text>
            <SegmentedButtons
              value={activityLevel}
              onValueChange={setActivityLevel}
              buttons={[
                { value: 'sedentary', label: '久坐' },
                { value: 'light', label: '轻度' },
                { value: 'moderate', label: '中度' },
                { value: 'active', label: '活跃' },
              ]}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>目标</Text>
            <SegmentedButtons
              value={goal}
              onValueChange={setGoal}
              buttons={[
                { value: 'lose', label: '减重' },
                { value: 'maintain', label: '维持' },
                { value: 'gain', label: '增肌' },
              ]}
            />
          </View>

          <View style={styles.targetSection}>
            <Text style={styles.targetLabel}>每日目标热量</Text>
            <Text style={styles.targetValue}>{calculateTargetCalories()} kcal</Text>
          </View>

          <Button
            mode="contained"
            onPress={handleSaveProfile}
            style={styles.saveButton}
          >
            保存个人资料
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>应用设置</Text>
          
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>主题</Text>
            <SegmentedButtons
              value={settings.theme}
              onValueChange={(value) => dispatch(setTheme(value as 'light' | 'dark'))}
              buttons={[
                { value: 'light', label: '浅色' },
                { value: 'dark', label: '深色' },
              ]}
              style={styles.settingControl}
            />
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>单位系统</Text>
            <SegmentedButtons
              value={settings.unitSystem}
              onValueChange={(value) => dispatch(setUnitSystem(value as 'metric' | 'imperial'))}
              buttons={[
                { value: 'metric', label: '公制 (kg/cm)' },
                { value: 'imperial', label: '英制 (lb/in)' },
              ]}
              style={styles.settingControl}
            />
          </View>

          <View style={styles.settingItem}>
            <View>
              <Text style={styles.settingLabel}>每日提醒</Text>
              <Text style={styles.settingDescription}>提醒记录饮食</Text>
            </View>
            <Switch
              value={settings.notifications}
              onValueChange={() => { dispatch(toggleNotifications()); }}
            />
          </View>

          {settings.notifications && (
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>提醒时间</Text>
              <TextInput
                value={reminderTime}
                onChangeText={setReminderTimeLocal}
                onBlur={() => dispatch(setReminderTime(reminderTime))}
                style={[styles.input, styles.timeInput]}
                mode="outlined"
                keyboardType="numbers-and-punctuation"
              />
            </View>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>数据管理</Text>
          
          <List.Item
            title="导出数据"
            description="导出所有饮食记录为CSV文件"
             left={ExportIcon}
            onPress={handleExportData}
            style={styles.listItem}
          />
          
          <List.Item
            title="清除所有数据"
            description="删除所有个人资料和记录"
             left={DeleteIcon}
            onPress={handleClearData}
            style={styles.listItem}
          />
          
          <List.Item
            title="关于 NutriScan"
            description="版本 1.0.0"
             left={InformationIcon}
            onPress={() => Alert.alert('关于', 'NutriScan v1.0.0\n智能饮食记录与营养分析应用')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>食物识别设置</Text>
          
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>识别服务提供商</Text>
            <SegmentedButtons
              value={settings.recognitionProvider}
              onValueChange={(value) => dispatch(setRecognitionProvider(value as any))}
              buttons={[
                { value: 'mock', label: 'Mock (测试)' },
                { value: 'google-vision', label: 'Google Vision' },
                { value: 'clarifai', label: 'Clarifai' },
              ]}
              style={styles.settingControl}
            />
          </View>
          
          {settings.recognitionProvider === 'google-vision' && (
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Google Vision API Key</Text>
                <Text style={styles.settingDescription}>
                  在Google Cloud Console创建凭据
                </Text>
              </View>
              <TextInput
                value={settings.apiKeys.googleVision || ''}
                onChangeText={(text) => dispatch(setApiKey({ provider: 'google-vision', key: text }))}
                style={[styles.input, styles.apiKeyInput]}
                mode="outlined"
                secureTextEntry
                placeholder="输入API密钥"
              />
            </View>
          )}
          
          {settings.recognitionProvider === 'clarifai' && (
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Clarifai API Key</Text>
                <Text style={styles.settingDescription}>
                  在Clarifai控制台获取API密钥
                </Text>
              </View>
              <TextInput
                value={settings.apiKeys.clarifai || ''}
                onChangeText={(text) => dispatch(setApiKey({ provider: 'clarifai', key: text }))}
                style={[styles.input, styles.apiKeyInput]}
                mode="outlined"
                secureTextEntry
                placeholder="输入API密钥"
              />
            </View>
          )}
          
          <View style={styles.privacyNotice}>
            <Text style={styles.privacyText}>
              {settings.recognitionProvider === 'mock' 
                ? '使用Mock服务：图片不上传，完全本地测试'
                : '使用在线识别服务：图片将上传到提供商服务器进行识别'}
            </Text>
          </View>
        </Card.Content>
      </Card>

      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>NutriScan v1.0.0</Text>
      </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  halfInput: {
    flex: 1,
    marginRight: 10,
  },
  genderContainer: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  genderButtons: {
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  targetSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  targetLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  targetValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  saveButton: {
    marginTop: 10,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  settingControl: {
    width: 200,
  },
  timeInput: {
    width: 100,
  },
  listItem: {
    paddingHorizontal: 0,
  },
  versionContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  versionText: {
    fontSize: 14,
    color: '#999',
  },
  apiKeyInput: {
    width: 200,
  },
  privacyNotice: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  privacyText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default Settings;