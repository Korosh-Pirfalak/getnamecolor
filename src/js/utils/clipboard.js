export async function copyText(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Nothing to copy.");
  }

  if (!navigator.clipboard?.writeText) {
    throw new Error("Clipboard API is not available.");
  }

  await navigator.clipboard.writeText(text);
}
