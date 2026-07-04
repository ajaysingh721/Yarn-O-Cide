import { getSubscribers } from '@/api/client';
import { Colors, Spacing } from '@/constants/theme';
import { NewsletterSubscriber } from '@/types';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';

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

export default function SubscribersScreen() {
    const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [exporting, setExporting] = useState(false);
    const scheme = useColorScheme();
    const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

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
            <View style={[styles.centered, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color="#e11d48" />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <TouchableOpacity
                style={[styles.exportButton, { backgroundColor: colors.text }]}
                onPress={exportCsv}
                disabled={exporting}
            >
                <Text style={styles.exportButtonText}>
                    {exporting ? 'Exporting...' : 'Export CSV'}
                </Text>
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
                    <View style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.backgroundSelected }]}>
                        <Text style={[styles.name, { color: colors.text }]}>{item.name || 'Unnamed subscriber'}</Text>
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>{item.email}</Text>
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>Code: {item.referralCode}</Text>
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>Referred by: {item.referredBy || '-'}</Text>
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>
                            Discount used: {item.discountUsed ? 'Yes' : 'No'}
                        </Text>
                        <Text style={[styles.meta, { color: colors.textSecondary }]}>Joined: {formatDate(item.createdAt)}</Text>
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
        padding: Spacing.three,
    },
    centered: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    exportButton: {
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
        marginBottom: Spacing.two,
    },
    exportButtonText: {
        color: '#fff',
        fontWeight: '700',
    },
    listContent: {
        paddingBottom: Spacing.three,
    },
    card: {
        borderWidth: 1,
        borderRadius: 14,
        padding: Spacing.three,
        marginBottom: Spacing.two,
    },
    name: {
        fontWeight: '800',
        fontSize: 15,
        marginBottom: Spacing.one,
    },
    meta: {
        fontSize: 13,
    },
});
