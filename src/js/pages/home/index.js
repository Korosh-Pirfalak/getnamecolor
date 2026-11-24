import { toggleTheme, saveTheme, updateThemeColor } from "../../ui/theme.js";

import { animateColorSpectrum } from "../../ui/animation/color-spectrum.js";
import { validateForm } from "../../utils/validation.js";
import { nameForm, themeToggle, root } from "../../dom.js";
import { loadNameFromUrl, updateNameUrl } from "../../utils/name-url.js";
import { initShareModal } from "../../ui/share-modal.js";
import { initResultEvents } from "../../ui/result-events.js";

loadNameFromUrl();

nameForm.addEventListener("submit", (event) => {
  const name = validateForm(event);

  if (name) {
    updateNameUrl(name);
  }
});

themeToggle.addEventListener("click", () => {
  toggleTheme();

  const theme = root.classList.contains("dark") ? "dark" : "light";

  saveTheme(theme);
  updateThemeColor(theme);
});

// Synchronize the browser theme color on startup
const initialTheme = root.classList.contains("dark") ? "dark" : "light";

updateThemeColor(initialTheme);

animateColorSpectrum();

initShareModal();
initResultEvents();
