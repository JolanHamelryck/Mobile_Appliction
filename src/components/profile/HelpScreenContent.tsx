import { useState } from 'react';
import { Linking, Pressable, StyleSheet } from 'react-native';
import type { Colors } from '@/constants/colors';
import { useColors, useThemedStyles, useTranslation } from '@/state/useAppearance';
import { Card } from '../primitives/Card';
import { Screen } from '../primitives/Screen';
import { Text } from '../primitives/Text';
import { StyledButton } from '../StyledButton';
import { ProfileSubPageHeader } from './ProfileSubPageHeader';

export function HelpScreenContent() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const t = useTranslation();
  const colors = useColors();
  const styles = useThemedStyles(createStyles);
  const questions = [
    [t.profile.faqTour, t.profile.faqTourAnswer],
    [t.profile.faqLogin, t.profile.faqLoginAnswer],
    [t.profile.faqBook, t.profile.faqBookAnswer],
    [t.profile.faqMap, t.profile.faqMapAnswer],
  ];

  return (
    <Screen style={styles.screen} contentContainerStyle={styles.content}>
      <ProfileSubPageHeader title={t.profile.help} backTestID="help-back-button" />
      <Text size="lg" weight="bold">{t.profile.helpHeading}</Text>
      <Text>{t.profile.helpText}</Text>
      {questions.map(([question, answer], index) => (
        <Card key={question} style={styles.card}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={question}
            accessibilityState={{ expanded: expanded === index }}
            testID={`help-faq-${index}`}
            onPress={() => setExpanded(expanded === index ? null : index)}
            style={styles.question}
          >
            <Text weight="bold">{question}</Text>
          </Pressable>
          {expanded === index && <Text>{answer}</Text>}
        </Card>
      ))}
      <StyledButton
        label={t.profile.website}
        testID="help-website-button"
        onPress={() => {
          setError(false);
          void Linking.openURL('https://www.ucll.be').catch(() => setError(true));
        }}
      />
      {error && <Text color={colors.error}>{t.profile.websiteError}</Text>}
    </Screen>
  );
}

const createStyles = (colors: Colors) => StyleSheet.create({
  screen: { backgroundColor: colors.screen },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', gap: 18, padding: 20 },
  card: { padding: 16, backgroundColor: colors.surface, borderRadius: 16 },
  question: { minHeight: 40, justifyContent: 'center' },
});
