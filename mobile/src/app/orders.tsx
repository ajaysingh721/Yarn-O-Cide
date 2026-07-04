import { getOrders, updateOrder } from '@/api/client';
import { Colors, Spacing } from '@/constants/theme';
import { Order, OrderStatus } from '@/types';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';

const ORDER_STATUSES: OrderStatus[] = [
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
];

export default function OrdersScreen() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const scheme = useColorScheme();
    const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

    const load = useCallback(async () => {
        try {
            const data = await getOrders();
            setOrders(data);
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to load orders');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const updateStatus = async (id: string, status: OrderStatus) => {
        setOrders((prev) =>
            prev.map((order) => (order.id === id ? { ...order, status } : order)),
        );
        try {
            await updateOrder(id, { status });
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to update status');
            load();
        }
    };

    const updateTracking = async (id: string, trackingId: string) => {
        setOrders((prev) =>
            prev.map((order) => (order.id === id ? { ...order, trackingId } : order)),
        );
        try {
            await updateOrder(id, { trackingId });
        } catch {
            // silently keep local state
        }
    };

    if (loading) {
        return (
            <View style={[styles.centered, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color="#e11d48" />
            </View>
        );
    }

    return (
        <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.list, { backgroundColor: colors.background }]}
            ListEmptyComponent={
                <View style={styles.empty}>
                    <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                        No orders found
                    </Text>
                </View>
            }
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
                <View style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.backgroundSelected }]}>
                    <Text style={[styles.id, { color: colors.text }]}>Order #{item.id.slice(-8)}</Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>
                        {item.shippingAddress.fullName}
                    </Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>
                        Rs {item.totalAmount.toLocaleString('en-IN')} · {item.paymentMethod}
                    </Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>
                        {item.items.length} item{item.items.length !== 1 ? 's' : ''}
                    </Text>

                    <View style={styles.statusRow}>
                        {ORDER_STATUSES.map((status) => (
                            <TouchableOpacity
                                key={status}
                                style={[
                                    styles.statusChip,
                                    { borderColor: colors.backgroundSelected },
                                    item.status === status && styles.statusChipActive,
                                ]}
                                onPress={() => updateStatus(item.id, status)}
                            >
                                <Text
                                    style={[
                                        styles.statusText,
                                        { color: colors.textSecondary },
                                        item.status === status && styles.statusTextActive,
                                    ]}
                                >
                                    {status}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TextInput
                        style={[styles.input, { backgroundColor: colors.background, borderColor: colors.backgroundSelected, color: colors.text }]}
                        placeholder="Tracking ID"
                        placeholderTextColor={colors.textSecondary}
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
        alignItems: 'center',
        justifyContent: 'center',
    },
    list: {
        padding: Spacing.three,
        flexGrow: 1,
    },
    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: Spacing.six,
    },
    emptyText: {
        fontSize: 15,
    },
    card: {
        borderRadius: 14,
        borderWidth: 1,
        padding: Spacing.three,
        marginBottom: Spacing.two,
    },
    id: {
        fontSize: 15,
        fontWeight: '700',
        marginBottom: Spacing.one,
    },
    meta: {
        fontSize: 13,
        marginBottom: 2,
    },
    statusRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginVertical: Spacing.two,
    },
    statusChip: {
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    statusChipActive: {
        backgroundColor: '#e11d48',
        borderColor: '#e11d48',
    },
    statusText: {
        fontSize: 11,
        fontWeight: '600',
    },
    statusTextActive: {
        color: '#fff',
    },
    input: {
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
        marginTop: Spacing.one,
        fontSize: 13,
    },
});
