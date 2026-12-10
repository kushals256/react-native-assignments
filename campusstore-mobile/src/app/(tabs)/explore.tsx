import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          Everything a student needs between lectures, labs and late-night study sessions.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Store hours</Text>
          <Text style={styles.infoText}>Mon – Sat · 8:00 AM to 10:00 PM</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Pick-up counter</Text>
          <Text style={styles.infoText}>Ground floor, Student Activity Centre</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How to browse</Text>
          <Text style={styles.infoText}>
            Go to Home, search for an item or pick a category to see what is in stock.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 15, color: colors.inkSoft, lineHeight: 21, marginBottom: 8 },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },
  infoTitle: { fontSize: 16, fontWeight: '700', color: colors.ink, marginBottom: 4 },
  infoText: { fontSize: 14, color: colors.inkSoft, lineHeight: 20 },
});
