import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { FeatureCard } from '../components/FeatureCard';
import type { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Forms'>;

export function FormsScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Takip Formlari</Text>
        <Text style={styles.infoSubtitle}>
          En az 3 ekranli veri akisina uygun olarak form ekranlarini ayri tuttuk.
        </Text>
      </View>

      <View style={styles.grid}>
        <FeatureCard
          title="Kan Sekeri Izlem"
          subtitle="Olcum ekle, sil, uyari yakala"
          icon={<MaterialCommunityIcons name="blood-bag" size={50} color="#6a6a6a" />}
          onPress={() => navigation.navigate('BloodSugar')}
        />
        <FeatureCard
          title="Fiziksel Aktivite"
          subtitle="Aktivite kaydi olustur"
          icon={<MaterialCommunityIcons name="yoga" size={50} color="#6a6a6a" />}
          onPress={() => navigation.navigate('Activities')}
        />
        <FeatureCard
          title="Beslenme Degerlendirme"
          subtitle="Besin sec, kalori hesapla"
          icon={<MaterialCommunityIcons name="food-variant" size={50} color="#6a6a6a" />}
          onPress={() => navigation.navigate('Nutrition')}
          wide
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
  infoCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  infoSubtitle: {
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
