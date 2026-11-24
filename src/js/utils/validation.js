import { nameInput, errorContainer, errorSlot } from "../dom.js";
import { displayError, resultCart } from "../ui/result.js";
import { hashName } from "../color/hash.js";
import { generateColor } from "../color/color.js";
import { animateColor } from "../ui/animation/color-result.js";

export function showNameColor(nameInputValue) {
  const hash = hashName(nameInputValue);
  const color = generateColor(hash);

  resultCart(nameInputValue, color);
  if (window.matchMedia("(max-width: 639px)").matches) {
    setTimeout(() => {
      animateColor(nameInputValue, color);
    }, 100);
  } else {
    animateColor(nameInputValue, color);
  }
}

export function validateForm(e) {
  e.preventDefault();

  const nameInputValue = nameInput.value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  errorSlot.classList.replace("grid-rows-[1fr]", "grid-rows-[0fr]");
  errorContainer.replaceChildren();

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
      "Please use English letters and spaces only.",
    );
    nameInput.focus();
    return;
  }

  nameInput.blur();
  showNameColor(nameInputValue);

  nameInput.value = "";

  return nameInputValue;
}

export function validateName(name) {
  if (!name) {
    return "required";
  }

  if (name.replace(/\s/g, "").length < 3) {
    return "too-short";
  }

  if (!/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(name)) {
    return "invalid-characters";
  }

  return "valid";
}
