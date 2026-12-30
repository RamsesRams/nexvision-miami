/* la tela de la entrada: cuelga, las tijeras la cortan de abajo arriba y las dos mitades caen */
const cv=document.getElementById('tela'),tel=document.getElementById('tel'),tij=document.getElementById('tij');
if(matchMedia('(prefers-reduced-motion:reduce)').matches||scrollY>innerHeight)cv.remove();else{
const T=await import('../lib/three.module.min.js');
const m=innerWidth<860,r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,m?1.5:1.6));r.setSize(innerWidth,innerHeight,false);
const s=new T.Scene(),cam=new T.PerspectiveCamera(32,innerWidth/innerHeight,.1,80);cam.position.z=16;const H=2*16*Math.tan(16*Math.PI/180),W=H*cam.aspect;
s.add(new T.HemisphereLight(0xffffff,0xb9a88c,1.25));const l=new T.DirectionalLight(0xfff4e2,2.5);l.position.set(-9,5,7);s.add(l);
const te=document.createElement('canvas');te.width=te.height=128;const g=te.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,128);for(let i=0;i<128;i+=2){g.fillStyle=`rgba(90,70,40,${.03+Math.random()*.06})`;g.fillRect(i,0,1,128);g.fillStyle=`rgba(90,70,40,${.03+Math.random()*.06})`;g.fillRect(0,i,128,1)}const tx=new T.CanvasTexture(te);tx.wrapS=tx.wrapT=1000;tx.repeat.set(m?5:9,m?14:9);
const mat=new T.MeshPhysicalMaterial({color:0xf6f1e6,map:tx,side:T.DoubleSide,roughness:.72,sheen:.7,sheenColor:new T.Color(0xfff3dc),sheenRoughness:.5});
const nx=m?14:28,ny=m?34:28,an=W*(m?.72:.64),al=H*1.16,hx=an/nx,hy=al/ny,top=H*.56,C=[-1,1].map(q=>{const ge=new T.PlaneGeometry(an,al,nx,ny),n=(nx+1)*(ny+1),P=new Float32Array(n*3),O=new Float32Array(n*3),X=(i)=>q<0?-an+i*hx:i*hx;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=(j*(nx+1)+i)*3;P[k]=X(i);P[k+1]=top-j*hy;P[k+2]=Math.sin(X(i)*2.1+1)*.3+Math.sin(X(i)*.9)*.25}O.set(P);const me=new T.Mesh(ge,mat);me.frustumCulled=false;s.add(me);return{q,ge,P,O,pin:Array(nx+1).fill(1)}});
const I=(i,j)=>(j*(nx+1)+i)*3,ata=(A,a,B,b,d,f=.5)=>{const x=B[b]-A[a],y=B[b+1]-A[a+1],z=B[b+2]-A[a+2],L=Math.sqrt(x*x+y*y+z*z)||1e-5;if(L<d&&d>0&&f<.5)return;const k=(L-d)/L*f;A[a]+=x*k;A[a+1]+=y*k;A[a+2]+=z*k;B[b]-=x*k;B[b+1]-=y*k;B[b+2]-=z*k};
let mxx=99,myy=99,t0=0,corte=ny,fin=0,ce=0;addEventListener('pointermove',e=>{mxx=(e.clientX/innerWidth-.5)*W;myy=-(e.clientY/innerHeight-.5)*H});
const D=Math.hypot(hx,hy)*1.02;
function paso(t){const u=(t-t0)/1000,abre=u>1.9;C.forEach(({q,P,O,pin})=>{for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=I(i,j);if(j===0&&pin[i])continue;const x=P[k],y=P[k+1],z=P[k+2],libre=j>corte?1:0,b=(q<0?i:nx-i)/nx;let fz=Math.sin(u*2.1+x*.8+y*.5)*.0026,fx=libre*q*.0034*b;if(abre)fx+=q*.0105;const dx=x-mxx,dy=y-myy,d=dx*dx+dy*dy;if(d<3)fz-=(3-d)*.006;P[k]+=(x-O[k])*.984+fx;P[k+1]+=(y-O[k+1])*.984-.0105;P[k+2]+=(z-O[k+2])*.98+fz;O[k]=x;O[k+1]=y;O[k+2]=z}});
for(let v=0;v<(m?7:9);v++){C.forEach(({P,pin})=>{for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=I(i,j);if(i<nx)ata(P,a,P,I(i+1,j),hx*1.07);if(j<ny)ata(P,a,P,I(i,j+1),hy);if(i<nx&&j<ny&&(i+j)%2){ata(P,a,P,I(i+1,j+1),D,.2)}}for(let i=0;i<=nx;i++)if(pin[i]){const a=I(i,0),X=(P===C[0].P?-an+i*hx:i*hx);P[a]=X;P[a+1]=top;P[a+2]=Math.sin(X*2.1+1)*.3+Math.sin(X*.9)*.25}});
const [A,B]=C;for(let j=0;j<=Math.min(ny,corte);j++){const a=I(nx,j),b=I(0,j);for(let e=0;e<3;e++){const z=(A.P[a+e]+B.P[b+e])/2;A.P[a+e]=B.P[b+e]=z}}}}
function pinta(t){if(fin)return;requestAnimationFrame(pinta);if(!t0){t0=t;ce=t;for(let i=0;i<50;i++)paso(t0);r.compile(s,cam)}const u=(t-t0)/1000,k=Math.min(1,Math.max(0,(u-.55)/1.15)),e=k*k*(3-2*k);corte=Math.floor(ny*(1-e)*1.02)-(k>=1?1:0);
let n=0;while(ce<t&&n<3){ce+=16.7;n++;paso(t)}if(n===3)ce=t;
if(u>1.75)C.forEach(({q,pin})=>{const z=(u-1.75)/.75*(nx+2);for(let i=0;i<=nx;i++)if((q<0?nx-i:i)<z)pin[i]=0});
C.forEach(({ge,P})=>{ge.attributes.position.array.set(P);ge.attributes.position.needsUpdate=true;ge.computeVertexNormals()});r.render(s,cam);if(u>.02)tel.classList.add('ya');
tij.style.opacity=u>.3&&k<1?1:0;tij.style.transform=`translateY(${innerHeight*(1.02-e*1.08)}px)`;const ab=Math.abs(Math.sin(u*11))*15;tij.querySelector('.i').style.transform=`rotate(${-ab}deg)`;tij.querySelector('.d').style.transform=`rotate(${ab}deg)`;
if(u>4.6){fin=1;cv.remove();tij.remove();r.dispose()}}
requestAnimationFrame(pinta)}
