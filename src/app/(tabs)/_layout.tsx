import { Tabs } from 'expo-router';
import { TabBar } from '@/components/navigation/TabBar';
import { TABS } from '@/components/navigation/tabs.config';
import { useReduceMotion } from '@/motion';
import { colors } from '@/theme';

export default function TabsLayout() {
  const reduced = useReduceMotion();
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        // Transition entre onglets : léger glissement latéral dans le sens de navigation.
        animation: reduced ? 'none' : 'shift',
      }}
    >
      {Object.entries(TABS).map(([name, { label }]) => (
        <Tabs.Screen key={name} name={name} options={{ title: label }} />
      ))}
    </Tabs>
  );
}
