import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors } from '../constants/Colors';
import { WorkoutHistoryEntry } from '../types';

interface WorkoutHistoryProps {
  history: WorkoutHistoryEntry[];
}

export const WorkoutHistory: React.FC<WorkoutHistoryProps> = ({ history }) => {
  if (history.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>📜 Workout History</Text>
        <Text style={styles.emptyText}>No workouts yet. Time to get moving! 🏋️</Text>
      </View>
    );
  }

  const renderItem = ({ item, index }: { item: WorkoutHistoryEntry; index: number }) => (
    <View style={styles.entry}>
      <View style={styles.entryHeader}>
        <Text style={styles.entryDate}>
          {new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString()}
        </Text>
        <Text style={styles.entryMode}>{item.mode === 'lazy' ? '😮‍💨' : '🔥'}</Text>
      </View>
      <Text style={styles.entryExercises}>
        {item.exercises.join(' • ')}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📜 Recent Workouts</Text>
      <FlatList
        data={history.slice(0, 5)}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    marginVertical: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  entry: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  entryMode: {
    fontSize: 16,
  },
  entryExercises: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 4,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 20,
  },
});