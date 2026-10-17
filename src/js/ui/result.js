import { errorContainer, resultContainer } from "../dom.js";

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

export function hideElement(element) {
  element.classList.add("hidden");
}

function showElement(element) {
  element.classList.remove("hidden");
}

export function resultCart(name, color) {
  showElement(resultContainer);
  resultContainer.innerHTML = `
  <div
    class="overflow-hidden rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-surface)] text-left shadow-2xl">
    <!-- Color -->

    <div id="color-preview"
        class="relative flex h-72 items-center justify-center overflow-hidden" style="background-color: ${color.hex}"
        <!-- decorative circles -->

        <div class="absolute -left-24 -top-24 h-64 w-64 rounded-full border border-white/20"></div>

        <div class="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/20">
        </div>

        <div
          class="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-2xl">
        </div>

        <div class="relative text-center text-white">
            <p class="text-xs font-bold uppercase tracking-[0.3em] text-white/70">
                Your color
            </p>

            <p id="result-hex" class="mt-3 text-5xl font-black tracking-tight">
                 ${color.hex.toUpperCase()}
            </p>
        </div>
    </div>

    <!-- Data -->

    <div class="p-6 sm:p-8">

        <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <p class="text-xs font-bold uppercase tracking-wider text-[var(--page-text-muted)]">
                    Your name
                </p>

                <h2 id="result-name" class="mt-1 text-2xl font-black text-[var(--page-text)]">
                    ${name}
                </h2>
            </div>

            <button id="copy-color" type="button"
                class="inline-flex h-11 items-center justify-center gap-2 cursor-pointer rounded-xl border border-[var(--page-border)] bg-[var(--page-surface-soft)] px-4 text-sm font-semibold text-[var(--page-text-secondary)] transition duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <!-- Replace with real copy icon -->
                <img src="./src/assets/icons/copy.svg" alt="copy"
                    class="h-4 w-4 opacity-60 dark:brightness-0 dark:invert" />

                Copy color
            </button>
        </div>

        <!-- Values -->

        <div class="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div class="rounded-2xl bg-[var(--page-surface-soft)] p-4">
                <p class="text-xs font-medium text-[var(--page-text-muted)]">
                    HEX
                </p>

                <p id="result-hex-small"
                    class="mt-1 font-mono text-sm font-bold text-[var(--page-text)]">
                    ${color.hex.toUpperCase()}
                </p>
            </div>

            <div class="rounded-2xl bg-[var(--page-surface-soft)] p-4">
                <p class="text-xs font-medium text-[var(--page-text-muted)]">
                    RGB
                </p>

                <p id="result-rgb" class="mt-1 font-mono text-sm font-bold text-[var(--page-text)]">
                    ${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}
                </p>
            </div>

            <div class="col-span-2 rounded-2xl bg-[var(--page-surface-soft)] p-4 sm:col-span-1">
                <p class="text-xs font-medium text-[var(--page-text-muted)]">
                    HSL
                </p>

                <p id="result-hsl" class="mt-1 font-mono text-sm font-bold text-[var(--page-text)]">
                    ${color.hsl.h}°, ${color.hsl.s}%, ${color.hsl.l}%
                </p>
            </div>
        </div>
    </div>
  </div>
  `;
}
