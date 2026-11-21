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

export function shareColor(name, blob) {
  if (!navigator.share || !navigator.canShare || !blob) {
    return null;
  }

  const file = new File([blob], createShareFileName(name), {
    type: "image/png",
  });

  const shareData = {
    title: `
    ${name}'s NameColor`,
    text: `Your name has a color. 🎨

    I just discovered mine with NameColor!

    Find yours 👇`,
    url: window.location.href,
    files: [file],
  };

  if (!navigator.canShare({ files: [file] })) {
    return null;
  }

  return navigator.share(shareData).then(() => "shared");
}
