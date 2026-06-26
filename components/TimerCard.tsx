import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/Colors';
import { ProgressBar } from './ProgressBar';
import { formatTime } from '../utils/helpers';

interface TimerCardProps {
  timerSeconds: number;
  isTimerActive: boolean;
  onStartStop: () => void;
  totalSets: number;
  completedSets: number;
  exercisesCompleted: number;
  totalExercises: number;
  workoutComplete: boolean;
}

export const TimerCard: React.FC<TimerCardProps> = ({
  timerSeconds,
  isTimerActive,
  onStartStop,
  totalSets,
  completedSets,
  exercisesCompleted,
  totalExercises,
  workoutComplete,
}) => {
  const progress = ((300 - timerSeconds) / 300) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>⏱️ Time Remaining</Text>
        <Text style={styles.display}>{formatTime(timerSeconds)}</Text>
      </View>
      
      <ProgressBar progress={progress} />
      
      <View style={styles.stats}>
        <Text style={styles.stat}>📊 {completedSets}/{totalSets} sets done</Text>
        <Text style={styles.stat}>🎯 {exercisesCompleted}/{totalExercises} exercises</Text>
      </View>

      <TouchableOpacity 
        style={[
          styles.button,
          isTimerActive && styles.buttonActive,
          workoutComplete && styles.buttonComplete
        ]}
        onPress={onStartStop}
        disabled={workoutComplete}
      >
        <Text style={styles.buttonText}>
          {workoutComplete ? '✅ Workout Complete!' : 
           isTimerActive ? '⏹️ Stop Timer' : '▶️ Start 5-Min Timer'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  display: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.primary,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  stat: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  button: {
    backgroundColor: colors.success,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: colors.danger,
  },
  buttonComplete: {
    backgroundColor: colors.success,
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
});