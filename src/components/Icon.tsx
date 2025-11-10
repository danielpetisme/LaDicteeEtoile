import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';

export type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

type Props = {
  name: MaterialIconName;
  size?: number;
  color?: string;
  style?: any;
};

export const Icon: React.FC<Props> = ({ name, size = 24, color = '#333333', style }) => {
  return <MaterialIcons name={name} size={size} color={color} style={style} />;
};

export default Icon;
