import '@/lab'; // enregistre les simulations MHÉVORA LAB
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { IntroSplash } from '@/features/intro/IntroSplash';
import { loadPreferences, useReduceMotion } from '@/motion';
import { loadCorrections, retryPendingUploads } from '@/services/accountService';
import { loadIdentity } from '@/tracking/identity';
import { loadActivities } from '@/tracking/store';
import { colors } from '@/theme';

export default function RootLayout() {
  const reduced = useReduceMotion();
  // Animation d'ouverture : une fois par lancement de l'application.
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    loadPreferences();
    loadCorrections();
    // Journal pédagogique : chargé depuis le téléphone puis synchronisé avec le serveur.
    void loadIdentity().then(loadActivities);
    const t = setTimeout(() => retryPendingUploads(), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style={intro ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: reduced ? 'fade' : 'slide_from_right', animationDuration: 320 }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="lecon/[id]" />
          <Stack.Screen name="matiere/[id]" />
          <Stack.Screen name="question" />
          <Stack.Screen name="entrainement/[id]" />
          <Stack.Screen name="activite/[id]" />
          <Stack.Screen name="lab/[id]" options={{ presentation: 'fullScreenModal', animation: reduced ? 'fade' : 'slide_from_bottom', gestureEnabled: false }} />
        </Stack>
        {intro && <IntroSplash onDone={() => setIntro(false)} />}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
