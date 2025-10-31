import type { Character } from '../types';

const STORAGE_KEY = 'mythras:characters';
const SELECTED_KEY = 'mythras:selected-character';

type StoredCharacters = {
  characters: Character[];
  updatedAt: string;
};

const isBrowser = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

const safeParse = <T>(value: string | null): T | undefined => {
  if (!value) {
    return undefined;
  }

  try {
    return JSON.parse(value) as T;
  } catch (error) {
    console.warn('Failed to parse stored data', error);
    return undefined;
  }
};

const getStorage = () => {
  if (!isBrowser()) {
    return undefined;
  }
  return window.localStorage;
};

export const storage = {
  loadCharacters(): Character[] {
    const store = getStorage();
    if (!store) {
      return [];
    }
    const stored = safeParse<StoredCharacters>(store.getItem(STORAGE_KEY));
    return stored?.characters ?? [];
  },
  saveCharacters(characters: Character[]): void {
    const store = getStorage();
    if (!store) {
      return;
    }
    const payload: StoredCharacters = {
      characters,
      updatedAt: new Date().toISOString(),
    };
    store.setItem(STORAGE_KEY, JSON.stringify(payload));
  },
  loadSelectedCharacter(): string | null {
    const store = getStorage();
    if (!store) {
      return null;
    }
    return safeParse<string>(store.getItem(SELECTED_KEY)) ?? null;
  },
  saveSelectedCharacter(id: string | null): void {
    const store = getStorage();
    if (!store) {
      return;
    }
    if (id) {
      store.setItem(SELECTED_KEY, JSON.stringify(id));
    } else {
      store.removeItem(SELECTED_KEY);
    }
  },
  clear(): void {
    const store = getStorage();
    if (!store) {
      return;
    }
    store.removeItem(STORAGE_KEY);
    store.removeItem(SELECTED_KEY);
  },
};
