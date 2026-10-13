import { errorContainer } from "../dom.js";

export function displayError(title, description) {
  errorContainer.classList.remove("hidden");
  errorContainer.innerHTML = `
  <div class="animate-error-pop mx-auto mt-3 w-full max-w-2xl rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-sm text-rose-700 shadow-sm backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-950/30 dark:text-rose-300"
    role="alert" aria-live="polite">
    <div class="flex justify-center gap-2">
    <img src=".././src/assets/icons/warning-circle.svg" class="w-5.5"/>
    <span class="font-semibold">${title}</span>
    </div> 
      <p class="mt-1 text-sm">
        ${description}
      </p>
  </div>
  `;
}

export function hideError() {
  errorContainer.classList.add("hidden");
}
