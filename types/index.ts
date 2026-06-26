export interface Exercise {
  name: string;
  emoji: string;
  description: string;
}

export interface ExerciseSet {
  setNumber: number;
  reps: number;
  isCompleted: boolean;
}

export interface ExerciseWithSets extends Exercise {
  sets: ExerciseSet[];
  isComplete: boolean;
}

export interface WorkoutHistoryEntry {
  date: string;
  exercises: string[];
  duration: number;
  mode: 'lazy' | 'hard';
}

export interface WorkoutStats {
  totalSets: number;
  completedSets: number;
  exercisesCompleted: number;
  totalExercises: number;
}

export type Priority = 'high' | 'medium' | 'low';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceLight: string;
  primary: string;
  secondary: string;
  danger: string;
  warning: string;
  text: string;
  textSecondary: string;
  textLight: string;
  border: string;
  success: string;
}