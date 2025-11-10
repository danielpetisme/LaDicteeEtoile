import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import {
  HomeScreen,
  DictationSetupScreen,
  DictationScreen,
  CorrectionScreen,
  WordListManagerScreen,
  ListOverviewScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // Masque les en-têtes par défaut
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Accueil' }}
        />
        <Stack.Screen
          name="Setup"
          component={DictationSetupScreen}
          options={{ title: 'Configuration' }}
        />
        <Stack.Screen
          name="Dictation"
          component={DictationScreen}
          options={{ title: 'Dictée' }}
        />
        <Stack.Screen
          name="Correction"
          component={CorrectionScreen}
          options={{ title: 'Correction' }}
        />
        <Stack.Screen
          name="Manager"
          component={ListOverviewScreen}
          options={{ title: 'Gestion des Listes' }}
        />
        <Stack.Screen
          name="WordListEditor"
          component={WordListManagerScreen}
          options={{ title: 'Éditer la Liste' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
