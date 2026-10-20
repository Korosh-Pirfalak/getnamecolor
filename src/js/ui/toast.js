import successIcon from "../../assets/icons/tick-circle.svg";
import successDarkIcon from "../../assets/icons/tick-circle-dark.svg";
import warningIcon from "../../assets/icons/warning-circle.svg";
import warningDarkIcon from "../../assets/icons/warning-circle-dark.svg";
import { root, toastContainer } from "../dom.js";

// Maximum number of toasts displayed at the same time
const MAX_TOASTS = 3;

// Time before a toast starts disappearing (in milliseconds)
const TOAST_DURATION = 30000;

// Duration of the exit animation before removing the toast (in milliseconds)
const EXIT_DURATION = 350;

export function showToast(message, type = "success") {
  // If an identical toast already exists, animate it again instead of creating a duplicate
  const existingToast = [...toastContainer.children].find(
    (item) => item.dataset.message === message && item.dataset.type === type,
  );

  if (existingToast) {
    // Clear previous timers so the toast stays visible for the full duration again
    clearTimeout(existingToast.dismissTimer);
    clearTimeout(existingToast.removeTimer);

    // Remove exit animation classes in case the toast is already disappearing
    existingToast.classList.remove("opacity-0", "translate-x-3");

    // Briefly scale the toast to draw attention to the existing notification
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

    // Restart the dismissal timer
    existingToast.dismissTimer = setTimeout(() => {
      dismissToast(existingToast);
    }, TOAST_DURATION);

    // Stop here to avoid creating a duplicate toast
    return;
  }

  const isSuccess = type === "success";
  const toast = document.createElement("div");

  // Set the toast's layout, appearance, and type-specific colors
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

  // Store the message and type so identical toasts can be detected later
  toast.dataset.message = message;
  toast.dataset.type = type;

  // Use an appropriate accessibility role for the notification
  toast.setAttribute("role", isSuccess ? "status" : "alert");

  // Create the toast icon
  const icon = document.createElement("img");

  // Check the current theme to choose the correct icon variant
  const isDark = root.classList.contains("dark");

  if (isSuccess) {
    icon.src = isDark ? successDarkIcon : successIcon;
  } else {
    icon.src = isDark ? warningDarkIcon : warningIcon;
  }

  // Mark the icon so its source can be updated when the theme changes
  icon.dataset.toastIcon = "true";
  icon.dataset.type = type;
  icon.alt = "";
  icon.className = "h-6 w-6 object-contain";

  // Create the text element and safely insert the message as text
  const text = document.createElement("p");
  text.className = "min-w-0 font-bold w-max";
  text.textContent = message;

  // Add the icon and message to the toast
  toast.append(icon, text);

  // Remove the oldest toast if the maximum number has already been reached
  while (toastContainer.children.length >= MAX_TOASTS) {
    removeToastImmediately(toastContainer.firstElementChild);
  }

  // Add the new toast to the container
  toastContainer.append(toast);

  // Schedule the toast to start disappearing after the specified duration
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
  // Check the current theme
  const isDark = root.classList.contains("dark");

  // Find all toast icons and update them to match the current theme
  toastContainer.querySelectorAll("img[data-toast-icon]").forEach((icon) => {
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
