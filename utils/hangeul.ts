import { INITIALS, MEDIALS, FINALS, HANGEUL_BASE } from '../constants';
import { SyllableState } from '../types';

export const composeHangeul = (initial: string, medial: string, final: string = ''): string => {
  const initialIndex = INITIALS.indexOf(initial);
  const medialIndex = MEDIALS.indexOf(medial);
  const finalIndex = FINALS.indexOf(final);

  if (initialIndex === -1 || medialIndex === -1) {
    return '?'; // Invalid composition
  }

  // Formula: ((Initial * 21) + Medial) * 28 + Final + 0xAC00
  const code = ((initialIndex * 21) + medialIndex) * 28 + finalIndex + HANGEUL_BASE;
  return String.fromCharCode(code);
};

export const decomposeHangeul = (char: string): SyllableState | null => {
  const code = char.charCodeAt(0);

  if (code < HANGEUL_BASE || code > HANGEUL_BASE + 11171) {
    return null; // Not a valid Hangeul syllable
  }

  const offset = code - HANGEUL_BASE;
  const finalIndex = offset % 28;
  const medialIndex = ((offset - finalIndex) / 28) % 21;
  const initialIndex = Math.floor((offset - finalIndex) / 28 / 21);

  return {
    initial: INITIALS[initialIndex],
    medial: MEDIALS[medialIndex],
    final: FINALS[finalIndex] || null,
  };
};

export const isHangeulSyllable = (char: string): boolean => {
  const code = char.charCodeAt(0);
  return code >= HANGEUL_BASE && code <= HANGEUL_BASE + 11171;
};
