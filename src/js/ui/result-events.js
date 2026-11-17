import { resultContainer } from "../dom.js";
import { copyText } from "../utils/clipboard.js";
import { showToast } from "./toast.js";
import { getCurrentResult } from "./result.js";
import { openShareModal } from "./share-modal.js";

export function initResultEvents() {
  resultContainer.addEventListener("click", async (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const copyTarget = target.closest("[data-copy-value]");

    if (copyTarget && resultContainer.contains(copyTarget)) {
      const value = copyTarget.dataset.copyValue;

      if (!value) return;

      try {
        await copyText(value);
        showToast("Color copied successfully!");
      } catch {
        showToast("Could not copy the color.", "error");
      }

      return;
    }

    const shareButton = target.closest("#share-color");

    if (!shareButton) return;

    if (!getCurrentResult()) return;

    try {
      await openShareModal();
    } catch (error) {
      console.error("Could not open share modal:", error);
      showToast("Could not open the share window.", "error");
    }
  });
}
