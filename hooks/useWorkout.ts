import { useState, useCallback } from 'react';
import { Alert, Vibration } from 'react-native';
import { EXERCISE_DB } from '../constants/exercises';
import { generateWorkoutPlan } from '../utils/helpers';
import { ExerciseWithSets } from '../types';

export const useWorkout = () => {
  const [currentWorkout, setCurrentWorkout] = useState<ExerciseWithSets[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
  const [workoutComplete, setWorkoutComplete] = useState<boolean>(false);
  const [isLazyMode, setIsLazyMode] = useState<boolean>(false);

  const generateWorkout = useCallback((): ExerciseWithSets[] => {
    const exercisePool = isLazyMode ? EXERCISE_DB.lazy : EXERCISE_DB.hard;
    const workout = generateWorkoutPlan(exercisePool);
    setCurrentWorkout(workout);
    setCurrentExerciseIndex(0);
    setWorkoutComplete(false);
    return workout;
  }, [isLazyMode]);

  const toggleSetCompletion = useCallback((exerciseIndex: number, setIndex: number): void => {
    if (workoutComplete) return;

    setCurrentWorkout((prev: ExerciseWithSets[]) => {
      const newWorkout = [...prev];
      const exercise = newWorkout[exerciseIndex];
      const set = exercise.sets[setIndex];
      
      set.isCompleted = !set.isCompleted;
      
      const allSetsComplete = exercise.sets.every(s => s.isCompleted);
      if (allSetsComplete) {
        exercise.isComplete = true;
        
        const allExercisesComplete = newWorkout.every(ex => ex.isComplete);
        if (allExercisesComplete) {
          setWorkoutComplete(true);
          Vibration.vibrate([200, 100, 200, 100, 500]);
          Alert.alert('🎉 Workout Complete!', 'You crushed it! Time to rest.');
        } else {
          const nextIndex = exerciseIndex + 1;
          if (nextIndex < newWorkout.length) {
            setCurrentExerciseIndex(nextIndex);
            Vibration.vibrate(100);
          }
        }
      }
      
      return newWorkout;
    });
  }, [workoutComplete]);

  const toggleLazyMode = useCallback((value: boolean): void => {
    setIsLazyMode(value);
    setCurrentWorkout([]);
    setWorkoutComplete(false);
    setCurrentExerciseIndex(0);
  }, []);

  const resetWorkout = useCallback((): void => {
    setCurrentWorkout([]);
    setCurrentExerciseIndex(0);
    setWorkoutComplete(false);
  }, []);

  return {
    currentWorkout,
    currentExerciseIndex,
    workoutComplete,
    isLazyMode,
    generateWorkout,
    toggleSetCompletion,
    toggleLazyMode,
    resetWorkout,
    setCurrentExerciseIndex,
  };
};