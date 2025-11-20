import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { FontFamily } from '../constants/typography';
import Icon from '../components/Icon';
import { Button, CircleButton } from '../components/Buttons';
import { ConfirmDialog } from '../components/ConfirmDialog';
import DictationProgress from '../components/DictationProgress';
import { Colors } from '../styles/theme';
import { useWordLists } from '../context/WordListsContext';
import Screen from '../components/Screen';
import Header from '../components/Header';

type Props = NativeStackScreenProps<RootStackParamList, 'Dictation'>;

export const DictationScreen: React.FC<Props> = ({ navigation, route }) => {
  useStopSpeechOnUnmount();
  const { totalWords = 10, listId } = route.params;
  const [currentWordIndex, setCurrentWordIndex] = useState(1);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { getById } = useWordLists();
  const list = listId ? getById(listId) : undefined;
  const voiceLang = useMemo(() => list?.language ?? 'fr-FR', [list?.language]);

  // Build the dictation words once per session: random unique sample from the selected list
  const dictationWords = useMemo(() => {
    const placeholders = Array.from({ length: totalWords }, (_, i) => `Mot ${i + 1}`);
    if (!list || !Array.isArray(list.words)) return placeholders;

    const cleaned = list.words
      .map((w) => (typeof w === 'string' ? w.trim() : String(w)))
      .filter((w) => w.length > 0);
    if (cleaned.length === 0) return placeholders;

    const k = Math.min(totalWords, cleaned.length);
    // Fisher-Yates shuffle on a copy for stable random order per mount
    const arr = [...cleaned];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, k);
  }, [list?.id, totalWords]);


  const handleListenWord = () => {
    const current = dictationWords[currentWordIndex - 1] ?? `Mot ${currentWordIndex}`;
    // Stop any ongoing speech before speaking a new word
    Speech.stop();
    Speech.speak(current, {
      language: voiceLang,
      rate: 0.3,
      pitch: 1.0,
    });
  };

  // Auto-play the current word on mount and whenever the index changes
  useEffect(() => {
    if (dictationWords.length > 0) {
      const current = dictationWords[currentWordIndex - 1] ?? `Mot ${currentWordIndex}`;
      Speech.stop();
      Speech.speak(current, { language: voiceLang, rate: 0.3, pitch: 1.0 });
    }
  }, [currentWordIndex, dictationWords, voiceLang]);

  const handleNextWord = () => {
    if (currentWordIndex < dictationWords.length) {
      // Passer au mot suivant
      setCurrentWordIndex(currentWordIndex + 1);
    } else {
      // Dernier mot atteint - naviguer vers l'écran de correction
      Speech.stop();
      navigation.replace('Correction', { wordList: dictationWords });
    }
  };
  const isFirstWord = currentWordIndex === 1;

  const handlePrevWord = () => {
    if (currentWordIndex > 1) {
      setCurrentWordIndex(currentWordIndex - 1);
    }
  };

  // Vérifier si c'est le dernier mot
  const isLastWord = currentWordIndex === dictationWords.length;

  const handleBackPress = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmExit = () => {
    setShowConfirmDialog(false);
    Speech.stop();
    navigation.goBack();
  };

  const handleCancelExit = () => {
    setShowConfirmDialog(false);
  };

  // Progress percentage handled inside DictationProgress component now

  return (
    <Screen>
      <Header title="Ma Dictée" onPressLeft={handleBackPress} />

      {/* Progress Section */}
      <View style={styles.progressSection}>
        <Text style={styles.progressText}>
          Mot {currentWordIndex} sur {dictationWords.length}
        </Text>
        <DictationProgress total={dictationWords.length} currentIndex={currentWordIndex} />
      </View>

      {/* Main Content - Listen Button */}
      <View style={styles.mainContent}>
        <View style={styles.centerContent}>
          <CircleButton iconName="volume-up" onPress={handleListenWord} diameter={208} iconSize={96} iconColor={Colors.text} />
          <Text style={styles.listenLabel}>Écouter le mot</Text>
        </View>
      </View>

      {/* Footer - Navigation Buttons */}
      <View style={styles.footer}>
        <View style={styles.navButtonsContainer}>
          <Button
            title="Précédent"
            leftIconName="arrow-back"
            onPress={handlePrevWord}
            disabled={isFirstWord}
            style={styles.prevButton}
            variant="outline"
            textStyle={styles.prevButtonText}
          />
          <Button
            title={isLastWord ? 'Voir la correction' : 'Suivant'}
            rightIconName={!isLastWord ? 'arrow-forward' : undefined}
            onPress={handleNextWord}
            style={[styles.nextButton, ...(isLastWord ? [styles.nextButtonLast] : [])]}
            textStyle={[styles.nextButtonText, ...(isLastWord ? [styles.nextButtonLastText] : [])]}
            variant="filled"
          />
        </View>
      </View>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        visible={showConfirmDialog}
        title="Quitter la dictée ?"
        message="Es-tu sûr(e) de vouloir quitter ? Ta progression sera perdue."
        confirmText="Quitter"
        cancelText="Continuer"
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />
    </Screen>
  );
};

// Ensure we stop TTS when component unmounts or when navigating away
export const useStopSpeechOnUnmount = () => {
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);
};


const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  progressSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 8,
  },
  progressText: { fontSize: 18, fontWeight: '600', color: Colors.text },
  progressBarContainer: {
    width: '100%',
  },
  progressBarBackground: { height: 16, backgroundColor: Colors.border, borderRadius: 9999, overflow: 'hidden', position: 'relative' },
  starsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 1,
  },
  starIcon: {
    fontSize: 10,
    opacity: 0.2,
  },
  progressBarFill: { position: 'absolute', top: 0, left: 0, bottom: 0, backgroundColor: Colors.secondary, borderRadius: 9999, zIndex: 2 },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  centerContent: {
    alignItems: 'center',
    gap: 16,
  },
  listenButton: {
    width: 208,
    height: 208,
    borderRadius: 104,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  volumeIcon: {
    fontSize: 96,
  },
  listenLabel: { fontSize: 20, fontWeight: '600', color: Colors.text, textAlign: 'center' },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    paddingTop: 16,
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  nextButtonLast: { backgroundColor: Colors.secondary },
  nextButtonLastText: {
    color: Colors.text,
  },
  navButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  prevButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  prevButtonDisabled: {
    opacity: 0.5,
  },
  prevButtonText: { fontSize: 18, fontWeight: 'bold', fontFamily: FontFamily.bold, color: Colors.text },
  nextButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: Colors.white,
  },
  arrowIcon: {
    fontSize: 24,
    color: Colors.white,
  },
});
