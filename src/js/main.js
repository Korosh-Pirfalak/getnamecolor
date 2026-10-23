import { validateForm } from "./utils/validation.js";
import { nameForm, themeToggle, root, resultContainer } from "./dom.js";
import { toggleTheme, saveTheme, updateThemeColor } from "./ui/theme.js";
import { showToast } from "./ui/toast.js";
import { animateColorSpectrum } from "./ui/color-animation.js";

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

resultContainer.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof Element)) return;

  const copyTarget = target.closest("[data-copy-value]");

  if (!copyTarget || !resultContainer.contains(copyTarget)) return;

  const value = copyTarget.dataset.copyValue;

  if (!value) return;

  try {
    await navigator.clipboard.writeText(value);
    showToast("Color copied successfully!");
  } catch {
    showToast("Could not copy the color.", "error");
  }
});

animateColorSpectrum();
