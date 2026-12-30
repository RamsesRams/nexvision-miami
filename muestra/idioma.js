/* Idioma: manda lo que la persona elige; si no ha elegido, el del móvil (español si lo tiene en español, inglés en cualquier otro caso). */
(() => {
  const K = 'maison-idioma'; let dicho = null;
  try { dicho = localStorage.getItem(K) } catch {}
  if (location.search === '?es') { dicho = 'es'; try { localStorage.setItem(K, 'es'); history.replaceState(null, '', location.pathname + location.hash) } catch {} }
  const suyo = /^es\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '') ? 'es' : 'en';
  if (document.documentElement.lang === 'es' && (dicho || suyo) === 'en') { document.documentElement.style.visibility = 'hidden'; location.replace('en.html' + location.hash) }
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-idi]'); if (a) try { localStorage.setItem(K, a.dataset.idi) } catch {} }, true);
})();
