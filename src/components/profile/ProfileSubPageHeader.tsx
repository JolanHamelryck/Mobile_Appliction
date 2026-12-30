import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Row } from '../primitives/Row';
import { Text } from '../primitives/Text';

interface ProfileSubPageHeaderProps {
  title: string;
  backTestID: string;
}

export function ProfileSubPageHeader({ title, backTestID }: ProfileSubPageHeaderProps) {
  const router = useRouter();
  const t = useTranslation();
  const colors = useColors();
  const styles = useThemedStyles(createStyles);

  return (
    <Row style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.profile.back}
        testID={backTestID}
        // A link would push a second profile page onto the stack, which freezes iOS.
        onPress={() => router.dismissTo('/profile')}
        style={styles.back}
      >
        <Ionicons name="chevron-back" size={22} color={colors.text} />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
    </Row>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  header: { gap: 14 },
  back: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  title: { flex: 1, color: colors.text, fontSize: 27, lineHeight: 32, fontWeight: '700' },
});
