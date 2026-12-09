import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Check, Play, Plus } from 'lucide-react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { loadOnboarding, resetOnboarding, type OnboardingAnswers } from '@/lib/onboarding-store';

/**
 * Home dashboard v2 — re-planned from the workout.webp reference
 * (numbered daily activities + popular category cards), adapted to
 * Yue's locks: light theme, indigo accent, no borders, minimal copy.
 *
 * Order: greeting + date chip → Today's plan (numbered photo rows with
 * play affordances, first item completable) → Popular categories
 * (photo/cutout cards, Events switches tab) → Water compact row →
 * personalised chips from onboarding answers → dev reset.
 * Session/event content is scaffolded until the catalogue lands.
 */
const INTEREST_LABELS: Record<string, string> = {
  yoga: 'Yoga videos',
  pilates: 'Pilates',
  plans: 'Workout plans',
  events: 'Wellness events',
  breathwork: 'Breathwork',
  mobility: 'Mobility',
  live: 'Live classes',
  routine: 'Routine',
};
const GOAL_LABELS: Record<string, string> = {
  lose_weight: 'Lose weight',
  tone_up: 'Tone up',
  flexibility: 'Flexibility',
  calm_sleep: 'Calmer & sleep',
  routine: 'Routine',
  events: 'Events & people',
  wellness: 'General wellness',
};
const WATER_TARGET_ML = 2000;

function greetingForHour(hour: number): string {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

interface PlanItem {
  id: string;
  title: string;
  meta: string;
  image: number;
}

const PLAN_SEED: PlanItem[] = [
  { id: 'mobility', title: 'Morning mobility', meta: 'Full body · 15 min', image: require('@/assets/images/intro.jpg') },
  { id: 'pilates-core', title: 'Pilates core', meta: 'Abs · 20 min', image: require('@/assets/images/focus.jpg') },
  { id: 'stretch', title: 'Evening stretch', meta: 'Recovery · 10 min', image: require('@/assets/images/intro.jpg') },
];

export default function HomeScreen() {
  const theme = useTheme();
  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [doneIds] = useState<string[]>([PLAN_SEED[0].id]);
  const [waterMl, setWaterMl] = useState(0);

  useEffect(() => {
    loadOnboarding().then((state) => setAnswers(state.answers));
  }, []);

  const now = new Date();
  const name = answers.displayName?.trim() || 'friend';
  const initial = name.charAt(0).toUpperCase();
  const monthLabel = now.toLocaleString('en', { month: 'short' });
  const chips = [
    ...(answers.interests ?? []).map((k) => INTEREST_LABELS[k] ?? k),
    ...(answers.mainGoal ? [GOAL_LABELS[answers.mainGoal] ?? answers.mainGoal] : []),
  ];
  const waterProgress = Math.min(1, waterMl / WATER_TARGET_ML);

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header: greeting left, date chip + avatar right */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText type="small" themeColor="textSecondary">
                {greetingForHour(now.getHours())}
              </ThemedText>
              <ThemedText style={styles.greeting}>{name}</ThemedText>
            </View>
            <View style={[styles.dateChip, { backgroundColor: theme.primary }]}>
              <Text style={[styles.dateMonth, { color: theme.primaryText }]}>{monthLabel}</Text>
              <Text style={[styles.dateDay, { color: theme.primaryText }]}>{now.getDate()}</Text>
            </View>
            <View style={[styles.avatar, { backgroundColor: theme.backgroundSelected }]}>
              <Text style={{ fontFamily: 'TikTokSans_700Bold', fontSize: 17, color: theme.accentForeground }}>
                {initial}
              </Text>
            </View>
          </View>

          {/* Today's plan: numbered list, photo thumb + play affordance */}
          <View style={{ gap: Spacing.three }}>
            <View style={styles.sectionRow}>
              <ThemedText type="subtitle">Today&apos;s plan</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                See all
              </ThemedText>
            </View>
            {PLAN_SEED.map((item, index) => {
              const done = doneIds.includes(item.id);
              const isNext = !done && doneIds.length === index;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.planRow,
                    { backgroundColor: done ? theme.backgroundElement : theme.card },
                    isNext && { backgroundColor: theme.backgroundSelected },
                  ]}
                >
                  <View>
                    <Image source={item.image} style={styles.planThumb} contentFit="cover" accessibilityElementsHidden />
                    <View
                      style={[
                        styles.planBadge,
                        { backgroundColor: done ? theme.success : theme.card },
                      ]}
                    >
                      {done ? (
                        <Check size={11} color="#ffffff" strokeWidth={3.5} />
                      ) : (
                        <Text style={{ fontFamily: 'TikTokSans_700Bold', fontSize: 11, color: theme.text }}>
                          {index + 1}
                        </Text>
                      )}
                    </View>
                  </View>
                  <View style={{ flex: 1, gap: 2, opacity: done ? 0.6 : 1 }}>
                    <ThemedText style={styles.planTitle}>{item.title}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {item.meta}
                    </ThemedText>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={done ? `${item.title}, completed` : `Open ${item.title}`}
                    accessibilityState={{ selected: done }}
                    onPress={() => {
                      selectionTick();
                      router.push('/workout-detail');
                    }}
                    style={({ pressed }) => [
                      styles.playButton,
                      {
                        backgroundColor: isNext || done ? theme.primary : theme.backgroundElement,
                        opacity: pressed ? 0.85 : 1,
                      },
                    ]}
                  >
                    {done ? (
                      <Check size={17} color={theme.primaryText} strokeWidth={3} />
                    ) : (
                      <Play size={16} color={isNext ? theme.primaryText : theme.text} fill={isNext ? theme.primaryText : theme.text} />
                    )}
                  </Pressable>
                </View>
              );
            })}
          </View>

          {/* Popular categories: photo/cutout cards, Events switches tab */}
          <View style={{ gap: Spacing.three }}>
            <View style={styles.sectionRow}>
              <ThemedText type="subtitle">Popular</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                See all
              </ThemedText>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
              <CategoryCard
                label="Yoga"
                image={require('@/assets/images/person-female.png')}
                fit="contain"
                cardBg={theme.backgroundSelected}
                labelColor={theme.text}
                onPress={() => {
                  selectionTick();
                  router.push('/workout-detail');
                }}
              />
              <CategoryCard
                label="Pilates"
                image={require('@/assets/images/person-focus.png')}
                fit="contain"
                cardBg={theme.backgroundElement}
                labelColor={theme.text}
                onPress={() => {
                  selectionTick();
                  router.push('/workout-detail');
                }}
              />
              <CategoryCard
                label="Cardio"
                image={require('@/assets/images/intro.jpg')}
                fit="cover"
                cardBg={theme.backgroundElement}
                labelColor="#ffffff"
                onPress={() => {
                  selectionTick();
                  router.push('/workout-detail');
                }}
              />
              <CategoryCard
                label="Events near you"
                image={require('@/assets/images/focus.jpg')}
                fit="cover"
                cardBg={theme.backgroundElement}
                labelColor="#ffffff"
                onPress={() => {
                  selectionTick();
                  router.navigate('/explore');
                }}
              />
            </ScrollView>
          </View>

          {/* Water today (compact) */}
          <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.three }}>
              <View style={{ flex: 1, gap: 2 }}>
                <ThemedText style={styles.cardTitle}>Water</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {waterMl} of {WATER_TARGET_ML} ml
                </ThemedText>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Add 250 millilitres of water"
                onPress={() => {
                  selectionTick();
                  setWaterMl((v) => Math.min(WATER_TARGET_ML, v + 250));
                }}
                style={({ pressed }) => [
                  styles.waterButton,
                  { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
                ]}
              >
                <Plus size={15} color={theme.primaryText} strokeWidth={2.5} />
                <Text style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 14, color: theme.primaryText }}>
                  250 ml
                </Text>
              </Pressable>
            </View>
            <View style={[styles.waterTrack, { backgroundColor: theme.card }]}>
              <View style={[styles.waterFill, { width: `${Math.round(waterProgress * 100)}%`, backgroundColor: theme.accent }]} />
            </View>
          </View>

          {/* For you: personalisation chips from onboarding answers */}
          {chips.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {chips.map((chip) => (
                <View key={chip} style={[styles.chip, { backgroundColor: theme.backgroundSelected }]}>
                  <Text style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 13, color: theme.accentForeground }}>
                    {chip}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}

          {__DEV__ ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Reset onboarding (dev only)"
              onPress={async () => {
                await resetOnboarding();
                router.replace('/intro');
              }}
              style={({ pressed }) => [
                styles.resetButton,
                { backgroundColor: pressed ? theme.backgroundSelected : theme.backgroundElement },
              ]}
            >
              <ThemedText type="small" themeColor="textSecondary">
                Reset onboarding (dev)
              </ThemedText>
            </Pressable>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function CategoryCard({
  label,
  image,
  fit,
  cardBg,
  labelColor,
  onPress,
}: {
  label: string;
  image: number;
  fit: 'contain' | 'cover';
  cardBg: string;
  labelColor: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.categoryCard,
        { backgroundColor: cardBg, opacity: pressed ? 0.88 : 1 },
      ]}
    >
      <Image source={image} style={StyleSheet.absoluteFill} contentFit={fit} accessibilityElementsHidden />
      <View style={styles.categoryLabelWrap}>
        <Text style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 16, lineHeight: 21, color: labelColor }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 16 },
  content: { paddingTop: Spacing.three, paddingBottom: Spacing.five, gap: Spacing.five },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  greeting: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
  },
  dateChip: {
    minWidth: 46,
    borderRadius: Radii.lg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  dateMonth: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 10,
    lineHeight: 13,
    textTransform: 'uppercase',
  },
  dateDay: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 17,
    lineHeight: 20,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: Radii.xl,
    padding: 12,
  },
  planThumb: {
    width: 56,
    height: 56,
    borderRadius: Radii.lg,
  },
  planBadge: {
    position: 'absolute',
    top: -4,
    left: -4,
    width: 20,
    height: 20,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planTitle: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 17,
    lineHeight: 22,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryCard: {
    width: 148,
    height: 168,
    borderRadius: Radii.xxl,
    overflow: 'hidden',
  },
  categoryLabelWrap: {
    position: 'absolute',
    left: 14,
    bottom: 12,
  },
  card: {
    borderRadius: Radii.xxl,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  cardTitle: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
  },
  waterButton: {
    minHeight: 40,
    borderRadius: Radii.full,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  waterTrack: {
    height: 8,
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  waterFill: {
    height: '100%',
    borderRadius: Radii.full,
  },
  chip: {
    minHeight: 32,
    borderRadius: Radii.full,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  resetButton: {
    minHeight: 44,
    borderRadius: Radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
});
