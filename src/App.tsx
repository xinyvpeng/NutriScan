import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from './screens/Dashboard';
import RecordFood from './screens/RecordFood';
import FoodDetail from './screens/FoodDetail';
import FoodRecognitionResult from './screens/FoodRecognitionResult';
import Statistics from './screens/Statistics';
import Settings from './screens/Settings';
import { store, AppDispatch } from './store/store';
import { loadFoodRecords } from './store/slices/foodSlice';
import database from './services/database';

const Tab = createBottomTabNavigator();
const RecordStack = createNativeStackNavigator();

const RecordStackScreen = () => (
  <RecordStack.Navigator>
    <RecordStack.Screen name="RecordFood" component={RecordFood} />
    <RecordStack.Screen name="FoodRecognitionResult" component={FoodRecognitionResult} />
    <RecordStack.Screen name="FoodDetail" component={FoodDetail} />
  </RecordStack.Navigator>
);

const AppInitializer = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await database.initialize();
        dispatch(loadFoodRecords());
      } catch (error) {
        console.error('Failed to initialize app:', error);
      }
    };

    initializeApp();
  }, [dispatch]);

  return <>{children}</>;
};

const App = () => {
  return (
    <Provider store={store}>
      <AppInitializer>
        <NavigationContainer>
          <Tab.Navigator>
            <Tab.Screen name="Dashboard" component={Dashboard} />
            <Tab.Screen name="Record" component={RecordStackScreen} />
            <Tab.Screen name="Statistics" component={Statistics} />
            <Tab.Screen name="Settings" component={Settings} />
          </Tab.Navigator>
        </NavigationContainer>
      </AppInitializer>
    </Provider>
  );
};

export default App;
