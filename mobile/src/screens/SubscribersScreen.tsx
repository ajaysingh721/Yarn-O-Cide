import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { getSubscribers } from '../api/client';
import { NewsletterSubscriber } from '../types';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-IN');
}

function toCsv(subscribers: NewsletterSubscriber[]) {
  const lines = [
    ['Name', 'Email', 'Referral Code', 'Referred By', 'Discount Used', 'Joined Date'].join(','),
  ];

  subscribers.forEach((item) => {
    lines.push(
      [
        item.name || '',
        item.email,
        item.referralCode,
        item.referredBy || '',
        item.discountUsed ? 'Yes' : 'No',
        formatDate(item.createdAt),
      ]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(','),
    );
  });

  return lines.join('\n');
}

export function SubscribersScreen() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [exporting, setExporting] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getSubscribers();
      setSubscribers(data);
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to load subscribers');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const exportCsv = async () => {
    try {
      setExporting(true);
      const csv = toCsv(subscribers);
      const outputPath = `${FileSystem.cacheDirectory}subscribers-${Date.now()}.csv`;
      await FileSystem.writeAsStringAsync(outputPath, csv, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(outputPath, {
          mimeType: 'text/csv',
          dialogTitle: 'Export Subscribers CSV',
          UTI: 'public.comma-separated-values-text',
        });
      } else {
        Alert.alert('Exported', `CSV saved to: ${outputPath}`);
      }
    } catch (err: any) {
      Alert.alert('Export failed', err.message || 'Could not export subscribers');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e11d48" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.exportButton} onPress={exportCsv} disabled={exporting}>
        <Text style={styles.exportButtonText}>{exporting ? 'Exporting...' : 'Export CSV'}</Text>
      </TouchableOpacity>

      <FlatList
        data={subscribers}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              load();
            }}
          />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name || 'Unnamed subscriber'}</Text>
            <Text style={styles.meta}>{item.email}</Text>
            <Text style={styles.meta}>Code: {item.referralCode}</Text>
            <Text style={styles.meta}>Referred by: {item.referredBy || '-'}</Text>
            <Text style={styles.meta}>Discount used: {item.discountUsed ? 'Yes' : 'No'}</Text>
            <Text style={styles.meta}>Joined: {formatDate(item.createdAt)}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 14,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  exportButton: {
    backgroundColor: '#101828',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  exportButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eaecf0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  name: {
    color: '#101828',
    fontWeight: '800',
    fontSize: 15,
    marginBottom: 4,
  },
  meta: {
    color: '#475467',
    fontSize: 13,
  },
});
