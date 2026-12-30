import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useAuthStore } from "../state/useAuthStore";
import type { Colors } from "../constants/colors";
import { useThemedStyles, useTranslation } from "../state/useAppearance";
import { InputField } from "./primitives/InputField";
import { StyledButton } from "./StyledButton";

export function LoginScreenContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const styles = useThemedStyles(createStyles);
  const t = useTranslation();

  const handleLogin = async () => {
    setError("");
    try {
      await login(email, password);
      router.replace("/");
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : '';
      if (/invalid login credentials/i.test(message)) {
        setError(t.login.invalidCredentials);
      } else if (/email not valid/i.test(message)) {
        setError(t.login.invalidEmail);
      } else if (/supabase is not configured/i.test(message)) {
        setError(t.login.notConfigured);
      } else {
        setError(message ? `${t.login.failed} ${message}` : t.login.failed);
      }
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <View style={styles.form}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>U</Text>
          </View>
          <Text style={styles.brandName}>UCLL CAMPUS CONNECT</Text>
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>{t.login.welcome}</Text>
          <Text style={styles.subtitle}>{t.login.subtitle}</Text>
        </View>

        <View style={styles.card}>
          <InputField
            label={t.login.email}
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            testID="email-input"
          />
          <InputField
            label={t.login.password}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            testID="password-input"
            error={error !== "" ? error : undefined}
          />
          <StyledButton
            label={t.login.submit}
            onPress={handleLogin}
            isLoading={isLoading}
            testID="login-button"
          />
        </View>


        <Text style={styles.note}>{t.login.note}</Text>
      </View>
    </ScrollView>
  );
}

const createStyles = (COLORS: Colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  form: { width: "100%", maxWidth: 440, alignSelf: "center" },
  brand: { flexDirection: "row", alignItems: "center", marginBottom: 34 },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    marginRight: 10,
  },
  brandMarkText: { color: COLORS.white, fontSize: 22, fontWeight: "800" },
  brandName: {
    color: COLORS.grey,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  heading: { marginBottom: 22 },
  title: {
    color: COLORS.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
  },
  subtitle: { color: COLORS.grey, fontSize: 14, lineHeight: 21, marginTop: 7 },
  card: {
    gap: 20,
    padding: 20,
    borderRadius: 18,
    backgroundColor: COLORS.screen,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  note: {
    color: COLORS.grey,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 18,
  },
});
