import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, View } from 'react-native';
import Icon from './Icon';
import type { MaterialIconName } from './Icon';
import { Colors, FontFamily, Radii, Elevation } from '../styles/theme';

export type ButtonProps = {
  title?: string;
  onPress: () => void;
  disabled?: boolean;
  leftIconName?: MaterialIconName;
  rightIconName?: MaterialIconName;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
  children?: React.ReactNode;
  testID?: string;
};

export type UnifiedButtonProps = ButtonProps & {
  variant?: 'filled' | 'outline';
};

// Single button component with variant prop to control style
export const Button: React.FC<UnifiedButtonProps> = ({
  title,
  onPress,
  disabled = false,
  leftIconName,
  rightIconName,
  style,
  textStyle,
  children,
  testID,
  variant = 'filled',
}) => {
  const isFilled = variant === 'filled';
  const contentColor = disabled
    ? '#A0A0A0'
    : isFilled
    ? Colors.white
    : Colors.text;

  return (
    <TouchableOpacity
      testID={testID}
      style={[
        styles.baseButton,
        isFilled ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.9}
      disabled={disabled}
   >
      {leftIconName && <Icon name={leftIconName} size={isFilled ? 24 : 20} color={contentColor} />}
      {title && (
        <Text
          style={[
            styles.baseText,
            isFilled ? styles.primaryText : styles.secondaryText,
            { color: contentColor },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
      {children}
      {rightIconName && <Icon name={rightIconName} size={isFilled ? 24 : 20} color={contentColor} />}
    </TouchableOpacity>
  );
};

export const PrimaryButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  leftIconName,
  rightIconName,
  style,
  textStyle,
  children,
  testID,
}) => {
  return (
    <TouchableOpacity
      testID={testID}
      style={[styles.baseButton, styles.primary, disabled && styles.disabled, style]}
      onPress={onPress}
      activeOpacity={0.9}
      disabled={disabled}
    >
      {leftIconName && <Icon name={leftIconName} size={24} color={Colors.white} />}
      {title && <Text style={[styles.baseText, styles.primaryText, textStyle]}>{title}</Text>}
      {children}
      {rightIconName && <Icon name={rightIconName} size={24} color={Colors.white} />}
    </TouchableOpacity>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  leftIconName,
  rightIconName,
  style,
  textStyle,
  children,
  testID,
}) => {
  const contentColor = disabled ? '#A0A0A0' : Colors.text;
  return (
    <TouchableOpacity
      testID={testID}
      style={[styles.baseButton, styles.secondary, disabled && styles.secondaryDisabled, style]}
      onPress={onPress}
      activeOpacity={0.9}
      disabled={disabled}
    >
      {leftIconName && <Icon name={leftIconName} size={20} color={contentColor} />}
      {title && <Text style={[styles.baseText, styles.secondaryText, { color: contentColor }, textStyle]}>{title}</Text>}
      {children}
      {rightIconName && <Icon name={rightIconName} size={20} color={contentColor} />}
    </TouchableOpacity>
  );
};

export type CircleButtonProps = {
  diameter?: number;
  onPress: () => void;
  disabled?: boolean;
  iconName: MaterialIconName;
  iconSize?: number;
  iconColor?: string;
  style?: ViewStyle | ViewStyle[];
  testID?: string;
};

export const CircleButton: React.FC<CircleButtonProps> = ({
  diameter = 208,
  onPress,
  disabled = false,
  iconName,
  iconSize = 96,
  iconColor = Colors.text,
  style,
  testID,
}) => {
  return (
    <TouchableOpacity
      testID={testID}
      style={[styles.circle, { width: diameter, height: diameter, borderRadius: diameter / 2 }, disabled && styles.circleDisabled, style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Icon name={iconName} size={iconSize} color={iconColor} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: Radii.md,
  },
  baseText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
  },
  primary: {
    backgroundColor: Colors.primary,
    ...Elevation.low,
  },
  primaryText: {
    color: Colors.white,
  },
  disabled: {
    opacity: 0.5,
  },
  secondary: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryText: {
    color: Colors.text,
  },
  secondaryDisabled: {
    opacity: 0.5,
  },
  circle: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Elevation.medium,
  },
  circleDisabled: {
    opacity: 0.5,
  },
});

export default {
  Button,
  PrimaryButton,
  SecondaryButton,
  CircleButton,
};
