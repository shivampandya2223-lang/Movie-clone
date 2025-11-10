import { create } from "zustand";
import { getUserId } from "../userId";

const userId = getUserId(); // unique ID for this user
const STORAGE_KEY = `myList_${userId}`; // key per user

const storedList = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Load the user's list from localStorage

export const myListStore = create((set) => ({
  myList: storedList,

  addToList: (movie) =>
    set((state) => {
      const updated = [...state.myList, movie];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { myList: updated };
    }),

  removeFromList: (movieId) =>
    set((state) => {
      const updated = state.myList.filter((m) => m.id !== movieId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { myList: updated };
    }),
}));
