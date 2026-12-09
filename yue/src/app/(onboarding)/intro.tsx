import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';

import { Radii, Spacing } from '@/constants/theme';
import { selectionTick } from '@/lib/haptics';

/**
 * Intro — full-screen motivational splash before auth.
 * Image: Unsplash photo-1526506118085-60ce8714f8c5, pre-cropped to its
 * LEFT HALF at asset time (`assets/images/intro.jpg`, 600x1800) so the
 * left-half framing is exact on every device; bundled locally for
 * instant load (source URL retained here for provenance, see docs/08).
 * Bottom treatment follows onboard1.webp: the photo fades to WHITE at
 * the bottom, a centered bold black title + smaller grey subtitle sit
 * over the fade, and a white pill bar button (label left, black arrow
 * circle right) anchors the bottom. Colours are theme-true black/white
 * (the reference's purple is not copied) and theme-independent, like a
 * photo slide. Minimal copy, per locked rule.
 */
export default function IntroScreen() {
  const onContinue = () => {
    selectionTick();
    router.replace('/welcome');
  };

  return (
    <View style={styles.root}>
      <Image
        source={require('@/assets/images/intro.jpg')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        accessibilityElementsHidden
      />
      <LinearGradient
        colors={['transparent', 'rgba(255, 255, 255, 0.55)', '#ffffff']}
        locations={[0.35, 0.72, 1]}
        style={styles.scrim}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <View style={{ gap: 8, alignItems: 'center' }}>
          <Text style={styles.headline}>
            Show up for{'\n'}yourself today.
          </Text>
          <Text style={styles.subtitle}>Move a little, every day.</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Continue"
          onPress={onContinue}
          style={({ pressed }) => [
            styles.continueButton,
            { opacity: pressed ? 0.82 : 1 },
          ]}
        >
          <Text style={styles.continueLabel}>Continue</Text>
          <View style={styles.arrowCircle}>
            <ArrowRight size={18} color="#ffffff" strokeWidth={2.5} />
          </View>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '62%',
  },
  safe: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: Spacing.four,
    gap: Spacing.four,
  },
  headline: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.5,
    color: '#111111',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 14,
    lineHeight: 19,
    color: '#686868',
    textAlign: 'center',
  },
  continueButton: {
    minHeight: 56,
    borderRadius: Radii.full,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 20,
    paddingRight: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  arrowCircle: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueLabel: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 16,
    color: '#111111',
  },
});
