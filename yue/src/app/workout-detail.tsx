import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { ChevronLeft, Clock, Flame, Zap } from 'lucide-react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';

/**
 * Workout detail — wtch.webp (left screen) adapted: photo header with
 * back circle + points chip, meta over the photo, then the set list
 * (thumb + name + reps rows) and a black pill Start. Scaffold content
 * until the catalogue lands.
 */
const EXERCISES = [
  { name: 'Quad Stretch', reps: '15 times', image: require('@/assets/images/intro.jpg') },
  { name: 'High Lunge', reps: '25 times', image: require('@/assets/images/focus.jpg') },
  { name: 'Boat Pose', reps: '10 times', image: require('@/assets/images/intro.jpg') },
  { name: 'Pulse Lunge Left', reps: '15 times', image: require('@/assets/images/focus.jpg') },
];

export default function WorkoutDetailScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.root}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/intro.jpg')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessibilityElementsHidden
        />
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerSafe}>
          <View style={styles.headerRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => router.back()}
              style={styles.circleButton}
            >
              <ChevronLeft size={20} color="#111111" />
            </Pressable>
            <View style={styles.pointsChip}>
              <Zap size={14} color="#ffffff" fill="#ffffff" />
              <Text style={styles.pointsText}>200</Text>
            </View>
          </View>
        </SafeAreaView>

        <View style={styles.headerMeta}>
          <Text style={styles.headerEyebrow}>Full body</Text>
          <Text style={styles.headerTitle}>Tone &amp; Strength</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Flame size={14} color="#ffffff" fill="#ffffff" />
              <Text style={styles.metaText}>257 kcal</Text>
            </View>
            <View style={styles.metaItem}>
              <Clock size={14} color="#ffffff" />
              <Text style={styles.metaText}>25 min</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedText style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 15, lineHeight: 20 }}>Set 1</ThemedText>
        <View style={{ gap: 10 }}>
          {EXERCISES.map((exercise) => (
            <View
              key={exercise.name}
              style={[styles.exerciseRow, { backgroundColor: theme.backgroundElement }]}
            >
              <Image source={exercise.image} style={styles.exerciseThumb} contentFit="cover" accessibilityElementsHidden />
              <View style={{ flex: 1, gap: 2 }}>
                <ThemedText style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 16, lineHeight: 21 }}>
                  {exercise.name}
                </ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {exercise.reps}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.footerSafe}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Start workout"
          onPress={() => {
            selectionTick();
            router.push('/player');
          }}
          style={({ pressed }) => [
            styles.startButton,
            { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 16, color: theme.primaryText }}>Start</Text>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { height: 300, backgroundColor: '#111111' },
  headerSafe: { paddingHorizontal: 16 },
  headerRow: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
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
  pointsChip: {
    minHeight: 36,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pointsText: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 15,
    color: '#ffffff',
  },
  headerMeta: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 18,
    gap: 3,
  },
  headerEyebrow: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 13,
    lineHeight: 17,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  headerTitle: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
    color: '#ffffff',
  },
  metaRow: { flexDirection: 'row', gap: 18, marginTop: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 13,
    lineHeight: 17,
    color: '#ffffff',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.three,
    gap: Spacing.three,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: Radii.xl,
    padding: 10,
  },
  exerciseThumb: {
    width: 56,
    height: 56,
    borderRadius: Radii.lg,
  },
  footerSafe: { paddingHorizontal: 16, paddingTop: Spacing.two },
  startButton: {
    minHeight: 56,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
