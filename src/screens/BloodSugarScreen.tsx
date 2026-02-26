import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useCallback, useEffect, useState } from 'react';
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
import { initialBloodSugarRecords } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import type { AsyncStatus, BloodSugarRecord, FastingStatus, MealType } from '../types';
import { mockRequest } from '../utils/mockApi';

type BloodSugarForm = {
  meal: MealType;
  fastingStatus: FastingStatus;
  value: string;
  insulinDose: string;
};

const initialForm: BloodSugarForm = {
  meal: 'Sabah',
  fastingStatus: 'Aclik',
  value: '',
  insulinDose: '',
};

export function BloodSugarScreen() {
  const [records, setRecords] = useState<BloodSugarRecord[]>(initialBloodSugarRecords);
  const [status, setStatus] = useState<AsyncStatus>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<BloodSugarForm>(initialForm);

  const loadStatus = useCallback(async (forceError = false) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      await mockRequest(true, { shouldFail: forceError });
      setStatus('ready');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Beklenmeyen bir hata olustu.');
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleSave = () => {
    const numericValue = Number(form.value.replace(',', '.'));

    if (Number.isNaN(numericValue) || numericValue <= 0) {
      Alert.alert('Hata', 'Lutfen gecerli bir kan sekeri degeri giriniz.');
      return;
    }

    const now = new Date();
    const newRecord: BloodSugarRecord = {
      id: `sugar-${Date.now()}`,
      date: now.toLocaleDateString('tr-TR'),
      time: now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      meal: form.meal,
      fastingStatus: form.fastingStatus,
      value: numericValue,
      insulinDose: form.insulinDose.trim() || '-',
    };

    setRecords((prev) => [newRecord, ...prev]);
    setForm(initialForm);
    setShowForm(false);

    if (numericValue < 70) {
      Alert.alert(
        'UYARI',
        'Lutfen 4-5 kesme seker veya 150-200 ml meyve suyu alin. 15 dakika sonra olcumu tekrarlayin.',
      );
    }
  };

  const deleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== id));
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.actionRow}>
        <Pressable onPress={() => setShowForm((prev) => !prev)} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>{showForm ? 'Vazgec' : 'Ekle'}</Text>
        </Pressable>
        <Pressable onPress={() => void loadStatus(true)} style={styles.ghostButton}>
          <Text style={styles.ghostButtonText}>Hata Testi</Text>
        </Pressable>
        <Pressable onPress={() => setRecords([])} style={styles.ghostButton}>
          <Text style={styles.ghostButtonText}>Temizle</Text>
        </Pressable>
      </View>

      {showForm ? (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Yeni Olcum</Text>

          <Text style={styles.label}>Ogun</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={form.meal}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, meal: value as MealType }))
              }
            >
              <Picker.Item label="Sabah" value="Sabah" />
              <Picker.Item label="Ogle" value="Ogle" />
              <Picker.Item label="Aksam" value="Aksam" />
              <Picker.Item label="Ara Ogun" value="Ara Ogun" />
            </Picker>
          </View>

          <Text style={styles.label}>Durum</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={form.fastingStatus}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, fastingStatus: value as FastingStatus }))
              }
            >
              <Picker.Item label="Aclik" value="Aclik" />
              <Picker.Item label="Tokluk" value="Tokluk" />
            </Picker>
          </View>

          <Text style={styles.label}>Kan Sekeri Degeri</Text>
          <TextInput
            value={form.value}
            onChangeText={(value) => setForm((prev) => ({ ...prev, value }))}
            placeholder="Orn: 95"
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={styles.label}>Insulin Dozu</Text>
          <TextInput
            value={form.insulinDose}
            onChangeText={(insulinDose) => setForm((prev) => ({ ...prev, insulinDose }))}
            placeholder="Opsiyonel"
            style={styles.input}
          />

          <Pressable onPress={handleSave} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Listeye Kaydet</Text>
          </Pressable>
        </View>
      ) : null}

      <AsyncState
        status={status}
        errorMessage={errorMessage}
        isEmpty={records.length === 0}
        emptyMessage="Henuz kan sekeri kaydi yok."
        onRetry={() => void loadStatus()}
      >
        <View style={styles.listWrap}>
          {records.map((record) => (
            <View key={record.id} style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <Text style={styles.recordDate}>
                  {record.date} - {record.time}
                </Text>
                <Pressable onPress={() => deleteRecord(record.id)}>
                  <MaterialIcons name="delete" size={24} color={colors.danger} />
                </Pressable>
              </View>
              <Text style={styles.recordText}>Ogun: {record.meal}</Text>
              <Text style={styles.recordText}>Durum: {record.fastingStatus}</Text>
              <Text style={styles.recordText}>Kan Sekeri Degeri: {record.value}</Text>
              <Text style={styles.recordText}>Insulin Dozu: {record.insulinDose}</Text>
            </View>
          ))}
        </View>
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
  primaryButton: {
    flex: 1,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 15,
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
  input: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    color: colors.text,
  },
  submitButton: {
    marginTop: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  submitButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
  listWrap: {
    gap: spacing.sm,
  },
  recordCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  recordDate: {
    color: colors.text,
    fontWeight: '700',
  },
  recordText: {
    color: colors.text,
    lineHeight: 20,
  },
});
