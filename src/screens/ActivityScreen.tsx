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
import { initialActivities } from '../data/mockData';
import { colors, radius, spacing } from '../theme';
import type { ActivityRecord, AsyncStatus } from '../types';
import { mockRequest } from '../utils/mockApi';

type ActivityForm = {
  type: string;
  duration: string;
  status: ActivityRecord['status'];
};

const initialForm: ActivityForm = {
  type: 'Yuruyus',
  duration: '',
  status: 'Yapildi',
};

export function ActivityScreen() {
  const [activities, setActivities] = useState<ActivityRecord[]>(initialActivities);
  const [status, setStatus] = useState<AsyncStatus>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ActivityForm>(initialForm);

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
    const durationMin = Number(form.duration.replace(',', '.'));

    if (Number.isNaN(durationMin) || durationMin <= 0) {
      Alert.alert('Hata', 'Lutfen gecerli bir sure giriniz.');
      return;
    }

    const now = new Date();
    const newActivity: ActivityRecord = {
      id: `act-${Date.now()}`,
      type: form.type,
      durationMin,
      status: form.status,
      dateTime: `${now.toLocaleDateString('tr-TR')} ${now.toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
      })}`,
    };

    setActivities((prev) => [newActivity, ...prev]);
    setForm(initialForm);
    setShowForm(false);
  };

  const deleteActivity = (id: string) => {
    setActivities((prev) => prev.filter((activity) => activity.id !== id));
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
        <Pressable onPress={() => setActivities([])} style={styles.ghostButton}>
          <Text style={styles.ghostButtonText}>Temizle</Text>
        </Pressable>
      </View>

      {showForm ? (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Aktivite Ekle</Text>

          <Text style={styles.label}>Aktivite Turu</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={form.type}
              onValueChange={(type) => setForm((prev) => ({ ...prev, type }))}
            >
              <Picker.Item label="Yuruyus" value="Yuruyus" />
              <Picker.Item label="Yoga" value="Yoga" />
              <Picker.Item label="Pilates" value="Pilates" />
              <Picker.Item label="Nefes Egzersizi" value="Nefes Egzersizi" />
            </Picker>
          </View>

          <Text style={styles.label}>Aktivite Suresi (dk)</Text>
          <TextInput
            value={form.duration}
            onChangeText={(duration) => setForm((prev) => ({ ...prev, duration }))}
            placeholder="Orn: 30"
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={styles.label}>Durum</Text>
          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={form.status}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, status: value as ActivityRecord['status'] }))
              }
            >
              <Picker.Item label="Yapildi" value="Yapildi" />
              <Picker.Item label="Planlandi" value="Planlandi" />
            </Picker>
          </View>

          <Pressable onPress={handleSave} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Listeye Kaydet</Text>
          </Pressable>
        </View>
      ) : null}

      <AsyncState
        status={status}
        errorMessage={errorMessage}
        isEmpty={activities.length === 0}
        emptyMessage="Henuz aktivite kaydi yok."
        onRetry={() => void loadStatus()}
      >
        <View style={styles.listWrap}>
          {activities.map((activity, index) => (
            <View key={activity.id} style={styles.activityCard}>
              <Text style={styles.cardTitle}>{index + 1}. Gun Aktivitesi</Text>
              <Text style={styles.cardText}>Aktivite Turu: {activity.type}</Text>
              <Text style={styles.cardText}>Aktivite Suresi: {activity.durationMin} dk</Text>
              <Text style={styles.cardText}>Aktivite Durumu: {activity.status}</Text>
              <Text style={styles.cardText}>Aktivite Tarih-Saat: {activity.dateTime}</Text>
              <Pressable
                onPress={() => deleteActivity(activity.id)}
                style={styles.deleteButton}
              >
                <MaterialIcons name="delete" size={22} color={colors.danger} />
              </Pressable>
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
  activityCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: '#49a942',
    padding: spacing.md,
    gap: spacing.xs,
    position: 'relative',
  },
  cardTitle: {
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  cardText: {
    color: colors.text,
    lineHeight: 20,
  },
  deleteButton: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
  },
});
