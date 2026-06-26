import { Exercise, ExerciseWithSets, WorkoutHistoryEntry } from '../types';

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const generateWorkoutPlan = (
  exercisePool: Exercise[],
  count: number | null = null
): ExerciseWithSets[] => {
  const shuffled = [...exercisePool].sort(() => 0.5 - Math.random());
  const exerciseCount = count || (Math.random() > 0.5 ? 4 : 5);
  const selected = shuffled.slice(0, exerciseCount);
  
  return selected.map(ex => {
    const reps = Math.floor(Math.random() * 8) + 8;
    return {
      ...ex,
      sets: [
        { setNumber: 1, reps: reps, isCompleted: false },
        { setNumber: 2, reps: reps, isCompleted: false },
        { setNumber: 3, reps: reps, isCompleted: false },
      ],
      isComplete: false,
    };
  });
};

export const getRandomMotivation = (isLazyMode: boolean, isComplete: boolean): string => {
  if (isComplete) return '🎉 You did it! Celebrate with water!';
  if (isLazyMode) return '🧘 "Slow progress is still progress."';
  return '🔥 "5 minutes is all it takes."';
};

export const createHistoryEntry = (
  exercises: ExerciseWithSets[],
  mode: 'lazy' | 'hard'
): WorkoutHistoryEntry => {
  return {
    date: new Date().toISOString(),
    exercises: exercises.map(ex => `${ex.name} (3x${ex.sets[0].reps} reps)`),
    duration: 300,
    mode,
  };
};

export const calculateWorkoutStats = (workout: ExerciseWithSets[]): {
  totalSets: number;
  completedSets: number;
  exercisesCompleted: number;
  totalExercises: number;
} => {
  const totalSets = workout.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = workout.reduce((sum, ex) => 
    sum + ex.sets.filter(s => s.isCompleted).length, 0
  );
  const exercisesCompleted = workout.filter(ex => ex.isComplete).length;
  
  return {
    totalSets,
    completedSets,
    exercisesCompleted,
    totalExercises: workout.length,
  };
};