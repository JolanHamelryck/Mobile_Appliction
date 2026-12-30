import { StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useThemedStyles, useTranslation } from '@/state/useAppearance';
import { useSettingsStore } from '@/state/useSettingsStore';
import { Card } from '../primitives/Card';
import { Radio } from '../primitives/Radio';
import { Screen } from '../primitives/Screen';
import { ProfileSubPageHeader } from './ProfileSubPageHeader';

export function LanguageScreenContent() {
  const language = useSettingsStore((state) => state.language);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const t = useTranslation();
  const styles = useThemedStyles(createStyles);

  return (
    <Screen style={styles.screen} contentContainerStyle={styles.content}>
      <ProfileSubPageHeader title={t.profile.language} backTestID="language-back-button" />
      <Card style={styles.card}>
        <Radio label="Nederlands" value="nl" selected={language === 'nl'} onSelect={() => setLanguage('nl')} testID="language-option-nl" />
        <Radio label="English" value="en" selected={language === 'en'} onSelect={() => setLanguage('en')} testID="language-option-en" />
      </Card>
    </Screen>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  screen: { backgroundColor: colors.screen },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', gap: 18, padding: 20 },
  card: { padding: 16, backgroundColor: colors.surface, borderRadius: 16 },
});
