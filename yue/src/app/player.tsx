import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Flame, Heart, X } from 'lucide-react-native';

import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';

/**
 * Player — wtch.webp (right) / wtchlarge.webp (landscape) adapted:
 * full-screen exercise photo, close circle top-left, next-up preview
 * thumb top-right, reps + exercise name + kcal/bpm chips bottom-left,
 * and a progress band with knob + remaining time. Timer runs in real
 * seconds (8:12 total scaffold); finishing (or the Finish shortcut)
 * routes to the congrats screen.
 */
const TOTAL_SEC = 492;

function formatRemaining(totalSec: number, elapsed: number): string {
  const remaining = Math.max(0, totalSec - elapsed);
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  return `${m}:${String(s).padStart(2, '0')} min`;
}

export default function PlayerScreen() {
  const theme = useTheme();
  const [elapsed, setElapsed] = useState(0);
  const progress = Math.min(1, elapsed / TOTAL_SEC);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((e) => Math.min(TOTAL_SEC, e + 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (elapsed >= TOTAL_SEC) {
      router.replace('/congrats');
    }
  }, [elapsed]);

  const finish = () => {
    selectionTick();
    router.replace('/congrats');
  };

  return (
    <View style={styles.root}>
      <Image
        source={require('@/assets/images/focus.jpg')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        accessibilityElementsHidden
      />
      <LinearGradient
        colors={['transparent', 'rgba(0, 0, 0, 0.5)']}
        locations={[0.45, 1]}
        style={styles.scrim}
        pointerEvents="none"
      />

      <SafeAreaView edges={['top', 'left', 'right']} style={styles.topSafe}>
        <View style={styles.topRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close workout"
            onPress={() => router.back()}
            style={styles.circleButton}
          >
            <X size={20} color="#111111" />
          </Pressable>

          <View style={{ alignItems: 'flex-end', gap: 4 }}>
            <Text style={styles.nextLabel}>Next</Text>
            <Text style={styles.nextName}>Boat Pose</Text>
            <View style={styles.nextThumb}>
              <Image
                source={require('@/assets/images/intro.jpg')}
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
                accessibilityElementsHidden
              />
            </View>
          </View>
        </View>
      </SafeAreaView>

      <View style={styles.bottomInfo}>
        <Text style={styles.reps}>5/15 times</Text>
        <Text style={styles.exerciseName}>Pulse lunge left</Text>
        <View style={styles.chipsRow}>
          <View style={styles.chip}>
            <View style={styles.chipIcon}>
              <Flame size={15} color="#111111" fill="#111111" />
            </View>
            <Text style={styles.chipText}>57 kcal</Text>
          </View>
          <View style={styles.chip}>
            <View style={styles.chipIcon}>
              <Heart size={15} color="#111111" fill="#111111" />
            </View>
            <Text style={styles.chipText}>118 bpm</Text>
          </View>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Finish workout"
        onPress={finish}
        style={({ pressed }) => [styles.finishButton, { opacity: pressed ? 0.75 : 1 }]}
      >
        <Text style={styles.finishLabel}>Finish</Text>
      </Pressable>

      {/* progress band */}
      <View style={styles.progressBand}>
        <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: theme.accent }]} />
        <View style={styles.progressLine} />
        <View style={[styles.progressKnob, { left: `${progress * 100}%` }]} />
        <Text style={styles.progressTime}>{formatRemaining(TOTAL_SEC, elapsed)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000000' },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  topSafe: { paddingHorizontal: 16 },
  topRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextLabel: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 11,
    lineHeight: 14,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  nextName: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 13,
    lineHeight: 17,
    color: '#ffffff',
  },
  nextThumb: {
    width: 88,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 2,
  },
  bottomInfo: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 96,
    gap: 4,
  },
  reps: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 13,
    lineHeight: 17,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  exerciseName: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.4,
    color: '#ffffff',
  },
  chipsRow: { flexDirection: 'row', gap: 18, marginTop: 6, alignItems: 'center' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  chipIcon: {
    width: 28,
    height: 28,
    borderRadius: Radii.full,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 13,
    lineHeight: 17,
    color: '#ffffff',
  },
  finishButton: {
    position: 'absolute',
    right: 20,
    bottom: 84,
    minHeight: 36,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishLabel: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 13,
    color: '#ffffff',
  },
  progressBand: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  progressLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 14,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  progressKnob: {
    position: 'absolute',
    top: 8,
    width: 14,
    height: 14,
    marginLeft: -7,
    borderRadius: Radii.full,
    backgroundColor: '#ffffff',
  },
  progressTime: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 30,
    textAlign: 'center',
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 13,
    lineHeight: 17,
    color: '#ffffff',
  },
});
