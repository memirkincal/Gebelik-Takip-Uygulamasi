import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import type { AsyncStatus } from '../types';

type AsyncStateProps = {
  status: AsyncStatus;
  errorMessage?: string;
  isEmpty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
  children: ReactNode;
};

export function AsyncState({
  status,
  errorMessage,
  isEmpty = false,
  emptyMessage = 'Henuz kayit yok.',
  onRetry,
  children,
}: AsyncStateProps) {
  if (status === 'loading') {
    return (
      <View style={styles.stateCard}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.stateTitle}>Veriler yukleniyor...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.stateCard}>
        <Text style={styles.errorTitle}>Baglanti sorunu</Text>
        <Text style={styles.stateDescription}>
          {errorMessage ?? 'Bir hata olustu. Tekrar deneyin.'}
        </Text>
        {onRetry ? (
          <Pressable onPress={onRetry} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Tekrar Dene</Text>
          </Pressable>
        ) : null}
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View style={styles.stateCard}>
        <Text style={styles.stateTitle}>Liste Bos</Text>
        <Text style={styles.stateDescription}>{emptyMessage}</Text>
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  stateCard: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  stateDescription: {
    textAlign: 'center',
    color: colors.textMuted,
    lineHeight: 20,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.danger,
  },
  retryButton: {
    marginTop: spacing.xs,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  retryButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
});
