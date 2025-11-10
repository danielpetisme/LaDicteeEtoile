import React, { createContext, useContext, useEffect, useMemo, useRef, useState, PropsWithChildren } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type LanguageLocale = 'fr-FR' | 'en-GB' | 'en-US';

export type WordList = {
  id: string;
  name: string;
  words: string[];
  language?: LanguageLocale;
};

type CreateInput = {
  name: string;
  words: string[];
  language?: LanguageLocale;
};

type UpdateInput = Partial<CreateInput> & { id: string };

type WordListsContextValue = {
  lists: WordList[];
  createList: (input: CreateInput) => WordList;
  updateList: (input: UpdateInput) => WordList | undefined;
  deleteList: (id: string) => void;
  getById: (id: string) => WordList | undefined;
};

const WordListsContext = createContext<WordListsContextValue | undefined>(undefined);

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const WordListsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  // No mock data: start empty as requested
  const [lists, setLists] = useState<WordList[]>([]);
  const hydratedRef = useRef(false);

  const STORAGE_KEY = '@ladicteeetoile/wordlists';

  // Load lists from AsyncStorage on first mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as any[];
          if (Array.isArray(parsed)) {
            // Basic shape validation
            const safe: WordList[] = parsed
              .filter((x) => x && typeof x.id === 'string' && typeof x.name === 'string' && Array.isArray(x.words))
              .map((x) => ({ id: x.id, name: x.name, words: x.words.map((w: any) => String(w)) }));
            setLists(safe);
          }
        }
      } catch (e) {
        console.warn('[WordLists] Failed to load lists from storage', e);
      } finally {
        hydratedRef.current = true;
      }
    })();
  }, []);

  // Persist lists whenever they change (after hydration)
  useEffect(() => {
    if (!hydratedRef.current) return;
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
      } catch (e) {
        console.warn('[WordLists] Failed to save lists to storage', e);
      }
    })();
  }, [lists]);

  const createList: WordListsContextValue['createList'] = (input) => {
    const newList: WordList = { id: generateId(), name: input.name.trim(), words: input.words, language: input.language ?? 'fr-FR' };
    setLists((prev) => [newList, ...prev]);
    return newList;
  };

  const updateList: WordListsContextValue['updateList'] = ({ id, ...patch }) => {
    let updated: WordList | undefined;
    setLists((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        updated = {
          ...l,
          ...('name' in patch && patch.name !== undefined ? { name: patch.name.trim() } : {}),
          ...('words' in patch && patch.words !== undefined ? { words: patch.words } : {}),
          ...('language' in patch && patch.language !== undefined ? { language: patch.language } : {}),
        } as WordList;
        return updated!;
      })
    );
    return updated;
  };

  const deleteList: WordListsContextValue['deleteList'] = (id) => {
    setLists((prev) => prev.filter((l) => l.id !== id));
  };

  const getById: WordListsContextValue['getById'] = (id) => lists.find((l) => l.id === id);

  const value = useMemo(
    () => ({ lists, createList, updateList, deleteList, getById }),
    [lists]
  );

  return <WordListsContext.Provider value={value}>{children}</WordListsContext.Provider>;
};

export function useWordLists() {
  const ctx = useContext(WordListsContext);
  if (!ctx) {
    throw new Error('useWordLists must be used within WordListsProvider');
  }
  return ctx;
}
