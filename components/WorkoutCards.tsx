import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/Colors';
import { ExerciseSetItem } from './ExerciseSetItem';
import { ExerciseWithSets } from '../types';

interface WorkoutCardProps {
  exercise: ExerciseWithSets | undefined;
  exerciseIndex: number;
  totalExercises: number;
  onToggleSet: (exerciseIndex: number, setIndex: number) => void;
  disabled?: boolean;
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({
  exercise,
  exerciseIndex,
  totalExercises,
  onToggleSet,
  disabled = false,
}) => {
  if (!exercise) return null;

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        <Text style={styles.counter}>
          Exercise {exerciseIndex + 1} of {totalExercises}
        </Text>
        {exercise.isComplete && (
          <Text style={styles.completeBadge}>✅ Complete!</Text>
        )}
      </View>

      <View style={styles.display}>
        <Text style={styles.emoji}>{exercise.emoji}</Text>
        <Text style={styles.name}>{exercise.name}</Text>
        <Text style={styles.description}>{exercise.description}</Text>
      </View>

      <View style={styles.setsContainer}>
        <Text style={styles.setsTitle}>3 Sets to Complete:</Text>
        {exercise.sets.map((set, setIndex) => (
          <ExerciseSetItem
            key={setIndex}
            set={set}
            onPress={() => onToggleSet(exerciseIndex, setIndex)}
            disabled={disabled}
            isComplete={exercise.isComplete}
          />
        ))}
      </View>

      <Text style={styles.tapHint}>
        👆 Tap a set to mark it complete
      </Text>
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
    borderColor: colors.border,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  counter: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  completeBadge: {
    fontSize: 14,
    color: colors.success,
    fontWeight: '700',
  },
  display: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: colors.background,
    borderRadius: 16,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  setsContainer: {
    marginTop: 8,
  },
  setsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  tapHint: {
    textAlign: 'center',
    color: '#555570',
    fontSize: 12,
    marginTop: 12,
    fontStyle: 'italic',
  },
});