import { nameInput, errorContainer } from "../dom.js";
import { validateName, showNameColor } from "./validation.js";
import { displayError, hideElement } from "../ui/result.js";

export function loadNameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const nameFromUrl = params.get("name");

  if (nameFromUrl === null) return;

  const name = nameFromUrl.trim().toLowerCase();
  const result = validateName(name);

  if (result !== "valid") {
    displayError("Invalid name in link", "The name in this link is invalid.");
    return;
  }

  hideElement(errorContainer);
  nameInput.value = name;
  showNameColor(name);
}

export function updateNameUrl(name) {
  const url = new URL(window.location.href);

  url.searchParams.set("name", name);

  window.history.replaceState({}, "", url);
}
