import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();

  // Typed route param: /category/stationery -> id = "stationery"
  const { id } = useLocalSearchParams<{ id: string }>();

  // find -> ONE category (or undefined); filter -> ALL products of that category
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only — there is no cart in this project
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is coming soon!`);
  };

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (!category) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centerCard}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.bodyText}>
            There is no category with id &quot;{id ?? ''}&quot; at CampusStore.
          </Text>
          <Pressable style={styles.primaryButton} onPress={goHome} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Category · {category.id}</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} on the
            shelf
          </Text>
        </View>

        <View style={styles.grid}>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard product={product} onAdd={handleAdd} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  gridItem: {
    width: '48%',
  },
  centerCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.danger,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 15,
    color: colors.inkSoft,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 18,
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
