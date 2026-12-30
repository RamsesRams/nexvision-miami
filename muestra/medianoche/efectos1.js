const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],n=$('#n'),lz=$('#lz'),movil=matchMedia('(max-width:760px)');
/* la escena: el vídeo casi a oscuras y una luz que lo descubre, con grano de película y destello */
const G=lz.getContext('webgl',{antialias:false,preserveDrawingBuffer:false}),E=[['m-coche',movil.matches?.69:.76,.36],['m-flashes',.5,.3],['m-terraza',.5,.25]].map(([s,x,y])=>{const v=document.createElement('video');v.dataset.v=s;v.dataset.mano='';const i=new Image();i.src='../img/'+s+'.webp';return{v,i,x,y,t:null,ct:-1}});
const pr=G.createProgram();[[35633,'attribute vec2 p;varying vec2 u;void main(){u=p;gl_Position=vec4(p*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}'],[35632,`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 R,L;uniform vec4 c;uniform float T,F,r,b;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.55);}
void main(){vec2 k=c.xy+u*c.zw;vec2 d=(u-L)*vec2(R.x/R.y,1.);float l=length(d);float ca=.0007*(1.+l*4.);vec3 v=vec3(texture2D(t,k+vec2(ca,0.)).r,texture2D(t,k).g,texture2D(t,k-vec2(ca,0.)).b);
float s=smoothstep(r,r*.18,l);float g=dot(v,vec3(.3,.59,.11));vec3 o=mix(vec3(g),v,.4)*vec3(.1,.115,.16);vec3 e=v*.98+vec3(1.,.82,.5)*exp(-l*l*26.)*.02;e-=max(e-.62,0.)*.42;vec3 z=mix(o,e,max(s,F));
z+=vec3(1.,.84,.55)*exp(-abs(d.y)*150.)*exp(-abs(d.x)*2.1)*.22*(1.-F)*b;z*=1.-smoothstep(.55,1.25,length(u-.5)*1.25)*.5*(1.-F);z+=(h(u*R+T)-.5)*.075;gl_FragColor=vec4(z,1.);}`]].forEach(([t,s])=>{const o=G.createShader(t);G.shaderSource(o,s);G.compileShader(o);if(!G.getShaderParameter(o,G.COMPILE_STATUS))console.error(G.getShaderInfoLog(o));G.attachShader(pr,o)});
G.linkProgram(pr);G.useProgram(pr);G.bindBuffer(34962,G.createBuffer());G.bufferData(34962,new Float32Array([0,0,1,0,0,1,1,1]),35044);const ap=G.getAttribLocation(pr,'p');G.enableVertexAttribArray(ap);G.vertexAttribPointer(ap,2,5126,false,0,0);const U=k=>G.getUniformLocation(pr,k),u={R:U('R'),L:U('L'),c:U('c'),T:U('T'),F:U('F'),r:U('r'),b:U('b')};
E.forEach(e=>{e.t=G.createTexture();G.bindTexture(3553,e.t);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(([a,b])=>G.texParameteri(3553,a,b));G.texImage2D(3553,0,6407,1,1,0,6407,5121,new Uint8Array(3))});
let k=0,W,H,D,mx=.74,my=.4,lx=.1,ly=.6,mano=0,F=0,cuantas=0;
const talla=()=>{D=Math.min(devicePixelRatio||1,1.5);W=n.clientWidth;H=n.clientHeight;lz.width=W*D;lz.height=H*D;G.viewport(0,0,lz.width,lz.height)};talla();addEventListener('resize',talla);
const recorte=(e,w,h)=>{const r=1216/768,a=w/h;let cw=1,ch=1;a>r?ch=r/a:cw=a/r;return[tope(e.x-cw/2,0,1-cw),tope(e.y-ch*.4,0,1-ch),cw,ch]};
const mueve=e=>{const r=n.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;mano=performance.now()};
n.addEventListener('pointermove',mueve);
const h1=$('#h1');
function pinta(t){requestAnimationFrame(pinta);if(!cerca(n,0))return;const e=E[k];
if(t-mano>2600&&!quieto){const a=t/2300,c=movil.matches?[.5,.36,.34,.2]:[.62,.42,.26,.2];mx=c[0]+Math.sin(a)*c[2];my=c[1]+Math.sin(a*1.7+1)*c[3]}
lx+=(mx-lx)*.09;ly+=(my-ly)*.09;F*=.968;if(F<.01)F=0;const f=e.v.readyState>1?e.v:e.i.complete&&e.i.naturalWidth?e.i:null;G.bindTexture(3553,e.t);if(f&&(f===e.i?e.ct!==-2:e.v.currentTime!==e.ct)){G.texImage2D(3553,0,6407,6407,5121,f);e.ct=f===e.i?-2:e.v.currentTime}
G.uniform2f(u.R,lz.width,lz.height);G.uniform2f(u.L,lx,ly);G.uniform4f(u.c,...recorte(e,W,H));G.uniform1f(u.T,(t*.001)%7);G.uniform1f(u.F,Math.min(1,F*1.5));G.uniform1f(u.r,movil.matches?.36:.55);G.uniform1f(u.b,1);G.drawArrays(5,0,4);
const q=h1.getBoundingClientRect(),z=n.getBoundingClientRect();h1.style.setProperty('--lx',lx*W-(q.left-z.left)+'px');h1.style.setProperty('--ly',ly*H-(q.top-z.top)+'px')}
const fog=$('#fog'),flash=()=>{F=1.15;fog.classList.remove('ya');void fog.offsetWidth;fog.classList.add('ya');n.classList.add('disparo');setTimeout(()=>n.classList.remove('disparo'),520)};
/* cada toque guarda una copia de ese instante sobre la mesa */
function copia(){const e=E[k],f=e.v.readyState>1?e.v:e.i;if(!f)return;const c=document.createElement('canvas'),ow=f.videoWidth||f.naturalWidth,oh=f.videoHeight||f.naturalHeight,s=oh*.86,sx=tope(e.x*ow-s*.4,0,ow-s*.8);c.width=320;c.height=400;const g=c.getContext('2d');g.filter='contrast(1.12) brightness(1.1)';g.drawImage(f,sx,oh*.02,s*.8,s,0,0,320,400);$('#cop').append(c);const i=cuantas++,g0=(i%2?1:-1)*(4+i*5%11);
c.animate([{transform:`translate(-34vw,-26vh) rotate(0) scale(2.6)`,opacity:0,filter:'brightness(5)'},{transform:`translate(-30vw,-22vh) rotate(-3deg) scale(2.4)`,opacity:1,filter:'brightness(1.6)',offset:.3},{transform:`translate(${-(i%4)*46}px,${-(i*17)%50}px) rotate(${g0}deg)`,opacity:1,filter:'none'}],{duration:quieto?1:1500,easing:'cubic-bezier(.5,0,.15,1)',fill:'forwards'});if($('#cop').children.length>5)$('#cop').firstChild.remove()}
n.addEventListener('click',e=>{if(e.target.closest('header'))return;mueve(e);copia();flash();E[k].v.pause();k=(k+1)%E.length;anda(E[k].v);$('#pi').style.opacity=cuantas>1?0:1});
new IntersectionObserver(l=>{l[0].isIntersecting?anda(E[k].v):E[k].v.pause()}).observe(n);E.forEach((e,i)=>i&&setTimeout(()=>carga(e.v),2500));if(quieto)E.forEach(e=>carga(e.v));
requestAnimationFrame(pinta);document.fonts.ready.then(()=>{setTimeout(()=>n.classList.add('abre'),250);setTimeout(()=>quieto||flash(),1150)});
/* bajar la página: faros, carrete y créditos */
const fa=$('#fa'),ci=$('#ci'),ro=$('#ro'),ft=$$('.fot'),cr=$('#que'),cae=$('#cae'),dl=$$('.cred dl>div'),pv=$('.pam video'),fr=$('#fr');
fr.innerHTML=fr.textContent.split(' ').map(p=>`<span>${p}</span>`).join(' ');const fs=[...fr.children];let xx=0,vv=0,cy=0;
function baja(t){requestAnimationFrame(baja);
if(cerca(fa)){const r=fa.getBoundingClientRect();fa.style.setProperty('--f',quieto?.5:tope((innerHeight*.75-r.top)/(r.height-innerHeight*.25)))}
if(cerca(ci)){const p=avance(ci),an=ro.scrollWidth,x=mezcla(innerWidth*.16,-(an-innerWidth*.84),p);vv=x-xx;xx+=vv*(quieto?1:.12);const inc=tope(vv*.035,-9,9);ro.style.transform=`translateX(${xx}px) skewX(${-inc*.5}deg)`;ft.forEach(f=>{const r=f.offsetLeft+f.offsetWidth/2+xx,d=(r-innerWidth/2)/innerWidth;f.style.transform=`rotateY(${tope(-d*46,-60,60)}deg) translateZ(${-Math.abs(d)*210}px)`;f.style.filter=`brightness(${tope(1.12-Math.abs(d)*1.5,.12,1.1)})`;const v=f.firstElementChild,c=Math.abs(d)<.42;if(c!==f.c){f.c=c;c?anda(v):v.pause()}})}
if(cerca(cr)){const p=avance(cr),y=mezcla(innerHeight*.24,-(cae.offsetHeight-innerHeight*.62),p);cy+=(y-cy)*(quieto?1:.14);cae.style.transform=`translateY(${cy}px)`;dl.forEach(d=>{const m=(d.offsetTop+d.offsetHeight/2+cy)/innerHeight;d.style.setProperty('--o',tope(1.25-Math.abs(m-.5)*3.1,.08,1))})}
if(cerca(pv)&&!quieto)pv.style.setProperty('--v',1+Math.sin(t*.011)*.05+Math.sin(t*.027)*.045);
if(cerca(fr)){const r=fr.getBoundingClientRect(),p=tope((innerHeight*.86-r.top)/(innerHeight*.6))*(fs.length+3);fs.forEach((s,i)=>s.style.setProperty('--k',quieto?1:tope((p-i)/3,.14,1)))}}
requestAnimationFrame(baja);
/* los focos siguen al campo que se rellena */
const fo=$$('.foco');const apunta=(x,y)=>fo.forEach(f=>{const p=f.parentNode.getBoundingClientRect(),o=f.offsetLeft;f.style.setProperty('--g',-Math.atan2(x-p.left-o,y-p.top+innerHeight*.08)*57.3+'deg')});
$$('form input,form select,form .boton').forEach(i=>i.addEventListener('focus',()=>{const r=i.getBoundingClientRect();apunta(r.left+r.width*.4,r.top)}));$('.cita').addEventListener('pointermove',e=>{if(!e.target.closest('form'))apunta(e.clientX,e.clientY)});
quieto||setInterval(()=>{if(cerca($('.cita'),0)&&!$('.cita').matches(':hover,:focus-within')){const r=$('.cita').getBoundingClientRect(),t=performance.now()/1300;fo.forEach((f,i)=>f.style.setProperty('--g',Math.sin(t+i*2)*24*(i?1:-1)+'deg'))}},700);
$('form').addEventListener('mandado',()=>{fog.classList.remove('ya');void fog.offsetWidth;fog.classList.add('ya')});
