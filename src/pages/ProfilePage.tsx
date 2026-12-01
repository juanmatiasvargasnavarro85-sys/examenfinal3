import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { LogoutButton } from '../components/atoms/LogoutButton';
import { BottomNavigation, type NavigationTab } from '../components/organisms/BottomNavigation';
import { ProfileCard } from '../components/organisms/ProfileCard';
import { SettingsMenu, type SettingAction } from '../components/organisms/SettingsMenu';
import { ProfileLayout } from '../components/templates/ProfileLayout';
import { colors } from '../theme/tokens';

type Dialog = { title: string; body: string; logout?: boolean };
const messages: Record<SettingAction, Dialog> = {
  account: { title: 'Account setting', body: 'Sadek Hossen\nsadekbranding@gmail.com' },
  language: { title: 'Language', body: 'Idioma actual de la interfaz: English.' },
  feedback: { title: 'Feedback', body: 'Esta demostración todavía no envía comentarios a un servidor.' },
  rating: { title: 'Rate us', body: 'La valoración estará disponible cuando la aplicación se publique en una tienda.' },
  version: { title: 'New Version', body: 'Examen Final 3 · Versión 1.0.0' },
};
export function ProfilePage() {
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const selectTab = (tab: NavigationTab) => {
    if (tab !== 'profile') setDialog({ title: tab === 'home' ? 'Inicio' : 'Reservas', body: 'Esta entrega implementa la pantalla de perfil. Esta sección queda disponible para una próxima vista.' });
  };
  if (signedOut) return <View style={styles.signedOut}>
    <Text style={styles.title}>Sesión cerrada</Text><Text style={styles.body}>Demostración finalizada.</Text>
    <LogoutButton label="Volver a la demostración" onPress={() => setSignedOut(false)} />
  </View>;
  return <ProfileLayout navigation={<BottomNavigation onSelect={selectTab} />}>
    <ProfileCard name="Sadek Hossen" email="sadekbranding@gmail.com" notifications={3}
      onNotifications={() => setDialog({ title: 'Notificaciones', body: 'Tienes 3 notificaciones sin leer.' })} />
    <View style={styles.menu}><SettingsMenu onSelect={action => setDialog(messages[action])} /></View>
    <View style={styles.logout}><LogoutButton onPress={() => setDialog({ title: 'Cerrar sesión', body: '¿Quieres salir de la demostración?', logout: true })} /></View>
    <Modal visible={dialog !== null} transparent animationType="fade" onRequestClose={() => setDialog(null)}>
      <View style={styles.overlay}><View style={styles.dialog} accessibilityViewIsModal>
        <Text accessibilityRole="header" style={styles.title}>{dialog?.title}</Text>
        <Text style={styles.body}>{dialog?.body}</Text>
        {dialog?.logout && <LogoutButton label="Cerrar sesión" onPress={() => { setDialog(null); setSignedOut(true); }} />}
        <Pressable accessibilityRole="button" onPress={() => setDialog(null)} style={styles.close}>
          <Text style={styles.closeLabel}>{dialog?.logout ? 'Cancelar' : 'Cerrar'}</Text>
        </Pressable>
      </View></View>
    </Modal>
  </ProfileLayout>;
}
const styles = StyleSheet.create({
  menu: { marginTop: 40 }, logout: { marginTop: 40 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  dialog: { width: '100%', maxWidth: 340, backgroundColor: colors.surface, padding: 24, borderRadius: 16, gap: 20 },
  title: { color: colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 22 },
  body: { color: colors.muted, fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 24 },
  close: { alignSelf: 'center', minHeight: 44, justifyContent: 'center', paddingHorizontal: 24 },
  closeLabel: { color: colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
  signedOut: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 24 },
});
