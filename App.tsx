import { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { LogoutButton } from './src/components/atoms/LogoutButton';

export default function App() {
  const [pressed, setPressed] = useState(false);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.preview}>
        <Text style={styles.title}>Logout</Text>
        <Text style={styles.description}>Primer componente del diseño</Text>
        <LogoutButton onPress={() => setPressed(true)} />
        <Text accessibilityLiveRegion="polite" style={styles.feedback}>
          {pressed ? 'Botón presionado correctamente.' : 'Presiona el botón para probarlo.'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  preview: {
    width: '100%',
    maxWidth: 375,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    gap: 24,
    alignItems: 'center',
  },
  title: { color: '#263238', fontSize: 24, fontWeight: '700' },
  description: { color: '#616161', fontSize: 16, textAlign: 'center' },
  feedback: { color: '#616161', fontSize: 14, textAlign: 'center' },
});
