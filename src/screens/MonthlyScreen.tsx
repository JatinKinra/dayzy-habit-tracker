import React, { useState } from 'react';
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

import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Input from '../components/Input';
import { MonthlyGoal } from '../types';

const MonthlyScreen: React.FC = () => {
  const [monthlyGoals, setMonthlyGoals] = useState<MonthlyGoal[]>([
    {
      id: 1,
      title: 'Buy lehenga for wedding season',
      completed: false,
      category: 'Shopping',
      progress: 30,
      targetDate: 'September 2025',
      description: 'Find and purchase a beautiful lehenga for upcoming wedding events',
    },
    {
      id: 2,
      title: 'Read 3 books',
      completed: false,
      category: 'Personal',
      progress: 66,
      targetDate: 'End of month',
      description: 'Complete reading 3 books to meet monthly reading goal',
    },
  ]);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDescription, setNewGoalDescription] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState('Learning');
  const [newGoalTargetDate, setNewGoalTargetDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().split('T')[0];
  });

  const toggleGoal = (id: number) => {
    setMonthlyGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              completed: !goal.completed,
              progress: !goal.completed ? 100 : goal.progress,
            }
          : goal,
      ),
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Personal':
        return '#8B5CF6';
      case 'Shopping':
        return '#06B6D4';
      case 'Finance':
        return '#10B981';
      case 'Health':
        return '#F59E0B';
      case 'Work':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

    const progressPercentage = monthlyGoals.length > 0 
    ? Math.round((monthlyGoals.filter((g) => g.completed).length / monthlyGoals.length) * 100)
    : 0;

  const addMonthlyGoal = () => {
    if (newGoalTitle.trim()) {
      const newId = Math.max(...monthlyGoals.map((g) => g.id), 0) + 1;
      setMonthlyGoals((prev) => [
        ...prev,
        {
          id: newId,
          title: newGoalTitle.trim(),
          description: newGoalDescription.trim(),
          category: newGoalCategory,
          targetDate: newGoalTargetDate,
          completed: false,
          progress: 0,
        },
      ]);
      setNewGoalTitle('');
      setNewGoalDescription('');
      setShowAddGoal(false);
    }
  };

  const removeMonthlyGoal = (id: number) => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this monthly goal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMonthlyGoals((prev) => prev.filter((goal) => goal.id !== id));
          },
        },
      ]
    );
  };

  const updateGoalProgress = (id: number, newProgress: number) => {
    setMonthlyGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? { ...goal, progress: Math.max(0, Math.min(100, newProgress)), completed: newProgress >= 100 }
          : goal
      )
    );
  };

  return (
    <LinearGradient
      colors={['#FFFFFF', '#FEFEFF', '#FDFEFE']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Monthly Goals</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddGoal(true)}
              >
                <Ionicons name="add" size={20} color="#8B5CF6" />
              </TouchableOpacity>
            </View>

            {showAddGoal && (
              <View style={styles.addGoalContainer}>
                <Input
                  placeholder="Enter goal title..."
                  value={newGoalTitle}
                  onChangeText={setNewGoalTitle}
                  autoFocus
                  style={styles.addInput}
                />
                <Input
                  placeholder="Enter goal description..."
                  value={newGoalDescription}
                  onChangeText={setNewGoalDescription}
                  multiline
                  numberOfLines={2}
                  style={styles.addInput}
                />
                <View style={styles.selectRow}>
                  <View style={styles.selectContainer}>
                    <Text style={styles.selectLabel}>Category:</Text>
                    <View style={styles.picker}>
                      {['Learning', 'Health', 'Finance', 'Career', 'Personal', 'Other'].map((category) => (
                        <TouchableOpacity
                          key={category}
                          style={[styles.pickerButton, newGoalCategory === category && styles.pickerButtonActive]}
                          onPress={() => setNewGoalCategory(category)}
                        >
                          <Text style={[styles.pickerText, newGoalCategory === category && styles.pickerTextActive]}>
                            {category}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>
                <View style={styles.addButtonsRow}>
                  <Button
                    onPress={addMonthlyGoal}
                    size="sm"
                    style={styles.addConfirmButton}
                  >
                    Add Goal
                  </Button>
                  <Button
                    onPress={() => {
                      setShowAddGoal(false);
                      setNewGoalTitle('');
                      setNewGoalDescription('');
                    }}
                    variant="ghost"
                    size="sm"
                  >
                    Cancel
                  </Button>
                </View>
              </View>
            )}

            <View style={styles.goalsList}>
              {monthlyGoals.map((goal) => (
                <View key={goal.id} style={styles.goalWrapper}>
                  <View style={[styles.goalContainer, goal.completed && styles.completedGoal]}>
                    <TouchableOpacity
                      style={[styles.checkbox, goal.completed && styles.completedCheckbox]}
                      onPress={() => toggleGoal(goal.id)}
                    >
                      {goal.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.goalTextContainer}
                      onPress={() => toggleGoal(goal.id)}
                    >
                      <Text style={[styles.goalTitle, goal.completed && styles.completedText]}>
                        {goal.title}
                      </Text>
                      <Text style={styles.goalDescription}>{goal.description}</Text>
                      
                      <View style={styles.goalMeta}>
                        <Badge 
                          style={StyleSheet.flatten([styles.categoryBadge, { backgroundColor: getCategoryColor(goal.category) + '20' }])}
                          textStyle={{ color: getCategoryColor(goal.category) }}
                        >
                          {goal.category}
                        </Badge>
                        
                        <View style={styles.targetDate}>
                          <Ionicons name="flag-outline" size={12} color="#6B7280" />
                          <Text style={styles.targetDateText}>{goal.targetDate}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => removeMonthlyGoal(goal.id)}
                    >
                      <Ionicons name="close" size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>

                  {/* Progress Bar */}
                  <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                      <Text style={styles.progressText}>Progress</Text>
                      <Text style={styles.progressValue}>{goal.progress}%</Text>
                    </View>
                    
                    <View style={styles.progressBarContainer}>
                      <View 
                        style={[
                          styles.progressBar,
                          { 
                            width: `${goal.progress}%`,
                            backgroundColor: goal.completed ? '#10B981' : getCategoryColor(goal.category)
                          }
                        ]}
                      />
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </Card>

        </ScrollView>
      </SafeAreaView>

      {/* Fixed Progress Summary Card */}
      <View style={styles.fixedProgressContainer}>
        <Card style={styles.progressCard}>
          <View style={styles.progressContainer}>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
            <Text style={styles.progressLabel}>Monthly Progress</Text>
            {monthlyGoals.length > 0 && monthlyGoals.every((g) => g.completed) && (
              <Text style={styles.celebrationText}>🎉 All monthly goals achieved!</Text>
            )}
          </View>
        </Card>
      </View>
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
    paddingBottom: 80, // Space for fixed progress card (reduced)
  },
  cardSpacing: {
    marginBottom: 16,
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
  goalsList: {
    gap: 16,
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  completedGoal: {
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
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
  completedCheckbox: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  goalContent: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  goalDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  goalMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryBadge: {
    borderWidth: 0,
  },
  targetDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  targetDateText: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressSection: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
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
    textAlign: 'center',
    width: '100%',
    marginTop: 2,
  },
  celebrationText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 6,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addGoalContainer: {
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.1)',
  },
  addInput: {
    marginBottom: 12,
  },
  selectRow: {
    marginBottom: 12,
  },
  selectContainer: {
    flex: 1,
  },
  selectLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  picker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pickerButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  pickerButtonActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  pickerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  pickerTextActive: {
    color: '#FFFFFF',
  },
  addButtonsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  addConfirmButton: {
    flex: 1,
  },
  goalWrapper: {
    marginBottom: 16,
  },
  goalTextContainer: {
    flex: 1,
  },
  deleteButton: {
    padding: 8,
  },
  fixedProgressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    paddingBottom: 16,
  },
});

export default MonthlyScreen; 