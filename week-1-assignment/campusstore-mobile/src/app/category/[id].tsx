import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const router = useRouter();

  // Typed route param: /category/stationery -> id = "stationery"
  const { id } = useLocalSearchParams<{ id: string }>();

  // find -> ONE category (or undefined)
  const category = categories.find((item) => item.id === id);

  // Go back if there is a previous screen, otherwise replace with Home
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
      <View style={styles.content}>
        <Text style={styles.eyebrow}>Category · {category.id}</Text>
        <Text style={styles.title}>{category.name}</Text>

        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderTitle}>Products coming next</Text>
          <Text style={styles.bodyText}>
            In Assignment 4, this screen will display all CampusStore items belonging to{' '}
            {category.name}.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    padding: 20,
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
    marginBottom: 18,
  },
  placeholderCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 20,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 6,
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
