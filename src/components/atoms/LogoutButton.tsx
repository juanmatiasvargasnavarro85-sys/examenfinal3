import { Pressable, StyleSheet, Text } from 'react-native';

export type LogoutButtonProps = {
  onPress: () => void;
  disabled?: boolean;
  label?: string;
};

/** Atomo reutilizable: boton Logout del diseno de Figma. */
export function LogoutButton({
  onPress,
  disabled = false,
  label = 'Logout',
}: LogoutButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 112,
    minHeight: 44,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 4,
    backgroundColor: '#FF4B63',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  pressed: { backgroundColor: '#D7354D' },
  disabled: { opacity: 0.45 },
});
