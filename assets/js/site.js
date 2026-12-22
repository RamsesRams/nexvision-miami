'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,movil=matchMedia('(max-width: 760px)').matches;
/* si la persona elige idioma, se respeta la próxima vez */
$('#lang').addEventListener('click',e=>{try{localStorage.setItem('nv-idioma',e.currentTarget.lang)}catch{}});
/* los vídeos se cargan al llegar a ellos y se paran al salir */
{
  const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:d})=>{
    if(d){if(!v.src)v.src=(movil&&v.dataset.movil)||v.dataset.src;if(!v.dataset.parado)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});
  $$('video[data-src]').forEach(v=>{if(movil&&v.dataset.movil)v.poster=v.poster.replace('.webp','-movil.webp');if(!quieto)io.observe(v)});
}
/* la conversación entra mensaje a mensaje */
{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('va');io.unobserve(e.target)}}),{threshold:.4});
  if(!quieto)$$('.chat').forEach(c=>io.observe(c));
}
/* lluvia de código en rojo: su propia franja, nunca detrás de un texto */
{
  const L='01ABCDEF0123456789<>/{}[]#$%&*+=;:ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ';
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target._ver(e.isIntersecting)));
  $$('canvas.lluvia').forEach(c=>{
    const x=c.getContext('2d'),noche=!!c.closest('.noche'),fondo=noche?'33,36,39':'246,247,247',cola=noche?'#7E868B':'#B4B9BC',T=movil?15:18;let W,H,g=[],id=0;
    const medir=()=>{const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);x.fillStyle=`rgb(${fondo})`;x.fillRect(0,0,W,H);g=Array.from({length:Math.ceil(W/T)},()=>Math.random()*H/T|0)};
    const paso=()=>{x.fillStyle=`rgba(${fondo},.11)`;x.fillRect(0,0,W,H);x.font=`600 ${T}px ui-monospace,Consolas,monospace`;g.forEach((y,i)=>{x.fillStyle=Math.random()<.62?'#FF1717':cola;x.fillText(L[Math.random()*L.length|0],i*T,y*T);g[i]=y*T>H&&Math.random()>.94?0:y+1})};
    c._ver=v=>{clearInterval(id);if(!v)return;if(!W||W!==c.clientWidth){medir();for(let i=0;i<34;i++)paso()}if(!quieto)id=setInterval(paso,66)};
    let r=0;new ResizeObserver(()=>{clearTimeout(r);r=setTimeout(()=>{if(W&&(W!==c.clientWidth||H!==c.clientHeight)){medir();for(let i=0;i<34;i++)paso()}},120)}).observe(c);
    io.observe(c)});
}
/* portada: los rótulos van en el idioma de la página, al compás del vídeo */
if($('#portada')){
  const v=$('#portada'),ro=$$('.rot span').map(e=>[e,+e.dataset.a,+e.dataset.b]),pe=$('#peli'),en=$('video',pe);
  let f=0;const bucle=()=>{const t=v.currentTime;ro.forEach(([e,a,b])=>e.classList.toggle('on',t>=a&&t<b));f=v.paused?0:requestAnimationFrame(bucle)};
  v.addEventListener('play',()=>{if(!f)bucle()});if(quieto)ro.at(-1)[0].classList.add('on');
  /* el vídeo entero solo se baja si se pide */
  $('#vercine').onclick=()=>{if(!en.src)en.src=en.dataset.entero;pe.showModal();v.pause();en.play().catch(()=>{})};
  const fuera=()=>{en.pause();if(!quieto)v.play().catch(()=>{})};
  pe.addEventListener('close',fuera);$('#cierra').onclick=()=>pe.close();pe.addEventListener('click',e=>{if(e.target===pe)pe.close()});
}
/* las cinco pistas y la mesa de edición */
if($('#tl')){
  const v=$('#muro'),w=$('#webs'),tl=$('#tl'),ag=$('#aguja'),tc=$('#tc'),pp=$('#pp'),pa=$('#pared'),cl=$$('.pista>div button'),mj=$$('.mini>span:not(.hr)'),hz=$$('.hz'),fa=$$('.pared [data-f]'),llu=$('.p3 .lluvia'),D=+tl.dataset.d,dos=n=>String(n).padStart(2,'0');
  const tr=cl.map(b=>[+b.dataset.t,+b.dataset.t+ +b.dataset.d]);
  let f=0,ajuste=0,largo=0;const medir=()=>largo=tl.clientWidth-parseFloat(getComputedStyle(tl).getPropertyValue('--c'));medir();addEventListener('resize',()=>{medir();pinta()});
  /* un solo tiempo para las cinco pistas: el del vídeo de rodajes */
  const pinta=()=>{const t=v.currentTime%D,m=Math.min(5,t/D*6|0),h=Math.min(7,t/D*8|0);ag.style.transform=`translateX(${t/D*largo}px)`;tc.textContent=`00:${dos(t|0)}:${dos((t%1)*24|0)}`;
    cl.forEach((b,i)=>b.classList.toggle('on',t>=tr[i][0]&&t<tr[i][1]));if(!quieto||v.src)mj.forEach((e,i)=>{e.classList.toggle('ya',i>m);e.classList.toggle('ult',i===m)});hz.forEach((e,i)=>e.classList.toggle('on',i===h));fa.forEach(e=>e.classList.toggle('va',+e.dataset.f===(t/D*4|0)));
    const n=performance.now();if(!v.paused&&w.readyState>2&&n-ajuste>1500&&t<D-.6&&Math.abs(w.currentTime-t)>.3){ajuste=n;w.currentTime=t}};
  const bucle=()=>{pinta();f=v.paused?0:requestAnimationFrame(bucle)};pinta();
  v.addEventListener('play',()=>{if(!f)bucle();pp.textContent='❚❚'});v.addEventListener('pause',()=>pp.textContent='▶');v.addEventListener('seeked',pinta);
  const cargar=()=>[v,w].forEach(x=>{if(!x.src)x.src=x.dataset.src});
  pp.onclick=()=>{cargar();if(v.paused){[v,w].forEach(x=>{delete x.dataset.parado;x.play().catch(()=>{})});llu._ver?.(true)}else{[v,w].forEach(x=>{x.dataset.parado=1;x.pause()});llu._ver?.(false)}};
  const saltar=async(x,t)=>{if(!x.readyState)await new Promise(r=>x.addEventListener('loadedmetadata',r,{once:true}));x.currentTime=Math.min(t,x.duration-.05)};
  const vo=$('#volver'),volver=()=>{if(!pa.classList.contains('uno'))return;pa.classList.remove('uno');vo.hidden=true;$$('.on',pa).forEach(e=>{if(e.matches('.pan')){e.classList.remove('on');e.setAttribute('aria-pressed',false)}});$$('.nom',tl).forEach(e=>e.classList.remove('on'))};
  vo.onclick=volver;addEventListener('keydown',e=>{if(e.key==='Escape')volver()});new IntersectionObserver(([e])=>{if(!e.isIntersecting)volver()}).observe(pa);
  /* tocar una pista la pone en grande; tocarla otra vez vuelve a verlas todas */
  const elegir=(k,fijo)=>{const p=$$('.pan',pa),ya=p[k].classList.contains('on')&&!fijo;p.forEach((e,i)=>{const s=i===k&&!ya;e.classList.toggle('on',s);e.setAttribute('aria-pressed',s)});$$('.nom',tl).forEach((e,i)=>e.classList.toggle('on',i===k&&!ya));pa.classList.toggle('uno',!ya);vo.hidden=ya;if(innerWidth<=900&&pa.getBoundingClientRect().top<40)scrollTo({top:pa.getBoundingClientRect().top+scrollY,behavior:quieto?'instant':'smooth'})};
  pa.addEventListener('click',e=>{const b=e.target.closest('.pan');if(b)elegir(+b.dataset.p)});
  tl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('nom'))return elegir(+b.dataset.p);elegir(+b.dataset.p,true);cargar();const t=+b.dataset.t+.04;saltar(v,t);saltar(w,t)});
  if(quieto)pp.textContent='▶';
}
/* abajo: las páginas, y la aguja avanza por la que se está leyendo */
{
  const dock=$('#dock'),da=$('#da'),dt=$('#dt'),yo=$('.on',dt),pri=$('main>section'),fin=$('#contacto');
  const mover=()=>{dock.classList.toggle('on',pri.getBoundingClientRect().bottom<innerHeight*.45&&fin.getBoundingClientRect().top>innerHeight*.6);
    if(yo){const p=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));da.style.transform=`translateX(${yo.offsetLeft+p*yo.offsetWidth}px)`}};
  addEventListener('scroll',mover,{passive:true});mover();
}
/* el menú del móvil se cierra al tocar fuera o al elegir */
{
  const m=$('.menu');document.addEventListener('click',e=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false});addEventListener('keydown',e=>{if(e.key==='Escape')m.open=false});
}
/* cada botón llega al contacto con lo suyo ya elegido */
{
  const ra=$$('.elige input'),ms=$$('[data-m]'),co=$('#correo');
  const pide=q=>{ra.forEach(r=>r.checked=r.value===q);ms.forEach(m=>m.hidden=m.dataset.m!==q);const m=ms.find(m=>m.dataset.m===q).textContent.replace(/[«»“”]/g,''),s=m.replace(/^(Hola, quiero (la|el)|Hi, I want the) |\.$/g,'');co.href=`mailto:info@nexvision.miami?subject=${encodeURIComponent(s[0].toUpperCase()+s.slice(1))}&body=${encodeURIComponent(m)}`};
  const act=()=>pide(ra.find(r=>r.checked).value);ra.forEach(r=>r.onchange=act);act();
  $$('[data-pide]').forEach(a=>a.addEventListener('click',()=>pide(a.dataset.pide)));
}
