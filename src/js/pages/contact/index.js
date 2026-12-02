import "../static-page/index.js";
import QRCode from "qrcode";

// =======================================================
// QR CODE GENERATION
// =======================================================

const walletCards = document.querySelectorAll("[data-wallet-card]");

const qrOptions = {
  width: 192,
  margin: 1,
  errorCorrectionLevel: "M",

  color: {
    dark: "#111827",
    light: "#ffffff",
  },
};

async function generateWalletQrCodes() {
  for (const card of walletCards) {
    const addressElement = card.querySelector("[data-wallet-address]");
    const canvas = card.querySelector("[data-qr-code]");
    const fallback = card.querySelector("[data-qr-fallback]");

    const address = addressElement?.textContent.trim();

    if (!address || !canvas) continue;

    try {
      await QRCode.toCanvas(canvas, address, qrOptions);
    } catch (error) {
      console.error("Failed to generate wallet QR code:", error);

      canvas.classList.add("hidden");
      fallback?.classList.remove("hidden");
    }
  }
}

// =======================================================
// CLIPBOARD
// =======================================================

async function copyText(text) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for browsers without the Clipboard API.

  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.setAttribute("readonly", "");

  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";

  document.body.appendChild(textarea);

  textarea.select();

  const copied = document.execCommand("copy");

  textarea.remove();

  if (!copied) {
    throw new Error("Clipboard copy failed.");
  }
}

// =======================================================
// COPY WALLET ADDRESS
// =======================================================

function initWalletCopyButtons() {
  walletCards.forEach((card) => {
    const addressElement = card.querySelector("[data-wallet-address]");
    const copyButton = card.querySelector("[data-copy-button]");
    const copyLabel = card.querySelector("[data-copy-label]");
    const copyStatus = card.querySelector("[data-copy-status]");

    if (!addressElement || !copyButton || !copyLabel) return;

    const address = addressElement.textContent.trim();
    const originalLabel = copyLabel.textContent;

    let resetTimeout;

    copyButton.addEventListener("click", async () => {
      try {
        await copyText(address);

        copyLabel.textContent = "Copied!";
        copyStatus.textContent = "Wallet address copied to clipboard.";

        window.clearTimeout(resetTimeout);

        resetTimeout = window.setTimeout(() => {
          copyLabel.textContent = originalLabel;
        }, 1800);
      } catch (error) {
        console.error("Failed to copy wallet address:", error);

        copyLabel.textContent = "Copy failed";
        copyStatus.textContent =
          "Unable to copy the address. Please select and copy it manually.";

        window.clearTimeout(resetTimeout);

        resetTimeout = window.setTimeout(() => {
          copyLabel.textContent = originalLabel;
        }, 2200);
      }
    });
  });
}

// =======================================================
// INITIALIZATION
// =======================================================

generateWalletQrCodes();
initWalletCopyButtons();
