// src/components/ContentArea.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import ThemeToggle from "./ui/ThemeToggle";

export default function ContentArea() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`content-area ${theme}`}>
      <h1>Welcome to Themed App</h1>
      <p>The current theme is: <strong>{theme}</strong></p>

      {/* Deeply nested theme toggle */}
      <ThemeToggle />
    </div>
  );
}
