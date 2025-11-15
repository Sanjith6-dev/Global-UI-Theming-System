// src/context/ThemeContext.jsx
import { createContext, useState, useMemo } from "react";

// IMPORTANT: Initial value avoids errors if used outside provider
export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Memoized to prevent unnecessary re-renders
  const themeContextValue = useMemo(() => {
    return {
      theme,
      toggleTheme: () => setTheme((prev) => (prev === "light" ? "dark" : "light")),
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

