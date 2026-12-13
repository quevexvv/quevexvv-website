// Normalize old bookmarks without another request or a new history entry.
if (location.protocol !== 'file:' && location.pathname.endsWith('.html')) {
  const canonical = document.querySelector('link[rel="canonical"]');
  const { pathname } = new URL(canonical.href);
  history.replaceState(history.state, '', pathname + location.search + location.hash);
}
