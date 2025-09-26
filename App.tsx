import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Import screens
import DailyScreen from './src/screens/DailyScreen';
import WeeklyScreen from './src/screens/WeeklyScreen';
import MonthlyScreen from './src/screens/MonthlyScreen';
import ProjectsStack from './src/navigation/ProjectsStack';

// Import context
import { ProjectsProvider } from './src/context/ProjectsContext';

// Import icons
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

function TabNavigator() {
  const insets = useSafeAreaInsets();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Daily') {
            iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
          } else if (route.name === 'Weekly') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Monthly') {
            iconName = focused ? 'flag' : 'flag-outline';
          } else if (route.name === 'Projects') {
            iconName = focused ? 'flash' : 'flash-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#8B5CF6',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingBottom: Math.max(insets.bottom, 5),
          height: 60 + Math.max(insets.bottom - 5, 0),
        },
        headerStyle: {
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        },
        headerTintColor: '#1F2937',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      })}
    >
            <Tab.Screen 
              name="Daily" 
              component={DailyScreen}
              options={{ title: 'Daily', headerTitle: 'Dayzy' }}
            />
            <Tab.Screen 
              name="Weekly" 
              component={WeeklyScreen}
              options={{ title: 'Weekly', headerTitle: 'Dayzy' }}
            />
            <Tab.Screen 
              name="Monthly" 
              component={MonthlyScreen}
              options={{ title: 'Monthly', headerTitle: 'Dayzy' }}
            />
            <Tab.Screen 
              name="Projects" 
              component={ProjectsStack}
              options={{ title: 'Projects', headerTitle: 'Dayzy' }}
            />
          </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProjectsProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <TabNavigator />
          </NavigationContainer>
        </ProjectsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
