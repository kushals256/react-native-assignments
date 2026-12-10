import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { colors } from '@/constants/colors';
import type { Category } from '@/types/category';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();

  // Controlled search input
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [catalogueLoading, setCatalogueLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      if (!supabase) {
        if (active) {
          setCatalogueError(supabaseConfigError);
          setCatalogueLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from('category')
        .select('id, name, image')
        .order('name', { ascending: true });

      if (!active) return;
      if (error) {
        setCatalogueError(`Could not load categories: ${error.message}`);
      } else {
        setCategories((data ?? []).map((row) => ({ ...row, id: String(row.id) })));
      }
      setCatalogueLoading(false);
    };

    void loadCategories();
    return () => { active = false; };
  }, []);
  const trimmedQuery = searchQuery.trim();

  const clearSearch = () => {
    setSearchQuery('');
  };

  // Open the single dynamic category screen with the tapped category's id
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Open</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Pick-up at</Text>
          <Text style={styles.locationText}>Student Activity Centre, North Campus</Text>
        </View>
      </View>

      {/* SEARCH (controlled) */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: <Text style={styles.searchPreviewBold}>{trimmedQuery}</Text>
          </Text>
        )}
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Stationery for lectures, snacks for long lab hours, bottles for the walk across campus
          and small things that make a hostel room feel like home.
        </Text>

        {catalogueLoading ? (
          <View style={styles.catalogueState}>
            <ActivityIndicator color={colors.ink} />
            <Text style={styles.stateText}>Loading campus categories…</Text>
          </View>
        ) : catalogueError ? (
          <View style={styles.stateCard}>
            <Text style={styles.stateTitle}>Catalogue unavailable</Text>
            <Text style={styles.stateText}>{catalogueError}</Text>
          </View>
        ) : categories.length === 0 ? (
          <View style={styles.stateCard}>
            <Text style={styles.stateTitle}>No categories yet</Text>
            <Text style={styles.stateText}>The CampusStore catalogue is empty right now.</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.gridItem}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        )}

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Exam week tip</Text>
          <Text style={styles.noteText}>
            Stock up on pens and refills early — the counter gets busy before every exam.
          </Text>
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

  // Header
  header: {
    backgroundColor: colors.ink,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.card,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 14,
    color: colors.marigold,
    marginTop: 2,
  },
  badge: {
    backgroundColor: colors.marigold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 14,
    gap: 6,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
    backgroundColor: colors.marigoldSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: 'hidden',
  },
  locationText: {
    fontSize: 13,
    color: '#D7DDEA',
    flexShrink: 1,
  },

  // Search
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingRight: 6,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
  },
  clearButton: {
    backgroundColor: colors.marigoldSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  searchPreview: {
    fontSize: 14,
    color: colors.inkSoft,
    marginTop: 8,
  },
  searchPreviewBold: {
    fontWeight: '700',
    color: colors.ink,
  },

  catalogueState: { alignItems: 'center', paddingVertical: 28, gap: 8 },
  stateCard: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 16, marginBottom: 18 },
  stateTitle: { fontSize: 16, fontWeight: '800', color: colors.ink, marginBottom: 4 },
  stateText: { fontSize: 14, color: colors.inkSoft, lineHeight: 20, textAlign: 'center' },

  // Category grid (2 columns using flexWrap)
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginBottom: 18,
  },
  gridItem: {
    width: '48%',
  },

  // Content
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
  },
  sectionText: {
    fontSize: 14,
    color: colors.inkSoft,
    lineHeight: 21,
    marginTop: 6,
    marginBottom: 16,
  },
  noteCard: {
    backgroundColor: colors.card,
    borderLeftWidth: 4,
    borderLeftColor: colors.marigold,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 4,
  },
  noteText: {
    fontSize: 14,
    color: colors.inkSoft,
    lineHeight: 20,
  },
});
