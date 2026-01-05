
import { CharacterData } from './types';

export const ALPHABETS: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const NUMBERS: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export const ALL_CHARACTERS: CharacterData[] = [
  ...ALPHABETS.map(char => ({ char, type: 'alphabet' as const })),
  ...NUMBERS.map(char => ({ char, type: 'number' as const }))
];

export const COLORS = [
  'bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-500', 
  'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
  'bg-orange-500', 'bg-cyan-500'
];

export const getCharColor = (char: string) => {
  const index = char.charCodeAt(0) % COLORS.length;
  return COLORS[index];
};
