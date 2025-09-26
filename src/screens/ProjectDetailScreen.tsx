import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Project, ProjectTask } from '../types';
import { useProjects } from '../context/ProjectsContext';

type ProjectsStackParamList = {
  ProjectsList: undefined;
  ProjectDetail: { project: Project };
};

type ProjectDetailScreenRouteProp = RouteProp<ProjectsStackParamList, 'ProjectDetail'>;
type ProjectDetailScreenNavigationProp = StackNavigationProp<ProjectsStackParamList, 'ProjectDetail'>;

type Props = {
  route: ProjectDetailScreenRouteProp;
  navigation: ProjectDetailScreenNavigationProp;
};

const ProjectDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { project: routeProject } = route.params;
  const { projects, updateProjectTask, addProjectTask, deleteProjectTask, deleteProject } = useProjects();
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Get the current project from context to ensure we have the latest state
  const project = projects.find(p => p.id === routeProject.id) || routeProject;

  const getColorTheme = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          background: 'rgba(139, 92, 246, 0.03)',
          border: 'rgba(139, 92, 246, 0.1)',
          text: '#8B5CF6',
          progress: '#8B5CF6',
        };
      case 'accent':
        return {
          background: 'rgba(6, 182, 212, 0.03)',
          border: 'rgba(6, 182, 212, 0.1)',
          text: '#06B6D4',
          progress: '#06B6D4',
        };
      case 'success':
        return {
          background: 'rgba(16, 185, 129, 0.03)',
          border: 'rgba(16, 185, 129, 0.1)',
          text: '#10B981',
          progress: '#10B981',
        };
      case 'warning':
        return {
          background: 'rgba(245, 158, 11, 0.03)',
          border: 'rgba(245, 158, 11, 0.1)',
          text: '#F59E0B',
          progress: '#F59E0B',
        };
      default:
        return {
          background: 'rgba(139, 92, 246, 0.03)',
          border: 'rgba(139, 92, 246, 0.1)',
          text: '#8B5CF6',
          progress: '#8B5CF6',
        };
    }
  };

  const theme = getColorTheme(project.color);

  const toggleTask = (taskId: number) => {
    const task = project.tasks.find(t => t.id === taskId);
    if (task) {
      updateProjectTask(project.id, taskId, !task.completed);
    }
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newId = Math.max(...project.tasks.map((t) => t.id), 0) + 1;
      const newTask: ProjectTask = {
        id: newId,
        title: newTaskTitle.trim(),
        completed: false,
      };
      addProjectTask(project.id, newTask);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const removeTask = (taskId: number) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteProjectTask(project.id, taskId);
          },
        },
      ]
    );
  };

  const handleDeleteProject = () => {
    Alert.alert(
      'Delete Project',
      `Are you sure you want to delete "${project.name}"? This will remove all tasks in this project.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteProject(project.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const progress = project.tasks.length > 0
    ? Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100)
    : 0;

  return (
    <LinearGradient
      colors={['#FFFFFF', '#FEFEFF', '#FDFEFE']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Project Header */}
          <Card style={StyleSheet.flatten([styles.cardSpacing, { backgroundColor: theme.background, borderColor: theme.border, borderWidth: 1 }])}>
            <View style={styles.headerRow}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={24} color="#1F2937" />
              </TouchableOpacity>
              <View style={styles.projectInfo}>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectDescription}>{project.description}</Text>
              </View>
              <TouchableOpacity
                style={styles.deleteProjectButton}
                onPress={handleDeleteProject}
                                    >
                        <Ionicons name="trash-outline" size={20} color="#9CA3AF" />
                      </TouchableOpacity>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>
                  {project.tasks.filter(t => t.completed).length} of {project.tasks.length} tasks completed
                </Text>
                <Text style={[styles.progressValue, { color: theme.text }]}>
                  {progress}%
                </Text>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    {
                      width: `${progress}%`,
                      backgroundColor: theme.progress,
                    }
                  ]}
                />
              </View>
            </View>
          </Card>

          {/* Project Tasks */}
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Project Tasks</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddTask(true)}
              >
                <Ionicons name="add" size={20} color="#8B5CF6" />
              </TouchableOpacity>
            </View>

            {showAddTask && (
              <View style={styles.addTaskContainer}>
                <Input
                  placeholder="Enter new task..."
                  value={newTaskTitle}
                  onChangeText={setNewTaskTitle}
                  onSubmitEditing={addTask}
                  autoFocus
                  style={styles.addInput}
                />
                <View style={styles.addButtonsRow}>
                  <Button
                    onPress={addTask}
                    size="sm"
                    style={styles.addConfirmButton}
                  >
                    Add
                  </Button>
                  <Button
                    onPress={() => {
                      setShowAddTask(false);
                      setNewTaskTitle('');
                    }}
                    variant="ghost"
                    size="sm"
                  >
                    Cancel
                  </Button>
                </View>
              </View>
            )}

            <View style={styles.tasksList}>
              {project.tasks.map((task) => (
                <View
                  key={task.id}
                  style={[
                    styles.taskContainer,
                    task.completed && { backgroundColor: theme.background }
                  ]}
                >
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      task.completed && { backgroundColor: theme.progress, borderColor: theme.progress }
                    ]}
                    onPress={() => toggleTask(task.id)}
                  >
                    {task.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.taskTextContainer}
                    onPress={() => toggleTask(task.id)}
                  >
                    <Text style={[styles.taskText, task.completed && styles.completedText]}>
                      {task.title}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => removeTask(task.id)}
                                           >
                           <Ionicons name="close" size={16} color="#9CA3AF" />
                         </TouchableOpacity>
                </View>
              ))}
            </View>

            {project.tasks.length === 0 && (
              <View style={styles.emptyState}>
                <Ionicons name="flash-outline" size={48} color="#D1D5DB" />
                <Text style={styles.emptyStateText}>No tasks yet. Add one to get started!</Text>
              </View>
            )}

            {project.tasks.length > 0 && project.tasks.every(t => t.completed) && (
              <View style={[styles.completionBanner, { backgroundColor: theme.background }]}>
                <Text style={styles.completionTitle}>🎉 Project Completed!</Text>
                <Text style={styles.completionSubtitle}>All tasks in {project.name} are done!</Text>
              </View>
            )}
          </Card>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  cardSpacing: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
    marginRight: 12,
    marginTop: -4,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 22,
  },
  progressSection: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 14,
    color: '#6B7280',
  },
  progressValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTaskContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  addInput: {
    marginBottom: 12,
  },
  addButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  addConfirmButton: {
    flex: 1,
  },
  tasksList: {
    gap: 12,
  },
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  taskTextContainer: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: '#1F2937',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  deleteButton: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
  },
  completionBanner: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  completionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 4,
  },
  completionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  deleteProjectButton: {
    padding: 8,
    marginLeft: 8,
  },
});

export default ProjectDetailScreen; 