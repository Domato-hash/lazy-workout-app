import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/Colors';
import { ExerciseSet } from '../types';

interface ExerciseSetItemProps {
  set: ExerciseSet;
  onPress: () => void;
  disabled?: boolean;
  isComplete?: boolean;
}

export const ExerciseSetItem: React.FC<ExerciseSetItemProps> = ({ 
  set, 
  onPress, 
  disabled = false,
  isComplete = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        set.isCompleted && styles.completed,
        disabled && styles.disabled,
        isComplete && styles.exerciseComplete
      ]}
      onPress={onPress}
      disabled={disabled || isComplete}
      activeOpacity={0.7}
    >
      <View style={styles.info}>
        <Text style={styles.setNumber}>Set {set.setNumber}</Text>
        <Text style={styles.reps}>{set.reps} reps</Text>
      </View>
      <Text style={styles.status}>
        {set.isCompleted ? '✅' : '⬜'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.background,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  completed: {
    backgroundColor: '#1a2a1a',
    borderColor: colors.success,
  },
  disabled: {
    opacity: 0.6,
  },
  exerciseComplete: {
    opacity: 0.5,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  setNumber: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  reps: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    backgroundColor: '#2a2a4a',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 12,
  },
  status: {
    fontSize: 20,
  },
});