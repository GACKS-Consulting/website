"use client";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext({ dark: true, toggleTheme: () => {} });

export function ThemeProvider({
  initialDark,
  children,
}: {
  initialDark: boolean;
  children: React.ReactNode;
}) {
  const [dark, setDark] = useState(initialDark);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";
    document.cookie = `gacks_theme=${next ? "dark" : "light"}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }
  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
