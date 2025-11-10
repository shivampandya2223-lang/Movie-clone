import { create } from "zustand";
export const useSearchStore = create((set) => ({
  searchMovie: "",
  setSearchMovie: (m) => set({ searchMovie: m }),
}));
