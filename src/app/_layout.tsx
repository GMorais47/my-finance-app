import { NativeTabs } from 'expo-router/native-tabs';

export default function Layout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Icon md={{ default: 'home', selected: 'home_filled' }} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
