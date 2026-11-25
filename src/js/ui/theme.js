const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector("meta[name='theme-color']");

export function getCurrentTheme() {
  return root.classList.contains("dark") ? "dark" : "light";
}

export function saveTheme(theme) {
  localStorage.setItem("theme", theme);
}

export function updateThemeColor(theme) {
  themeColor?.setAttribute("content", theme === "dark" ? "#09090b" : "#f8f9fc");
}

function updateThemeToggleLabel(theme) {
  themeToggle?.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
}

export function initThemeToggle(onChange) {
  if (!themeToggle) return;

  const initialTheme = getCurrentTheme();

  updateThemeColor(initialTheme);
  updateThemeToggleLabel(initialTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";

    root.classList.toggle("dark", nextTheme === "dark");

    saveTheme(nextTheme);
    updateThemeColor(nextTheme);
    updateThemeToggleLabel(nextTheme);

    onChange?.(nextTheme);
  });
}
