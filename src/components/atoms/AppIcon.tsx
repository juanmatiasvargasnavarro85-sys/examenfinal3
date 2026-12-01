import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '../../theme/tokens';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function AppIcon({ name, size = 22, color = colors.text }: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  return <Ionicons name={name} size={size} color={color} accessible={false} />;
}
