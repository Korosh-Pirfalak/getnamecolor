import successIcon from "../../assets/icons/tick-circle.svg";
import successDarkIcon from "../../assets/icons/tick-circle-dark.svg";
import warningIcon from "../../assets/icons/warning-circle.svg";
import warningDarkIcon from "../../assets/icons/warning-circle-dark.svg";
import { root, toastContainer } from "../dom.js";

// Maximum number of toasts displayed at the same time
const MAX_TOASTS = 3;

// Time before a toast starts disappearing (in milliseconds)
const TOAST_DURATION = 3000;

// Duration of the exit animation before removing the toast (in milliseconds)
const EXIT_DURATION = 350;

export function showToast(message, type = "success") {
  // Use the modal container when the modal is open
  const activeToastContainer =
    document.querySelector("#share-modal[open] #modal-toast-container") ||
    toastContainer;

  // Find an identical toast in the active container
  const existingToast = [...activeToastContainer.children].find(
    (item) => item.dataset.message === message && item.dataset.type === type,
  );

  if (existingToast) {
    clearTimeout(existingToast.dismissTimer);
    clearTimeout(existingToast.removeTimer);

    existingToast.classList.remove("opacity-0", "translate-x-3");

    existingToast.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.04)" },
        { transform: "scale(1)" },
      ],
      {
        duration: 300,
        easing: "ease-out",
      },
    );

    existingToast.dismissTimer = setTimeout(() => {
      dismissToast(existingToast);
    }, TOAST_DURATION);

    return;
  }

  const isSuccess = type === "success";
  const toast = document.createElement("div");

  toast.className = [
    "pointer-events-auto",
    "grid",
    "grid-cols-[24px_1fr]",
    "items-center",
    "gap-3",
    "rounded-xl",
    "border",
    "px-4",
    "py-3",
    "text-sm",
    "shadow-lg",
    "backdrop-blur-md",
    "transition-all",
    "duration-300",
    isSuccess
      ? "border-emerald-200 bg-white text-emerald-700 dark:border-emerald-400/20 dark:bg-gray-900 dark:text-emerald-400"
      : "border-rose-200 bg-white text-rose-700 dark:border-rose-400/20 dark:bg-gray-900 dark:text-rose-400",
  ].join(" ");

  toast.dataset.message = message;
  toast.dataset.type = type;

  toast.setAttribute("role", isSuccess ? "status" : "alert");

  const icon = document.createElement("img");
  const isDark = root.classList.contains("dark");

  if (isSuccess) {
    icon.src = isDark ? successDarkIcon : successIcon;
  } else {
    icon.src = isDark ? warningDarkIcon : warningIcon;
  }

  icon.dataset.toastIcon = "true";
  icon.dataset.type = type;
  icon.alt = "";
  icon.className = "h-6 w-6 object-contain";

  const text = document.createElement("p");
  text.className = "min-w-0 w-full break-words font-bold";
  text.textContent = message;

  toast.append(icon, text);

  // Remove the oldest toast when the limit is reached
  while (activeToastContainer.children.length >= MAX_TOASTS) {
    removeToastImmediately(activeToastContainer.firstElementChild);
  }

  // Add the toast to the active container
  activeToastContainer.append(toast);

  toast.dismissTimer = setTimeout(() => {
    dismissToast(toast);
  }, TOAST_DURATION);
}

function dismissToast(toast) {
  // Stop if the toast no longer exists in the document
  if (!toast?.isConnected) return;

  // Clear the dismissal timer
  clearTimeout(toast.dismissTimer);

  // Start the exit animation
  toast.classList.add("opacity-0", "translate-x-3");

  // Clear any previously scheduled removal
  clearTimeout(toast.removeTimer);

  // Remove the toast after the exit animation finishes
  toast.removeTimer = setTimeout(() => {
    toast.remove();
  }, EXIT_DURATION);
}

function removeToastImmediately(toast) {
  // Stop if there is no toast to remove
  if (!toast) return;

  // Clear both timers to prevent callbacks from running after removal
  clearTimeout(toast.dismissTimer);
  clearTimeout(toast.removeTimer);

  // Remove the toast immediately without an exit animation
  toast.remove();
}

export function updateToastIcons() {
  const isDark = root.classList.contains("dark");

  document.querySelectorAll("img[data-toast-icon]").forEach((icon) => {
    const isSuccess = icon.dataset.type === "success";

    icon.src = isSuccess
      ? isDark
        ? successDarkIcon
        : successIcon
      : isDark
        ? warningDarkIcon
        : warningIcon;
  });
}
