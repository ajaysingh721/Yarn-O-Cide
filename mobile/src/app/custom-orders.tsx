import { getCustomOrders, updateCustomOrder } from '@/api/client';
import { Colors, Spacing } from '@/constants/theme';
import { CustomOrder, CustomOrderStatus } from '@/types';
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

const CUSTOM_STATUSES: CustomOrderStatus[] = [
    'submitted',
    'quoted',
    'approved',
    'in-progress',
    'completed',
    'shipped',
];

export default function CustomOrdersScreen() {
    const [orders, setOrders] = useState<CustomOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const scheme = useColorScheme();
    const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

    const load = useCallback(async () => {
        try {
            const data = await getCustomOrders();
            setOrders(data);
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to load custom orders');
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
        payload: Partial<{
            status: CustomOrderStatus;
            quotedPrice: number;
            estimatedDays: number;
        }>,
    ) => {
        setOrders((prev) =>
            prev.map((order) => (order.id === id ? { ...order, ...payload } : order)),
        );
        try {
            await updateCustomOrder(id, payload);
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to update order');
            load();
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
                        No custom orders found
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
                    <Text style={[styles.title, { color: colors.text }]}>{item.itemType}</Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>
                        {item.customerName}
                    </Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>
                        {item.customerEmail}
                    </Text>
                    <Text style={[styles.meta, { color: colors.textSecondary }]}>Yarn: {item.yarnType}</Text>
                    {item.colors?.length > 0 && (
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>Colors: {item.colors.join(', ')}</Text>
                    )}
                    {item.quotedPrice != null && (
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>
                            Quoted: Rs {item.quotedPrice.toLocaleString('en-IN')}
                        </Text>
                    )}

                    <View style={styles.statusRow}>
                        {CUSTOM_STATUSES.map((status) => (
                            <TouchableOpacity
                                key={status}
                                style={[
                                    styles.statusChip,
                                    { borderColor: colors.backgroundSelected },
                                    item.status === status && styles.statusChipActive,
                                ]}
                                onPress={() => save(item.id, { status })}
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

                    <View style={styles.inlineInputs}>
                        <TextInput
                            style={[styles.input, styles.inlineInput, { backgroundColor: colors.background, borderColor: colors.backgroundSelected, color: colors.text }]}
                            placeholder="Quoted Price"
                            placeholderTextColor={colors.textSecondary}
                            keyboardType="numeric"
                            value={item.quotedPrice != null ? String(item.quotedPrice) : ''}
                            onChangeText={(value) =>
                                save(item.id, { quotedPrice: value ? Number(value) : 0 })
                            }
                        />
                        <TextInput
                            style={[styles.input, styles.inlineInput, { backgroundColor: colors.background, borderColor: colors.backgroundSelected, color: colors.text }]}
                            placeholder="Est. Days"
                            placeholderTextColor={colors.textSecondary}
                            keyboardType="numeric"
                            value={item.estimatedDays != null ? String(item.estimatedDays) : ''}
                            onChangeText={(value) =>
                                save(item.id, { estimatedDays: value ? Number(value) : 0 })
                            }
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
    title: {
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
    inlineInputs: {
        flexDirection: 'row',
        gap: Spacing.two,
    },
    inlineInput: {
        flex: 1,
    },
    input: {
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
        fontSize: 13,
    },
});
