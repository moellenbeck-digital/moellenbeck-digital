/* Im <head> vor den Styles laden: gespeicherte Auswahl vor dem ersten Bild. */
(() => {
  const root = document.documentElement;
  const key = 'md-theme';
  let theme = 'dark';
  try {
    if (localStorage.getItem(key) === 'light') theme = 'light';
  } catch { /* Auch ohne verfügbaren Speicher bleibt der Schalter bedienbar. */ }

  function apply(value) {
    theme = value === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f8fa' : '#08080a');
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-checked', String(theme === 'light'));
      button.title = theme === 'light' ? 'Zum dunklen Design wechseln' : 'Zum hellen Design wechseln';
    });
    document.querySelectorAll('[data-theme-value]').forEach(label => {
      label.textContent = getComputedStyle(root).getPropertyValue(label.dataset.themeValue).trim();
    });
  }

  apply(theme);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        apply(theme === 'dark' ? 'light' : 'dark');
        try { localStorage.setItem(key, theme); } catch { /* Nur für diesen Seitenaufruf. */ }
      });
    });
    apply(theme);
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
})();
