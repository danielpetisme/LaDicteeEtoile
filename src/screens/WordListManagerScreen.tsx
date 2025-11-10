import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { FontFamily } from '../constants/typography';
import { useWordLists } from '../context/WordListsContext';
import Screen from '../components/Screen';
import Header from '../components/Header';
import { Button } from '../components/Buttons';
import { Colors } from '../styles/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WordListEditor'>;

export const WordListManagerScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { params } = route;
  const listId = params?.listId;
  const { getById, createList, updateList } = useWordLists();

  const existing = useMemo(() => (listId ? getById(listId) : undefined), [listId, getById]);
  const [listName, setListName] = useState(existing?.name ?? '');
  const [wordsText, setWordsText] = useState(existing ? existing.words.join('\n') : '');
  const [language, setLanguage] = useState<'fr-FR' | 'en-GB' | 'en-US'>(existing?.language ?? 'fr-FR');

  useEffect(() => {
    if (existing) {
      setListName(existing.name);
      setWordsText(existing.words.join('\n'));
  setLanguage((existing.language as any) ?? 'fr-FR');
    }
  }, [existing?.id]);

  const parseWords = (text: string) =>
    text
      .split(/\r?\n/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0);

  const handleSave = () => {
    const words = parseWords(wordsText);
    const name = listName.trim();
    if (!name) return;
    if (listId && existing) {
      updateList({ id: listId, name, words, language });
    } else {
      createList({ name, words, language });
    }
    navigation.goBack();
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <Header title={listId ? 'Modifier la liste' : 'Nouvelle Liste'} onPressLeft={() => navigation.goBack()} />

        {/* Main Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            {/* List Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom de la liste</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Mots de la semaine 1"
                placeholderTextColor="#A9A9A9"
                value={listName}
                onChangeText={setListName}
              />
            </View>
            
            {/* Language Seclection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Langue de la dictée</Text>
              <View style={styles.languageRow}>
                <Button
                  title="Français 🇫🇷"
                  variant={language === 'fr-FR' ? 'filled' : 'outline'}
                  onPress={() => setLanguage('fr-FR')}
                  style={styles.langButton}
                />
                <Button
                  title="Anglais 🇬🇧"
                  variant={language === 'en-GB' ? 'filled' : 'outline'}
                  onPress={() => setLanguage('en-GB')}
                  style={styles.langButton}
                />
                <Button
                  title="Anglais 🇺🇸"
                  variant={language === 'en-US' ? 'filled' : 'outline'}
                  onPress={() => setLanguage('en-US')}
                  style={styles.langButton}
                />
              </View>
            </View>

            {/* Words Text Area */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mots à dicter</Text>
              <Text style={styles.instruction}>
                Entrez un mot ou un groupe de mots par ligne.
              </Text>
              <TextInput
                style={styles.textArea}
                placeholder="Chien&#10;Chat&#10;La maison bleue..."
                placeholderTextColor="#A9A9A9"
                value={wordsText}
                onChangeText={setWordsText}
                multiline
                numberOfLines={10}
                textAlignVertical="top"
              />
            </View>
          </View>
        </ScrollView>

        {/* Footer with Save Button */}
        <View style={styles.footer}>
          <Button title="Sauvegarder la liste" onPress={handleSave} variant="filled" />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: { padding: 16, gap: 24 },
  inputGroup: {
    gap: 8,
  },
  languageRow: { flexDirection: 'row', gap: 12 },
  langButton: { flex: 1 },
  label: { fontSize: 16, fontWeight: '500', color: Colors.text, marginBottom: 4 },
  instruction: { fontSize: 14, color: '#666666', marginBottom: 8 },
  textInput: {
    height: 56,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DCDCDC',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.text,
  },
  textArea: {
    minHeight: 192,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#DCDCDC',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: Colors.text,
  },
  footer: { padding: 16 },
  saveButton: {
    height: 56,
    backgroundColor: '#4A90E2',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: FontFamily.bold,
    color: '#FFFFFF',
  },
});
