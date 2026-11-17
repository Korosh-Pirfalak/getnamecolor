import { errorContainer, resultContainer, root, errorSlot } from "../dom.js";
import warningIcon from "../../assets/icons/warning-circle.svg";
import warningDarkIcon from "../../assets/icons/warning-circle-dark.svg";
import copyIcon from "../../assets/icons/copy.svg";
import { smoothScrollTo } from "./smooth-scroll.js";

export function displayError(title, description) {
  // Clear any previously displayed error
  errorContainer.replaceChildren();

  // Create the error card and apply its layout and styling
  const errorCard = document.createElement("div");
  errorCard.className =
    "animate-error-pop mx-auto mt-3 w-full max-w-2xl rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-sm text-rose-700 shadow-sm backdrop-blur-md dark:border-rose-400/20 dark:bg-rose-950/30 dark:text-rose-400";

  // Announce the error to assistive technologies
  errorCard.setAttribute("role", "alert");

  // Create a container for the warning icon and error title
  const heading = document.createElement("div");
  heading.className = "flex justify-center gap-2 items-center";

  // Create the warning icon; its source is set by updateWarningIcon()
  const icon = document.createElement("img");
  icon.alt = "";
  icon.className = "error-icon h-5 w-5";

  // Create the error title
  const titleElement = document.createElement("span");
  titleElement.className = "font-semibold";
  titleElement.textContent = title;

  // Create the error description
  const descriptionElement = document.createElement("p");
  descriptionElement.className = "mt-1 text-sm text-center";
  descriptionElement.textContent = description;

  // Assemble the error card from its elements
  heading.append(icon, titleElement);
  errorCard.append(heading, descriptionElement);

  // Replace the container's contents with the new error card
  errorContainer.replaceChildren(errorCard);
  showElement(errorContainer);

  // Select the warning icon that matches the current theme
  updateWarningIcon();

  // Make the error container visible
  errorSlot.classList.replace("grid-rows-[0fr]", "grid-rows-[1fr]");
}

export function hideElement(element) {
  // Hide the element using Tailwind's hidden utility class
  element.classList.add("hidden");
}

function showElement(element) {
  // Remove the hidden class to make the element visible
  element.classList.remove("hidden");
}

let colorGridObserver;
let currentResult = null;

export function resultCart(name, color) {
  resultContainer.dataset.shareName = name;
  resultContainer.dataset.shareColor = color.hex;
  // Make the result container visible
  showElement(resultContainer);

  currentResult = { name, color };

  // Build the result card's HTML structure
  resultContainer.innerHTML = `
    <div class="result-card-enter overflow-hidden rounded-[2rem] border border-[var(--page-border)] bg-[var(--page-surface)] text-left shadow-2xl">
      <div
        id="color-preview"
        class="relative flex h-72 items-center justify-center overflow-hidden"
      >
        <!-- Decorative circles for the color preview -->
        <div class="absolute -left-24 -top-24 h-64 w-64 rounded-full border border-white/20"></div>

        <div class="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/20"></div>

        <div class="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-2xl"></div>

        <!-- Display the generated color and its HEX value -->
        <div class="relative text-center text-white">
          <p class="text-xs font-bold uppercase tracking-[0.3em] text-white/70">
            Your color
          </p>

          <p
            id="result-hex"
            data-copy-value=""
            class="mt-3 cursor-pointer text-5xl font-black tracking-tight"
          ></p>
        </div>
      </div>

      <div class="p-6 sm:p-8">
        <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <!-- Display the name used to generate the color -->
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-[var(--page-text-muted)]">
              Your name
            </p>

            <h2 id="result-name" class="mt-1 break-words text-2xl font-black text-[var(--page-text)]"></h2>
          </div>

          <!-- Copy the generated color in HEX format -->
          <button
            id="copy-color"
            type="button"
            data-copy-value=""
            class="inline-flex h-11 items-center justify-center gap-2 cursor-pointer rounded-xl border border-[var(--page-border)] bg-[var(--page-surface-soft)] px-4 text-sm font-semibold text-[var(--page-text-secondary)] transition duration-200 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <img
              id="copy-icon"
              alt=""
              class="h-4 w-4 opacity-60 dark:brightness-0 dark:invert"
            />
            Copy color
          </button>
        </div>

        <!-- Display the color values in different formats -->
        <div
        id="color-values-grid"
        class="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <!-- HEX -->
          <button
            type="button"
            data-copy-format="hex"
            data-copy-value=""
            aria-label="Copy HEX color"
            class="w-full cursor-pointer rounded-2xl bg-[var(--page-surface-soft)] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span class="flex items-center justify-between gap-3">
              <span class="text-xs font-medium text-[var(--page-text-muted)]">HEX</span>
              <img
                src=""
                alt=""
                class="h-4 w-4 shrink-0 opacity-60 dark:brightness-0 dark:invert"
              />
            </span>
            <span
              id="result-hex-small"
              class="mt-2 block break-all font-mono text-sm font-bold text-[var(--page-text)]">
            </span>
          </button>

          <!-- RGB -->
          <button
            type="button"
            data-copy-format="rgb"
            data-copy-value=""
            aria-label="Copy RGB color"
            class="w-full cursor-pointer rounded-2xl bg-[var(--page-surface-soft)] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span class="flex items-center justify-between gap-3">
              <span class="text-xs font-medium text-[var(--page-text-muted)]">RGB</span>
              <img
                src=""
                alt=""
                class="h-4 w-4 shrink-0 opacity-60 dark:brightness-0 dark:invert"
              />
            </span>
            <span
              id="result-rgb"
              class="mt-2 block break-words font-mono text-sm font-bold text-[var(--page-text)]">
            </span>
          </button>

          <!-- HSL -->
          <button
            type="button"
            data-copy-format="hsl"
            data-copy-value=""
            aria-label="Copy HSL color"
            class="w-full cursor-pointer rounded-2xl bg-[var(--page-surface-soft)] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span class="flex items-center justify-between gap-3">
              <span class="text-xs font-medium text-[var(--page-text-muted)]">HSL</span>
              <img
                src=""
                alt=""
                class="h-4 w-4 shrink-0 opacity-60 dark:brightness-0 dark:invert"
              />
            </span>
            <span
              id="result-hsl"
              class="mt-2 block break-words font-mono text-sm font-bold text-[var(--page-text)]">
            </span>
          </button>
        </div>
        <div class="mt-6">
          <button
            id="share-color"
            type="button"
            class="inline-flex h-12 w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--page-text)] px-5 text-sm font-bold text-[var(--page-surface)] transition hover:opacity-90"
          >
            <span>Share my color</span>
          </button>
        </div>
      </div>
    </div>
  `;

  observeColorGridLayout();

  // Prepare the color values for display and copying
  const hex = color.hex.toUpperCase();
  const rgb = `(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`;
  const hsl = `(${color.hsl.h}°, ${color.hsl.s}%, ${color.hsl.l}%)`;

  // Keep the displayed RGB format separate from the CSS copy value
  const rgbCopy = `rgb${rgb}`;

  // Build a CSS-compatible HSL value without the display-only degree symbol
  const hslCopy = `hsl(${color.hsl.h}, ${color.hsl.s}%, ${color.hsl.l}%)`;

  // Apply the generated color to the preview background
  const preview = resultContainer.querySelector("#color-preview");
  preview.style.backgroundColor = color.hex;

  // Display the name associated with the generated color
  const resultName = resultContainer.querySelector("#result-name");
  resultName.textContent = name;

  // Display both HEX values
  const hexElements = resultContainer.querySelectorAll(
    "#result-hex, #result-hex-small",
  );

  hexElements.forEach((element) => {
    element.textContent = hex;
  });

  // Set the copy value for each format card
  resultContainer.querySelector("[data-copy-format='hex']").dataset.copyValue =
    hex;

  resultContainer.querySelector("[data-copy-format='rgb']").dataset.copyValue =
    rgbCopy;

  resultContainer.querySelector("[data-copy-format='hsl']").dataset.copyValue =
    hslCopy;

  // Display RGB and HSL values
  resultContainer.querySelector("#result-rgb").textContent = rgb;
  resultContainer.querySelector("#result-hsl").textContent = hsl;

  // Set the main copy button to copy HEX
  const copyButton = resultContainer.querySelector("#copy-color");
  copyButton.dataset.copyValue = hex;

  // Set the copy icons
  resultContainer.querySelector("#copy-icon").src = copyIcon;

  resultContainer.querySelectorAll("[data-copy-format] img").forEach((icon) => {
    icon.src = copyIcon;
  });

  resultContainer.classList.add("is-ready");

  const width = window.innerWidth;

  const offset = width < 640 ? 16 : width < 725 ? 32 : 70;

  const targetY =
    resultContainer.getBoundingClientRect().top + window.scrollY - offset;

  smoothScrollTo(targetY);
}

function observeColorGridLayout() {
  const grid = resultContainer.querySelector("#color-values-grid");
  const hexCard = grid?.querySelector("[data-copy-format='hex']");

  if (!grid || !hexCard) return;

  colorGridObserver?.disconnect();

  colorGridObserver = new ResizeObserver(([entry]) => {
    const isCompact = entry.contentRect.width < 595;

    grid.classList.toggle("sm:grid-cols-2", isCompact);
    grid.classList.toggle("sm:grid-cols-3", !isCompact);

    hexCard.classList.toggle("sm:col-span-2", isCompact);
  });

  colorGridObserver.observe(grid);
}

export function updateWarningIcon() {
  // Find the warning icon in the currently displayed error card
  const icon = errorContainer.querySelector("img");

  // Stop if no warning icon exists
  if (!icon) return;

  // Switch the icon to match the current theme
  icon.src = root.classList.contains("dark") ? warningDarkIcon : warningIcon;
}

export function getCurrentResult() {
  return currentResult;
}
