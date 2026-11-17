import {
  shareModal,
  closeShareButton,
  shareImagePreview,
  downloadImageButton,
  copyLinkButton,
} from "../dom.js";

import { createShareCard } from "./share-card.js";
import { getCurrentResult } from "./result.js";
import { copyText } from "../utils/clipboard.js";
import { showToast } from "./toast.js";
import { downloadBlob } from "./share.js";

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
