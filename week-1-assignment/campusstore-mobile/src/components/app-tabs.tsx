import { NativeTabs } from 'expo-router/native-tabs';

import { colors } from '@/constants/colors';

// Native tab bar (iOS / Android) — same NativeTabs navigator used in class.
export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={colors.card}
      indicatorColor={colors.marigoldSoft}
      labelStyle={{ selected: { color: colors.ink } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
