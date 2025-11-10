/**
 * Types pour les paramètres de navigation de l'application La Dictée Étoile
 */
export type RootStackParamList = {
  Home: undefined;
  Setup: undefined;
  Dictation: {
    totalWords: number;
    listId?: string;
  };
  Correction: {
    wordList: string[];
  };
  Manager: undefined;
  WordListEditor: { listId?: string } | undefined;
};
