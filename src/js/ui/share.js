import { createShareCard } from "./share-card.js";

function createShareFileName(name) {
  return `namecolor-${name.trim().toLowerCase()}.png`;
}

export function downloadBlob(blob, name) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = objectUrl;
  link.download = createShareFileName(name);

  document.body.append(link);

  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
}

export async function downloadShareCard(name, color) {
  const blob = await createShareCard(name, color);
  downloadBlob(blob, name);
}

export async function shareColor(name, color) {
  if (!navigator.share) {
    return "unsupported";
  }

  const blob = await createShareCard(name, color);

  const file = new File([blob], createShareFileName(name), {
    type: "image/png",
  });

  if (!navigator.canShare?.({ files: [file] })) {
    return "unsupported";
  }

  const shareData = {
    title: `${name}'s NameColor`,
    text: "Just discovered my name color 🎨 What color is your name?",
    url: window.location.href,
    files: [file],
  };

  await navigator.share(shareData);

  return "shared";
}
