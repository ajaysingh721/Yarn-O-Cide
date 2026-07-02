import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { getCustomOrders, updateCustomOrder } from '../api/client';
import { CustomOrder, CustomOrderStatus } from '../types';

const CUSTOM_STATUSES: CustomOrderStatus[] = [
  'submitted',
  'quoted',
  'approved',
  'in-progress',
  'completed',
  'shipped',
];

export function CustomOrdersScreen() {
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getCustomOrders();
      setOrders(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (
    id: string,
    payload: Partial<{ status: CustomOrderStatus; quotedPrice: number; estimatedDays: number }>,
  ) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, ...payload } : order)),
    );
    await updateCustomOrder(id, payload);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e11d48" />
      </View>
    );
  }

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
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
          <Text style={styles.title}>{item.itemType}</Text>
          <Text style={styles.meta}>{item.customerName} | {item.customerEmail}</Text>
          <Text style={styles.meta}>Yarn: {item.yarnType}</Text>
          <Text style={styles.meta}>Colors: {item.colors.join(', ')}</Text>

          <View style={styles.statusRow}>
            {CUSTOM_STATUSES.map((status) => (
              <TouchableOpacity
                key={status}
                style={[styles.statusChip, item.status === status && styles.statusChipActive]}
                onPress={() => save(item.id, { status })}
              >
                <Text style={[styles.statusText, item.status === status && styles.statusTextActive]}>{status}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inlineInputs}>
            <TextInput
              style={[styles.input, styles.inlineInput]}
              placeholder="Quoted Price"
              keyboardType="numeric"
              value={item.quotedPrice != null ? String(item.quotedPrice) : ''}
              onChangeText={(value) => save(item.id, { quotedPrice: value ? Number(value) : 0 })}
            />
            <TextInput
              style={[styles.input, styles.inlineInput]}
              placeholder="Est. Days"
              keyboardType="numeric"
              value={item.estimatedDays != null ? String(item.estimatedDays) : ''}
              onChangeText={(value) => save(item.id, { estimatedDays: value ? Number(value) : 0 })}
            />
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 14,
    backgroundColor: '#f8fafc',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eaecf0',
    padding: 12,
    marginBottom: 12,
  },
  title: {
    color: '#101828',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  meta: {
    color: '#475467',
    fontSize: 13,
    marginBottom: 2,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 10,
  },
  statusChip: {
    borderWidth: 1,
    borderColor: '#d0d5dd',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#fff',
  },
  statusChipActive: {
    backgroundColor: '#344054',
    borderColor: '#344054',
  },
  statusText: {
    color: '#344054',
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextActive: {
    color: '#fff',
  },
  inlineInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  inlineInput: {
    flex: 1,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d0d5dd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
});
