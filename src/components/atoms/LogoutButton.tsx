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
    minWidth: 111,
    minHeight: 35,
    paddingHorizontal: 28,
    paddingVertical: 8,
    borderRadius: 11,
    backgroundColor: '#EB4646',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.19,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: { backgroundColor: '#D7354D' },
  disabled: { opacity: 0.45 },
});
