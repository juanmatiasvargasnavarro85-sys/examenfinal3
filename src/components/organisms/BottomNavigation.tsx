import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, type IconName } from '../atoms/AppIcon';
import { colors } from '../../theme/tokens';

export type NavigationTab = 'home' | 'bookings' | 'profile';
const tabs: { id: NavigationTab; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Inicio', icon: 'home-outline' },
  { id: 'bookings', label: 'Reservas', icon: 'calendar-outline' },
  { id: 'profile', label: 'Perfil', icon: 'person' },
];
export function BottomNavigation({ onSelect }: { onSelect: (tab: NavigationTab) => void }) {
  return <View style={styles.bar}>{tabs.map(tab => (
    <Pressable key={tab.id} accessibilityRole="tab" accessibilityLabel={tab.label}
      accessibilityState={{ selected: tab.id === 'profile' }} onPress={() => onSelect(tab.id)}
      style={({ pressed }) => [styles.tab, pressed && { opacity: 0.5 }]}>
      <AppIcon name={tab.icon} size={28} color={tab.id === 'profile' ? colors.green : '#4B5563'} />
    </Pressable>
  ))}</View>;
}
const styles = StyleSheet.create({
  bar: { height: 64, flexDirection: 'row', backgroundColor: colors.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20,
    shadowColor: '#000000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.09, shadowRadius: 7, elevation: 8 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
