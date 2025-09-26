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
import { WeeklyTask } from '../types';

const WeeklyScreen: React.FC = () => {
  const [weeklyTasks, setWeeklyTasks] = useState<WeeklyTask[]>([
    {
      id: 1,
      title: 'Clean the fridge',
      completed: false,
      deadline: 'Sunday',
      priority: 'medium',
      daysLeft: 3,
    },
    {
      id: 2,
      title: 'Grocery shopping for the week',
      completed: true,
      deadline: 'Saturday',
      priority: 'high',
      daysLeft: 2,
    },
  ]);

  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDeadline, setNewTaskDeadline] = useState('Sunday');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const toggleTask = (id: number) => {
    setWeeklyTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#EF4444';
      case 'medium':
        return '#F59E0B';
      case 'low':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  const progressPercentage = weeklyTasks.length > 0 
    ? Math.round((weeklyTasks.filter((t) => t.completed).length / weeklyTasks.length) * 100)
    : 0;

  const addWeeklyTask = () => {
    if (newTaskTitle.trim()) {
      const newId = Math.max(...weeklyTasks.map((t) => t.id), 0) + 1;
      const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = new Date().getDay();
      const deadlineDay = daysOfWeek.indexOf(newTaskDeadline);
      let daysLeft = deadlineDay - today;
      if (daysLeft < 0) daysLeft += 7; // Next week

      setWeeklyTasks((prev) => [
        ...prev,
        {
          id: newId,
          title: newTaskTitle.trim(),
          completed: false,
          deadline: newTaskDeadline,
          priority: newTaskPriority,
          daysLeft,
        },
      ]);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const removeWeeklyTask = (id: number) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this weekly task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setWeeklyTasks((prev) => prev.filter((task) => task.id !== id));
          },
        },
      ]
    );
  };

  return (
    <LinearGradient
      colors={['#FFFFFE', '#FEFFFE', '#FDFEFF']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Weekly Tasks</Text>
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
                  placeholder="Enter weekly task..."
                  value={newTaskTitle}
                  onChangeText={setNewTaskTitle}
                  onSubmitEditing={addWeeklyTask}
                  autoFocus
                  style={styles.addInput}
                />
                <View style={styles.selectRow}>
                  <View style={styles.selectContainer}>
                    <Text style={styles.selectLabel}>Deadline:</Text>
                    <View style={styles.picker}>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Sunday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Sunday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Sunday' && styles.pickerTextActive]}>Sun</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Monday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Monday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Monday' && styles.pickerTextActive]}>Mon</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Tuesday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Tuesday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Tuesday' && styles.pickerTextActive]}>Tue</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Wednesday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Wednesday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Wednesday' && styles.pickerTextActive]}>Wed</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Thursday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Thursday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Thursday' && styles.pickerTextActive]}>Thu</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Friday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Friday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Friday' && styles.pickerTextActive]}>Fri</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskDeadline === 'Saturday' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskDeadline('Saturday')}
                      >
                        <Text style={[styles.pickerText, newTaskDeadline === 'Saturday' && styles.pickerTextActive]}>Sat</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <View style={styles.selectRow}>
                  <View style={styles.selectContainer}>
                    <Text style={styles.selectLabel}>Priority:</Text>
                    <View style={styles.picker}>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskPriority === 'low' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskPriority('low')}
                      >
                        <Text style={[styles.pickerText, newTaskPriority === 'low' && styles.pickerTextActive]}>Low</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskPriority === 'medium' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskPriority('medium')}
                      >
                        <Text style={[styles.pickerText, newTaskPriority === 'medium' && styles.pickerTextActive]}>Medium</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerButton, newTaskPriority === 'high' && styles.pickerButtonActive]}
                        onPress={() => setNewTaskPriority('high')}
                      >
                        <Text style={[styles.pickerText, newTaskPriority === 'high' && styles.pickerTextActive]}>High</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                <View style={styles.addButtonsRow}>
                  <Button
                    onPress={addWeeklyTask}
                    size="sm"
                    style={styles.addConfirmButton}
                  >
                    Add Task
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
              {weeklyTasks
                .sort((a, b) => a.daysLeft - b.daysLeft)
                .map((task) => (
                  <View key={task.id} style={[styles.taskContainer, task.completed && styles.completedTask]}>
                    <TouchableOpacity
                      style={[styles.checkbox, task.completed && styles.completedCheckbox]}
                      onPress={() => toggleTask(task.id)}
                    >
                      {task.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.taskTextContainer}
                      onPress={() => toggleTask(task.id)}
                    >
                      <Text style={[styles.taskTitle, task.completed && styles.completedText]}>
                        {task.title}
                      </Text>
                      <View style={styles.taskMeta}>
                        <Badge 
                          variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'warning' : 'secondary'}
                          style={styles.priorityBadge}
                        >
                          {task.priority} priority
                        </Badge>
                        
                        <View style={styles.deadline}>
                          <Ionicons name="calendar-outline" size={12} color="#6B7280" />
                          <Text style={styles.deadlineText}>Due {task.deadline}</Text>
                        </View>
                        
                        <Text style={[styles.daysLeft, { color: getPriorityColor(task.priority) }]}>
                          {task.daysLeft === 0 ? 'Due today!' : 
                           task.daysLeft === 1 ? 'Due tomorrow' : 
                           `${task.daysLeft} days left`}
                        </Text>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => removeWeeklyTask(task.id)}
                    >
                      <Ionicons name="close" size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                  </View>
                ))}
            </View>
          </Card>

        </ScrollView>
      </SafeAreaView>

      {/* Fixed Progress Card */}
      <View style={styles.fixedProgressContainer}>
        <Card style={styles.progressCard}>
          <View style={styles.progressContainer}>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
            <Text style={styles.progressLabel}>Weekly Progress</Text>
            {weeklyTasks.length > 0 && weeklyTasks.every((t) => t.completed) && (
              <Text style={styles.celebrationText}>🎉 All weekly tasks completed!</Text>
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
  tasksList: {
    gap: 12,
  },
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    marginBottom: 12,
  },
  completedTask: {
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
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
  taskTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    lineHeight: 24,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  priorityBadge: {
    marginRight: 8,
  },
  deadline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deadlineText: {
    fontSize: 12,
    color: '#6B7280',
  },
  daysLeft: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.15)',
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
    color: '#F59E0B',
  },
  progressLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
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
  addTaskContainer: {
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
  taskTextContainer: {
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

export default WeeklyScreen; 