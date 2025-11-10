import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../styles/theme';

export const Screen: React.FC<{ style?: ViewStyle | ViewStyle[]; children: React.ReactNode } > = ({ style, children }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.safeArea, { paddingTop: insets.top, paddingBottom: insets.bottom }, style]}> 
      <View style={styles.container}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default Screen;
