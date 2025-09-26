import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import Input from '../components/Input';
import { Habit, Task } from '../types';

const DailyScreen: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([
    { id: 1, title: 'Take morning vitamins', completed: true, type: 'habit' },
    { id: 2, title: '20 min workout', completed: false, type: 'habit' },
    { id: 3, title: 'Drink 8 glasses of water', completed: false, type: 'habit' },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: 4, title: 'Call dentist for appointment', completed: false, type: 'task' },
    { id: 5, title: 'Buy groceries for dinner', completed: true, type: 'task' },
  ]);

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const toggleItem = (id: number, type: 'habits' | 'tasks') => {
    if (type === 'habits') {
      setHabits((prev) =>
        prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
      );
    } else {
      setTasks((prev) =>
        prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
      );
    }
  };

  const addHabit = () => {
    if (newHabitTitle.trim()) {
      const newId = Math.max(...habits.map((h) => h.id), 0) + 1;
      setHabits((prev) => [
        ...prev,
        {
          id: newId,
          title: newHabitTitle.trim(),
          completed: false,
          type: 'habit',
        },
      ]);
      setNewHabitTitle('');
      setShowAddHabit(false);
    }
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newId = Math.max(...tasks.map((t) => t.id), 0) + 1;
      setTasks((prev) => [
        ...prev,
        {
          id: newId,
          title: newTaskTitle.trim(),
          completed: false,
          type: 'task',
        },
      ]);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const removeItem = (id: number, type: 'habits' | 'tasks') => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            if (type === 'habits') {
              setHabits((prev) => prev.filter((item) => item.id !== id));
            } else {
              setTasks((prev) => prev.filter((item) => item.id !== id));
            }
          },
        },
      ]
    );
  };

  const totalItems = habits.length + tasks.length;
  const completedItems = habits.filter((h) => h.completed).length + tasks.filter((t) => t.completed).length;
  const progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  const renderHabitItem = (habit: Habit) => (
    <View key={habit.id} style={[styles.itemContainer, habit.completed && styles.completedItem]}>
      <TouchableOpacity
        style={[styles.checkbox, habit.completed && styles.completedCheckbox]}
        onPress={() => toggleItem(habit.id, 'habits')}
      >
        {habit.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemTextContainer}
        onPress={() => toggleItem(habit.id, 'habits')}
      >
        <Text style={[styles.itemText, habit.completed && styles.completedText]}>
          {habit.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => removeItem(habit.id, 'habits')}
      >
        <Ionicons name="close" size={16} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );

  const renderTaskItem = (task: Task) => (
    <View key={task.id} style={[styles.itemContainer, task.completed && styles.completedItem]}>
      <TouchableOpacity
        style={[styles.checkbox, task.completed && styles.completedCheckbox]}
        onPress={() => toggleItem(task.id, 'tasks')}
      >
        {task.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.itemTextContainer}
        onPress={() => toggleItem(task.id, 'tasks')}
      >
        <Text style={[styles.itemText, task.completed && styles.completedText]}>
          {task.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => removeItem(task.id, 'tasks')}
      >
        <Ionicons name="close" size={16} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient
      colors={['#FEFEFE', '#FAFAFF', '#F9FAFB']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Daily Habits Card */}
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Daily Habits</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddHabit(true)}
              >
                <Ionicons name="add" size={20} color="#8B5CF6" />
              </TouchableOpacity>
            </View>

            {showAddHabit && (
              <View style={styles.addItemContainer}>
                <Input
                  placeholder="Enter new habit..."
                  value={newHabitTitle}
                  onChangeText={setNewHabitTitle}
                  onSubmitEditing={addHabit}
                  autoFocus
                  style={styles.addInput}
                />
                <View style={styles.addButtonsRow}>
                  <Button
                    onPress={addHabit}
                    size="sm"
                    style={styles.addConfirmButton}
                  >
                    Add
                  </Button>
                  <Button
                    onPress={() => {
                      setShowAddHabit(false);
                      setNewHabitTitle('');
                    }}
                    variant="ghost"
                    size="sm"
                  >
                    Cancel
                  </Button>
                </View>
              </View>
            )}

            <View style={styles.itemsList}>
              {habits.map(renderHabitItem)}
            </View>
          </Card>

          {/* Today's Tasks Card */}
          <Card style={styles.cardSpacing}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Tasks</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddTask(true)}
              >
                <Ionicons name="add" size={20} color="#8B5CF6" />
              </TouchableOpacity>
            </View>

            {showAddTask && (
              <View style={styles.addItemContainer}>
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

            <View style={styles.itemsList}>
              {tasks.map(renderTaskItem)}
            </View>
          </Card>

        </ScrollView>
      </SafeAreaView>

      {/* Fixed Progress Summary Card */}
      <View style={styles.fixedProgressContainer}>
        <Card style={styles.progressCard}>
          <View style={styles.progressContainer}>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
            <Text style={styles.progressLabel}>Daily Progress</Text>
            {totalItems > 0 && completedItems === totalItems && (
              <Text style={styles.celebrationText}>🎉 All done for today!</Text>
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
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addItemContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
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
  itemsList: {
    gap: 12,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  completedItem: {
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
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
  itemTextContainer: {
    flex: 1,
  },
  itemText: {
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
  celebrationText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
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

export default DailyScreen; 