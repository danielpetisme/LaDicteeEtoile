import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { FontFamily } from '../constants/typography';
import Screen from '../components/Screen';
import Header from '../components/Header';
import { Button } from '../components/Buttons';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Colors } from '../styles/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Correction'>;

// Données factices pour la démonstration
const correctedWords = [
  'Maison',
  'École',
  'Chien',
  'Voiture',
  'Arbre',
  'Fleur',
  'Soleil',
  'Livre',
];

export const CorrectionScreen: React.FC<Props> = ({ navigation, route }) => {
  // Utiliser les mots factices si wordList n'est pas fourni
  const wordList = route.params?.wordList || correctedWords;
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [navigationAction, setNavigationAction] = useState<'back' | 'home'>('back');

  const handleBackPress = () => {
    setNavigationAction('back');
    setShowConfirmDialog(true);
  };

  const handleFinish = () => {
    setNavigationAction('home');
    setShowConfirmDialog(true);
  };

  const handleConfirmExit = () => {
    setShowConfirmDialog(false);
    if (navigationAction === 'home') {
      navigation.navigate('Home');
    } else {
      navigation.goBack();
    }
  };

  const handleCancelExit = () => {
    setShowConfirmDialog(false);
  };

  return (
    <Screen>
      <Header title="Correction" onPressLeft={handleBackPress} />

      {/* Title section */}
      <View style={styles.headerContent}>
        <Text style={styles.title}>C'est l'heure de corriger !</Text>
        <View style={styles.starsContainer}>
          <Text style={[styles.star, styles.starLarge]}>⭐</Text>
          <Text style={[styles.star, styles.starSmall]}>⭐</Text>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.instruction}>
          Vérifie chaque mot sur ton cahier avec la liste ci-dessous.
        </Text>

        {/* Word List */}
        <View style={styles.wordList}>
          {wordList.map((word: string, index: number) => (
            <View key={index} style={styles.wordCard}>
              <Text style={styles.wordNumber}>{index + 1}.</Text>
              <Text style={styles.wordText}>{word}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Footer with Finish Button */}
      <View style={styles.footer}>
        <Button title="Terminer" onPress={handleFinish} variant="filled" />
      </View>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        visible={showConfirmDialog}
        title="Quitter la correction ?"
        message="Es-tu sûr(e) de vouloir quitter ? Tu ne pourras plus revenir sur cette correction."
        confirmText="Quitter"
        cancelText="Continuer la correction"
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerContent: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.text,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  starsContainer: {
    position: 'absolute',
    right: -4,
    top: -8,
  },
  star: {
    position: 'absolute',
  },
  starLarge: {
    fontSize: 48,
    opacity: 0.8,
    transform: [{ rotate: '-12deg' }],
    right: 0,
    top: 0,
  },
  starSmall: {
    fontSize: 28,
    opacity: 0.6,
    transform: [{ rotate: '12deg' }],
    right: 32,
    top: 36,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  instruction: {
    fontSize: 16,
    fontFamily: FontFamily.regular,
    color: 'rgba(79, 79, 79, 0.8)',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  wordList: {
    gap: 12,
  },
  wordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 72,
    borderRadius: 12,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  wordNumber: {
    fontSize: 18,
    fontWeight: '500',
    fontFamily: FontFamily.regular,
    color: Colors.primary,
    width: 32,
    textAlign: 'center',
  },
  wordText: {
    fontSize: 20,
    fontWeight: '500',
    fontFamily: FontFamily.regular,
    color: Colors.text,
    flex: 1,
  },
  footer: { padding: 16 },
});
