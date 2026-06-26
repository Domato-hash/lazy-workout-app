import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useStorage } from '../../hooks/useStorage';
import { colors } from '../../constants/Colors';
import { WorkoutHistoryEntry } from '../../types';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryScreen() {
  const [history, setHistory] = useStorage<WorkoutHistoryEntry[]>('@workout_history', []);

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all workout history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => setHistory([])
        },
      ]
    );
  };

  const renderItem = ({ item, index }: { item: WorkoutHistoryEntry; index: number }) => (
    <View style={styles.entry}>
      <View style={styles.entryHeader}>
        <View style={styles.entryLeft}>
          <Text style={styles.entryNumber}>#{index + 1}</Text>
          <Text style={styles.entryDate}>
            {new Date(item.date).toLocaleDateString()}
          </Text>
        </View>
        <Text style={styles.entryMode}>{item.mode === 'lazy' ? '😮‍💨 Lazy' : '🔥 Hard'}</Text>
      </View>
      <Text style={styles.entryExercises}>
        {item.exercises.join(' • ')}
      </Text>
      <Text style={styles.entryDuration}>⏱️ {item.duration}s</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📜 Workout History</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🏋️</Text>
          <Text style={styles.emptyText}>No workouts yet!</Text>
          <Text style={styles.emptySubtext}>
            Complete your first workout to see it here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  clearButton: {
    padding: 8,
  },
  listContent: {
    padding: 20,
  },
  entry: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    marginRight: 12,
  },
  entryDate: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  entryMode: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  entryExercises: {
    fontSize: 14,
    color: colors.textLight,
    marginVertical: 4,
  },
  entryDuration: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});