/* Lo único que comparten las cinco: cargar cada vídeo cuando va a verse, pararlo cuando no, y el aviso de los formularios. */
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tope = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mezcla = (a, b, t) => a + (b - a) * t;
function carga(v) {
  if (v.dataset.ok) return v; v.dataset.ok = 1; v.muted = true; v.loop = !('una' in v.dataset); v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  for (const [e, t] of [['mp4', 'video/mp4; codecs="avc1.640028"'], ['webm', 'video/webm; codecs="vp9"']]) { const s = document.createElement('source'); s.src = '../vid/' + v.dataset.v + '.' + e; s.type = t; v.append(s) }
  v.load(); return v }
const anda = v => { carga(v); if (!quieto) v.play().catch(() => {}) };
const vista = new IntersectionObserver(l => l.forEach(e => { e.target.visto = e.isIntersecting; if ('mano' in e.target.dataset) { if (e.isIntersecting) carga(e.target); return } e.isIntersecting ? anda(e.target) : e.target.pause() }), { rootMargin: '35% 25%' });
document.querySelectorAll('video[data-v]').forEach(v => vista.observe(v));
addEventListener('pointerdown', () => document.querySelectorAll('video[data-v]').forEach(v => { if (v.visto && v.paused && !('mano' in v.dataset)) anda(v) }), { passive: true });
/* 0 cuando la sección pegada empieza, 1 cuando acaba */
const avance = e => { const r = e.getBoundingClientRect(); return tope(-r.top / Math.max(1, r.height - innerHeight)) };
const cerca = (e, m = .3) => { const r = e.getBoundingClientRect(); return r.bottom > -innerHeight * m && r.top < innerHeight * (1 + m) };
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.dispatchEvent(new Event('mandado')); const s = f.querySelector('[role=status]') || document.querySelector('[role=status]'); s.textContent = document.documentElement.lang === 'en' ? 'This is a sample: nothing is sent yet.' : 'Esto es una muestra: todavía no se envía nada.' }));
