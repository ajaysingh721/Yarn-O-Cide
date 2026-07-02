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
import { getOrders, updateOrder } from '../api/client';
import { Order, OrderStatus } from '../types';

const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
];

export function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
    await updateOrder(id, { status });
  };

  const updateTracking = async (id: string, trackingId: string) => {
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, trackingId } : order)));
    await updateOrder(id, { trackingId });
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
          <Text style={styles.id}>Order #{item.id}</Text>
          <Text style={styles.meta}>Customer: {item.shippingAddress.fullName}</Text>
          <Text style={styles.meta}>Total: Rs {item.totalAmount.toLocaleString('en-IN')}</Text>
          <Text style={styles.meta}>Current status: {item.status}</Text>

          <View style={styles.statusRow}>
            {ORDER_STATUSES.map((status) => (
              <TouchableOpacity
                key={status}
                style={[styles.statusChip, item.status === status && styles.statusChipActive]}
                onPress={() => updateStatus(item.id, status)}
              >
                <Text style={[styles.statusText, item.status === status && styles.statusTextActive]}>{status}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Tracking ID"
            value={item.trackingId || ''}
            onChangeText={(value) => updateTracking(item.id, value)}
          />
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
  id: {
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
    backgroundColor: '#101828',
    borderColor: '#101828',
  },
  statusText: {
    color: '#344054',
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextActive: {
    color: '#fff',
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
