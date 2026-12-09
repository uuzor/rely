import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

import { Logo } from '@/components/logo';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { loadOnboarding, markSignedIn, resumeRoute, saveAnswer } from '@/lib/onboarding-store';

/**
 * O3 — Google sign-in (scaffold). People already know this pattern, so
 * the screen is intentionally near-empty: logo, one Google button dead
 * centre, nothing else — no explanations, no legal microcopy competing
 * for attention. TODO(backend): real Google auth (expo-auth-session) +
 * official Google asset; Apple/email fast-follows (App Store 4.8).
 */
export default function SignInScreen() {
  const theme = useTheme();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isNew = mode !== 'returning';
  const [loading, setLoading] = useState(false);

  const onGooglePress = async () => {
    if (loading) return;
    setLoading(true);
    // Simulated account creation/lookup round-trip.
    await new Promise((resolve) => setTimeout(resolve, 700));
    await saveAnswer('mode', isNew ? 'new' : 'returning', 0);
    await markSignedIn();
    const state = await loadOnboarding();
    const route = resumeRoute(state);
    router.replace((route ?? '/interests') as never);
  };

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <View style={{ height: 44 }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))}
            style={styles.backButton}
          >
            <ChevronLeft size={20} color={theme.text} />
          </Pressable>
        </View>

        {/* Centered block: logo mark + Google button, nothing else. */}
        <View style={styles.centerBlock}>
          <Logo size={56} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            accessibilityState={{ busy: loading }}
            disabled={loading}
            onPress={onGooglePress}
            style={({ pressed }) => [
              styles.googleButton,
              { backgroundColor: pressed ? theme.backgroundSelected : theme.card },
            ]}
          >
            {loading ? (
              <ActivityIndicator color={theme.accentForeground} />
            ) : (
              <Text style={{ fontFamily: 'TikTokSans_700Bold', fontSize: 20, color: '#4285f4' }}>G</Text>
            )}
            <Text
              style={{
                fontFamily: 'TikTokSans_500Medium',
                fontSize: 17,
                lineHeight: 22,
                color: theme.text,
                marginLeft: 12,
              }}
            >
              Continue with Google
            </Text>
          </Pressable>
        </View>

        <View style={{ height: 44 }} />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 16 },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 36,
  },
  googleButton: {
    alignSelf: 'stretch',
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.four,
  },
});
