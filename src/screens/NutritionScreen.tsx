import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AsyncState } from '../components/AsyncState';
import { foodCatalog, pregnancyWeeks } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import type { AsyncStatus, FoodItem, MealType, NutritionEntry } from '../types';
import { mockRequest } from '../utils/mockApi';

const mealOptions: MealType[] = ['Sabah', 'Ogle', 'Aksam', 'Ara Ogun'];

export function NutritionScreen() {
  const [status, setStatus] = useState<AsyncStatus>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [foods, setFoods] = useState<FoodItem[]>([]);

  const [selectedWeek, setSelectedWeek] = useState<string>(pregnancyWeeks[0]);
  const [selectedMeal, setSelectedMeal] = useState<MealType>('Sabah');
  const [selectedFoodId, setSelectedFoodId] = useState<string>('');
  const [amount, setAmount] = useState('1');
  const [entries, setEntries] = useState<NutritionEntry[]>([]);

  const loadFoods = useCallback(async (forceError = false) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await mockRequest(foodCatalog, { shouldFail: forceError });
      setFoods(response);
      setSelectedFoodId((current) => current || response[0]?.id || '');
      setStatus('ready');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Beklenmeyen bir hata olustu.');
    }
  }, []);

  useEffect(() => {
    void loadFoods();
  }, [loadFoods]);

  const selectedFood = useMemo(
    () => foods.find((food) => food.id === selectedFoodId),
    [foods, selectedFoodId],
  );

  const totalCalories = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.totalCalories, 0),
    [entries],
  );

  const addEntry = () => {
    if (!selectedFood) {
      Alert.alert('Hata', 'Lutfen once bir besin seciniz.');
      return;
    }

    const parsedAmount = Number(amount.replace(',', '.'));
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Hata', 'Lutfen gecerli bir miktar giriniz.');
      return;
    }

    const now = new Date();
    const total = Math.round(selectedFood.caloriesPerUnit * parsedAmount);

    const newEntry: NutritionEntry = {
      id: `food-entry-${Date.now()}`,
      week: selectedWeek,
      meal: selectedMeal,
      foodName: selectedFood.name,
      amount: parsedAmount,
      totalCalories: total,
      createdAt: `${now.toLocaleDateString('tr-TR')} ${now.toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
      })}`,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setAmount('1');
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.actionRow}>
        <Pressable onPress={() => void loadFoods(true)} style={styles.ghostButton}>
          <Text style={styles.ghostButtonText}>Hata Testi</Text>
        </Pressable>
        <Pressable onPress={() => setEntries([])} style={styles.ghostButton}>
          <Text style={styles.ghostButtonText}>Listeyi Temizle</Text>
        </Pressable>
      </View>

      <AsyncState
        status={status}
        errorMessage={errorMessage}
        isEmpty={foods.length === 0}
        emptyMessage="Besin listesi bulunamadi."
        onRetry={() => void loadFoods()}
      >
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Gebelik Haftasi Seciniz</Text>
          <View style={styles.pickerWrap}>
            <Picker selectedValue={selectedWeek} onValueChange={(week) => setSelectedWeek(week)}>
              {pregnancyWeeks.map((week) => (
                <Picker.Item key={week} label={week} value={week} />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>Ogun Seciniz</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={selectedMeal}
              onValueChange={(meal) => setSelectedMeal(meal as MealType)}
            >
              {mealOptions.map((meal) => (
                <Picker.Item key={meal} label={meal} value={meal} />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>Besin Seciniz</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={selectedFoodId}
              onValueChange={(foodId) => setSelectedFoodId(foodId)}
            >
              {foods.map((food) => (
                <Picker.Item key={food.id} label={food.name} value={food.id} />
              ))}
            </Picker>
          </View>

          {selectedFood ? (
            <View style={styles.foodInfoCard}>
              <Text style={styles.foodInfoTitle}>Besin Adi: {selectedFood.name}</Text>
              <Text style={styles.foodInfoText}>
                Kalorisi: {selectedFood.caloriesPerUnit} cal / {selectedFood.unit}
              </Text>
              <Text style={styles.foodInfoText}>Olcum Birimi: {selectedFood.unit}</Text>
              <Text style={styles.foodInfoText}>Aciklama: {selectedFood.note}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Besin Miktarini Giriniz</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="Orn: 1"
            keyboardType="numeric"
          />

          <Pressable onPress={addEntry} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Listeye Kaydet</Text>
          </Pressable>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalTitle}>Besinlerden Alinan Toplam Kalori: {totalCalories} cal</Text>
        </View>

        {entries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Henuz besin kaydi yok</Text>
            <Text style={styles.emptySubtitle}>
              Formdan besin ekleyerek gunluk kalorini takip etmeye basla.
            </Text>
          </View>
        ) : (
          <View style={styles.listWrap}>
            {entries.map((entry) => (
              <View key={entry.id} style={styles.entryCard}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{entry.foodName}</Text>
                  <Pressable onPress={() => deleteEntry(entry.id)}>
                    <MaterialIcons name="delete" size={22} color={colors.danger} />
                  </Pressable>
                </View>
                <Text style={styles.entryText}>Hafta: {entry.week}</Text>
                <Text style={styles.entryText}>Ogun: {entry.meal}</Text>
                <Text style={styles.entryText}>Miktar: {entry.amount}</Text>
                <Text style={styles.entryText}>Toplam Kalori: {entry.totalCalories} cal</Text>
                <Text style={styles.entryText}>Kayit Tarihi: {entry.createdAt}</Text>
              </View>
            ))}
          </View>
        )}
      </AsyncState>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  ghostButton: {
    flex: 1,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.white,
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  ghostButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  formCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  label: {
    color: colors.text,
    fontWeight: '600',
  },
  pickerWrap: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSoft,
  },
  foodInfoCard: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#f5f8ff',
    padding: spacing.sm,
    gap: 4,
  },
  foodInfoTitle: {
    color: colors.text,
    fontWeight: '700',
  },
  foodInfoText: {
    color: colors.text,
    lineHeight: 20,
  },
  input: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    color: colors.text,
  },
  primaryButton: {
    marginTop: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
  totalCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  totalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  emptyCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  emptySubtitle: {
    color: colors.textMuted,
    lineHeight: 20,
  },
  listWrap: {
    gap: spacing.sm,
  },
  entryCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  entryTitle: {
    fontWeight: '700',
    color: colors.text,
  },
  entryText: {
    color: colors.text,
    lineHeight: 20,
  },
});
