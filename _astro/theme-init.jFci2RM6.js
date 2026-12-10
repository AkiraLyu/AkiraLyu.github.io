// Apply saved theme and sidebar preferences before the first paint.
try {
  const theme = localStorage.getItem('site-theme');
  if (theme === 'light' || theme === 'dark')
    document.documentElement.dataset.theme = theme;
  if (localStorage.getItem('site-sidebar') === 'expanded')
    document.documentElement.dataset.sidebar = 'expanded';
} catch {
  // Storage can be unavailable in restricted browsing contexts.
}
