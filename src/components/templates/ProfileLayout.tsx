import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { colors } from '../../theme/tokens';

export function ProfileLayout({ children, navigation }: { children: ReactNode; navigation: ReactNode }) {
  const { height } = useWindowDimensions();
  return <View style={styles.canvas}>
    <View style={[styles.phone, { height: Math.min(height, 812) }]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>{children}</ScrollView>
      {navigation}
    </View>
  </View>;
}
const styles = StyleSheet.create({
  canvas: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#202020' },
  phone: { width: '100%', maxWidth: 375, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingTop: 61, paddingHorizontal: 24, paddingBottom: 36, minHeight: 620 },
});
