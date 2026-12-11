import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '@/constants/brand';
import { getAvailableTimeSlots } from '@/data/time-slots';
import { useBookingStore } from '@/state/booking-store';
import { getDateChoices, validateBookingDraft } from '@/utils/booking';
import type { BookingFieldErrors } from '@/utils/booking';

export default function BookingDetailsScreen() {
  const { bookings, draft, updateDraft } = useBookingStore();
  const { slotError } = useLocalSearchParams<{ slotError?: string }>();
  const [guestName, setGuestName] = useState(draft?.guestName ?? '');
  const [guestPhone, setGuestPhone] = useState(draft?.guestPhone ?? '');
  const [date, setDate] = useState(draft?.date ?? '');
  const [time, setTime] = useState(draft?.time ?? '');
  const [guestCount, setGuestCount] = useState(draft?.guestCount ?? '2');
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const dateChoices = useMemo(() => getDateChoices(7), []);

  useEffect(() => {
    if (slotError === '1') {
      setErrors((currentErrors) => ({
        ...currentErrors,
        time: 'That time is no longer available. Choose another time.',
      }));
    }
  }, [slotError]);

  if (!draft) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyDraft}>
          <Text style={styles.title}>Start from Home</Text>
          <Pressable onPress={() => router.replace('/')} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Go to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const availableTimes = getAvailableTimeSlots(date, bookings);
  const draftForValidation = { guestName, guestPhone, date, time, guestCount, items: draft.items };

  function continueToPreOrder() {
    const nextErrors = validateBookingDraft(draftForValidation, availableTimes);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateDraft({ guestName: guestName.trim(), guestPhone: guestPhone.trim(), date, time, guestCount });
    router.push('/booking/preorder');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>‹  Home</Text>
          </Pressable>
          <Text style={styles.eyebrow}>YOUR VISIT</Text>
          <Text style={styles.title}>Book a table</Text>
          <Text style={styles.subtitle}>Choose a date and time for your visit.</Text>

          <Text style={styles.label}>Guest name</Text>
          <TextInput
            accessibilityLabel="Guest name"
            autoCapitalize="words"
            placeholder="Name"
            placeholderTextColor={Brand.muted}
            value={guestName}
            onChangeText={setGuestName}
            style={styles.input}
          />
          {errors.guestName && <FieldError message={errors.guestName} />}

          <Text style={styles.label}>Phone</Text>
          <TextInput
            accessibilityLabel="Phone number"
            autoComplete="tel"
            keyboardType="phone-pad"
            placeholder="+998 90 123 45 67"
            placeholderTextColor={Brand.muted}
            value={guestPhone}
            onChangeText={setGuestPhone}
            style={styles.input}
          />
          {errors.guestPhone && <FieldError message={errors.guestPhone} />}

          <Text style={styles.label}>Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateChoices}>
            {dateChoices.map((choice) => (
              <Pressable
                key={choice.value}
                accessibilityRole="button"
                accessibilityState={{ selected: date === choice.value }}
                onPress={() => {
                  setDate(choice.value);
                  setTime('');
                }}
                style={[styles.dateChoice, date === choice.value && styles.dateChoiceSelected]}>
                <Text style={[styles.dateChoiceLabel, date === choice.value && styles.dateChoiceTextSelected]}>{choice.label}</Text>
                <Text style={[styles.dateChoiceSubLabel, date === choice.value && styles.dateChoiceTextSelected]}>{choice.subLabel}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.helper}>Or enter a different date:</Text>
          <TextInput
            accessibilityLabel="Booking date"
            placeholder="YYYY-MM-DD"
            placeholderTextColor={Brand.muted}
            value={date}
            onChangeText={(nextDate) => {
              setDate(nextDate);
              setTime('');
            }}
            style={styles.input}
            keyboardType="numbers-and-punctuation"
            maxLength={10}
          />
          <Text style={styles.helper}>Enter today or a future date.</Text>
          {errors.date && <FieldError message={errors.date} />}

          <Text style={styles.label}>Available time</Text>
          <View style={styles.slotList}>
            {availableTimes.map((slot) => (
              <Pressable
                key={slot}
                accessibilityRole="button"
                accessibilityState={{ selected: time === slot }}
                onPress={() => setTime(slot)}
                style={[styles.slot, time === slot && styles.slotSelected]}>
                <Text style={[styles.slotText, time === slot && styles.slotTextSelected]}>{slot}</Text>
              </Pressable>
            ))}
          </View>
          {availableTimes.length === 0 && (
            <Text style={styles.helper}>All local times are booked for this date. Try another date.</Text>
          )}
          {errors.time && <FieldError message={errors.time} />}

          <Text style={styles.helper}>Times come from a local demo schedule and are not live availability.</Text>

          <Text style={styles.label}>Number of guests</Text>
          <TextInput
            accessibilityLabel="Number of guests"
            keyboardType="number-pad"
            value={guestCount}
            onChangeText={setGuestCount}
            style={styles.input}
          />
          {errors.guestCount && <FieldError message={errors.guestCount} />}

          <Pressable
            accessibilityRole="button"
            onPress={continueToPreOrder}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Continue to pre-order</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function FieldError({ message }: { message: string }) {
  return <Text accessibilityRole="alert" style={styles.error}>{message}</Text>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.cream },
  flex: { flex: 1 },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22, paddingBottom: 38 },
  emptyDraft: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 7, marginBottom: 13 },
  backText: { color: Brand.green, fontSize: 14, fontWeight: '700' },
  eyebrow: { color: Brand.terracotta, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  title: { color: Brand.ink, fontSize: 29, fontWeight: '800', marginTop: 4 },
  subtitle: { color: Brand.muted, fontSize: 13, marginTop: 5, marginBottom: 12 },
  label: { color: Brand.ink, fontSize: 12, fontWeight: '800', marginTop: 15, marginBottom: 7 },
  input: { minHeight: 48, backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 13, paddingHorizontal: 13, color: Brand.ink, fontSize: 14 },
  helper: { color: Brand.muted, fontSize: 11, lineHeight: 16, marginTop: 6 },
  dateChoices: { gap: 8, paddingVertical: 4 },
  dateChoice: { minWidth: 68, alignItems: 'center', backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 12, paddingVertical: 9, paddingHorizontal: 9 },
  dateChoiceSelected: { backgroundColor: Brand.green, borderColor: Brand.green },
  dateChoiceLabel: { color: Brand.ink, fontSize: 11, fontWeight: '800' },
  dateChoiceSubLabel: { color: Brand.muted, fontSize: 9, marginTop: 3 },
  dateChoiceTextSelected: { color: Brand.white },
  error: { color: '#A63E2D', fontSize: 11, marginTop: 5 },
  slotList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: { minWidth: 74, alignItems: 'center', backgroundColor: Brand.white, borderColor: Brand.border, borderWidth: 1, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 12 },
  slotSelected: { backgroundColor: Brand.green, borderColor: Brand.green },
  slotText: { color: Brand.ink, fontWeight: '700', fontSize: 13 },
  slotTextSelected: { color: Brand.white },
  primaryButton: { minHeight: 53, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Brand.terracotta, borderRadius: 15, marginTop: 24 },
  primaryButtonText: { color: Brand.white, fontSize: 14, fontWeight: '800' },
  arrow: { color: Brand.white, fontSize: 20, marginLeft: 9 },
  pressed: { opacity: 0.8 },
});
