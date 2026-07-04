import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { DynamicColorIOS, Platform, useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const tintColor = Platform.OS === 'ios'
    ? DynamicColorIOS({ light: Colors.light.text, dark: Colors.dark.text })
    : colors.text;

  return (
    <NativeTabs
      backgroundColor={colors.background}
      tintColor={tintColor}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon md="dashboard" sf="square.grid.2x2" />
        <NativeTabs.Trigger.Label>Dashboard</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="inventory">
        <NativeTabs.Trigger.Icon md="inventory_2" sf="shippingbox" />
        <NativeTabs.Trigger.Label>Inventory</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="orders">
        <NativeTabs.Trigger.Icon md="receipt_long" sf="list.clipboard" />
        <NativeTabs.Trigger.Label>Orders</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="custom-orders">
        <NativeTabs.Trigger.Icon md="palette" sf="paintpalette" />
        <NativeTabs.Trigger.Label>Custom</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="subscribers">
        <NativeTabs.Trigger.Icon md="group" sf="person.2" />
        <NativeTabs.Trigger.Label>Subscribers</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
