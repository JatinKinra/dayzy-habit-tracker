import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';

import Card from '../components/Card';
import Badge from '../components/Badge';
import { Project } from '../types';
import { useProjects } from '../context/ProjectsContext';

type ProjectsStackParamList = {
  ProjectsList: undefined;
  ProjectDetail: { project: Project };
};

type ProjectsScreenNavigationProp = StackNavigationProp<ProjectsStackParamList, 'ProjectsList'>;

type Props = {
  navigation: ProjectsScreenNavigationProp;
};

const ProjectsScreen: React.FC<Props> = ({ navigation }) => {
  const { projects } = useProjects();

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

  const calculateProgress = (project: Project) => {
    if (project.tasks.length === 0) return 0;
    return Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100);
  };



  const overallProgress = projects.length > 0
    ? Math.round((projects.filter(p => p.tasks.every(t => t.completed) && p.tasks.length > 0).length / projects.length) * 100)
    : 0;

  return (
    <LinearGradient
      colors={['#FFFFFF', '#FEFEFF', '#FDFEFE']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Custom Projects</Text>
            </View>

            <View style={styles.projectsList}>
              {projects.map((project) => {
                const theme = getColorTheme(project.color);
                const progress = calculateProgress(project);
                
                return (
                  <View
                    key={project.id}
                    style={[
                      styles.projectContainer,
                      { backgroundColor: theme.background, borderColor: theme.border }
                    ]}
                  >
                    <TouchableOpacity 
                      style={styles.projectHeader}
                      onPress={() => navigation.navigate('ProjectDetail', { project })}
                    >
                      <View style={styles.projectInfo}>
                        <Text style={styles.projectName}>{project.name}</Text>
                        <Text style={styles.projectDescription}>{project.description}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View style={styles.projectStats}>
                      <Text style={styles.taskCount}>
                        {project.tasks.filter(t => t.completed).length} of {project.tasks.length} tasks
                      </Text>
                      <Text style={[styles.progressText, { color: theme.text }]}>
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

                    {project.tasks.length > 0 && project.tasks.every(t => t.completed) && (
                      <Text style={styles.completedBadge}>🎉 Completed!</Text>
                    )}
                  </View>
                );
              })}
            </View>
          </Card>

        </ScrollView>
      </SafeAreaView>

      {/* Fixed Overall Progress Summary */}
      {projects.length > 0 && (
        <View style={styles.fixedProgressContainer}>
          <Card style={styles.progressCard}>
            <View style={styles.progressContainer}>
              <Text style={styles.progressPercentage}>{overallProgress}%</Text>
              <Text style={styles.progressLabel}>Projects Completed</Text>
              <Text style={styles.progressDetails}>
                {projects.filter(p => p.tasks.every(t => t.completed) && p.tasks.length > 0).length} of{' '}
                {projects.length} projects done
              </Text>
            </View>
          </Card>
        </View>
      )}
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
    paddingTop: 16, // Top padding for status bar area
    paddingBottom: 80, // Space for fixed progress card
  },
  cardSpacing: {
    marginBottom: 16,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  projectsList: {
    gap: 16,
  },
  projectContainer: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  projectStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  taskCount: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  completedBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
    textAlign: 'center',
    marginTop: 8,
  },

  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.15)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  progressLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  progressDetails: {
    fontSize: 11,
    color: '#9CA3AF',
    marginLeft: 6,
  },
  fixedProgressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    paddingBottom: 16,
  },
});

export default ProjectsScreen; 