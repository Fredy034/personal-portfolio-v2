// Runs before the first paint, so dark mode does not flash white.
// It is a separate file because the Content-Security-Policy in _headers blocks inline scripts.
(() => {
  let theme = null;

  try {
    theme = localStorage.getItem('theme');
  } catch {
    // Storage is blocked: follow the system theme.
  }

  document.documentElement.dataset.theme =
    theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
