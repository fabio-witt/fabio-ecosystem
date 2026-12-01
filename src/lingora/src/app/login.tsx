import { FormNotice, type Notice } from '@/components/form-notice';
import { SocialLogin } from '@/components/social-login';
import { Button } from '@/components/ui';
import { friendlyAuthError } from '@/lib/auth-errors';
import { confirmationRedirect } from '@/lib/auth-redirect';
import { useThemedStyles, type ThemeColors } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { t } from '@/lib/i18n';
import { LandingHero } from '@/features/onboarding/landing-hero';
import { startAsGuest } from '@/features/guest/guest';

export default function LoginScreen() {
  const { colors, styles } = useThemedStyles(createStyles);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [resending, setResending] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const [loginY, setLoginY] = useState(0);

  async function guest() {
    setGuestLoading(true);
    setNotice(null);
    const problem = await startAsGuest();
    setGuestLoading(false);
    if (problem) setNotice({ tone: 'error', title: t('Could not start as a guest'), message: problem });
  }

  // grammarbay.com's "Quick start" button links here with ?start=guest: start right away.
  const { start } = useLocalSearchParams<{ start?: string }>();
  const autoStarted = useRef(false);
  useEffect(() => {
    if (start !== 'guest' || autoStarted.current) return;
    autoStarted.current = true;
    void Promise.resolve().then(guest);
  }, [start]);

  async function resendConfirmation(address: string) {
    setResending(true);
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: address,
      options: { emailRedirectTo: confirmationRedirect() },
    });
    setResending(false);
    setNotice(error
      ? { tone: 'error', title: t("Email not sent"), message: friendlyAuthError(error, 'reset').message }
      : { tone: 'success', title: t("Email sent"), message: t('We sent a new confirmation link to {email}. Open it, then log in here.', { email: address }) });
  }

  async function handleLogin() {
    if (!email.trim() || !password) {
      setNotice({ tone: 'error', title: t("Missing information"), message: t("Enter your email and password.") });
      return;
    }

    setNotice(null);
    setLoading(true);
    const address = email.trim().toLowerCase();

    let error: Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>['error'] | Error | null = null;
    try {
      error = (await supabase.auth.signInWithPassword({ email: address, password })).error;
    } catch (caught) {
      error = caught instanceof Error ? caught : new Error(String(caught));
    }

    setLoading(false);

    if (error) {
      const code = 'code' in error ? error.code : undefined;
      if (code === 'email_not_confirmed' || /not confirmed/i.test(error.message)) {
        setNotice({
          tone: 'info',
          title: t("Please confirm your email first"),
          message: t('Open the confirmation link we sent to {email}, then log in. Check your spam folder too.', { email: address }),
          action: { title: t("Send the link again"), onPress: () => resendConfirmation(address) },
        });
      } else if (code === 'invalid_credentials') {
        setNotice({
          tone: 'error',
          title: t("Login failed"),
          message: t("The email or password is not correct."),
          action: { title: t('Reset your password'), onPress: () => router.push({ pathname: '/forgot-password', params: { email: address } }) },
        });
      } else {
        const friendly = friendlyAuthError(error, 'login');
        setNotice({ tone: friendly.tone ?? 'error', title: friendly.title, message: friendly.message });
      }
      return;
    }

    // Navigation to the app happens automatically once the session is set
    // (see Stack.Protected in app/_layout.tsx).
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        ref={scroll}
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <LandingHero guestLoading={guestLoading} onGuest={guest}
          onLogin={() => scroll.current?.scrollTo({ y: loginY - 12, animated: true })} />

        <View style={styles.content} onLayout={(e) => setLoginY(e.nativeEvent.layout.y)}>
        {notice && !email && !password ? <FormNotice notice={notice} /> : null}
        <Text style={styles.title}>{t("Log in")}</Text>

        <View style={styles.form}>
          <Text style={styles.label}>{t("EMAIL ADDRESS")}</Text>
          <TextInput
            style={styles.input}
            placeholder={t("you@example.com")}
            placeholderTextColor={colors.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            accessibilityLabel={t("Email address")}
            returnKeyType="next"
          />

          <Text style={styles.label}>{t("PASSWORD")}</Text>
          <TextInput
            style={styles.input}
            placeholder={t("Your password")}
            placeholderTextColor={colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
            accessibilityLabel={t("Password")}
            returnKeyType="go"
            onSubmitEditing={() => void handleLogin()}
          />
          <Link href="/forgot-password" style={styles.forgot}>{t('Forgot password?')}</Link>

          <FormNotice notice={notice && notice.action
            ? { ...notice, action: { ...notice.action, loading: resending } }
            : notice} />

          <Button
            title={t("Log in →")}
            size="lg"
            fullWidth
            loading={loading}
            onPress={handleLogin}
            style={styles.button}
          />

          <SocialLogin onError={(message) => setNotice({ tone: 'error', title: t("Sign-in failed"), message })} />

          <View style={styles.registerRow}>
            <Text style={styles.registerText}>{t("Don't have an account?")} </Text>
            <Link href="/register" style={styles.registerLink}>
              {t("Sign up")}
            </Link>
          </View>
          <View style={styles.registerRow}>
            <Link href="/privacy" style={styles.registerLink}>{t("Privacy policy")}</Link>
            <Text style={styles.registerText}> · </Text>
            <Link href="/terms" style={styles.registerLink}>{t("Terms of use")}</Link>
            <Text style={styles.registerText}> · </Text>
            <Link href="/support" style={styles.registerLink}>{t("Support")}</Link>
          </View>
        </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  forgot: { color: colors.primary, fontSize: 13, fontWeight: '700', marginTop: 10, alignSelf: 'flex-end' },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  page: { flexGrow: 1, paddingBottom: 40 },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    marginTop: 28,
    marginHorizontal: 18,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
    marginTop: 8,
  },
  form: {
    marginTop: 20,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 8,
    marginTop: 20,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    paddingHorizontal: 15,
    height: 54,
    color: colors.text,
    fontSize: 14,
  },
  button: {
    marginTop: 32,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },
  registerText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  registerLink: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
});
