import { Pressable, StyleSheet, Text } from 'react-native';
import { AppIcon, type IconName } from '../atoms/AppIcon';
import { colors } from '../../theme/tokens';

export type SettingRowProps = {
  label: string;
  icon: IconName;
  onPress: () => void;
  edit?: boolean;
};

export function SettingRow({ label, icon, onPress, edit = false }: SettingRowProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => [styles.row, edit && styles.account, pressed && styles.pressed]}>
      <AppIcon name={icon} size={edit ? 24 : 20} />
      <Text style={[styles.label, edit && styles.accountLabel]}>{label}</Text>
      <AppIcon name={edit ? 'create-outline' : 'chevron-forward'} size={edit ? 19 : 16} color={edit ? colors.text : colors.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 42, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24 },
  account: { minHeight: 70 },
  label: { flex: 1, marginLeft: 24, fontFamily: 'Inter_400Regular', fontSize: 18, lineHeight: 24, color: colors.text },
  accountLabel: { marginLeft: 8 },
  pressed: { backgroundColor: '#F3F4F6', borderRadius: 11 },
});
