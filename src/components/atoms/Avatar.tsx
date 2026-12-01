import { Image, StyleSheet, View } from 'react-native';

/** La ventana de 44 px muestra solo el retrato de la referencia proporcionada. */
export function Avatar() {
  return (
    <View style={styles.clip} accessible accessibilityLabel="Foto de Sadek Hossen" accessibilityRole="image">
      <Image source={require('../../../assets/design-reference.png')} style={styles.reference} accessible={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { width: 44, height: 44, overflow: 'hidden', borderRadius: 22 },
  reference: { position: 'absolute', width: 496, height: 788, left: -117, top: -79 },
});
