import { createProduct, deleteProduct, getProducts, updateProduct, uploadProductImage } from '@/api/client';
import { Colors, Spacing } from '@/constants/theme';
import { Product, ProductCategory } from '@/types';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    Modal,
    Pressable,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    useColorScheme,
    View,
} from 'react-native';

type ProductDraft = {
    id?: string;
    name: string;
    slug: string;
    description: string;
    longDescription: string;
    category: ProductCategory;
    price: string;
    stockCount: string;
    yarnType: string;
    inStock: boolean;
    image: string;
};

const DEFAULT_DRAFT: ProductDraft = {
    name: '',
    slug: '',
    description: '',
    longDescription: '',
    category: 'flowers',
    price: '',
    stockCount: '',
    yarnType: '',
    inStock: true,
    image: '',
};

const CATEGORIES: ProductCategory[] = [
    'bouquet',
    'flowers',
    'keychains',
    'corporate-gifting',
    'mini-purses',
    'amigurumi-toys',
    'premium-jewelry',
];

export default function InventoryScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [draft, setDraft] = useState<ProductDraft>(DEFAULT_DRAFT);
    const [formOpen, setFormOpen] = useState(false);
    const scheme = useColorScheme();
    const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

    const load = useCallback(async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Failed to load inventory');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const filtered = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return products;
        return products.filter(
            (item) =>
                item.name.toLowerCase().includes(term) ||
                item.category.toLowerCase().includes(term),
        );
    }, [products, search]);

    const startCreate = () => {
        setDraft(DEFAULT_DRAFT);
        setFormOpen(true);
    };

    const startEdit = (product: Product) => {
        setDraft({
            id: product.id,
            name: product.name,
            slug: product.slug,
            description: product.description,
            longDescription: product.longDescription,
            category: product.category,
            price: String(product.price),
            stockCount: String(product.stockCount),
            yarnType: product.yarnType,
            inStock: product.inStock,
            image: product.images[0] || '',
        });
        setFormOpen(true);
    };

    const remove = async (product: Product) => {
        Alert.alert('Delete Product', `Delete ${product.name}?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await deleteProduct(product.id);
                        load();
                    } catch (err: any) {
                        Alert.alert('Error', err.message || 'Delete failed');
                    }
                },
            },
        ]);
    };

    const save = async () => {
        if (!draft.name || !draft.description || !draft.price || !draft.yarnType) {
            Alert.alert('Validation', 'Name, description, price and yarn type are required.');
            return;
        }

        setSaving(true);
        try {
            const payload: Partial<Product> = {
                name: draft.name,
                slug: draft.slug || draft.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                description: draft.description,
                longDescription: draft.longDescription || draft.description,
                category: draft.category,
                price: Number(draft.price),
                stockCount: Number(draft.stockCount || '0'),
                yarnType: draft.yarnType,
                inStock: draft.inStock,
                images: draft.image ? [draft.image] : [],
            };

            if (draft.id) {
                await updateProduct(draft.id, payload);
            } else {
                await createProduct(payload);
            }

            setFormOpen(false);
            setDraft(DEFAULT_DRAFT);
            load();
        } catch (err: any) {
            Alert.alert('Error', err.message || 'Save failed');
        } finally {
            setSaving(false);
        }
    };

    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert('Permission required', 'Allow photo access to upload product image.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
        });

        if (result.canceled || !result.assets.length) {
            return;
        }

        try {
            setSaving(true);
            const uploadedUrl = await uploadProductImage(result.assets[0].uri);
            setDraft((prev) => ({ ...prev, image: uploadedUrl }));
        } catch (err: any) {
            Alert.alert('Upload failed', err.message || 'Could not upload image');
        } finally {
            setSaving(false);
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
            <TextInput
                placeholder="Search products"
                placeholderTextColor={colors.textSecondary}
                value={search}
                onChangeText={setSearch}
                style={[styles.search, { backgroundColor: colors.backgroundElement, borderColor: colors.backgroundSelected, color: colors.text }]}
            />

            <FlatList
                data={filtered}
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
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.backgroundSelected }]}>
                        {item.images[0] ? (
                            <Image source={{ uri: item.images[0] }} style={styles.image} />
                        ) : null}
                        <View style={styles.cardContent}>
                            <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
                            <Text style={[styles.meta, { color: colors.textSecondary }]}>{item.category}</Text>
                            <Text style={[styles.meta, { color: colors.textSecondary }]}>Rs {item.price.toLocaleString('en-IN')}</Text>
                            <Text style={[styles.meta, { color: colors.textSecondary }]}>Stock: {item.stockCount}</Text>
                        </View>
                        <View style={styles.actions}>
                            <Pressable style={styles.actionButton} onPress={() => startEdit(item)}>
                                <Text style={styles.actionText}>Edit</Text>
                            </Pressable>
                            <Pressable style={styles.deleteButton} onPress={() => remove(item)}>
                                <Text style={styles.deleteText}>Delete</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />

            <Pressable style={styles.fab} onPress={startCreate}>
                <Text style={styles.fabText}>+ Add Product</Text>
            </Pressable>

            <Modal animationType="slide" visible={formOpen} onRequestClose={() => setFormOpen(false)}>
                <ScrollView contentContainerStyle={[styles.modalContent, { backgroundColor: colors.background }]}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>{draft.id ? 'Edit Product' : 'Create Product'}</Text>

                    <LabeledInput label="Name" value={draft.name} colors={colors} onChangeText={(text) => setDraft((prev) => ({ ...prev, name: text }))} />
                    <LabeledInput label="Slug" value={draft.slug} colors={colors} onChangeText={(text) => setDraft((prev) => ({ ...prev, slug: text }))} />
                    <LabeledInput label="Description" value={draft.description} colors={colors} onChangeText={(text) => setDraft((prev) => ({ ...prev, description: text }))} />
                    <LabeledInput
                        label="Long Description"
                        value={draft.longDescription}
                        colors={colors}
                        onChangeText={(text) => setDraft((prev) => ({ ...prev, longDescription: text }))}
                    />
                    <LabeledInput
                        label="Yarn Type"
                        value={draft.yarnType}
                        colors={colors}
                        onChangeText={(text) => setDraft((prev) => ({ ...prev, yarnType: text }))}
                    />
                    <LabeledInput
                        label="Price"
                        value={draft.price}
                        keyboardType="numeric"
                        colors={colors}
                        onChangeText={(text) => setDraft((prev) => ({ ...prev, price: text }))}
                    />
                    <LabeledInput
                        label="Stock Count"
                        value={draft.stockCount}
                        keyboardType="numeric"
                        colors={colors}
                        onChangeText={(text) => setDraft((prev) => ({ ...prev, stockCount: text }))}
                    />
                    <LabeledInput
                        label="Image URL"
                        value={draft.image}
                        colors={colors}
                        onChangeText={(text) => setDraft((prev) => ({ ...prev, image: text }))}
                    />

                    <Text style={[styles.label, { color: colors.textSecondary }]}>Category</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoryRow}
                    >
                        {CATEGORIES.map((category) => (
                            <Pressable
                                key={category}
                                onPress={() => setDraft((prev) => ({ ...prev, category }))}
                                style={[
                                    styles.categoryChip,
                                    { borderColor: colors.backgroundSelected },
                                    draft.category === category && styles.categoryChipActive,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.categoryText,
                                        { color: colors.textSecondary },
                                        draft.category === category && styles.categoryTextActive,
                                    ]}
                                >
                                    {category}
                                </Text>
                            </Pressable>
                        ))}
                    </ScrollView>

                    <View style={styles.switchRow}>
                        <Text style={[styles.label, { color: colors.textSecondary }]}>In Stock</Text>
                        <Switch
                            value={draft.inStock}
                            onValueChange={(value) => setDraft((prev) => ({ ...prev, inStock: value }))}
                        />
                    </View>

                    <Pressable style={[styles.secondaryButton, { borderColor: colors.backgroundSelected }]} onPress={pickImage}>
                        <Text style={[styles.secondaryText, { color: colors.text }]}>Pick & Upload Image</Text>
                    </Pressable>

                    <Pressable style={styles.primaryButton} onPress={save} disabled={saving}>
                        {saving ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.primaryText}>Save Product</Text>
                        )}
                    </Pressable>

                    <Pressable style={styles.cancelButton} onPress={() => setFormOpen(false)}>
                        <Text style={[styles.cancelText, { color: colors.textSecondary }]}>Cancel</Text>
                    </Pressable>
                </ScrollView>
            </Modal>
        </View>
    );
}

function LabeledInput({
    label,
    value,
    onChangeText,
    keyboardType,
}: {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: 'default' | 'numeric';
    colors: typeof Colors.light;
}) {
    return (
        <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
            <TextInput
                style={[styles.input, { backgroundColor: colors.backgroundElement, borderColor: colors.backgroundSelected, color: colors.text }]}
                placeholderTextColor={colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType || 'default'}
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
    search: {
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: Spacing.two,
        fontSize: 14,
    },
    listContent: {
        paddingBottom: 120,
    },
    card: {
        borderWidth: 1,
        borderRadius: 14,
        padding: 10,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 56,
        height: 56,
        borderRadius: 10,
        marginRight: 10,
        backgroundColor: '#e4e7ec',
    },
    cardContent: {
        flex: 1,
    },
    name: {
        fontWeight: '700',
        fontSize: 15,
    },
    meta: {
        fontSize: 12,
    },
    actions: {
        gap: 8,
        marginLeft: 8,
    },
    actionButton: {
        backgroundColor: '#eef4ff',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    actionText: {
        color: '#3538cd',
        fontSize: 12,
        fontWeight: '600',
    },
    deleteButton: {
        backgroundColor: '#fee4e2',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    deleteText: {
        color: '#b42318',
        fontSize: 12,
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 20,
        backgroundColor: '#d92d20',
        borderRadius: 28,
        paddingHorizontal: 18,
        paddingVertical: 14,
        elevation: 2,
    },
    fabText: {
        color: '#fff',
        fontWeight: '700',
    },
    modalContent: {
        padding: Spacing.three,
        paddingBottom: 36,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '800',
        marginBottom: Spacing.two,
    },
    fieldGroup: {
        marginBottom: Spacing.two,
    },
    label: {
        marginBottom: 6,
        fontWeight: '600',
        fontSize: 14,
    },
    input: {
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
        fontSize: 14,
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    categoryRow: {
        paddingVertical: 4,
        marginBottom: 8,
        gap: 8,
    },
    categoryChip: {
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    categoryChipActive: {
        backgroundColor: '#d92d20',
        borderColor: '#d92d20',
    },
    categoryText: {
        color: '#344054',
        fontSize: 12,
        fontWeight: '600',
    },
    categoryTextActive: {
        color: '#fff',
    },
    primaryButton: {
        backgroundColor: '#d92d20',
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    primaryText: {
        color: '#fff',
        fontWeight: '700',
    },
    secondaryButton: {
        borderWidth: 1,
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
    },
    secondaryText: {
        fontWeight: '700',
    },
    cancelButton: {
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    cancelText: {
        fontWeight: '700',
    },
});
