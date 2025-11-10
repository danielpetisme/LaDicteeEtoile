import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { FontFamily } from '../constants/typography';
import Icon from '../components/Icon';
import Screen from '../components/Screen';
import Header from '../components/Header';
import { Button } from '../components/Buttons';
import { Colors } from '../styles/theme';
import { useWordLists } from '../context/WordListsContext';
import ConfirmDialog from '../components/ConfirmDialog';

type Props = NativeStackScreenProps<RootStackParamList, 'Manager'>;

export const ListOverviewScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { lists, deleteList } = useWordLists();
  const [confirmVisible, setConfirmVisible] = React.useState(false);
  const [pendingId, setPendingId] = React.useState<string | null>(null);
  const [pendingName, setPendingName] = React.useState<string>('');

  const handleEditList = (listId: string, listName: string) => {
    navigation.navigate('WordListEditor', { listId });
  };

  const handleDeleteList = (listId: string, listName: string) => {
    setPendingId(listId);
    setPendingName(listName);
    setConfirmVisible(true);
  };

  const handleCreateNewList = () => {
    navigation.navigate('WordListEditor');
  };

  return (
    <>
    <Screen>
        <Header title="Listes de mots" onPressLeft={() => navigation.goBack()} />

        {/* Subtitle/Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructions}>
            Gérez les listes de mots pour les dictées de vos enfants.
          </Text>
        </View>

        {/* List of Word Lists */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.listContainer}>
            {lists.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>Aucune liste pour le moment</Text>
                <Text style={styles.emptySubtitle}>Créez votre première liste de mots pour commencer.</Text>
              </View>
            )}
            {lists.map((list) => (
              <View key={list.id} style={styles.listCard}>
                <Text style={styles.listName}>{list.name}</Text>
                
                <View style={styles.actionsContainer}>
                  {/* Edit Button */}
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleEditList(list.id, list.name)}
                    activeOpacity={0.7}
                  >
                    <Icon name="edit" size={22} color={Colors.text} />
                  </TouchableOpacity>
                  
                  {/* Delete Button */}
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleDeleteList(list.id, list.name)}
                    activeOpacity={0.7}
                  >
                    <Icon name="delete" size={22} color={Colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Footer - Create New List Button */}
        <View style={styles.footer}>
          <Button title="Créer une nouvelle liste" onPress={handleCreateNewList} variant="filled" />
        </View>
    </Screen>

    <ConfirmDialog
      visible={confirmVisible}
      title="Supprimer la liste"
      message={`Êtes-vous sûr de vouloir supprimer "${pendingName}" ?`}
      confirmText="Supprimer"
      cancelText="Annuler"
      onCancel={() => {
        setConfirmVisible(false);
        setPendingId(null);
      }}
      onConfirm={() => {
        if (pendingId) {
          deleteList(pendingId);
        }
        setConfirmVisible(false);
        setPendingId(null);
      }}
    />
    </>
  );
};

const styles = StyleSheet.create({
  
  instructionsContainer: { backgroundColor: Colors.background, paddingHorizontal: 16, paddingTop: 4, paddingBottom: 12 },
  instructions: { fontSize: 16, fontFamily: FontFamily.regular, color: Colors.text, lineHeight: 24 },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  listContainer: {
    gap: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    gap: 4,
  },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  emptySubtitle: { fontSize: 14, color: Colors.text, opacity: 0.6 },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  listName: { flex: 1, fontSize: 16, fontWeight: '500', fontFamily: FontFamily.regular, color: Colors.text },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  actionIcon: {
    fontSize: 20,
  },
  footer: { padding: 16 },
});
