# Navigation Structure Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Setup bottom tab navigation with 4 placeholder screens (Dashboard, RecordFood, Statistics, Settings) using React Navigation

**Architecture:** React Native with TypeScript, using @react-navigation/bottom-tabs for tab navigation, text-only tab labels (no icons)

**Tech Stack:** React Native, TypeScript, React Navigation (bottom-tabs), React Native components (View, Text, StyleSheet)

---

### Task 1: Create screen components directory and placeholder screens

**Files:**
- Create: `/home/raniy/NutriScan/src/screens/Dashboard.tsx`
- Create: `/home/raniy/NutriScan/src/screens/RecordFood.tsx`
- Create: `/home/raniy/NutriScan/src/screens/Statistics.tsx`
- Create: `/home/raniy/NutriScan/src/screens/Settings.tsx`

- [ ] **Step 1: Create screens directory**

```bash
mkdir -p /home/raniy/NutriScan/src/screens
```

- [ ] **Step 2: Create Dashboard screen component**

Create `/home/raniy/NutriScan/src/screens/Dashboard.tsx`:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Dashboard = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text>Welcome to NutriScan</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Dashboard;
```

- [ ] **Step 3: Create RecordFood screen component**

Create `/home/raniy/NutriScan/src/screens/RecordFood.tsx`:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RecordFood = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Record Food</Text>
      <Text>Record your meals here</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default RecordFood;
```

- [ ] **Step 4: Create Statistics screen component**

Create `/home/raniy/NutriScan/src/screens/Statistics.tsx`:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Statistics = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistics</Text>
      <Text>View your nutrition stats</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Statistics;
```

- [ ] **Step 5: Create Settings screen component**

Create `/home/raniy/NutriScan/src/screens/Settings.tsx`:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Settings = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text>App settings and preferences</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Settings;
```

- [ ] **Step 6: Verify screen components created**

```bash
ls -la /home/raniy/NutriScan/src/screens/
```

Expected: 4 .tsx files (Dashboard.tsx, RecordFood.tsx, Statistics.tsx, Settings.tsx)

---

### Task 2: Setup navigation in App.tsx

**Files:**
- Modify: `/home/raniy/NutriScan/src/App.tsx`

- [ ] **Step 1: Replace App.tsx with navigation setup**

Replace entire content of `/home/raniy/NutriScan/src/App.tsx`:

```tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from './screens/Dashboard';
import RecordFood from './screens/RecordFood';
import Statistics from './screens/Statistics';
import Settings from './screens/Settings';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Record" component={RecordFood} />
        <Tab.Screen name="Statistics" component={Statistics} />
        <Tab.Screen name="Settings" component={Settings} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
```

- [ ] **Step 2: Verify App.tsx syntax**

```bash
cd /home/raniy/NutriScan && npx tsc --noEmit
```

Expected: No TypeScript errors

---

### Task 3: Test navigation works

**Files:**
- Test: Verify app runs with navigation

- [ ] **Step 1: Start React Native Metro bundler**

```bash
cd /home/raniy/NutriScan && npm start
```

Expected: Metro bundler starts (check for successful start message)

- [ ] **Step 2: Run Android app**

```bash
cd /home/raniy/NutriScan && npx react-native run-android
```

Expected: App builds and launches on Android emulator/device with bottom tab navigation between 4 screens

- [ ] **Step 3: Verify navigation functionality**

Manually test: Tapping each tab should switch to corresponding screen with correct title

---

### Task 4: Commit navigation setup

**Files:**
- Stage: All navigation setup files

- [ ] **Step 1: Stage changes**

```bash
cd /home/raniy/NutriScan && git add src/App.tsx src/screens/
```

- [ ] **Step 2: Create commit**

```bash
cd /home/raniy/NutriScan && git commit -m "feat: setup bottom tab navigation with placeholder screens"
```

- [ ] **Step 3: Verify commit**

```bash
cd /home/raniy/NutriScan && git log --oneline -1
```

Expected: Shows commit with message "feat: setup bottom tab navigation with placeholder screens"
