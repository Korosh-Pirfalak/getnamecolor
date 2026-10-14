import { root, themeColor } from "../dom.js";

export function toggleTheme() {
  const isDark = root.classList.contains("dark");

  root.classList.toggle("dark", !isDark);
}

export function saveTheme(theme) {
  localStorage.setItem("theme", theme);
}

export function updateThemeColor(theme) {
  themeColor?.setAttribute("content", theme === "dark" ? "#09090b" : "#f8f9fc");
}
