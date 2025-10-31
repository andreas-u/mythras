export interface Character {
  id: string;
  name: string;
  profession: string;
  culture: string;
  age: number;
  strength: number;
  dexterity: number;
  intellect: number;
  willpower: number;
  description: string;
  skills: string[];
}

export type NewCharacter = Omit<Character, 'id'>;
