import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { FontFamily } from '../constants/typography';
import Icon from '../components/Icon';
import Screen from '../components/Screen';
import Header from '../components/Header';
import { Button } from '../components/Buttons';
import { Colors } from '../styles/theme';
import { useWordLists } from '../context/WordListsContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Setup'>;

export const DictationSetupScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { lists } = useWordLists();
  const [selectedListId, setSelectedListId] = useState<string | undefined>(lists[0]?.id);
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [wordCount, setWordCount] = useState(1);

  // Keep selected list in sync with current lists
  useEffect(() => {
    if (!lists || lists.length === 0) {
      setSelectedListId(undefined);
      setWordCount(1);
      return;
    }
    // If current selected id is not in the list, set to first
    const stillExists = selectedListId && lists.some((l) => l.id === selectedListId);
    if (!stillExists) {
      setSelectedListId(lists[0].id);
    }
  }, [lists, lists?.length, selectedListId]);

  const selectedListName = useMemo(() => {
    const found = lists.find((l) => l.id === selectedListId);
    return found?.name ?? 'Aucune liste';
  }, [lists, selectedListId]);

  const selectedList = useMemo(() => lists.find((l) => l.id === selectedListId), [lists, selectedListId]);
  const hasWords = (selectedList?.words?.length ?? 0) > 0;
  const MIN_WORDS = 1;
  const MAX_WORDS = selectedList?.words?.length ?? 0; // real maximum is the list size

  // When selected list changes, set default to the total number of words (or 1 if none)
  useEffect(() => {
    if (selectedList) {
      if (hasWords) {
        setWordCount(MAX_WORDS);
      } else {
        setWordCount(1);
      }
    }
  }, [selectedList?.id, MAX_WORDS, hasWords]);

  const handleDecrement = () => {
    if (!hasWords) return;
    if (wordCount > MIN_WORDS) {
      setWordCount(wordCount - 1);
    }
  };

  const handleIncrement = () => {
    if (!hasWords) return;
    if (wordCount < MAX_WORDS) {
      setWordCount(wordCount + 1);
    }
  };

  const handleLaunch = () => {
    if (!selectedListId) return;
    navigation.navigate('Dictation', { totalWords: wordCount, listId: selectedListId });
  };

  return (
    <>
    <Screen>
      <Header title="Nouvelle Dictée" onPressLeft={() => navigation.goBack()} />
        {/* Main Content */}
        <View style={styles.mainContent}>
          <View style={styles.contentContainer}>
            {/* Word List Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Quelle liste de mots souhaites-tu utiliser ?
              </Text>
              
              {/* Custom Dropdown */}
              {lists.length > 0 ? (
                <TouchableOpacity
                  style={styles.dropdown}
                  onPress={() => setIsPickerVisible(true)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.dropdownText}>{selectedListName}</Text>
                  <View style={styles.dropdownIconContainer}>
                    <Icon name="arrow-drop-down" size={28} color={Colors.primary} />
                  </View>
                </TouchableOpacity>
              ) : (
                <View style={{ width: '100%', alignItems: 'center' }}>
                  <View style={[styles.dropdown, { borderStyle: 'dashed', opacity: 0.8 }]}>
                    <Text style={styles.dropdownText}>Aucune liste disponible</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Manager')}
                    style={{ marginTop: 12 }}
                  >
                    <Text style={{ color: Colors.primary, fontFamily: FontFamily.bold }}>
                      Créer une liste de mots
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Spacer */}
            <View style={styles.spacer} />

            {/* Word Count Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Combien de mots souhaites-tu ?
              </Text>

              {/* Counter Controls */}
              <View style={styles.counterContainer}>
                <TouchableOpacity
                  style={[styles.counterButton, (!hasWords || wordCount <= MIN_WORDS) && styles.counterButtonDisabled]}
                  onPress={handleDecrement}
                  disabled={!hasWords || wordCount <= MIN_WORDS}
                >
                  <Icon name="remove" size={32} color={Colors.text} />
                </TouchableOpacity>

                <View style={styles.counterDisplay}>
                  <Text style={styles.counterNumber}>{wordCount}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.counterButton, (!hasWords || wordCount >= MAX_WORDS) && styles.counterButtonDisabled]}
                  onPress={handleIncrement}
                  disabled={!hasWords || wordCount >= MAX_WORDS}
                >
                  <Icon name="add" size={32} color={Colors.text} />
                </TouchableOpacity>
              </View>             

            </View>
          </View>
        </View>

        {/* Footer with Launch Button */}
        <View style={styles.footer}>
          <Button
            title="Lancer"
            leftIconName="play-arrow"
            onPress={handleLaunch}
            disabled={!selectedListId || !hasWords}
            style={[styles.launchButton, ...((!selectedListId || !hasWords) ? [{ opacity: 0.4 }] : [])]}
            variant="filled"
          />
        </View>
    </Screen>

      {/* Modal Picker for Word List Selection */}
      <Modal
        visible={isPickerVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsPickerVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsPickerVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Choisis une liste</Text>
            </View>
            <ScrollView style={styles.modalList}>
              {lists.map((list) => (
                <TouchableOpacity
                  key={list.id}
                  style={[
                    styles.modalOption,
                    selectedListId === list.id && styles.modalOptionSelected,
                  ]}
                  onPress={() => {
                    setSelectedListId(list.id);
                    setIsPickerVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      selectedListId === list.id && styles.modalOptionTextSelected,
                    ]}
                  >
                    {list.name}
                  </Text>
                  {selectedListId === list.id && (
                    <Icon name="check" size={20} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  backIcon: {
    fontSize: 28,
    color: '#333333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: '#333333',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 48,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  contentContainer: {
    width: '100%',
    maxWidth: 384,
  },
  section: {
    alignItems: 'center',
    gap: 16,
  },
  spacer: {
    height: 48,
  },
  dropdown: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 16,
    paddingHorizontal: 24,
    paddingRight: 64,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  dropdownText: { fontSize: 18, color: Colors.text, textAlign: 'center', flex: 1 },
  dropdownIconContainer: {
    position: 'absolute', right: 12, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(74, 144, 226, 0.1)', alignItems: 'center', justifyContent: 'center'
  },
  dropdownIcon: { fontSize: 20, color: Colors.primary },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: { width: '85%', maxWidth: 400, backgroundColor: Colors.white, borderRadius: 16, overflow: 'hidden', maxHeight: '60%' },
  modalHeader: { padding: 20, borderBottomWidth: 1, borderBottomColor: Colors.border },
  modalTitle: { fontSize: 20, fontWeight: 'bold', fontFamily: FontFamily.bold, color: Colors.text, textAlign: 'center' },
  modalList: {
    maxHeight: 300,
  },
  modalOption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  modalOptionSelected: { backgroundColor: Colors.background },
  modalOptionText: { fontSize: 16, color: Colors.text, flex: 1 },
  modalOptionTextSelected: { fontWeight: '600', color: Colors.primary },
  checkmark: { fontSize: 20, color: Colors.primary, marginLeft: 12 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', fontFamily: FontFamily.bold, color: Colors.text, textAlign: 'center', marginBottom: 16 },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  counterButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  counterButtonDisabled: {
    opacity: 0.4,
  },
  counterButtonIcon: { fontSize: 32, color: Colors.text, fontWeight: '300' },
  counterDisplay: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterNumber: { fontSize: 64, fontWeight: 'bold', fontFamily: FontFamily.bold, color: Colors.text },
  rangeContainer: {
    width: '100%',
    maxWidth: 280,
    paddingHorizontal: 8,
    marginTop: 8,
  },
  rangeTrack: { height: 8, backgroundColor: Colors.border, borderRadius: 9999, position: 'relative', overflow: 'visible' },
  rangeProgress: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: Colors.secondary, borderRadius: 9999 },
  rangeThumb: { position: 'absolute', top: -10, width: 28, height: 28, backgroundColor: Colors.secondary, borderRadius: 14, marginLeft: -14, shadowColor: Colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  rangeLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  rangeLabel: { fontSize: 12, color: Colors.text, opacity: 0.6 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: Colors.background },
  launchButton: { flexDirection: 'row', height: 56, backgroundColor: Colors.primary, borderRadius: 9999, alignItems: 'center', justifyContent: 'center', gap: 8, shadowColor: Colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  launchIcon: {
    fontSize: 24,
  },
  launchButtonText: { fontSize: 16, fontWeight: 'bold', fontFamily: FontFamily.bold, color: Colors.white },
});
