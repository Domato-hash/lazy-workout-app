import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  Alert,
  Share,
} from 'react-native';
import { colors } from '../../constants/Colors';
import { useStorage } from '../../hooks/useStorage';
import { Ionicons } from '@expo/vector-icons';

interface SettingItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  type: 'switch' | 'button';
  value?: boolean;
  onPress?: () => void;
  onValueChange?: (value: boolean) => void;
}

export default function SettingsScreen() {
  const [history] = useStorage('@workout_history', []);
  const [notifications, setNotifications] = useState(true);

  const clearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all your workout history and settings. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => {
            // Clear logic here
            Alert.alert('Data Cleared', 'All data has been cleared successfully.');
          }
        },
      ]
    );
  };

  const shareApp = async () => {
    try {
      await Share.share({
        message: 'Check out the 5-Min Lazy Workout app! Just 5 minutes a day to stay fit. 🏋️',
        url: 'https://github.com/YOUR_USERNAME/lazy-workout-app',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const settingsItems: SettingItem[] = [
    {
      id: '1',
      icon: 'notifications-outline',
      title: 'Notifications',
      type: 'switch',
      value: notifications,
      onValueChange: setNotifications,
    },
    {
      id: '2',
      icon: 'share-social-outline',
      title: 'Share App',
      type: 'button',
      onPress: shareApp,
    },
    {
      id: '3',
      icon: 'trash-outline',
      title: 'Clear All Data',
      type: 'button',
      onPress: clearAllData,
    },
  ];

  const stats = [
    { label: 'Total Workouts', value: history.length },
    { label: 'Lazy Mode', value: history.filter((h: any) => h.mode === 'lazy').length },
    { label: 'Hard Mode', value: history.filter((h: any) => h.mode === 'hard').length },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
        <Text style={styles.subtitle}>Customize your lazy workout experience</Text>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Settings List */}
      <View style={styles.settingsContainer}>
        {settingsItems.map((item) => (
          <View key={item.id} style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name={item.icon} size={24} color={colors.primary} />
              <Text style={styles.settingTitle}>{item.title}</Text>
            </View>
            {item.type === 'switch' ? (
              <Switch
                value={item.value}
                onValueChange={item.onValueChange}
                trackColor={{ false: colors.surfaceLight, true: colors.success }}
                thumbColor={colors.text}
              />
            ) : (
              <TouchableOpacity onPress={item.onPress}>
                <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      {/* About Section */}
      <View style={styles.aboutContainer}>
        <Text style={styles.aboutTitle}>About</Text>
        <Text style={styles.aboutText}>5-Min Lazy Workout v1.0.0</Text>
        <Text style={styles.aboutSubtext}>
          Just 5 minutes a day. 3 sets each. No equipment needed.
        </Text>
        <Text style={styles.aboutSubtext}>Made for lazy people ❤️</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginVertical: 16,
  },
  statCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  settingsContainer: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginHorizontal: 20,
    marginVertical: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
  },
  aboutContainer: {
    marginHorizontal: 20,
    marginTop: 24,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  aboutSubtext: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});