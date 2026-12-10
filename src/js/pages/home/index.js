import { animateColorSpectrum } from "../../ui/animation/color-spectrum.js";
import { validateForm } from "../../utils/validation.js";
import { nameForm } from "../../dom.js";
import { loadNameFromUrl, updateNameUrl } from "../../utils/name-url.js";
import { initShareModal } from "../../ui/share-modal.js";
import { initResultEvents } from "../../ui/result-events.js";
import { initThemeToggle } from "../../ui/theme.js";
import { updateWarningIcon } from "../../ui/result.js";
import { updateToastIcons } from "../../ui/toast.js";
import { initMobileMenu } from "../../ui/mobile-menu.js";

loadNameFromUrl();

nameForm.addEventListener("submit", (event) => {
  const name = validateForm(event);

  if (name) {
    updateNameUrl(name);
  }
});

initThemeToggle(() => {
  updateWarningIcon();
  updateToastIcons();
});

animateColorSpectrum();

initShareModal();
initResultEvents();
initMobileMenu();
