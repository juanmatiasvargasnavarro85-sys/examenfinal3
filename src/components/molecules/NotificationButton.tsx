import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../atoms/AppIcon';
import { colors } from '../../theme/tokens';

export function NotificationButton({ count, onPress }: { count: number; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Notificaciones, ${count} sin leer`}
      hitSlop={4} style={({ pressed }) => [styles.button, pressed && { opacity: 0.6 }]}>
      <AppIcon name="notifications-outline" size={20} color={colors.purple} />
      {count > 0 && <View style={styles.badge}><Text style={styles.count}>{count > 99 ? '99+' : count}</Text></View>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F9F9F9', alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 0, right: 0, minWidth: 12, height: 12, paddingHorizontal: 2, borderRadius: 6, backgroundColor: '#F24F4F', alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: 'Inter_500Medium', fontSize: 8, lineHeight: 10, color: '#F9F9F9' },
});
