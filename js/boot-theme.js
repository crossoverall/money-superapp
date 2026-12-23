// Synchronous theme and language pre-initialization (prevents FOUC under strict CSP)
try {
  const t = localStorage.getItem('moneySuperapp.theme');
  if (t) document.documentElement.dataset.theme = t;
  const l = localStorage.getItem('moneySuperapp.lang');
  if (l) document.documentElement.lang = l;
} catch (_e) {}
