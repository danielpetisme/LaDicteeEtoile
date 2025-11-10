import { Colors, SemanticColors, OpacityLevels, Shadows } from '../constants/colors';
import { FontFamily } from '../constants/typography';

export { Colors, SemanticColors, OpacityLevels, Shadows, FontFamily };

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 9999,
  round: 9999,
} as const;

export const IconSizes = {
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
  xxl: 96,
} as const;

export const Elevation = {
  low: Shadows.small,
  medium: Shadows.medium,
  high: Shadows.large,
} as const;
