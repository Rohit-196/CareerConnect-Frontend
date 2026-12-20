// Removes the splash screen that index.html paints before React loads.

// The splash stays at least this long (counted from the start of the page load)
// so its entrance animation can play instead of flickering on fast loads.
// On a slow load this adds no delay at all.
const MIN_VISIBLE_MS = 500;
const FADE_MS = 500;

export const hideSplash = () => {
  const splash = document.getElementById("splash");
  if (!splash || splash.dataset.hiding) return;

  splash.dataset.hiding = "true";
  clearTimeout(window.__splashTimer);

  const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());

  window.setTimeout(() => {
    splash.classList.add("splash-hide");
    window.setTimeout(() => splash.remove(), FADE_MS);
  }, wait);
};