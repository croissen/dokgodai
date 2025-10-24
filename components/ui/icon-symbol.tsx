import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];
type SFSymbolName = SymbolViewProps['name'];

const MAPPING: Partial<Record<SFSymbolName, MaterialIconName>> = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'magnifyingglass': 'search',
  'plus.circle.fill': 'add-circle',
  'bag.fill': 'shopping-bag',
  'person.fill': 'person',
  'heart.fill': 'favorite',      
  'sun.max.fill': 'light-mode',  
  'moon.fill': 'dark-mode',      
};

type IconSymbolName = keyof typeof MAPPING;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const materialIconName: MaterialIconName = MAPPING[name] || 'help-outline';

  return <MaterialIcons color={color} size={size} name={materialIconName} style={style} />;
}