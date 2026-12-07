import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

export default function HomeScreen() {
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

      {/* SEARCH (uncontrolled in A1) */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={colors.muted}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Stationery for lectures, snacks for long lab hours, bottles for the walk across campus
          and small things that make a hostel room feel like home.
        </Text>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Browse campus essentials</Text>
          <Text style={styles.noteText}>
            Category cards and search filtering will be added in upcoming milestones.
          </Text>
        </View>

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
