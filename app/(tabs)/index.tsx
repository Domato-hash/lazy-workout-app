import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Switch,
  Platform,
} from 'react-native';
import { useWorkout } from '../../hooks/useWorkout';
import { useTimer } from '../../hooks/useTimer';
import { useStorage } from '../../hooks/useStorage';
import { WorkoutCard } from '../../components/WorkoutCards';
import { TimerCard } from '../../components/TimerCard';
import { WorkoutHistory } from '../../components/WorkoutHistory';
import { colors } from '../../constants/Colors';
import { getRandomMotivation, createHistoryEntry, calculateWorkoutStats } from '../../utils/helpers';
import { WorkoutHistoryEntry } from '../../types';

export default function HomeScreen() {
  const {
    currentWorkout,
    currentExerciseIndex,
    workoutComplete,
    isLazyMode,
    generateWorkout,
    toggleSetCompletion,
    toggleLazyMode,
  } = useWorkout();

  const { timerSeconds, isTimerActive, startTimer, stopTimer, resetTimer } = useTimer(300);
  
  const [history, setHistory] = useStorage<WorkoutHistoryEntry[]>('@workout_history', []);

  const currentExercise = currentWorkout[currentExerciseIndex];
  const stats = calculateWorkoutStats(currentWorkout);
  
  const handleGenerateWorkout = () => {
    const workout = generateWorkout();
    resetTimer();
    if (workout.length > 0) {
      const entry = createHistoryEntry(workout, isLazyMode ? 'lazy' : 'hard');
      setHistory([entry, ...history]);
    }
  };

  const handleToggleLazyMode = (value: boolean) => {
    toggleLazyMode(value);
    resetTimer();
  };

  const motivation = getRandomMotivation(isLazyMode, workoutComplete);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🛋️ 5-Min Lazy Workout</Text>
          <Text style={styles.subtitle}>Just 5 minutes. 3 sets each. You got this.</Text>
        </View>

        {/* Lazy Mode Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>😮‍💨 Lazy Mode (Easier Exercises)</Text>
          <Switch
            value={isLazyMode}
            onValueChange={handleToggleLazyMode}
            trackColor={{ false: colors.surfaceLight, true: colors.success }}
            thumbColor={colors.text}
          />
        </View>

        {/* Generate Button */}
        <TouchableOpacity 
          style={styles.generateButton} 
          onPress={handleGenerateWorkout} 
          activeOpacity={0.8}
        >
          <Text style={styles.generateButtonText}>🎲 Generate 5-Min Workout</Text>
          <Text style={styles.generateSubtext}>3 sets per exercise. No thinking required.</Text>
        </TouchableOpacity>

        {/* Timer */}
        {currentWorkout.length > 0 && (
          <TimerCard
            timerSeconds={timerSeconds}
            isTimerActive={isTimerActive}
            onStartStop={isTimerActive ? stopTimer : startTimer}
            totalSets={stats.totalSets}
            completedSets={stats.completedSets}
            exercisesCompleted={stats.exercisesCompleted}
            totalExercises={stats.totalExercises}
            workoutComplete={workoutComplete}
          />
        )}

        {/* Current Exercise */}
        {currentWorkout.length > 0 && (
          <WorkoutCard
            exercise={currentExercise}
            exerciseIndex={currentExerciseIndex}
            totalExercises={currentWorkout.length}
            onToggleSet={toggleSetCompletion}
            disabled={workoutComplete}
          />
        )}

        {/* All Exercises Overview */}
        {currentWorkout.length > 0 && (
          <View style={styles.overviewCard}>
            <Text style={styles.overviewTitle}>📋 All Exercises</Text>
            {currentWorkout.map((exercise, index) => (
              <View key={index} style={styles.overviewItem}>
                <Text style={styles.overviewEmoji}>{exercise.emoji}</Text>
                <Text style={[
                  styles.overviewName,
                  exercise.isComplete && styles.overviewNameComplete
                ]}>
                  {exercise.name}
                </Text>
                <Text style={styles.overviewStatus}>
                  {exercise.isComplete ? '✅' : `${exercise.sets.filter(s => s.isCompleted).length}/3 sets`}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* History */}
        <WorkoutHistory history={history} />

        {/* Motivational Footer */}
        <Text style={styles.footer}>{motivation}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: Platform.OS === 'android' ? 30 : 10,
  },
  header: {
    marginVertical: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  generateButton: {
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  generateButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: 0.5,
  },
  generateSubtext: {
    fontSize: 12,
    color: '#c0bfff',
    marginTop: 2,
  },
  overviewCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    marginVertical: 8,
  },
  overviewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  overviewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  overviewEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  overviewName: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  overviewNameComplete: {
    color: colors.success,
    textDecorationLine: 'line-through',
  },
  overviewStatus: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    color: '#555570',
    fontSize: 14,
    marginTop: 20,
    fontStyle: 'italic',
  },
});