import { database } from '@/db';
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { NativeTabs } from 'expo-router/native-tabs';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import migrations from "../../../drizzle/migrations";

export default function PrivateLayout() {
  const { success: _, error } = useMigrations(database, migrations)

  if (error) {
    return (
      <SafeAreaView>
        <View>
          <Text>Migration Error: {error.message}</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Icon md={{ default: 'home', selected: 'home_filled' }} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
