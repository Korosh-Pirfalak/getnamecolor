export function animateColorSpectrum() {
  const dots = document.querySelectorAll(".color-spectrum .spectrum-dot");

  const colors = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#06b6d4",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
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
