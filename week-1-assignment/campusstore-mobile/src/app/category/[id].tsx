import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();

  // Typed route param: /category/stationery -> id = "stationery"
  const { id } = useLocalSearchParams<{ id: string }>();

  // find -> ONE category (or undefined); filter -> ALL products of that category (maybe [])
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only — there is no cart in this project
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  // Go back if there is a previous screen, otherwise (e.g. opened from a link) replace with Home
  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // 1) Invalid id -> "Category not found" view (no list at all)
  if (!category) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFound}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>?</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no category with id &quot;{id ?? ''}&quot; at CampusStore.
          </Text>
          <Pressable style={styles.primaryButton} onPress={goHome} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // 2) Valid category -> two-column FlatList (empty list shows ListEmptyComponent)
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>Category · {category.id}</Text>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} on the
              shelf
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>This shelf is empty right now</Text>
            <Text style={styles.emptyText}>
              {category.name} is a real CampusStore category, but nothing is in stock at the
              moment. New stock usually arrives after exam week.
            </Text>
            <Pressable style={styles.secondaryButton} onPress={goHome} accessibilityRole="button">
              <Text style={styles.secondaryButtonText}>Browse other categories</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.paper,
  },

  // List
  listContent: {
    padding: 20,
    paddingBottom: 32,
  },
  row: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 14,
  },

  // Header
  header: {
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.ink,
    marginTop: 4,
  },
  count: {
    fontSize: 14,
    color: colors.inkSoft,
    marginTop: 4,
  },

  // Empty (valid category, zero products)
  emptyCard: {
    backgroundColor: colors.marigoldSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.marigold,
    padding: 20,
    alignItems: 'flex-start',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: colors.inkSoft,
    lineHeight: 21,
    marginBottom: 16,
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: colors.ink,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },

  // Not found (invalid id)
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F6E1DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  notFoundBadgeText: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.danger,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.danger,
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 15,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: colors.ink,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: colors.card,
    fontSize: 15,
    fontWeight: '700',
  },
});
