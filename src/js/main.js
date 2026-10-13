import { validateForm } from "./utils/validation.js";
import { nameForm } from "./dom.js";

nameForm.addEventListener("submit", validateForm);
