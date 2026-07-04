import { getAdminStats } from '@/api/client';
import { SectionCard } from '@/components/SectionCard';
import { Colors, Spacing } from '@/constants/theme';
import { AdminStats } from '@/types';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';

function inr(value: number) {
  return `Rs ${value.toLocaleString('en-IN')}`;
}

export default function DashboardScreen() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const load = useCallback(async () => {
    try {
      setError('');
      const response = await getAdminStats();
      setStats(response);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color="#e11d48" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            load();
          }}
        />
      }
    >
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <SectionCard title="Key Metrics">
        <MetricRow label="Total Revenue" value={stats ? inr(stats.totalRevenue) : '-'} />
        <MetricRow label="Total Orders" value={stats ? String(stats.totalOrders) : '-'} />
        <MetricRow label="Average Order Value" value={stats ? inr(stats.averageOrderValue) : '-'} />
        <MetricRow label="Subscribers" value={stats ? String(stats.totalSubscribers) : '-'} />
        <MetricRow label="Custom Requests" value={stats ? String(stats.customOrderRequests) : '-'} />
      </SectionCard>

      <SectionCard title="Orders by Status">
        {(stats?.ordersByStatus || []).map((entry) => (
          <MetricRow key={entry.status} label={entry.status} value={String(entry.count)} />
        ))}
      </SectionCard>

      <SectionCard title="Top Products">
        {(stats?.topProducts || []).map((entry) => (
          <MetricRow
            key={entry.name}
            label={entry.name}
            value={`${entry.sales} sold | ${inr(entry.revenue)}`}
          />
        ))}
      </SectionCard>
    </ScrollView>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];
  return (
    <View style={[styles.row, { borderBottomColor: colors.backgroundSelected }]}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.three,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    color: '#b42318',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  label: {
    fontSize: 14,
    flex: 1,
  },
  value: {
    fontWeight: '700',
    marginLeft: 10,
  },
});
