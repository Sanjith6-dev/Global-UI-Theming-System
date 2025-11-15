// src/components/ui/ThemeToggle.jsx
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="toggle-btn">
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}
