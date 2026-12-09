import {
  TikTokSans_400Regular,
  TikTokSans_500Medium,
  TikTokSans_600SemiBold,
  TikTokSans_700Bold,
  useFonts,
} from '@expo-google-fonts/tiktok-sans';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Colors } from '@/constants/theme';
import { loadOnboarding, resumeRoute } from '@/lib/onboarding-store';

SplashScreen.preventAutoHideAsync();
// NOTE: no SplashScreen.setOptions() here — it warns in Expo Go
// ("cannot be used in Expo Go") and the JS splash overlay already
// handles its own fade-out, so the native fade options are unneeded.

/**
 * Onboarding gate (SDK 58 routing model): `initialRouteName` was removed
 * from navigators — the launch URL picks the first screen, so we redirect
 * imperatively instead. On every segment change we re-read the stored
 * onboarding state (cheap, local) and route incomplete users into the
 * funnel / completed users out of it. The splash overlay covers the
 * redirect, so no wrong screen flashes.
 */
function OnboardingGate() {
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    loadOnboarding().then((state) => {
      if (cancelled) return;
      const inOnboarding = segments[0] === '(onboarding)';
      if (!state.complete && !inOnboarding) {
        // Fresh launch only (this branch never runs mid-funnel): fresh
        // users meet the intro; signed-in users resume their funnel
        // directly at the next step. Resume lives HERE, not in Welcome,
        // so pressing Back to Welcome stays on Welcome (no bounce loop).
        if (!state.signedIn) {
          router.replace('/intro');
        } else if (state.stepIndex > 0) {
          router.replace(resumeRoute(state) as never);
        } else {
          router.replace('/welcome');
        }
      } else if (state.complete && inOnboarding) {
        router.replace('/');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [router, segments]);

  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === 'dark';
  const colors = Colors[dark ? 'dark' : 'light'];

  // TikTok Sans is the app font. The
  // splash overlay renders immediately on the native splash and hides it;
  // navigation waits for the faces so the first frame paints correctly.
  const [fontsLoaded, fontError] = useFonts({
    TikTokSans_400Regular,
    TikTokSans_500Medium,
    TikTokSans_600SemiBold,
    TikTokSans_700Bold,
  });
  const ready = fontsLoaded || !!fontError;

  const base = dark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    dark,
    colors: {
      ...base.colors,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.accent,
      notification: colors.accent,
    },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={navigationTheme}>
        {ready ? (
          <>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(onboarding)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="workout-detail" />
              <Stack.Screen name="player" />
              <Stack.Screen name="congrats" />
            </Stack>
            <OnboardingGate />
          </>
        ) : null}
        <AnimatedSplashOverlay />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
