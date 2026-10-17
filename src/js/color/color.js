import { converter, formatHex, clampChroma } from "culori";

const toRgb = converter("rgb");
const toHsl = converter("hsl");

export function generateColor(hash) {
  const unsignedHash = hash >>> 0;

  // 25% of names receive a vivid accent color
  const isVivid = unsignedHash % 4 === 0;

  let hue;
  let lightness;
  let chroma;

  if (isVivid) {
    const vividHues = [0, 30, 55, 125, 215, 290];
    const index = (unsignedHash >>> 8) % vividHues.length;
    const offset = ((unsignedHash >>> 16) & 31) - 16;

    hue = (vividHues[index] + offset + 360) % 360;
    lightness = 0.55 + (((unsignedHash >>> 20) & 0xff) / 255) * 0.2;
    chroma = 0.25 + (((unsignedHash >>> 24) & 0xff) / 255) * 0.15;
  } else {
    hue = (unsignedHash & 0xffff) % 360;
    lightness = 0.55 + (((unsignedHash >>> 16) & 0xff) / 255) * 0.37;
    chroma = 0.16 + (((unsignedHash >>> 24) & 0xff) / 255) * 0.22;
  }

  const mappedOklch = clampChroma(
    { mode: "oklch", l: lightness, c: chroma, h: hue },
    "oklch",
    "rgb",
  );

  const rgbColor = toRgb(mappedOklch);
  const hslColor = toHsl(rgbColor);

  return {
    oklch: mappedOklch,
    hex: formatHex(rgbColor),
    rgb: {
      r: Math.round(rgbColor.r * 255),
      g: Math.round(rgbColor.g * 255),
      b: Math.round(rgbColor.b * 255),
    },
    hsl: {
      h: Math.round(hslColor.h ?? 0),
      s: Math.round(hslColor.s * 100),
      l: Math.round(hslColor.l * 100),
    },
  };
}
