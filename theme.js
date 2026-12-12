// Set the page and browser chrome before the stylesheet's first paint, including an offline launch.
(() => {
  const key = 'caucasus-atlas.theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'light' || value === 'dark';
  let preference = null;
  try { const saved = localStorage.getItem(key); if (valid(saved)) preference = saved; }
  catch { /* The switch also works for the current page when browser storage is disabled. */ }

  function apply() {
    const theme = preference || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e1418' : '#f6f7f8');
    window.dispatchEvent(new Event('atlas:themechange'));
  }
  window.addEventListener('atlas:toggletheme', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, preference); } catch { /* Keep the in-memory preference. */ }
    apply();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = valid(event.newValue) ? event.newValue : null;
    apply();
  });
  system.addEventListener('change', () => { if (!preference) apply(); });
  apply();
})();
