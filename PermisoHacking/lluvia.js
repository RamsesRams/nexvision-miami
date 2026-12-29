// La misma lluvia de codigo en rojo de la web, detras del titulo.
(function () {
  const c = document.querySelector('.lluvia'), x = c.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const L = '01ABCDEF0123456789<>/{}[]#$%&*+=;:ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ', T = innerWidth < 760 ? 15 : 18; let W = 0, H = 0, g = [], id = 0;
  function medir() { const d = Math.min(devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = 'rgb(33,36,39)'; x.fillRect(0, 0, W, H); g = Array.from({ length: Math.ceil(W / T) }, () => Math.random() * H / T | 0); for (let i = 0; i < 34; i++) paso(); }
  function paso() { x.fillStyle = 'rgba(33,36,39,.11)'; x.fillRect(0, 0, W, H); x.font = `600 ${T}px ui-monospace,Consolas,monospace`; g.forEach((y, i) => { x.fillStyle = Math.random() < .62 ? '#FF1717' : '#7E868B'; x.fillText(L[Math.random() * L.length | 0], i * T, y * T); g[i] = y * T > H && Math.random() > .94 ? 0 : y + 1; }); }
  new ResizeObserver(() => { if (W !== c.clientWidth || H !== c.clientHeight) medir(); }).observe(c);
  new IntersectionObserver(e => { clearInterval(id); if (e[e.length - 1].isIntersecting && !quieto) id = setInterval(paso, 66); }).observe(c);
})();
