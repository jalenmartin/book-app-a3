import { atom } from 'jotai';
export const favouritesAtom = atom(); // Shared list of fav books, so every component that uses this sees the same array
// only stores workIds, no default value anymore since it gets filled in from the api