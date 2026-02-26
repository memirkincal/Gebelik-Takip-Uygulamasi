import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { FeatureCard } from '../components/FeatureCard';
import { colors, radius, spacing } from '../theme';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.welcomeCard}>
        <View style={styles.welcomeEmojiWrap}>
          <Text style={styles.welcomeEmoji}>🙂</Text>
        </View>
        <View style={styles.welcomeTextWrap}>
          <Text style={styles.welcomeTitle}>Uygulamaya Hosgeldiniz</Text>
          <Text style={styles.welcomeSubtitle}>
            Formlar, hedefler ve takibin tumu tek yerde.
          </Text>
        </View>
      </View>

      <View style={styles.grid}>
        <FeatureCard
          title="Formlar"
          subtitle="Kan sekeri, aktivite, beslenme"
          icon={<MaterialCommunityIcons name="clipboard-text-outline" size={52} color="#6a6a6a" />}
          onPress={() => navigation.navigate('Forms')}
        />
        <FeatureCard
          title="Egitimler"
          subtitle="Kisa bilgi kartlari"
          icon={<MaterialCommunityIcons name="book-open-page-variant" size={52} color="#6a6a6a" />}
          onPress={() =>
            navigation.navigate('Placeholder', {
              title: 'Egitimler',
              subtitle: 'Egitim modulu challenge surumunde temel akista tutuldu.',
            })
          }
        />
        <FeatureCard
          title="Gunluk Hedefler"
          subtitle="Kan sekeri, su ve egzersiz oneri metni"
          icon={<MaterialCommunityIcons name="food-apple-outline" size={52} color="#6a6a6a" />}
          onPress={() => navigation.navigate('DailyGoals')}
          wide
        />
        <FeatureCard
          title="SSS"
          subtitle="Sik sorulanlar"
          icon={<Ionicons name="help-circle-outline" size={52} color="#6a6a6a" />}
          onPress={() =>
            navigation.navigate('Placeholder', {
              title: 'SSS',
              subtitle: 'Bu alani soru-cevap kartlariyla genisletebilirsin.',
            })
          }
        />
        <FeatureCard
          title="Bildirimler"
          subtitle="Hatirlatmalar"
          icon={<Ionicons name="notifications-outline" size={52} color="#6a6a6a" />}
          onPress={() =>
            navigation.navigate('Placeholder', {
              title: 'Bildirimler',
              subtitle: 'Bildirim akisi icin lokal veya push planlanabilir.',
            })
          }
        />
        <FeatureCard
          title="Anket"
          subtitle="Hizli geri bildirim"
          icon={<MaterialCommunityIcons name="clipboard-check-outline" size={52} color="#6a6a6a" />}
          onPress={() =>
            navigation.navigate('Placeholder', {
              title: 'Anket',
              subtitle: 'Anket ekrani sonraki sprintte forma donusturulebilir.',
            })
          }
        />
        <FeatureCard
          title="Whatsapp Acil"
          subtitle="Iletisim kisayolu"
          icon={<Ionicons name="logo-whatsapp" size={52} color="#6a6a6a" />}
          onPress={() =>
            navigation.navigate('Placeholder', {
              title: 'Whatsapp Acil',
              subtitle: 'Buradan acil iletisim numarasina yonlendirme eklenebilir.',
            })
          }
        />
      </View>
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
  welcomeCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  welcomeEmojiWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeEmoji: {
    fontSize: 36,
  },
  welcomeTextWrap: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  welcomeSubtitle: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
});
