let animationFrameId = null;

export function smoothScrollTo(targetY, duration = 700) {
  // Cancel the previous animation if one is running
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }

  const startY = window.scrollY;
  const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;

  const destination = Math.max(0, Math.min(targetY, maxScrollY));

  const distance = destination - startY;

  // No animation needed if we're already at the destination
  if (Math.abs(distance) < 2) {
    animationFrameId = null;
    return;
  }

  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Fast start, gradual slowdown
    const eased = 1 - Math.pow(1 - progress, 4);

    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant",
    });

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(step);
    } else {
      animationFrameId = null;
    }
  }

  // Start on the next animation frame
  animationFrameId = requestAnimationFrame(step);
}
