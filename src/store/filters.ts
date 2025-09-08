import { create } from "zustand";

/**
 * Generic filter state.
 */
export interface FilterState {
  keyword: string;
  rating: string;
  setKeyword: (keyword: string) => void;
  setRating: (rating: string) => void;
}

/**
 * Zustand store for managing filter state.
 *
 * @returns {FilterState} Current filter values and updater functions.
 *
 * @example
 * const { keyword, rating, setKeyword, setRating } = useFilterStore();
 * setKeyword("example");
 * setRating("5");
 */
export const useFilterStore = create<FilterState>((set) => ({
  keyword: "",
  rating: "",
  setKeyword: (keyword) => set({ keyword }),
  setRating: (rating) => set({ rating }),
}));
