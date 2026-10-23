import { resultContainer, dots } from "../dom.js";
import { hashName } from "../color/hash.js";
import { generateColor } from "../color/color.js";

let animationInterval;

export function animateColor(name, finalColor) {
  clearInterval(animationInterval);

  const colorPreview = resultContainer.querySelector("#color-preview");
  const resultHex = resultContainer.querySelector("#result-hex");
  const resultHexSmall = resultContainer.querySelector("#result-hex-small");
  const resultRgb = resultContainer.querySelector("#result-rgb");
  const resultHsl = resultContainer.querySelector("#result-hsl");

  const elements = [
    colorPreview,
    resultHex,
    resultHexSmall,
    resultRgb,
    resultHsl,
  ];

  if (elements.some((element) => !element)) return;

  const updateColor = (color) => {
    colorPreview.style.backgroundColor = color.hex;

    resultHex.textContent = color.hex.toUpperCase();
    resultHexSmall.textContent = color.hex.toUpperCase();

    resultRgb.textContent = `(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`;

    resultHsl.textContent = `(${color.hsl.h}°, ${color.hsl.s}%, ${color.hsl.l}%)`;
  };

  let frame = 0;
  const frames = 14;

  animationInterval = setInterval(() => {
    if (frame >= frames) {
      clearInterval(animationInterval);
      updateColor(finalColor);
      return;
    }

    const temporaryColor = generateColor(hashName(`${name}${frame}`));

    updateColor(temporaryColor);
    frame++;
  }, 70);
}

export function animateColorSpectrum() {
  const colors = [
    "#ef4444", // Red
    "#f97316", // Orange
    "#eab308", // Yellow
    "#22c55e", // Green
    "#06b6d4", // Cyan
    "#3b82f6", // Blue
    "#8b5cf6", // Violet
    "#ec4899", // Pink
  ];

  if (dots.length !== colors.length) return;

  dots.forEach((dot, index) => {
    dot.style.backgroundColor = colors[index];
  });

  setInterval(() => {
    colors.push(colors.shift());

    dots.forEach((dot, index) => {
      dot.style.backgroundColor = colors[index];
    });
  }, 180);
}
