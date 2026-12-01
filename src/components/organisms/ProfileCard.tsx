import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../atoms/Avatar';
import { NotificationButton } from '../molecules/NotificationButton';
import { cardShadow, colors } from '../../theme/tokens';

export type ProfileCardProps = {
  name: string;
  email: string;
  notifications: number;
  onNotifications: () => void;
};

export function ProfileCard({ name, email, notifications, onNotifications }: ProfileCardProps) {
  return (
    <View testID="profile-card" style={styles.card}>
      <Avatar />
      <View style={styles.identity}>
        <Text numberOfLines={1} style={styles.name}>{name}</Text>
        <Text numberOfLines={1} style={styles.email}>{email}</Text>
      </View>
      <NotificationButton count={notifications} onPress={onNotifications} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { ...cardShadow, height: 70, paddingHorizontal: 24, borderRadius: 11, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, marginLeft: 16, marginRight: 6, gap: 4 },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 16, lineHeight: 19, color: colors.text },
  email: { fontFamily: 'Inter_500Medium', fontSize: 10, lineHeight: 12, color: colors.muted },
});
