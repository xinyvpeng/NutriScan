import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from './screens/Dashboard';
import RecordFood from './screens/RecordFood';
import FoodDetail from './screens/FoodDetail';
import Statistics from './screens/Statistics';
import Settings from './screens/Settings';
import { store } from './store/store';

const Tab = createBottomTabNavigator();
const RecordStack = createNativeStackNavigator();

const RecordStackScreen = () => (
  <RecordStack.Navigator>
    <RecordStack.Screen name="RecordFood" component={RecordFood} />
    <RecordStack.Screen name="FoodDetail" component={FoodDetail} />
  </RecordStack.Navigator>
);

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Dashboard" component={Dashboard} />
          <Tab.Screen name="Record" component={RecordStackScreen} />
          <Tab.Screen name="Statistics" component={Statistics} />
          <Tab.Screen name="Settings" component={Settings} />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
