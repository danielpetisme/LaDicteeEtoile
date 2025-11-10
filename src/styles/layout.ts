import { StyleSheet } from 'react-native';

export const layout = StyleSheet.create({
  row: { flexDirection: 'row' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  rowCenterJustify: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  colCenter: { alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  maxWidthSm: { maxWidth: 320 },
  maxWidthMd: { maxWidth: 384 },
  centerSelf: { alignSelf: 'center' },
  gapSm: { gap: 8 },
  gapMd: { gap: 16 },
  gapLg: { gap: 24 },
});

export default layout;
