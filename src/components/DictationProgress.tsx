import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../styles/theme';
import Icon from './Icon';

type Props = {
  total: number;         // total words
  currentIndex: number;  // 1-based current word index
};

// Current visual: bar background with stars overlay and a yellow fill showing progress (completed count)
export const DictationProgress: React.FC<Props> = ({ total, currentIndex }) => {
  const completed = Math.max(0, Math.min(total, currentIndex - 1));
  const progressPercentage = total > 0 ? (completed / total) * 100 : 0;
  return (
    <View style={styles.container}>
      <View style={styles.barBackground}>
        <View style={styles.starsOverlay}>
          {Array.from({ length: total }).map((_, index) => (
            <Icon key={index} name="star" size={10} color={Colors.text} style={{ opacity: 0.2 }} />
          ))}
        </View>
        <View style={[styles.barFill, { width: `${progressPercentage}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  barBackground: {
  height: 16,
  backgroundColor: Colors.border,
  borderRadius: 9999,
  overflow: 'hidden',
  position: 'relative',
  },
  starsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 1,
  },
  barFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: Colors.secondary,
    borderRadius: 9999,
    zIndex: 2,
  },
});

export default DictationProgress;
