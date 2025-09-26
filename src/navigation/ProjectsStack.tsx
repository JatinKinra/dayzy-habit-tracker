import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProjectsScreen from '../screens/ProjectsScreen';
import ProjectDetailScreen from '../screens/ProjectDetailScreen';
import { Project } from '../types';

export type ProjectsStackParamList = {
  ProjectsList: undefined;
  ProjectDetail: { project: Project };
};

const Stack = createStackNavigator<ProjectsStackParamList>();

const ProjectsStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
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
      }}
    >
      <Stack.Screen 
        name="ProjectsList" 
        component={ProjectsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ProjectDetail" 
        component={ProjectDetailScreen}
        options={{ title: 'Dayzy' }}
      />
    </Stack.Navigator>
  );
};

export default ProjectsStack; 