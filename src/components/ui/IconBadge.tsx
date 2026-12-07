import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { radius } from '@/theme';

interface IconBadgeProps {
  name: string;
  color: string;
  background: string;
  size?: number;
}

export function IconBadge({ name, color, background, size = 44 }: IconBadgeProps) {
  return (
    <View style={[styles.base, { width: size, height: size, backgroundColor: background }]}>
      <Ionicons name={name as keyof typeof Ionicons.glyphMap} size={size * 0.5} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
});
