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
          contentStyle: { backgroundColor: colors.paper },
        }}>
        {/* Tab screens (Home / Explore) live inside the (tabs) group */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
