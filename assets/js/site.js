(function(){
  var root=document.documentElement,doc=document;
  /* Idioma */
  var els=[].slice.call(doc.querySelectorAll('[data-es]')),en=false,lb=doc.getElementById('lang');
  var T={es:'NexVision | Marketing, webs, IA y ciberseguridad en Miami',en:'NexVision | Marketing, websites, AI & cybersecurity in Miami'};
  function setLang(v){en=v;els.forEach(function(e){e.innerHTML=e.getAttribute(v?'data-en':'data-es')});root.lang=v?'en':'es';doc.title=T[root.lang];lb.textContent=v?'ES':'EN';
    [].slice.call(doc.querySelectorAll('.step .mono')).forEach(function(m,i){m.textContent=(v?'STEP 0':'PASO 0')+(i+1)});
    buildReport();if(typeof sOn!=='undefined'&&sOn)sPlay(0);if(typeof sxRender==='function'&&sxT)sxRender()}
  lb.addEventListener('click',function(){setLang(!en)});

  /* Barra y menú */
  var nav=doc.getElementById('nav');
  function onS(){nav.classList.toggle('solid',scrollY>30)}onS();addEventListener('scroll',onS,{passive:true});
  var bu=doc.getElementById('burger');
  bu.addEventListener('click',function(){var o=doc.body.classList.toggle('menu-open');bu.setAttribute('aria-expanded',o)});
  [].slice.call(doc.querySelectorAll('.sheet a')).forEach(function(a){a.addEventListener('click',function(){doc.body.classList.remove('menu-open');bu.setAttribute('aria-expanded','false')})});

  /* Código de tiempo REC */
  var tc=doc.getElementById('tc'),t0=performance.now();
  function pad(n){return(n<10?'0':'')+n}
  (function tick(){var s=(performance.now()-t0)/1000,f=Math.floor((s%1)*24);tc.textContent='REC '+pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(Math.floor(s)%60)+':'+pad(f);requestAnimationFrame(tick)})();

  /* Marcas de la lente */
  var g=doc.getElementById('ticks'),ns='http://www.w3.org/2000/svg';
  for(var i=0;i<120;i++){var l=doc.createElementNS(ns,'line'),a=i*3*Math.PI/180,r1=i%10?188:182,r2=196;l.setAttribute('x1',200+r1*Math.cos(a));l.setAttribute('y1',200+r1*Math.sin(a));l.setAttribute('x2',200+r2*Math.cos(a));l.setAttribute('y2',200+r2*Math.sin(a));l.setAttribute('stroke',i%30?'rgba(5,5,5,.35)':'#FF1717');l.setAttribute('stroke-width',i%10?1:2);g.appendChild(l)}
  var lens=doc.getElementById('lens'),iso=doc.getElementById('lensIso');
  if(matchMedia('(hover:hover)').matches){addEventListener('mousemove',function(e){var r=lens.getBoundingClientRect(),x=(e.clientX-(r.left+r.width/2))/r.width,y=(e.clientY-(r.top+r.height/2))/r.height;iso.style.transform='translate('+(x*18)+'px,'+(y*18)+'px)'},{passive:true})}

  /* Aparecer al bajar */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  [].slice.call(doc.querySelectorAll('.rv,#steps')).forEach(function(x){io.observe(x)});

  /* Informe de seguridad (ejemplo) */
  var R={es:[['00:01','Mapa de lo que tu empresa tiene a la vista','ok','HECHO'],['00:04','14 subdominios encontrados · 1 panel de pruebas olvidado','md','MEDIO'],['00:09','Correo: cualquiera puede escribir en tu nombre','hi','ALTO'],['00:13','Tienda: el cupón se puede aplicar dos veces','hi','ALTO'],['00:18','Copia de la base de datos a la vista','hi','ALTO'],['00:22','Inicio de sesión sin límite de intentos','md','MEDIO'],['00:27','Certificados y dominio: caducan en 21 días','md','MEDIO'],['00:31','Cada fallo, con su prueba y su arreglo','ok','LISTO']],
         en:[['00:01','Map of everything your company has exposed','ok','DONE'],['00:04','14 subdomains found · 1 forgotten test panel','md','MEDIUM'],['00:09','Email: anyone can send messages as you','hi','HIGH'],['00:13','Store: a coupon can be applied twice','hi','HIGH'],['00:18','Database backup publicly reachable','hi','HIGH'],['00:22','Login with no attempt limit','md','MEDIUM'],['00:27','Certificates and domain: expire in 21 days','md','MEDIUM'],['00:31','Every issue, with proof and a fix','ok','READY']]};
  var S={es:['Altos','Medios','Arreglos'],en:['High','Medium','Fixes']};
  var cb=doc.getElementById('cbody'),started=false,timers=[];
  function buildReport(){timers.forEach(clearTimeout);timers=[];var k=root.lang==='en'?'en':'es',h='';
    R[k].forEach(function(r){h+='<div class="row"><span class="d">'+r[0]+'</span><span class="x">'+r[1]+'</span><span class="s '+r[2]+'">'+r[3]+'</span></div>'});
    h+='<div class="sum"><div><b>3</b><small>'+S[k][0]+'</small></div><div><b>3</b><small>'+S[k][1]+'</small></div><div><b>8</b><small>'+S[k][2]+'</small></div></div><p class="note">'+(k==='en'?'Illustrative example. Real findings depend on each business.':'Ejemplo ilustrativo. Lo que se encuentra depende de cada negocio.')+'</p>';
    cb.innerHTML=h;if(started)playReport(true)}
  function playReport(fast){var rows=[].slice.call(cb.querySelectorAll('.row')),sum=cb.querySelector('.sum');
    rows.forEach(function(r,i){timers.push(setTimeout(function(){r.classList.add('show')},fast?0:300+i*650))});
    timers.push(setTimeout(function(){sum.classList.add('show')},fast?0:300+rows.length*650+200))}
  var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!started){started=true;playReport(false);io2.disconnect()}},{threshold:.3});
  io2.observe(doc.getElementById('console'));

  /* Chat del agente */
  var msgs=[].slice.call(doc.querySelectorAll('#chat .msg')),ty=doc.getElementById('typing'),chatOn=false;
  function playChat(){var t=200;msgs.forEach(function(m){var out=m.classList.contains('out')||m.classList.contains('card');
      if(out){setTimeout(function(){ty.classList.add('show');m.parentNode.insertBefore(ty,m)},t);t+=900;setTimeout(function(){ty.classList.remove('show')},t)}
      setTimeout(function(){m.classList.add('show')},t);t+=out?1100:900})}
  var io3=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!chatOn){chatOn=true;playChat();io3.disconnect()}},{threshold:.35});
  io3.observe(doc.getElementById('chat'));

  /* Lluvia tipo Matrix, en rojo */
  var cv=doc.getElementById('rain'),cx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W,H,cols,drops,fs=16,run=false,last=0;
  var CH='01ABCDEF0123456789<>/{}[]#$%&*+=;:ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ'.split('');
  function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);fs=W<600?14:17;cols=Math.ceil(W/fs);drops=[];for(var i=0;i<cols;i++)drops[i]=Math.random()*-H/fs;cx.fillStyle='#F5F5F5';cx.fillRect(0,0,W,H)}
  function draw(t){if(!run)return;requestAnimationFrame(draw);if(t-last<50)return;last=t;
    cx.fillStyle='rgba(245,245,245,.09)';cx.fillRect(0,0,W,H);cx.font=fs+'px Mono, ui-monospace, monospace';
    for(var i=0;i<cols;i++){var y=drops[i]*fs;if(y>0){var c=CH[(Math.random()*CH.length)|0],r=Math.random();
      cx.fillStyle=r<.45?'#FF1717':(r<.5?'#0A0A0A':'#c4c4c4');cx.fillText(c,i*fs,y)}
      if(y>H&&Math.random()>.972)drops[i]=0;drops[i]+=1}}
  function still(){size();cx.font=fs+'px monospace';for(var i=0;i<cols;i++)for(var j=0;j<H/fs;j++)if(Math.random()<.07){cx.fillStyle=Math.random()<.45?'#FF1717':'#c4c4c4';cx.fillText(CH[(Math.random()*CH.length)|0],i*fs,j*fs)}}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){still()}else{
    var io4=new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){run=true;size();requestAnimationFrame(draw)}else if(!v){run=false}},{threshold:0});
    io4.observe(cv);addEventListener('resize',function(){if(run)size()})}

  /* Buscador animado */
  var SQ={es:[['«especialista en tu sector en Miami»',[['Tu competencia','yes','APARECE'],['Otra empresa','yes','APARECE'],['Tu negocio','no','NO APARECE']],'Pregunta a ChatGPT: «¿quién es el mejor en Miami?» · Responde con otros tres nombres. El tuyo no está.'],
             ['«especialista en tu sector en Miami»',[['Tu negocio','yes','1.º'],['Tu competencia','no','2.º'],['Otra empresa','no','3.º']],'Pregunta a ChatGPT: «¿quién es el mejor en Miami?» · Ahora te nombra a ti, con tus reseñas y tu web.']],
          en:[['"best in your industry in Miami"',[['Your competitor','yes','SHOWS UP'],['Another company','yes','SHOWS UP'],['Your business','no','NOT THERE']],'Ask ChatGPT: "who\'s the best in Miami?" · It answers with three other names. Yours isn\'t there.'],
             ['"best in your industry in Miami"',[['Your business','yes','#1'],['Your competitor','no','#2'],['Another company','no','#3']],'Ask ChatGPT: "who\'s the best in Miami?" · Now it names you, with your reviews and your website.']]};
  var sq=doc.getElementById('sq'),sres=doc.getElementById('sres'),sOn=false,sT=[];
  function sClear(){sT.forEach(clearTimeout);sT=[]}
  function sPlay(n){sClear();var k=root.lang==='en'?'en':'es',d=SQ[k][n],t=0;sq.textContent='';sres.innerHTML='';
    for(var i=1;i<=d[0].length;i++)(function(i){sT.push(setTimeout(function(){sq.textContent=d[0].slice(0,i)},t+=45))})(i);
    t+=400;d[1].forEach(function(r){sT.push(setTimeout(function(){var e=doc.createElement('div');e.className='it';e.innerHTML='<span>'+r[0]+'</span><b class="'+r[1]+'">'+r[2]+'</b>';sres.appendChild(e);requestAnimationFrame(function(){e.classList.add('show')})},t+=450))});
    sT.push(setTimeout(function(){var e=doc.createElement('div');e.className='ai';e.innerHTML='<small>'+(k==='en'?(n?'AFTER':'TODAY'):(n?'DESPUÉS':'HOY'))+'</small>'+d[2];sres.appendChild(e);requestAnimationFrame(function(){e.classList.add('show')})},t+=600));
    sT.push(setTimeout(function(){sPlay(n?0:1)},t+3800))}
  var io5=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!sOn){sOn=true;sPlay(0)}},{threshold:.3});
  io5.observe(doc.getElementById('search'));

  /* Movimiento suave de la foto del rodaje */
  var sb=doc.querySelector('.shoot-bg img'),sh=doc.querySelector('.shoot');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('scroll',function(){var r=sh.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;sb.style.transform='translateY('+(-(r.top/innerHeight)*8-8)+'%)'},{passive:true});

  /* Diagnóstico: filas una a una */
  var au=doc.querySelector('.audit');if(au){doc.querySelectorAll('.ar').forEach(function(r,i){r.style.transitionDelay=(i*.12)+'s'});
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){au.classList.add('in');o.disconnect()}},{threshold:.25}).observe(au)}

  /* Explorador de seguridad */
  var SX={es:[
    ['Reconocimiento','Reconocimiento y mapa de superficie','El primer paso de todo trabajo. Te lo quedas aunque el encargo se quede ahí.',['Subdominios por diccionario, registros de certificados, DNS y fuentes abiertas.','Servidores y servicios expuestos, contrastados con lo que crees tener abierto.','Tecnologías y versiones, paneles de administración y entornos de pruebas olvidados.','Correo y DNS: SPF, DKIM, DMARC, comodines y zonas mal cerradas.','Certificados: cadena, algoritmos débiles y caducidades.','Copias de seguridad, repositorios y ficheros de entorno a la vista.','Claves y tokens en código público.','Personal expuesto: la base de cualquier suplantación.']],
    ['Aplicaciones web','Auditoría de aplicaciones web','El núcleo del trabajo. Pruebas manuales en cada función, más allá de lo que ve un escáner.',['<b>Inyección:</b> SQL en todas sus variantes, NoSQL, plantillas, comandos, XML externo y deserialización.','<b>Acceso y sesión:</b> usuarios enumerables, fuerza bruta, salto del doble factor, recuperación de contraseña y tokens.','<b>Control de acceso:</b> ver y tocar datos de otros, funciones de administrador abiertas y APIs internas sin llave.','<b>Lógica de negocio:</b> precios, cupones encadenados, cantidades negativas, devoluciones y condiciones de carrera.','<b>Navegador:</b> XSS almacenado, reflejado y DOM, CSRF, clickjacking y CORS mal abierto.','<b>Servidor:</b> cabeceras, TLS, request smuggling en HTTP/1.1 y HTTP/2, envenenamiento de caché y SSRF hacia la red interna.']],
    ['APIs','APIs y servicios web','Cada punto de la API, con sus permisos, probado uno a uno.',['Rutas y versiones documentadas, y las que se olvidaron.','Autorización por objeto y por función en cada punto.','Esquemas y validaciones que el cliente puede saltarse.','Límites de peticiones y de tamaño, y abuso de los que no existen.','Tokens sin caducidad o con permisos de más.','Integraciones de terceros y retornos de autorización manipulables.']],
    ['Correo y marca','Correo y suplantación de marca','Que nadie pueda escribir a tus clientes haciéndose pasar por ti.',['SPF, DKIM y DMARC: alineación y política real.','Subdominios fuera de la política: la vía clásica del correo falso con tu marca.','Envío de prueba con remitente falsificado, desde un dominio nuestro controlado.','Listas negras y reputación de la IP de envío.','Robo de cuentas a través de la recuperación por correo.','Correos de administración y facturación que no se puedan falsificar.']],
    ['Wifi y accesos','Redes inalámbricas y accesos','Para oficinas y locales: lo que se ve desde la calle.',['Hasta dónde llega tu red desde fuera.','Captura del saludo de conexión y análisis del protocolo.','Claves débiles en las redes de invitados y de empleados.','Redes separadas, aislamiento entre clientes y portal cautivo.','Contraseñas de fábrica en el router y los puntos de acceso.']],
    ['Secretos y proveedores','Secretos, dependencias y cadena de suministro','Lo que se escapa por el código y por los proveedores.',['Claves y tokens en JavaScript, repositorios y apps.','Dependencias vulnerables y abandonadas.','CDN y cortafuegos: reglas flojas, modo solo aviso y salto por el origen.','Producción alcanzable desde pruebas y credenciales compartidas.','Permisos en la nube, con credenciales de solo lectura.','Copias de seguridad que no deben verse desde fuera.']],
    ['Apps','Apps móviles y de escritorio','Lo que la app guarda, envía y deja ver.',['Paquete instalable: permisos, direcciones y claves dentro.','Validación en el servidor frente a la que solo vive en la app.','Almacenamiento local, capturas y registros.','Enlaces profundos y retornos de inicio de sesión.','Firma y actualizaciones.']],
    ['Sistemas con IA','Sistemas con inteligencia artificial','Tu asistente, probado como lo probaría alguien con malas intenciones.',['Inyección de instrucciones en el asistente y sus herramientas.','Fugas del mensaje de sistema y de datos de otros usuarios.','Abuso de las herramientas conectadas: ficheros, servicios y ejecución.','Límites de uso y de coste, y cómo se saltan.','Qué se guarda de cada conversación y quién lo lee.','Que no se crea nada del usuario sin comprobarlo.']],
    ['Vigilancia','Vigilancia continua','Cada mes, para quien ya tiene la casa en orden.',['Estado diario de tus webs: caídas, cambios y certificados nuevos.','Hosts y certificados que aparecen sin que nadie los pida.','Vulnerabilidades de lo que usas tú y tu proveedor.','Credenciales filtradas y menciones de tu marca en foros.','Cambios no autorizados en el código de tu web.','Aviso antes de que caduquen dominio y certificados.','Informe corto: qué cambió y qué corregir.']]],
   en:[
    ['Recon','Reconnaissance and surface map','Step one of every engagement. You keep it even if we stop there.',['Subdomains by wordlist, certificate logs, DNS and open sources.','Exposed servers and services, checked against what you think is open.','Technologies and versions, admin panels and forgotten test environments.','Email and DNS: SPF, DKIM, DMARC, wildcards and loose zones.','Certificates: chain, weak algorithms and expiry dates.','Backups, repositories and environment files left in the open.','Keys and tokens in public code.','Exposed staff: the basis of any impersonation.']],
    ['Web apps','Web application audit','The core of the work. Manual testing on every feature, beyond what a scanner sees.',['<b>Injection:</b> SQL in every flavor, NoSQL, templates, commands, XML external entities and deserialization.','<b>Login and session:</b> user enumeration, brute force, 2FA bypass, password reset logic and tokens.','<b>Access control:</b> seeing and changing other users\' data, open admin features and unauthenticated internal APIs.','<b>Business logic:</b> prices, stacked coupons, negative quantities, refunds and race conditions.','<b>Browser:</b> stored, reflected and DOM XSS, CSRF, clickjacking and loose CORS.','<b>Server:</b> headers, TLS, request smuggling on HTTP/1.1 and HTTP/2, cache poisoning and SSRF into the internal network.']],
    ['APIs','APIs and web services','Every endpoint and its permissions, tested one by one.',['Documented routes and versions, and the forgotten ones.','Object-level and function-level authorization on every endpoint.','Schemas and validations the client can bypass.','Rate and size limits, and abuse where there are none.','Tokens that never expire or have too many permissions.','Third-party integrations and tamperable auth callbacks.']],
    ['Email &amp; brand','Email and brand spoofing','Nobody should be able to email your customers pretending to be you.',['SPF, DKIM and DMARC: alignment and the real policy.','Subdomains outside the policy: the classic route for fake email with your brand.','Test send with a spoofed sender, from a domain we control.','Blocklists and sending IP reputation.','Account takeover through email recovery.','Admin and billing emails that can\'t be forged.']],
    ['Wi-Fi &amp; access','Wireless networks and access','For offices and venues: what can be seen from the street.',['How far your network reaches outside.','Handshake capture and protocol analysis.','Weak keys on guest and staff networks.','Network segmentation, client isolation and captive portal.','Default passwords on the router and access points.']],
    ['Secrets &amp; vendors','Secrets, dependencies and supply chain','What leaks through code and vendors.',['Keys and tokens in JavaScript, repositories and apps.','Vulnerable and abandoned dependencies.','CDN and WAF: weak rules, monitor-only mode and origin bypass.','Production reachable from test, and shared credentials.','Cloud permissions, with read-only credentials.','Backups that shouldn\'t be reachable from outside.']],
    ['Apps','Mobile and desktop apps','What the app stores, sends and exposes.',['Install package: permissions, endpoints and embedded keys.','Server-side validation versus checks that only live in the app.','Local storage, screenshots and logs.','Deep links and login callbacks.','Signing and updates.']],
    ['AI systems','Artificial intelligence systems','Your assistant, tested the way someone with bad intentions would.',['Prompt injection in the assistant and its tools.','System prompt leaks and other users\' data.','Abuse of connected tools: files, services and code execution.','Usage and cost limits, and how they get bypassed.','What is stored from each conversation, and who can read it.','That it never trusts user input without checking.']],
    ['Monitoring','Continuous monitoring','Every month, for businesses that already have their house in order.',['Daily status of your websites: downtime, changes and new certificates.','Hosts and certificates that appear without anyone asking.','Vulnerabilities in what you and your vendors run.','Leaked credentials and brand mentions on forums.','Unauthorized changes to your website code.','Warnings before your domain and certificates expire.','Short report: what changed and what to fix.']]]};
  var sxT=doc.getElementById('sxTabs'),sxI=0,sxAuto=true,sxTm=[],sxCyc=null,sxVis=false;
  function sxRender(){var k=root.lang==='en'?'en':'es',h='';SX[k].forEach(function(m,i){h+='<button class="sx-tab'+(i===sxI?' on':'')+'" role="tab" aria-selected="'+(i===sxI)+'" data-i="'+i+'"><span class="mono">0'+(i+1)+'</span>'+m[0]+'</button>'});sxT.innerHTML=h;sxShow(sxI,true)}
  function sxShow(n,quick){sxTm.forEach(clearTimeout);sxTm=[];sxI=n;var k=root.lang==='en'?'en':'es',m=SX[k][n];
    [].slice.call(sxT.children).forEach(function(b,i){b.classList.toggle('on',i===n);b.setAttribute('aria-selected',i===n)});
    doc.getElementById('sxIdx').textContent=(k==='en'?'MODULE ':'MÓDULO ')+'0'+(n+1)+' / 0'+SX[k].length;
    doc.getElementById('sxState').textContent=k==='en'?'TESTING':'EN CURSO';
    doc.getElementById('sxTitle').innerHTML=m[1];doc.getElementById('sxSub').innerHTML=m[2];
    var ul=doc.getElementById('sxList');ul.innerHTML=m[3].map(function(x){return '<li>'+x+'</li>'}).join('');
    [].slice.call(ul.children).forEach(function(li,i){sxTm.push(setTimeout(function(){li.classList.add('show')},quick?0:120+i*160))});
    var pr=doc.getElementById('sxProg');pr.classList.remove('go');void pr.offsetWidth;if(sxAuto&&sxVis)pr.classList.add('go');
    sxTm.push(setTimeout(function(){doc.getElementById('sxState').textContent=k==='en'?'DONE':'HECHO'},quick?0:200+m[3].length*160))}
  function sxLoop(){clearInterval(sxCyc);sxCyc=setInterval(function(){if(sxAuto&&sxVis)sxShow((sxI+1)%9,false)},7000)}
  sxT.addEventListener('click',function(e){var b=e.target.closest('.sx-tab');if(!b)return;sxAuto=false;clearInterval(sxCyc);doc.getElementById('sxProg').classList.remove('go');sxShow(+b.getAttribute('data-i'),false)});
  new IntersectionObserver(function(es){sxVis=es[0].isIntersecting;if(sxVis&&sxAuto){sxShow(sxI,false);sxLoop()}else{clearInterval(sxCyc)}},{threshold:.35}).observe(doc.getElementById('sxPanel'));

  /* Barra de lectura */
  var pg=doc.createElement('div');pg.className='progress';pg.setAttribute('aria-hidden','true');doc.body.appendChild(pg);
  function onP(){var h=doc.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}onP();addEventListener('scroll',onP,{passive:true});

  /* Idioma inicial: inglés si el navegador no está en español */
  var q=location.search,nl=((navigator.languages&&navigator.languages[0])||navigator.language||'es').toLowerCase();
  if(/[?&]lang=en/.test(q))setLang(true);else if(/[?&]lang=es/.test(q))setLang(false);else setLang(nl.indexOf('es')!==0);
})();
