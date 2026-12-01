import { StyleSheet, View } from 'react-native';
import { SettingRow } from '../molecules/SettingRow';
import { cardShadow, colors } from '../../theme/tokens';

export type SettingAction = 'account' | 'language' | 'feedback' | 'rating' | 'version';

export function SettingsMenu({ onSelect }: { onSelect: (action: SettingAction) => void }) {
  return (
    <View testID="settings-menu" style={styles.menu}>
      <View style={styles.account}>
        <SettingRow icon="person-circle-outline" label="Account setting" edit onPress={() => onSelect('account')} />
      </View>
      <View style={styles.options}>
        <SettingRow icon="language-outline" label="Language" onPress={() => onSelect('language')} />
        <SettingRow icon="chatbox-ellipses-outline" label="Feedback" onPress={() => onSelect('feedback')} />
        <SettingRow icon="star-outline" label="Rate us" onPress={() => onSelect('rating')} />
        <SettingRow icon="arrow-up-circle-outline" label="New Version" onPress={() => onSelect('version')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: { gap: 12 },
  account: { ...cardShadow, backgroundColor: colors.surface, borderRadius: 11 },
  options: { ...cardShadow, backgroundColor: colors.surface, borderRadius: 11, paddingVertical: 14 },
});
