const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],movil=matchMedia('(max-width:900px)');
/* dibujo de una rosa a trazo, distinto en cada tarjeta */
$$('.cara.d').forEach((c,i)=>{const n=5+i%3,p=[];for(let k=0;k<4;k++){const r=88-k*22,s=[];for(let j=0;j<=n*2;j++){const a=j/(n*2)*6.283+k*.6+i,q=j%2?r*.78:r;s.push([100+Math.cos(a)*q,100+Math.sin(a)*q])}p.push('M'+s[0].map(v=>v.toFixed(1))+s.slice(1).map((v,j)=>j%2?`T${v.map(z=>z.toFixed(1))}`:`Q${v.map(z=>z.toFixed(1))} ${((v[0]+(s[j+2]||s[1])[0])/2).toFixed(1)} ${((v[1]+(s[j+2]||s[1])[1])/2).toFixed(1)}`).join(''))}
c.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" opacity=".85">${p.map(d=>`<path d="${d}"/>`).join('')}</svg>`)});
/* la rosa se abre con el dedo: 96 fotogramas */
const ab=$('#ab'),ro=$('#ro'),x=ro.getContext('2d'),N=96,im=[],ha=ab.querySelector('.a'),hb=ab.querySelector('.b'),fin=ab.querySelector('i');let ult=-1,suave=0;
new IntersectionObserver((l,o)=>{if(!l[0].isIntersecting)return;o.disconnect();const orden=[...Array(N).keys()].sort((a,b)=>(a%8?1:0)-(b%8?1:0)||a-b);orden.forEach(i=>{const m=new Image();m.onload=()=>{im[i]=m;ult=-1};m.src=`../img/r-capullo/${String(i).padStart(2,'0')}.webp`})},{rootMargin:'120%'}).observe(ab);
function flor(p){const q=tope((p-.04)/.72)*(N-1);let i=Math.round(q);for(let d=0;d<N&&!im[i];d++)i=im[Math.round(q)-d]?Math.round(q)-d:im[Math.round(q)+d]?Math.round(q)+d:i;const m=im[i];if(!m)return;const D=Math.min(devicePixelRatio||1,2),W=ro.clientWidth*D,H=ro.clientHeight*D;if(ro.width!==W||ro.height!==H){ro.width=W;ro.height=H}
const a=tope((p-.7)/.3),e=1+Math.pow(a,2)*3.4,c=movil.matches,s=Math.max(c?H*.72:Math.min(W*.74,H*1.12),0)*mezcla(1,c?1.35:1.5,tope(p/.7))*e,ox=W/2+(c?0:mezcla(W*.13,-W*.12,tope((p-.28)/.3)))*(1-a);x.fillStyle='#070002';x.fillRect(0,0,W,H);x.save();x.translate(ox,H*.5);x.rotate(p*.22);x.drawImage(m,-s/2,-s/2,s,s);x.restore();
if(a<.6){const g=x.createRadialGradient(ox,H/2,s*.3,ox,H/2,s*.52);g.addColorStop(0,'#07000200');g.addColorStop(1,'#070002');x.globalAlpha=1-a/.6;x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=1}}
const manda=(e,p,a,b,c,d)=>{const o=tope((p-a)/(b-a))*(1-tope((p-c)/(d-c)));e.style.opacity=o;e.style.transform=`translateY(calc(${movil.matches?0:-50}% + ${(1-tope((p-a)/(b-a)))*60-tope((p-c)/(d-c))*60}px))`};
/* abanico */
const tj=$$('.tj'),ra=$('#ramo');let sel=-1,ab2=0;const pos=tj.map(()=>({r:0,y:0,s:1}));
tj.forEach((b,i)=>b.addEventListener('click',()=>{sel=sel===i?-1:i;tj.forEach((t,j)=>{t.setAttribute('aria-expanded',j===sel);t.style.zIndex=j===sel?9:j<sel?j:6-j+1})}));tj.forEach((t,j)=>t.style.zIndex=j);
const pt=$$('.pet');
function baja(t){requestAnimationFrame(baja);
if(cerca(ab)){const p=avance(ab);suave+=(p-suave)*(quieto?1:.16);if(Math.abs(suave-ult)>.0002){ult=suave;flor(suave);manda(ha,suave,.02,.09,.3,.38);manda(hb,suave,.42,.52,.74,.82);fin.style.setProperty('--q',tope((suave-.8)/.13))}}
if(cerca(ra)){const p=tope(avance(ra)/.55),c=movil.matches,A=c?50:62;ab2+=((quieto?1:p)-ab2)*.14;tj.forEach((b,i)=>{const o=pos[i],k=i-2.5,s=i===sel,h=innerHeight;const R=s?0:k*A/5*ab2*(c?1:1)+(sel>-1&&!s?Math.sign(i-sel)*(c?7:5):0),Y=s?-(c?h*.24:h*.42):mezcla(h*.55,-(c?h*.1:h*.37),tope(ab2*1.7)),S=s?(c?1.32:1.12):1;o.r+=(R-o.r)*.14;o.y+=(Y-o.y)*.14;o.s+=(S-o.s)*.14;b.style.transform=`translateY(${o.y}px) rotate(${o.r+Math.sin(t/1400+i)*(s||quieto?0:.7)}deg) scale(${o.s})`})}
pt.forEach(e=>{if(!cerca(e)||quieto)return;const r=e.getBoundingClientRect(),d=(r.top+r.height/2-innerHeight/2)/innerHeight;e.style.transform=`rotate(${+e.dataset.g*(1+d*1.6)}deg) scale(${1-Math.min(.16,Math.abs(d)*.14)})`})}
requestAnimationFrame(baja);
$('form').addEventListener('mandado',()=>{const f=$('form');f.classList.add('ida');setTimeout(()=>dispatchEvent(new Event('lluvia')),1800);setTimeout(()=>f.classList.remove('ida'),6500)});
