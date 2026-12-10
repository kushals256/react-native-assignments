import { useEffect, useMemo, useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type GridEntry = { kind: 'product'; product: Product } | { kind: 'spacer'; id: 'grid-spacer' };

export default function CategoryScreen() {
  const router = useRouter();
  const { id: routeId } = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const [catalogue, setCatalogue] = useState<{ routeId?: string; category: Category | null; products: Product[]; error: string | null }>({ category: null, products: [], error: null });
  const category = catalogue.routeId === id ? catalogue.category : null;
  const products = useMemo(() => catalogue.routeId === id ? catalogue.products : [], [catalogue.products, catalogue.routeId, id]);
  const loading = catalogue.routeId !== id;
  const error = catalogue.routeId === id ? catalogue.error : null;

  useEffect(() => {
    let active = true;

    const loadCatalogue = async () => {
      if (!id || !/^\d+$/.test(id)) {
        if (active) setCatalogue({ routeId: id, category: null, products: [], error: null });
        return;
      }
      if (!supabase) {
        if (active) setCatalogue({ routeId: id, category: null, products: [], error: supabaseConfigError });
        return;
      }

      const [categoryResult, productsResult] = await Promise.all([
        supabase.from('category').select('id, name, image').eq('id', Number(id)).maybeSingle(),
        supabase
          .from('products')
          .select('id, category_id, name, image, quantity, price')
          .eq('category_id', Number(id))
          .order('name', { ascending: true }),
      ]);

      if (!active) return;
      if (categoryResult.error || productsResult.error) {
        setCatalogue({ routeId: id, category: null, products: [], error: `Could not load this category: ${(categoryResult.error ?? productsResult.error)?.message ?? 'Unknown request error'}` });
        return;
      }
      const row = categoryResult.data;
      if (!row) { setCatalogue({ routeId: id, category: null, products: [], error: null }); return; }
      setCatalogue({
        routeId: id,
        category: { ...row, id: String(row.id) },
        products: (productsResult.data ?? []).map((product) => ({
          ...product, id: String(product.id), category_id: String(product.category_id), price: Number(product.price),
        })),
        error: null,
      });
    };

    void Promise.resolve().then(loadCatalogue);
    return () => { active = false; };
  }, [id]);

  const goHome = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  const gridEntries = useMemo<GridEntry[]>(() => {
    const entries: GridEntry[] = products.map((product) => ({ kind: 'product', product }));
    if (entries.length % 2 === 1) entries.push({ kind: 'spacer', id: 'grid-spacer' });
    return entries;
  }, [products]);

  const emptyView = (heading: string, message: string) => (
    <View style={styles.centerCard}>
      <Text style={styles.stateTitle}>{heading}</Text>
      <Text style={styles.bodyText}>{message}</Text>
      <Pressable style={styles.primaryButton} onPress={goHome} accessibilityRole="button">
        <Text style={styles.primaryButtonText}>Back to Home</Text>
      </Pressable>
    </View>
  );

  if (loading) {
    return <SafeAreaView style={styles.container} edges={['bottom']}><Stack.Screen options={{ title: 'Loading…' }} /><View style={styles.loading}><ActivityIndicator color={colors.ink} /><Text style={styles.bodyText}>Loading the live shelf…</Text></View></SafeAreaView>;
  }
  if (error) {
    return <SafeAreaView style={styles.container} edges={['bottom']}><Stack.Screen options={{ title: category?.name ?? 'Category' }} />{emptyView('Catalogue unavailable', error)}</SafeAreaView>;
  }
  if (!category) {
    return <SafeAreaView style={styles.container} edges={['bottom']}><Stack.Screen options={{ title: 'Category' }} />{emptyView('Category not found', `There is no CampusStore category with id “${id ?? ''}”.`)}</SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList<GridEntry>
        data={gridEntries}
        keyExtractor={(entry) => entry.kind === 'product' ? entry.product.id : entry.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => item.kind === 'spacer'
          ? <View style={styles.gridItem} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
          : <View style={styles.gridItem}><ProductCard product={item.product} onAdd={handleAdd} /></View>}
        ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>Category · {category.id}</Text><Text style={styles.title}>{category.name}</Text><Text style={styles.count}>{products.length} {products.length === 1 ? 'item' : 'items'} on the shelf</Text></View>}
        ListEmptyComponent={<View style={styles.emptyCard}><Text style={styles.emptyTitle}>This shelf is empty right now</Text><Text style={styles.emptyText}>{category.name} is a real CampusStore category, but nothing is on the shelf yet.</Text><Pressable style={styles.secondaryButton} onPress={goHome} accessibilityRole="button"><Text style={styles.secondaryButtonText}>Browse other categories</Text></Pressable></View>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.paper },
  listContent: { padding: 20, paddingBottom: 32, flexGrow: 1 },
  row: { justifyContent: 'space-between', alignItems: 'flex-start' },
  gridItem: { width: '48%', marginBottom: 14 },
  header: { marginBottom: 16 },
  eyebrow: { fontSize: 12, fontWeight: '700', color: colors.muted, textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 28, fontWeight: '800', color: colors.ink, marginTop: 4 },
  count: { fontSize: 14, color: colors.inkSoft, marginTop: 4 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  centerCard: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  stateTitle: { fontSize: 21, fontWeight: '800', color: colors.ink, marginBottom: 8, textAlign: 'center' },
  bodyText: { fontSize: 15, color: colors.inkSoft, lineHeight: 21, textAlign: 'center', marginBottom: 18 },
  emptyCard: { backgroundColor: colors.marigoldSoft, borderRadius: 16, borderWidth: 1, borderColor: colors.marigold, padding: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, marginBottom: 6 },
  emptyText: { fontSize: 14, color: colors.inkSoft, lineHeight: 21, marginBottom: 16 },
  secondaryButton: { borderWidth: 1.5, borderColor: colors.ink, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, alignSelf: 'flex-start' },
  secondaryButtonText: { fontSize: 14, fontWeight: '700', color: colors.ink },
  primaryButton: { backgroundColor: colors.ink, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 },
  primaryButtonText: { color: colors.card, fontSize: 15, fontWeight: '700' },
});
