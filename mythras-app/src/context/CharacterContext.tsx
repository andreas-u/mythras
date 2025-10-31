import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Character, NewCharacter } from '../types';
import { storage } from '../utils/storage';

type CharacterContextValue = {
  characters: Character[];
  selectedCharacter: Character | null;
  selectCharacter: (id: string | null) => void;
  createCharacter: (character: NewCharacter) => void;
  updateCharacter: (id: string, changes: Partial<Character>) => void;
  removeCharacter: (id: string) => void;
};

const CharacterContext = createContext<CharacterContextValue | undefined>(undefined);

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
};

export function CharacterProvider({ children }: { children: ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>(() => storage.loadCharacters());
  const [selectedId, setSelectedId] = useState<string | null>(() => storage.loadSelectedCharacter());

  useEffect(() => {
    storage.saveCharacters(characters);
  }, [characters]);

  useEffect(() => {
    storage.saveSelectedCharacter(selectedId);
  }, [selectedId]);

  const selectedCharacter = useMemo(
    () => characters.find((character) => character.id === selectedId) ?? null,
    [characters, selectedId]
  );

  const selectCharacter = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  const createCharacter = useCallback((payload: NewCharacter) => {
    const character: Character = { ...payload, id: createId() };
    setCharacters((prev) => [character, ...prev]);
    setSelectedId(character.id);
  }, []);

  const updateCharacter = useCallback((id: string, changes: Partial<Character>) => {
    setCharacters((prev) =>
      prev.map((character) => (character.id === id ? { ...character, ...changes } : character))
    );
  }, []);

  const removeCharacter = useCallback((id: string) => {
    setCharacters((prev) => prev.filter((character) => character.id !== id));
    setSelectedId((prev) => (prev === id ? null : prev));
  }, []);

  const value = useMemo(
    () => ({
      characters,
      selectedCharacter,
      selectCharacter,
      createCharacter,
      updateCharacter,
      removeCharacter,
    }),
    [characters, selectedCharacter, selectCharacter, createCharacter, updateCharacter, removeCharacter]
  );

  return <CharacterContext.Provider value={value}>{children}</CharacterContext.Provider>;
}

export function useCharacters() {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacters must be used within a CharacterProvider');
  }
  return context;
}
