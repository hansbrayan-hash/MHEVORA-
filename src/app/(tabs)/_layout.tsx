import { Tabs } from 'expo-router';
import { TabBar } from '@/components/navigation/TabBar';
import { TABS } from '@/components/navigation/tabs.config';
import { colors } from '@/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      {Object.entries(TABS).map(([name, { label }]) => (
        <Tabs.Screen key={name} name={name} options={{ title: label }} />
      ))}
    </Tabs>
  );
}
