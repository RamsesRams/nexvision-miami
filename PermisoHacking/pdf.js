// Dibuja el permiso firmado y lo convierte en PDF aquí mismo, en el móvil. Sin programas de fuera.
(function () {
  const W = 612, H = 792, K = 200 / 72, M = 54, ANCHO = W - 2 * M;
  const T2 = '#474747', NEGRO = '#050505', RAYA = '#d6d6d6', ROJO = '#FF1717';
  const fuente = (peso, t) => `${peso} ${t}px ${peso === 700 ? 'Titular' : 'Texto'}, Arial, sans-serif`;

  function cargarImagen(src) {
    return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
  }

  async function dibujar(d, t) {
    await Promise.all([document.fonts.load('700 20px Titular'), document.fonts.load('400 12px Texto'), document.fonts.load('600 12px Texto')]);
    const logo = await cargarImagen('../assets/logos/NexVision_horizontal_color-fondo-oscuro-sin-r.svg');
    const hojas = []; let c, x, y, letras;

    function hoja() {
      c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(H * K);
      x = c.getContext('2d'); x.scale(K, K); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic';
      letras = []; hojas.push({ c, x, letras }); y = 50;
    }
    const cabe = alto => { if (y + alto > H - 58) hoja(); };
    function pon(s, px, py, peso, tam, color) {
      x.font = fuente(peso, tam); x.fillStyle = color || NEGRO; x.fillText(s, px, py); letras.push([s, px, py, tam]);
    }
    function partir(s, ancho, peso, tam) {
      x.font = fuente(peso, tam); const out = []; let l = '';
      for (let p of String(s).split(/\s+/)) {
        while (x.measureText(p).width > ancho) { // palabra más larga que la línea
          if (l) { out.push(l); l = ''; }
          let n = p.length; while (n > 1 && x.measureText(p.slice(0, n)).width > ancho) n--;
          out.push(p.slice(0, n)); p = p.slice(n);
        }
        const q = l ? l + ' ' + p : p;
        if (x.measureText(q).width > ancho) { out.push(l); l = p; } else l = q;
      }
      if (l) out.push(l); return out;
    }
    function parrafo(s, px, ancho, peso, tam, color, alto) {
      alto = alto || tam * 1.42;
      for (const l of partir(s, ancho, peso, tam)) { cabe(alto); y += alto; pon(l, px, y - alto * .28, peso, tam, color); }
    }
    const raya = (py, color, g) => { x.fillStyle = color; x.fillRect(M, py, ANCHO, g || .75); };
    function titulo(s) { cabe(60); y += 17; parrafo(s, M, ANCHO, 700, 14.5, NEGRO, 18); y += 4; }
    function dato(nombre, valor) {
      const n = partir(nombre, 165, 400, 9.4), v = partir(valor, ANCHO - 180, 600, 10);
      const alto = Math.max(n.length, v.length) * 13.6 + 7; cabe(alto);
      raya(y, RAYA); n.forEach((l, i) => pon(l, M, y + 14 + i * 13.6, 400, 9.4, T2));
      v.forEach((l, i) => pon(l, M + 180, y + 14 + i * 13.6, 600, 10)); y += alto;
    }
    function casilla(si, negrita, resto) {
      x.font = fuente(600, 10); const wn = x.measureText(negrita + ' ').width;
      const lineas = partir(resto || '', ANCHO - 22 - wn, 400, 10); const alto = Math.max(1, lineas.length) * 14 + 5; cabe(alto);
      x.strokeStyle = NEGRO; x.lineWidth = 1; x.strokeRect(M + .5, y + 2.5, 10, 10);
      if (si) { x.lineWidth = 1.8; x.beginPath(); x.moveTo(M + 2.6, y + 7.6); x.lineTo(M + 4.9, y + 10); x.lineTo(M + 8.7, y + 4.8); x.stroke(); }
      const col = si ? NEGRO : '#767676'; pon(negrita, M + 20, y + 11, 600, 10, col);
      lineas.forEach((l, i) => pon(l, M + 20 + wn, y + 11 + i * 14, 400, 10, col)); y += alto;
    }
    function lista(s) {
      const l = partir(s, ANCHO - 14, 400, 9.8), alto = l.length * 13.6 + 3; cabe(alto);
      x.fillStyle = ROJO; x.beginPath(); x.arc(M + 3, y + 7.4, 1.7, 0, 7); x.fill();
      l.forEach((v, i) => pon(v, M + 14, y + 11 + i * 13.6, 400, 9.8)); y += alto;
    }

    hoja();
    x.fillStyle = NEGRO; x.fillRect(0, 0, W, 164);
    x.drawImage(logo, M, 32, 134, 134 * logo.naturalHeight / logo.naturalWidth);
    if (AJUSTES.borrador) {
      x.font = fuente(600, 8.6); const w = x.measureText(t.borrador).width;
      x.fillStyle = '#fff'; x.fillRect(W - M - w - 14, 24, w + 14, 17); pon(t.borrador, W - M - w - 7, 35.6, 600, 8.6);
    }
    pon(t.titulo, M, 108, 700, 26, '#fff'); pon(t.formal, M, 128, 600, 10.4, '#fff'); pon(t.entrada, M, 146, 400, 9.8, '#cfcfcf'); y = 168;

    titulo(t.quien);
    dato(t.firmante, d.firmante); dato(t.cargo, d.cargo); dato(t.tipo, d.tipoTexto); if (d.negocio) dato(t.negocio, d.negocio);
    ['direccion', 'telefono', 'correo'].forEach(k => dato(t[k], d[k])); dato(t.regulado, d.reguladoTexto);
    if (d.regulado !== 'no') { y += 3; parrafo(t.reguladoNota, M, ANCHO, 600, 9.4); }
    titulo(t.que);
    t.cosas.forEach(([k, n]) => casilla(!!d.cosas[k], n + (d.cosas[k] ? ':' : ''), d.cosas[k] || ''));
    parrafo(t.queNota, M, ANCHO, 400, 9.4, T2); y += 7;
    dato(t.terceros, d.terceros); dato(t.excluye, d.excluye);
    titulo(t.hasta);
    t.niveles.forEach(([k, n, r]) => casilla(d.niveles.includes(k), n, r + (k === 'claves' && d.cuentas ? ` ${t.cuentas} ${d.cuentas}` : '')));
    parrafo(t.hastaNota, M, ANCHO, 400, 9.4, T2);
    titulo(t.cuando);
    dato(t.desde, d.desdeTexto); dato(t.fin, d.finTexto); dato(t.presente, d.presente); dato(t.auditor, t.auditorDato);
    parrafo(t.cuandoNota, M, ANCHO, 400, 9.4, T2);
    titulo(t.no); t.noLista.forEach(lista);
    titulo(t.pedimos); t.pedimosLista.forEach(lista);
    y += 8;
    t.bloques.forEach(([n, s]) => {
      const l = partir(s, ANCHO - 120, 400, 9.8), nn = partir(n, 108, 700, 10.6), alto = Math.max(l.length, nn.length) * 13.8 + 12; cabe(alto);
      raya(y, RAYA); nn.forEach((v, i) => pon(v, M, y + 17 + i * 13.8, 700, 10.6)); l.forEach((v, i) => pon(v, M + 120, y + 17 + i * 13.8, 400, 9.8)); y += alto;
    });

    const altoFirma = partir(t.autorizo, ANCHO, 600, 11.4).length * 16 + t.casillas.reduce((n, [, s]) => n + partir(s, ANCHO - 22, 400, 9.6).length * 13.4 + 5, 0) + 160;
    cabe(altoFirma); y += 6; raya(y, NEGRO, 1.5); y += 10;
    parrafo(t.autorizo, M, ANCHO, 600, 11.4, NEGRO, 16); y += 5;
    t.casillas.forEach(([, s]) => { const l = partir(s, ANCHO - 22, 400, 9.6); casilla(true, '', ''); y -= 19; l.forEach((v, i) => pon(v, M + 20, y + 11 + i * 13.4, 400, 9.6)); y += l.length * 13.4 + 5; });
    const f = d.firma, r = Math.min(240 / f.width, 74 / f.height), fw = f.width * r, fh = f.height * r;
    x.drawImage(f, M + 6, y + 80 - fh, fw, fh); y += 84;
    x.fillStyle = NEGRO; x.fillRect(M, y, 262, 1);
    pon(t.firmaCliente, M, y + 13, 400, 9, T2);
    pon(partir(d.negocio ? d.firmante + ', ' + d.negocio : d.firmante, ANCHO, 600, 10.4)[0], M, y + 28, 600, 10.4); pon(`${t.firmado} ${d.firmadoTexto}`, M, y + 42, 400, 9.4, T2);

    // Registro de la firma, y después el anexo de condiciones
    y += 48;
    const filas = [[t.referencia, d.id], [t.regDoc, `${t.formal}. ${t.version} ${AJUSTES.version}`], [t.regFirmante, [d.firmante, d.cargo, d.negocio].filter(Boolean).join(', ')],
      [t.regFecha, d.firmadoTexto + (d.zona ? ` (${d.zona})` : '')], [t.regCorreo, d.comprobado ? t.regSi.replace('{correo}', d.correo).replace('{hora}', d.comprobado.horaTexto) : t.regNo.replace('{correo}', d.correo)],
      [t.regAcepta, t.regAceptaDato], [t.regAparato, d.aparato]];
    cabe(45 + filas.reduce((n, [, v]) => n + partir(v, ANCHO - 180, 600, 10).length * 13.6 + 7, 0)); // el registro va siempre junto
    raya(y, NEGRO, 1.5); y += 4; titulo(t.registro); filas.forEach(([n, v]) => dato(n, v));
    hoja(); parrafo(t.anexo, M, ANCHO, 700, 20, NEGRO, 26); y += 6;
    t.condiciones.forEach(([n, s], i) => {
      const l = partir(s, ANCHO - 20, 400, 9.2), alto = 16 + l.length * 12.8 + 6.5; cabe(alto);
      pon(`${i + 1}`, M, y + 12, 700, 10.2); pon(n, M + 20, y + 12, 700, 10.2); l.forEach((v, j) => pon(v, M + 20, y + 26 + j * 12.8, 400, 9.2)); y += alto;
    });
    hojas.forEach((h, i) => {
      x = h.x; letras = h.letras; raya(H - 44, RAYA);
      pon(`${t.marca} ${t.version} ${AJUSTES.version}`, M, H - 30, 400, 8.4, T2);
      const s = `${t.referencia} ${d.id}   ${t.pagina.replace('{n}', i + 1).replace('{t}', hojas.length)}`;
      x.font = fuente(400, 8.4); pon(s, W - M - x.measureText(s).width, H - 30, 400, 8.4, T2);
    });
    return hojas;
  }

  // PDF a mano: cada hoja es una imagen nítida con el texto invisible encima, para poder buscarlo y copiarlo.
  async function crear(d, t) {
    const hojas = await dibujar(d, t), enc = new TextEncoder(), trozos = [], sitio = []; let pos = 0;
    const mete = b => { if (typeof b === 'string') b = enc.encode(b); trozos.push(b); pos += b.length; };
    const objeto = (n, cab, datos) => {
      sitio[n] = pos; mete(`${n} 0 obj\n${cab}\n`); if (datos) { mete('stream\n'); mete(datos); mete('\nendstream\n'); } mete('endobj\n');
    };
    const latino = s => { const o = []; for (const ch of s) { const n = ch.codePointAt(0); if (ch === '(' || ch === ')' || ch === '\\') o.push(92); o.push(n < 256 ? n : ch === '…' ? 133 : 63); } return o; };
    mete('%PDF-1.4\n'); trozos.push(new Uint8Array([37, 226, 227, 207, 211, 10])); pos += 6;
    const P = i => 4 + i * 3;
    objeto(1, '<< /Type /Catalog /Pages 2 0 R >>');
    objeto(2, `<< /Type /Pages /Count ${hojas.length} /Kids [${hojas.map((_, i) => P(i) + ' 0 R').join(' ')}] >>`);
    objeto(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    for (let i = 0; i < hojas.length; i++) {
      const { c, letras } = hojas[i];
      const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .86)); const jpg = new Uint8Array(await blob.arrayBuffer());
      const b = [...enc.encode(`q ${W} 0 0 ${H} 0 0 cm /I Do Q\nBT 3 Tr\n`)];
      for (const [s, px, py, tam] of letras) { if (!s) continue; b.push(...enc.encode(`/F ${tam} Tf 1 0 0 1 ${px.toFixed(2)} ${(H - py).toFixed(2)} Tm (`), ...latino(s), ...enc.encode(') Tj\n')); }
      b.push(...enc.encode('ET')); const texto = new Uint8Array(b);
      objeto(P(i), `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${P(i) + 1} 0 R /Resources << /Font << /F 3 0 R >> /XObject << /I ${P(i) + 2} 0 R >> >> >>`);
      objeto(P(i) + 1, `<< /Length ${texto.length} >>`, texto);
      objeto(P(i) + 2, `<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
      c.width = c.height = 0;
    }
    const total = 4 + hojas.length * 3, xref = pos;
    mete(`xref\n0 ${total}\n0000000000 65535 f \n` + Array.from({ length: total - 1 }, (_, i) => String(sitio[i + 1]).padStart(10, '0') + ' 00000 n \n').join(''));
    mete(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(trozos, { type: 'application/pdf' });
  }
  window.crearPDF = crear;
})();
