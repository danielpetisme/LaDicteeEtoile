import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { Colors, FontFamily } from '../styles/theme';
import Icon from './Icon';

export type HeaderProps = {
  title: string;
  onPressLeft?: () => void;
  leftIconName?: React.ComponentProps<typeof Icon>['name'];
  right?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  titleStyle?: TextStyle | TextStyle[];
};

export const Header: React.FC<HeaderProps> = ({ title, onPressLeft, leftIconName = 'arrow-back', right, style, titleStyle }) => {
  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity style={styles.leftButton} onPress={onPressLeft} disabled={!onPressLeft}>
        {onPressLeft && <Icon name={leftIconName!} size={28} color={Colors.text} />}
      </TouchableOpacity>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <View style={styles.rightContainer}>{right}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.background,
  },
  leftButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.text,
  },
  rightContainer: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
