import { create } from "zustand";

// Get initial theme from localStorage (or fallback to "coffee")
const initialTheme = localStorage.getItem("chat-theme") || "coffee";

export const useThemeStore = create((set) => ({
  theme: initialTheme,
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));
