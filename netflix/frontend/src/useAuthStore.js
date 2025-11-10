// useAuthStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      users: [],

      // Register new user
      register: (newUser) => {
        const { users } = get();

        // check duplicate email
        if (users.find((u) => u.email === newUser.email)) {
          alert("❌ Email already exists");
          return false;
        }

        const updated = [...users, newUser];
        set({ users: updated });
        console.log("✅ Registered users:", updated);

        return true;
      },

      // Login
      login: (email, password) => {
        const { users } = get();
        console.log("📌 Stored users:", users);

        const foundUser = users.find(
          (u) => u.email === email && u.password === password
        );

        if (foundUser) {
          set({ user: foundUser, isLoggedIn: true });
          console.log("✅ Logged in as:", foundUser);
          return true;
        }

        console.log("❌ Invalid login attempt");
        return false;
      },

      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: "auth-storage", // stored in localStorage
    }
  )
);
