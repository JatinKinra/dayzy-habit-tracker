export interface Habit {
  id: number;
  title: string;
  completed: boolean;
  type: 'habit';
}

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  type: 'task';
}

export interface WeeklyTask {
  id: number;
  title: string;
  completed: boolean;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  daysLeft: number;
}

export interface MonthlyGoal {
  id: number;
  title: string;
  completed: boolean;
  category: string;
  progress: number;
  targetDate: string;
  description: string;
}

export interface ProjectTask {
  id: number;
  title: string;
  completed: boolean;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  color: 'primary' | 'accent' | 'success' | 'warning';
  tasks: ProjectTask[];
} 