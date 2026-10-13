import { nameInput } from "../dom.js";
import { displayError, hideError } from "../ui/result.js";

export function validateForm(e) {
  e.preventDefault();

  const nameInputValue = nameInput.value.trim();

  hideError();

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
