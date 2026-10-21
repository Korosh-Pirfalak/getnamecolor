import { nameInput, errorContainer } from "../dom.js";
import { displayError, hideElement, resultCart } from "../ui/result.js";
import { hashName } from "../color/hash.js";
import { generateColor } from "../color/color.js";
import { animateColor } from "../ui/color-animation.js";

export function validateForm(e) {
  e.preventDefault();

  const nameInputValue = nameInput.value.trim().toLowerCase();

  hideElement(errorContainer);

  const result = validateName(nameInputValue);

  if (result === "required") {
    displayError(
      "Name is required",
      "Please enter your name to discover your color.",
    );
    nameInput.focus();
    return;
  }

  if (result === "too-short") {
    displayError(
      "Name is too short",
      "Please enter a name with at least 3 characters.",
    );
    nameInput.focus();
    return;
  }

  if (result === "invalid-characters") {
    displayError(
      "Invalid characters",
      "Please use English letters only, without spaces or special characters.",
    );
    nameInput.focus();
    return;
  }

  nameInput.value = "";
  const hash = hashName(nameInputValue);
  const color = generateColor(hash);

  resultCart(nameInputValue, color);
  animateColor(nameInputValue, color);
}

function validateName(name) {
  if (!name) {
    return "required";
  }

  if (name.length < 3) {
    return "too-short";
  }

  if (!/^[a-zA-Z]+$/.test(name)) {
    return "invalid-characters";
  }

  return "valid";
}
