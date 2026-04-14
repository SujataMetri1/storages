import { useEffect } from "react";
import UseLocalStorages from "./UseLocalStorages";
export default function ThemeToggle() {
  const [theme, setTheme] = UseLocalStorages("theme", "light");

  // Apply theme on load AND change
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div>
      <h1>{theme} mode</h1>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}