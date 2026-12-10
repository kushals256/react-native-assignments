import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/constants/colors';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: colors.paper },
          headerTintColor: colors.ink,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.paper },
        }}>
        {/* Tab screens (Home / Explore) live inside the (tabs) group */}
        <Stack.Screen name="(tabs)" />

        {/* One dynamic screen for every category, opened on top of the tabs */}
        <Stack.Screen
          name="category/[id]"
          options={{ headerShown: true, headerBackTitle: 'Home' }}
        />
      </Stack>
    </>
  );
}
