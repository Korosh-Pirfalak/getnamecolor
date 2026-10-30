export async function createShareCard(name, color) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const width = 1080;
  const height = 1350;

  canvas.width = width;
  canvas.height = height;

  const hex = color.hex;

  // Determine the best text color for the user's color.
  function getContrastColor(hexColor) {
    const value = hexColor.replace("#", "");
    const r = parseInt(value.slice(0, 2), 16) / 255;
    const g = parseInt(value.slice(2, 4), 16) / 255;
    const b = parseInt(value.slice(4, 6), 16) / 255;

    const linearize = (channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

    const luminance =
      0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);

    return luminance > 0.45 ? "#11152B" : "#FFFFFF";
  }

  const textColor = getContrastColor(hex);

  // Rounded rectangle helper.
  function roundedRect(x, y, w, h, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
  }

  // Draw text with letter spacing.
  function spacedText(text, x, y, spacing, color) {
    ctx.fillStyle = color;

    const characters = [...text];
    const totalWidth =
      characters.reduce((sum, char) => sum + ctx.measureText(char).width, 0) +
      spacing * (characters.length - 1);

    let currentX = x - totalWidth / 2;

    for (const char of characters) {
      ctx.fillText(char, currentX, y);
      currentX += ctx.measureText(char).width + spacing;
    }
  }

  // Background.
  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#05091F");
  background.addColorStop(0.5, "#080D2C");
  background.addColorStop(1, "#020617");

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  // Background ambient light.
  const ambient = ctx.createRadialGradient(540, 650, 100, 540, 650, 800);

  ambient.addColorStop(0, "rgba(35, 45, 150, 0.2)");
  ambient.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, width, height);

  // Decorative circles.
  function drawCircle(x, y, radius, color1, color2) {
    const gradient = ctx.createLinearGradient(
      x - radius,
      y - radius,
      x + radius,
      y + radius,
    );

    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = color1;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.7;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  drawCircle(-5, 35, 160, "#9D35FF", "#1429FF");
  drawCircle(155, 420, 125, "#8B24FF", "#2525FF");
  drawCircle(1080, 1330, 250, "#C12BFF", "#087CFF");

  // Decorative orbit lines.
  ctx.beginPath();
  ctx.arc(540, 470, 555, -0.8, 0.65);
  ctx.strokeStyle = "rgba(20, 80, 255, 0.7)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(500, 700, 620, 1.7, 2.7);
  ctx.strokeStyle = "rgba(60, 40, 255, 0.6)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Small glowing dots.
  function drawDot(x, y, radius, color) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawDot(885, 70, 8, "#14B8FF");
  drawDot(990, 600, 7, "#A855F7");
  drawDot(85, 925, 7, "#6366F1");

  // Main card dimensions.
  const cardX = 125;
  const cardY = 160;
  const cardWidth = 830;
  const cardHeight = 1020;
  const radius = 58;

  // Neon glow behind the card.
  ctx.save();

  roundedRect(cardX, cardY, cardWidth, cardHeight, radius);

  ctx.shadowColor = "#373BFF";
  ctx.shadowBlur = 55;
  ctx.fillStyle = hex;
  ctx.fill();

  ctx.restore();

  // Main card surface: the actual user's name color.
  roundedRect(cardX, cardY, cardWidth, cardHeight, radius);
  ctx.fillStyle = hex;
  ctx.fill();

  // Neon border.
  const borderGradient = ctx.createLinearGradient(
    cardX,
    cardY,
    cardX + cardWidth,
    cardY + cardHeight,
  );

  borderGradient.addColorStop(0, "#F05BFF");
  borderGradient.addColorStop(0.35, "#287BFF");
  borderGradient.addColorStop(0.65, "#16D9FF");
  borderGradient.addColorStop(1, "#A43BFF");

  ctx.save();

  roundedRect(cardX, cardY, cardWidth, cardHeight, radius);
  ctx.strokeStyle = borderGradient;
  ctx.lineWidth = 5;
  ctx.shadowColor = "#28AFFF";
  ctx.shadowBlur = 24;
  ctx.stroke();

  ctx.restore();

  // Top heading.
  const heading = "YOUR NAME COLOR";
  const headingSpacing = 8;

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = '700 27px "Plus Jakarta Sans", Arial, sans-serif';

  const headingWidth =
    [...heading].reduce((sum, char) => sum + ctx.measureText(char).width, 0) +
    headingSpacing * (heading.length - 1);

  const headingLeft = width / 2 - headingWidth / 2;
  const headingRight = width / 2 + headingWidth / 2;

  spacedText(heading, width / 2, 275, headingSpacing, "#FFFFFF");

  // Symmetrical decorative lines.
  const lineGradient = ctx.createLinearGradient(280, 0, 800, 0);
  lineGradient.addColorStop(0, "#B34BFF");
  lineGradient.addColorStop(1, "#19CFFF");

  const lineGap = 26;
  const lineLength = 42;
  const lineY = 270;

  ctx.strokeStyle = lineGradient;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";

  ctx.beginPath();

  // Left line.
  ctx.moveTo(headingLeft - lineGap - lineLength + 28, lineY);
  ctx.lineTo(headingLeft - lineGap - 57, lineY);

  // Right line.
  ctx.moveTo(headingRight + lineGap, lineY);
  ctx.lineTo(headingRight + lineGap + lineLength, lineY);

  ctx.stroke();

  function splitNameIntoLines(name, maxWidth, font) {
    ctx.font = font;

    const words = name.trim().split(/\s+/);
    const lines = [];
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;

      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
        continue;
      }

      if (currentLine) {
        lines.push(currentLine);
        currentLine = "";
      }

      if (ctx.measureText(word).width <= maxWidth) {
        currentLine = word;
        continue;
      }

      // Keep the entire word together.
      // Font size will be adjusted later.
      currentLine = word;
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  }

  // User's name
  const maxTextWidth = 700;
  const maxTextHeight = 325;
  const maxFontSize = 125;
  const minFontSize = 25;

  // Use a little breathing room around the text.
  const targetTextWidth = maxTextWidth * 0.88;

  ctx.save();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let fontSize = maxFontSize;
  let lines = [];

  while (fontSize >= minFontSize) {
    const font = `700 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;

    lines = splitNameIntoLines(name, maxTextWidth, font);

    ctx.font = font;

    const lineHeight = fontSize * 1.15;
    const totalHeight = lines.length * lineHeight;

    const longestLineWidth = Math.max(
      ...lines.map((line) => ctx.measureText(line).width),
    );

    const fitsWidth = longestLineWidth <= targetTextWidth;
    const fitsHeight = totalHeight <= maxTextHeight;

    if (fitsWidth && fitsHeight) {
      break;
    }

    fontSize -= 1;
  }

  const lineHeight = fontSize * 1.15;
  const totalHeight = lines.length * lineHeight;

  const centerY = 520;
  const startY = centerY - totalHeight / 2 + lineHeight / 2;

  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
  ctx.fillStyle = textColor;

  ctx.shadowColor = "rgba(2, 6, 23, 0.3)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 7;

  lines.forEach((line, index) => {
    ctx.fillText(line, width / 2, startY + index * lineHeight - 50);
  });

  ctx.restore();

  // HEX pill.
  const pillX = 395;
  const pillY = 655;
  const pillWidth = 290;
  const pillHeight = 82;

  const pillGradient = ctx.createLinearGradient(
    pillX,
    pillY,
    pillX + pillWidth,
    pillY + pillHeight,
  );

  pillGradient.addColorStop(0, "rgba(140, 40, 255, 0.28)");
  pillGradient.addColorStop(1, "rgba(20, 160, 255, 0.28)");

  roundedRect(pillX, pillY, pillWidth, pillHeight, 42);
  ctx.fillStyle = pillGradient;
  ctx.fill();

  const pillBorder = ctx.createLinearGradient(
    pillX,
    pillY,
    pillX + pillWidth,
    pillY,
  );

  pillBorder.addColorStop(0, "#D75BFF");
  pillBorder.addColorStop(1, "#38BDF8");

  roundedRect(pillX, pillY, pillWidth, pillHeight, 42);
  ctx.strokeStyle = pillBorder;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = '700 38px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.fillText(hex.toUpperCase(), width / 2, 710);

  // Main CTA.
  ctx.save();

  ctx.textAlign = "center";
  ctx.fillStyle = textColor;

  ctx.font = '700 38px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("What color is your name?", width / 2, 835);

  // Social sharing CTA.
  const subtitle = "Find your color. Challenge your friends!";

  let subtitleSize = 26;

  ctx.font = `600 ${subtitleSize}px "Plus Jakarta Sans", Arial, sans-serif`;

  while (ctx.measureText(subtitle).width > 730 && subtitleSize > 19) {
    subtitleSize -= 1;
    ctx.font = `600 ${subtitleSize}px "Plus Jakarta Sans", Arial, sans-serif`;
  }

  ctx.globalAlpha = 0.9;
  ctx.fillText(subtitle, width / 2, 890);

  ctx.restore();

  // Website pill.
  const urlX = 335;
  const urlY = 925;
  const urlWidth = 410;
  const urlHeight = 72;

  const urlGradient = ctx.createLinearGradient(
    urlX,
    urlY,
    urlX + urlWidth,
    urlY,
  );

  urlGradient.addColorStop(0, "rgba(50, 20, 180, 0.25)");
  urlGradient.addColorStop(1, "rgba(0, 130, 255, 0.25)");

  roundedRect(urlX, urlY, urlWidth, urlHeight, 38);
  ctx.fillStyle = urlGradient;
  ctx.fill();

  const urlBorder = ctx.createLinearGradient(urlX, urlY, urlX + urlWidth, urlY);

  urlBorder.addColorStop(0, "#682BFF");
  urlBorder.addColorStop(1, "#00AFFF");

  roundedRect(urlX, urlY, urlWidth, urlHeight, 38);
  ctx.strokeStyle = urlBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Link icon.
  ctx.save();
  ctx.translate(385, 961);
  ctx.rotate(-Math.PI / 4);

  ctx.strokeStyle = textColor;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.roundRect(-13, -7, 25, 14, 7);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-2, 0);
  ctx.lineTo(13, 0);
  ctx.stroke();

  ctx.restore();

  // URL divider.
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.fillRect(410, 945, 2, 32);

  // Website text.
  ctx.font = '600 25px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.fillText("https://nameColor.com", 580, 970);

  // Brand name.
  ctx.font = '400 27px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";

  ctx.fillText("NAME", 490, 1085);

  ctx.font = '700 27px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("COLOR", 590, 1085);

  // Brand tagline.
  ctx.font = '600 14px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillStyle = textColor;

  ctx.fillText("DISCOVER  YOUR  NAME  COLOR", width / 2, 1120);

  // Export PNG.
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not create share card."));
      }
    }, "image/png");
  });
}
