import { validateForm } from "./utils/validation.js";
import { nameForm, themeToggle, root } from "./dom.js";
import { toggleTheme, saveTheme, updateThemeColor } from "./ui/theme.js";

nameForm.addEventListener("submit", validateForm);

themeToggle.addEventListener("click", () => {
  toggleTheme();

  const theme = root.classList.contains("dark") ? "dark" : "light";

  saveTheme(theme);
  updateThemeColor(theme);
});

// Synchronize the browser theme color on startup
const initialTheme = root.classList.contains("dark") ? "dark" : "light";

updateThemeColor(initialTheme);
