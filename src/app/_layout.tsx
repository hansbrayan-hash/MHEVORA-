import '@/lab'; // enregistre les simulations MHÉVORA LAB
import { Fraunces_400Regular, Fraunces_500Medium, Fraunces_500Medium_Italic } from '@expo-google-fonts/fraunces';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { IntroSplash } from '@/features/intro/IntroSplash';
import { markSplashDone } from '@/features/intro/splashState';
import { loadPreferences, useReduceMotion } from '@/motion';
import { loadCorrections, retryPendingUploads } from '@/services/accountService';
import { loadIdentity } from '@/tracking/identity';
import { loadActivities } from '@/tracking/store';
import { colors } from '@/theme';

export default function RootLayout() {
  const reduced = useReduceMotion();
  // Polices éditoriales. Les écrans ne sont montés qu'une fois les polices prêtes (ou en échec) : sur Android, un texte mesuré
  // avec la police système puis dessiné avec Inter ou Fraunces (plus larges) garde l'ancienne largeur et sa dernière lettre est rognée.
  // L'animation d'ouverture couvre ce court chargement.
  const [fontsLoaded, fontError] = useFonts({ Fraunces_400Regular, Fraunces_500Medium, Fraunces_500Medium_Italic, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  const fontsReady = fontsLoaded || !!fontError;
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
        {fontsReady ? (
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: reduced ? 'fade' : 'slide_from_right', animationDuration: 320 }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="lecon/[id]" />
          <Stack.Screen name="matiere/[id]" />
          <Stack.Screen name="chapitre/[id]" />
          <Stack.Screen name="suivi/[matiere]/index" />
          <Stack.Screen name="suivi/[matiere]/[chapitre]" />
          <Stack.Screen name="question" />
          <Stack.Screen name="entrainement/[id]" />
          <Stack.Screen name="seance/[id]" />
          <Stack.Screen name="activite/[id]" />
          <Stack.Screen name="journal" />
          <Stack.Screen name="reglages" />
          <Stack.Screen name="lab/[id]" options={{ presentation: 'fullScreenModal', animation: reduced ? 'fade' : 'slide_from_bottom', gestureEnabled: false }} />
        </Stack>
        ) : null}
        {intro && <IntroSplash onDone={() => { setIntro(false); markSplashDone(); }} />}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
