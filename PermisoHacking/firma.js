(function () {
  const $ = s => document.querySelector(s), hoja = $('#hoja');
  let idioma = /^en/i.test(navigator.language || '') ? 'en' : 'es', t = TEXTO[idioma];
  let trazos = [], sucio = false, ultimo = null;
  let pedido = null, comprobado = null; // código mandado al correo, y correo ya comprobado
  const valores = {}; // lo escrito se conserva al cambiar de idioma

  function el(etq, props, ...hijos) {
    const e = document.createElement(etq);
    for (const k in props || {}) k in e ? e[k] = props[k] : e.setAttribute(k, props[k]);
    e.append(...hijos.filter(h => h != null)); return e;
  }
  const recuerda = i => { i.addEventListener('input', () => { valores[i.id] = i.type === 'checkbox' ? i.checked : i.value; sucio = true; limpia(i.id); }); return i; };
  function campo(id, texto, tipo, extra) {
    return el('label', { className: 'campo', htmlFor: id }, el('span', {}, texto), recuerda(el('input', { id, type: tipo || 'text', value: valores[id] || '', ...extra })), el('p', { className: 'error', id: 'e-' + id, hidden: true }));
  }
  function elige(id, texto, opciones, alCambiar) {
    const s = el('select', { id }, el('option', { value: '' }, t.eligeTipo), ...opciones.map(([k, n]) => el('option', { value: k }, n)));
    s.value = valores[id] || ''; recuerda(s); s.addEventListener('change', () => alCambiar(s.value));
    return el('label', { className: 'campo', htmlFor: id }, el('span', {}, texto), s, error(id));
  }
  const eligeTipo = () => elige('tipo', t.tipo, t.tipos, v => { $('label[for=negocio]>span').textContent = v === 'persona' ? t.negocioSi : t.negocio; limpia('negocio'); });
  const especial = v => !!v && v !== 'no';
  function opcion(id, contenido, detalle) {
    const c = recuerda(el('input', { type: 'checkbox', id, checked: !!valores[id] }));
    const caja = el('div', { className: 'op' }, el('label', { htmlFor: id }, c, el('span', {}, ...contenido)));
    if (detalle) {
      const d = recuerda(el('input', { id: id + '-d', type: 'text', className: 'detalle', placeholder: detalle, value: valores[id + '-d'] || '', hidden: !c.checked, maxLength: 300, autocapitalize: 'off', autocomplete: 'off' }));
      d.setAttribute('aria-label', detalle); c.addEventListener('change', () => { d.hidden = !c.checked; if (c.checked) d.focus(); });
      caja.append(d);
    }
    caja.append(el('p', { className: 'error', id: 'e-' + id, hidden: true })); return caja;
  }
  const error = id => el('p', { className: 'error', id: 'e-' + id, hidden: true });
  function limpia(id) {
    const base = id.replace(/-d$/, ''); [id, base].forEach(k => { const e = $('#e-' + k), i = $('#' + k); if (e) e.hidden = true; if (i) { i.classList.remove('mal'); i.removeAttribute('aria-invalid'); } });
    const d = $('#' + base + '-d'); if (d) d.classList.remove('mal');
    if (base.startsWith('c-')) $('#e-cosas').hidden = true; if (base.startsWith('n-')) $('#e-niveles').hidden = true;
  }

  function pinta() {
    t = TEXTO[idioma]; document.documentElement.lang = idioma; document.title = t.titulo + ' | NexVision';
    $('#titulo').textContent = t.titulo; $('#entrada').textContent = t.entrada; $('#idioma').textContent = t.otro; $('#idioma').hidden = false;
    const lista = v => el('ul', {}, ...v.map(s => el('li', {}, s)));
    const ficha = (...h) => el('section', { className: 'ficha' }, ...h);
    const lienzo = el('canvas', { id: 'lienzo' }); lienzo.setAttribute('role', 'img'); lienzo.setAttribute('aria-label', t.dedo);
    hoja.replaceChildren(
      ...(AJUSTES.borrador || !AJUSTES.buzon ? [el('div', { className: 'aviso' }, AJUSTES.borrador ? el('b', {}, t.borrador) : null, AJUSTES.buzon ? null : t.prueba)] : []),
      ficha(el('h2', {}, t.quien),
      el('div', { className: 'dos' }, campo('firmante', t.firmante, 'text', { autocomplete: 'name', maxLength: 90 }), campo('cargo', t.cargo, 'text', { autocomplete: 'organization-title', maxLength: 60 }),
        eligeTipo(), campo('negocio', valores.tipo === 'persona' ? t.negocioSi : t.negocio, 'text', { autocomplete: 'organization', maxLength: 120 })), campo('direccion', t.direccion, 'text', { autocomplete: 'street-address', maxLength: 180 }),
      el('div', { className: 'dos' }, campo('telefono', t.telefono, 'tel', { autocomplete: 'tel', maxLength: 30 }), campo('correo', t.correo, 'email', { autocomplete: 'email', autocapitalize: 'off', maxLength: 120 })),
      elige('regulado', t.regulado, t.regulados, v => { $('#reguladoNota').hidden = !especial(v); }), el('p', { className: 'aviso junto', id: 'reguladoNota', hidden: !especial(valores.regulado) }, t.reguladoNota)),
      ficha(el('h2', {}, t.que), ...t.cosas.map(([k, n, d]) => opcion('c-' + k, [el('b', {}, n)], d)), error('cosas'), el('p', { className: 'nota debajo' }, t.queNota), campo('terceros', t.terceros, 'text', { maxLength: 300 }), campo('excluye', t.excluye, 'text', { maxLength: 300 })),
      ficha(el('h2', {}, t.hasta), ...t.niveles.map(([k, n, r, d]) => opcion('n-' + k, [el('b', {}, n), ' ' + r], d)), error('niveles'), el('p', { className: 'nota' }, t.hastaNota)),
      ficha(el('h2', {}, t.cuando), el('div', { className: 'dos' }, campo('desde', t.desde, 'datetime-local'), campo('fin', t.fin, 'datetime-local')), campo('presente', t.presente, 'text', { maxLength: 90 }),
      el('p', { className: 'fijo' }, el('b', {}, t.auditor), t.auditorDato),
      el('p', { className: 'nota' }, t.cuandoNota)),
      ficha(el('h2', {}, t.no), lista(t.noLista)), ficha(el('h2', {}, t.pedimos), lista(t.pedimosLista)),
      ficha(...t.bloques.flatMap(([n, s]) => [el('h3', {}, n), el('p', {}, s)])),
      ficha(el('h2', {}, t.anexo), el('p', {}, t.anexoNota), el('details', { id: 'anexo' }, el('summary', {}, t.anexoVer), el('ol', {}, ...t.condiciones.map(([n, s]) => el('li', {}, el('h3', {}, n), el('p', {}, s)))))),
      ficha(el('h2', {}, t.firma), el('p', { className: 'autorizo' }, t.autorizo), ...t.casillas.map(([k, s]) => opcion('a-' + k, [s])),
      el('div', { className: 'panel', id: 'panel' }, lienzo, el('span', {}, t.dedo)), error('firma'),
      el('button', { type: 'button', className: 'suelto', onclick: () => { trazos = []; dibuja(); } }, t.borrar),
      el('button', { type: 'button', className: 'boton lleno', id: 'enviar', onclick: firmar }, AJUSTES.buzon ? t.enviar : t.enviarPrueba)),
      el('p', { className: 'pie' }, t.marca));
    preparaLienzo(lienzo);
  }

  // Firma con el dedo. Los puntos se guardan en medidas relativas para no perderla al girar el móvil.
  function preparaLienzo(c) {
    let traz = null; const p = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width]; };
    c.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); c.setPointerCapture(e.pointerId); traz = [p(e)]; trazos.push(traz); sucio = true; $('#e-firma').hidden = true; $('#panel').classList.remove('mal'); dibuja(); });
    c.addEventListener('pointermove', e => { if (!traz) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(v => traz.push(p(v))); dibuja(); });
    ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { traz = null; }));
    dibuja();
  }
  function raya(x, esc, dx, dy, grosor) {
    x.lineWidth = grosor; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = '#050505';
    for (const z of trazos) {
      const q = z.map(([a, b]) => [a * esc - dx, b * esc - dy]);
      if (q.length === 1) { x.beginPath(); x.arc(q[0][0], q[0][1], grosor / 2, 0, 7); x.fill(); continue; }
      x.beginPath(); x.moveTo(...q[0]); for (let i = 1; i < q.length - 1; i++) x.quadraticCurveTo(...q[i], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
      x.lineTo(...q[q.length - 1]); x.stroke();
    }
  }
  function dibuja() {
    const c = $('#lienzo'); if (!c) return; const r = c.getBoundingClientRect(), k = Math.min(3, devicePixelRatio || 1);
    c.width = r.width * k; c.height = r.height * k; const x = c.getContext('2d'); x.scale(k, k); raya(x, r.width, 0, 0, 2.6);
  }
  addEventListener('resize', dibuja);
  const largo = () => trazos.reduce((s, z) => { for (let i = 1; i < z.length; i++) s += Math.hypot(z[i][0] - z[i - 1][0], z[i][1] - z[i - 1][1]); return s; }, 0);
  function recorteFirma() {
    const pts = trazos.flat(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), E = 1400, m = 14;
    const x0 = Math.min(...xs) * E - m, y0 = Math.min(...ys) * E - m, c = document.createElement('canvas');
    c.width = Math.max(...xs) * E - x0 + m; c.height = Math.max(...ys) * E - y0 + m; raya(c.getContext('2d'), E, x0, y0, 10); return c;
  }

  function revisa() {
    const v = id => (valores[id] || '').trim(), malos = [];
    const mal = (id, msg, foco) => { const e = $('#e-' + id); e.textContent = msg; e.hidden = false; const f = $('#' + (foco || id)); if (f) { f.classList.add('mal'); f.setAttribute('aria-invalid', 'true'); } malos.push(f || e); };
    ['firmante', 'cargo', 'tipo'].forEach(k => v(k) || mal(k, t.err.vacio)); if (v('tipo') !== 'persona' && !v('negocio')) mal('negocio', t.err.vacio); ['direccion', 'telefono'].forEach(k => v(k) || mal(k, t.err.vacio));
    /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(v('correo')) || mal('correo', t.err.correo); v('regulado') || mal('regulado', t.err.vacio);
    const cosas = {}; t.cosas.forEach(([k]) => { if (valores['c-' + k]) { cosas[k] = v('c-' + k + '-d'); cosas[k] || mal('c-' + k, t.err.detalle, 'c-' + k + '-d'); } });
    Object.keys(cosas).length || mal('cosas', t.err.cosas, 'c-wifi'); ['terceros', 'excluye'].forEach(k => v(k) || mal(k, t.err.nada));
    const niveles = t.niveles.map(n => n[0]).filter(k => valores['n-' + k]); niveles.length || mal('niveles', t.err.niveles, 'n-mirar');
    const cuentas = valores['n-claves'] ? v('n-claves-d') : ''; if (valores['n-claves'] && !cuentas) mal('n-claves', t.err.cuentas, 'n-claves-d');
    const a = new Date(v('desde')), b = new Date(v('fin'));
    isNaN(a) && mal('desde', t.err.vacio);
    if (isNaN(b)) mal('fin', t.err.vacio); else if (b <= a) mal('fin', t.err.fin); else if (b < new Date()) mal('fin', t.err.pasado);
    v('presente') || mal('presente', t.err.vacio);
    t.casillas.forEach(([k]) => valores['a-' + k] || mal('a-' + k, t.err.casilla));
    if (largo() < .25) { mal('firma', t.err.firma, 'panel'); }
    if (malos.length) { malos[0].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); if (malos[0].focus) malos[0].focus({ preventScroll: true }); return null; }
    const fecha = (d, zona) => d.toLocaleString(idioma === 'es' ? 'es-US' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', ...(zona ? { timeZoneName: 'short' } : {}) }).replace(/[\u202f\u00a0]/g, ' ');
    const ahora = new Date(), az = [...crypto.getRandomValues(new Uint8Array(4))].map(n => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[n % 31]).join('');
    const dia = [ahora.getFullYear(), ahora.getMonth() + 1, ahora.getDate()].map(n => String(n).padStart(2, '0')).join('');
    return { id: `NV-${dia}-${az}`, idioma, tipoTexto: t.tipos.find(k => k[0] === v('tipo'))[1], negocio: v('negocio'), direccion: v('direccion'), firmante: v('firmante'), cargo: v('cargo'), telefono: v('telefono'), correo: v('correo'), cosas, niveles, cuentas, terceros: v('terceros'), excluye: v('excluye'), regulado: v('regulado'), reguladoTexto: t.regulados.find(k => k[0] === v('regulado'))[1], presente: v('presente'),
      aparato: navigator.userAgent.slice(0, 220), zona: Intl.DateTimeFormat().resolvedOptions().timeZone || '', comprobado: comprobado && comprobado.correo === v('correo') && comprobado.sello ? { ...comprobado, horaTexto: fecha(new Date(comprobado.hora), true) } : null,
      desdeTexto: fecha(a, true), finTexto: fecha(b, true), firmadoTexto: fecha(ahora, true), firmado: ahora.toISOString(), firma: recorteFirma() };
  }

  async function firmar() {
    const d = revisa(); if (!d) return;
    if (AJUSTES.buzon && (!comprobado || comprobado.correo !== d.correo)) return pideCodigo(d.correo);
    const b = $('#enviar'); b.disabled = true; b.textContent = t.enviando;
    try {
      const pdf = await crearPDF(d, t); ultimo = { d, pdf };
      AJUSTES.buzon ? await enviar() : final(t.listoPrueba);
    } catch (e) { console.error(e); b.disabled = false; b.textContent = AJUSTES.buzon ? t.enviar : t.enviarPrueba; const p = $('#e-firma'); p.textContent = t.fallo; p.hidden = false; }
  }
  // Antes de firmar se comprueba el correo con un código. Si no llega, se puede firmar igual y queda escrito que falta comprobarlo.
  async function llama(cuerpo) {
    const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), 60000);
    try { // text/plain evita una consulta previa que Google no responde
      return await (await fetch(AJUSTES.buzon, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: corte.signal, body: JSON.stringify(cuerpo) })).json();
    } catch (e) { console.error(e); return {}; } finally { clearTimeout(reloj); }
  }
  async function pideCodigo(correo, otro) {
    const b = $('#enviar'), vieja = $('#caja-codigo'); let falla = '';
    if (vieja) vieja.querySelectorAll('button').forEach(x => { x.disabled = true; }); b.disabled = true; b.textContent = t.enviando;
    if (otro || !pedido || pedido.correo !== correo) {
      const r = await llama({ accion: 'codigo', correo, idioma }); pedido = r.ok ? { correo, ticket: r.ticket } : null;
      if (!r.ok) falla = r.error === 'tope' ? t.codTope : t.codFallo;
    }
    const e = $('#enviar'); e.disabled = false; e.textContent = t.enviar; e.hidden = true; $('#caja-codigo')?.remove();
    const i = el('input', { id: 'codigo', type: 'text', inputMode: 'numeric', autocomplete: 'one-time-code', maxLength: 6 }), msg = el('p', { className: 'error', hidden: !falla }, falla); msg.setAttribute('role', 'alert');
    const sigue = () => { caja.remove(); e.hidden = false; firmar(); };
    const boton = el('button', { type: 'button', className: 'boton lleno', onclick: async () => {
      boton.disabled = true; boton.textContent = t.enviando;
      const c = i.value.trim(), r = pedido && /^\d{6}$/.test(c) ? await llama({ accion: 'verifica', correo, ticket: pedido.ticket, codigo: c }) : { error: 'codigo' };
      if (r.ok) { comprobado = { correo, hora: r.hora, sello: r.sello }; pedido = null; return sigue(); }
      boton.disabled = false; boton.textContent = t.codBoton; msg.textContent = r.error === 'codigo' ? t.codMal : t.fallo; msg.hidden = false; i.focus();
    } }, t.codBoton);
    i.addEventListener('keydown', x => { if (x.key === 'Enter') boton.click(); });
    const caja = el('div', { id: 'caja-codigo' }, el('h3', { tabIndex: -1 }, t.codTitulo),
      ...(falla ? [msg] : [el('p', {}, t.codTexto.replace('{correo}', correo)), el('label', { className: 'campo', htmlFor: 'codigo' }, el('span', {}, t.codCampo), i), msg, boton]),
      el('button', { type: 'button', className: 'suelto', onclick: () => pideCodigo(correo, true) }, t.codOtro),
      el('button', { type: 'button', className: 'suelto', onclick: () => { comprobado = { correo }; sigue(); } }, t.codSin));
    e.before(caja); caja.scrollIntoView({ block: 'center' }); (falla ? caja.querySelector('h3') : i).focus({ preventScroll: true });
  }
  async function enviar() {
    const { d, pdf } = ultimo, b64 = await new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = mal; r.readAsDataURL(pdf); });
    const codigo = new URLSearchParams(location.hash.slice(1)).get('c') || '';
    const r = await llama({ codigo, id: d.id, idioma: d.idioma, negocio: d.negocio || d.firmante, firmante: d.firmante, cargo: d.cargo, correo: d.correo, firmado: d.firmado, zona: d.zona, version: AJUSTES.version,
      casillas: t.casillas.map(k => k[0]).join(', '), aparato: d.aparato, terceros: d.terceros, regulado: d.regulado, ...(d.comprobado ? { hora: d.comprobado.hora, sello: d.comprobado.sello } : {}), pdf: b64 });
    if (r.ok) final(r.copia ? t.listoEnviado.replace('{correo}', d.correo) : t.listoNexvision); else final(r.error === 'codigo' ? t.codigoMal : t.fallo, true);
  }
  function final(texto, fallo) {
    const { d, pdf } = ultimo; if (!fallo) sucio = false; $('#idioma').hidden = true;
    const b = el('button', { type: 'button', className: 'boton lleno', onclick: async () => { b.disabled = true; b.textContent = t.enviando; await enviar(); } }, t.reintentar);
    hoja.replaceChildren(el('div', { className: 'fin' }, el('h2', { tabIndex: -1 }, fallo ? t.pendiente : t.listo), el('p', {}, texto), el('p', { className: 'nota' }, `${t.referencia} ${d.id}`), fallo ? b : null,
      el('a', { className: 'boton', id: 'bajar', href: URL.createObjectURL(pdf), download: `${d.id}.pdf` }, t.bajar),
      fallo ? null : el('button', { type: 'button', className: 'suelto', onclick: () => { trazos = []; for (const k in valores) delete valores[k]; ultimo = pedido = comprobado = null; pinta(); scrollTo(0, 0); } }, t.nuevo)));
    scrollTo(0, 0); hoja.querySelector('h2').focus({ preventScroll: true });
  }
  addEventListener('beforeunload', e => { if (sucio) e.preventDefault(); });
  $('#idioma').addEventListener('click', () => { idioma = idioma === 'es' ? 'en' : 'es'; pinta(); });
  pinta();
})();
