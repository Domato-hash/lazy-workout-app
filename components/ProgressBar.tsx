import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../constants/Colors';

interface ProgressBarProps {
  progress: number;
  color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  progress, 
  color = colors.primary 
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.fill, { width: `${Math.min(progress, 100)}%`, backgroundColor: color }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 8,
    backgroundColor: colors.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});