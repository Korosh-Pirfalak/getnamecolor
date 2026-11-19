import {
  shareModal,
  closeShareButton,
  shareImagePreview,
  downloadImageButton,
  copyLinkButton,
  shareInstagramButton,
  shareXButton,
  shareTelegramButton,
  shareMoreButton,
} from "../dom.js";

import { createShareCard } from "./share-card.js";
import { getCurrentResult } from "./result.js";
import { copyText } from "../utils/clipboard.js";
import { showToast } from "./toast.js";
import { downloadBlob, shareColor } from "./share.js";

async function copyShareLink() {
  try {
    await copyText(window.location.href);
    showToast("Image downloaded and link copied!");
  } catch {
    showToast("Image downloaded. Copy the link manually.");
  }
}

function handleShareFallback(platform, name) {
  downloadBlob(previewBlob, name);

  const url = window.location.href;

  const message =
    "Your name has a color. 🎨\n\n" +
    "I just discovered mine with NameColor!\n\n" +
    "Find yours 👇";

  const encodedMessage = encodeURIComponent(`${message}\n${url}`);
  const encodedUrl = encodeURIComponent(url);

  const shareUrls = {
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(message)}`,
    x: `https://twitter.com/intent/tweet?text=${encodedMessage}`,
  };

  if (platform === "telegram" || platform === "x") {
    window.open(shareUrls[platform], "_blank", "noopener,noreferrer");
    showToast("Image downloaded. Attach it to your post!");
    return;
  }

  if (platform === "instagram") {
    window.open("https://www.instagram.com/", "_blank");

    copyShareLink();

    return;
  }

  copyShareLink();
}

let previewUrl = null;
let previewBlob = null;
let previewRequestId = 0;

export function initShareModal() {
  if (!shareModal || !closeShareButton || !shareImagePreview) {
    return;
  }

  closeShareButton.addEventListener("click", () => {
    shareModal.close();
  });

  shareModal.addEventListener("close", () => {
    previewRequestId++;
    clearPreview();
  });

  downloadImageButton?.addEventListener("click", () => {
    const currentResult = getCurrentResult();

    if (!currentResult || !previewBlob) {
      showToast("Share image is not ready.", "error");
      return;
    }

    try {
      downloadBlob(previewBlob, currentResult.name);
      showToast("Share image downloaded!");
    } catch (error) {
      console.error("Could not download share image:", error);
      showToast("Could not download the image.", "error");
    }
  });

  copyLinkButton?.addEventListener("click", async () => {
    try {
      await copyText(window.location.href);
      showToast("Link copied successfully!");
    } catch (error) {
      console.error("Could not copy share link:", error);
      showToast("Could not copy the link.", "error");
    }
  });

  const shareButtons = [
    { button: shareInstagramButton, platform: "instagram" },
    { button: shareXButton, platform: "x" },
    { button: shareTelegramButton, platform: "telegram" },
    { button: shareMoreButton, platform: "more" },
  ];

  shareButtons.forEach(({ button, platform }) => {
    button?.addEventListener("click", () => {
      const currentResult = getCurrentResult();

      if (!currentResult || !previewBlob) {
        showToast("Share image is not ready.", "error");
        return;
      }

      const result = shareColor(currentResult.name, previewBlob);

      if (!result) {
        handleShareFallback(platform, currentResult.name);
        return;
      }

      result
        .then(() => showToast("Shared successfully!"))
        .catch((error) => {
          if (error.name === "AbortError") return;

          console.error("Could not share:", error);
          showToast("Could not share the image.", "error");
        });
    });
  });
}

export async function openShareModal() {
  if (!shareModal || !shareImagePreview) return;

  const currentResult = getCurrentResult();
  if (!currentResult) return;

  const { name, color } = currentResult;
  const requestId = ++previewRequestId;

  clearPreview();

  if (!shareModal.open) {
    shareModal.showModal();
  }

  try {
    const blob = await createShareCard(name, color);

    if (!shareModal.open || requestId !== previewRequestId) {
      return;
    }

    previewBlob = blob;
    previewUrl = URL.createObjectURL(blob);

    shareImagePreview.src = previewUrl;
    shareImagePreview.classList.remove("hidden");

    if (downloadImageButton) {
      downloadImageButton.disabled = false;
    }
  } catch (error) {
    if (requestId !== previewRequestId) return;

    console.error("Could not generate share preview:", error);
    showToast("Could not generate the share image.", "error");
  }
}

function clearPreview() {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewBlob = null;

  shareImagePreview?.removeAttribute("src");
  shareImagePreview?.classList.add("hidden");

  if (downloadImageButton) {
    downloadImageButton.disabled = true;
  }
}
