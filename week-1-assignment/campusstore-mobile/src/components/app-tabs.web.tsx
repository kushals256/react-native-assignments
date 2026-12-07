import { TabList, TabSlot, TabTrigger, Tabs, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

// Web-only fallback (native tabs are iOS/Android only): a simple bottom tab bar
// so the browser preview looks like the phone app.
export default function AppTabs() {
  return (
    <Tabs style={styles.root}>
      <TabSlot style={styles.slot} />
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function TabButton({ children, isFocused, onPress }: TabTriggerSlotProps) {
  return (
    <Pressable onPress={onPress} style={styles.tabButton} accessibilityRole="tab">
      <View style={[styles.pill, isFocused && styles.pillActive]}>
        <Text style={[styles.label, isFocused && styles.labelActive]}>{children}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  slot: { flex: 1 },
  tabList: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingVertical: 8,
  },
  tabButton: { flex: 1, alignItems: 'center' },
  pill: { paddingVertical: 6, paddingHorizontal: 18, borderRadius: 16 },
  pillActive: { backgroundColor: colors.marigoldSoft },
  label: { fontSize: 13, color: colors.muted, fontWeight: '600' },
  labelActive: { color: colors.ink },
});
