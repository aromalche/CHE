
export type ViewMode = 'grid' | 'single' | 'scroller';

export interface CharacterData {
  char: string;
  type: 'alphabet' | 'number';
}

export interface GeminiFact {
  char: string;
  fact: string;
  example: string;
}
