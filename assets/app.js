(()=>{const C=window.CMP,$=i=>document.getElementById(i),can=$('can'),g=can.getContext('2d'),P=3600,ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
const base=C.names.filter(n=>n!=='Ours'),lab=n=>n==='Original'?n:C.label[n]||n,cache={};
let k=0,r=3,L=base[base.length-1],R='Ours',div=.5,auto=true,m=base.length-1,t0=0,V,from,to,tv=0,drag=null;
const img=u=>cache[u]||(cache[u]=Object.assign(new Image(),{src:u,onload:()=>{draw();grid()}}));
const it=()=>C.items[k],src=n=>img(n==='Original'?it().orig:it().rates[r][n][3]);
const fit=v=>{const E=it();let[,x,y,w,h]=v;const a=9/16;if(h/w>a)w=h/a;else h=w*a;return{x:x+v[3]/2-w/2,y:y+v[4]/2-h/2,w,h}};
const clamp=()=>{const E=it();V.w=Math.max(120,Math.min(V.w,fit([0,0,0,E.W,E.H]).w));V.h=V.w*9/16;for(const[a,s,S]of[['x','w',E.W],['y','h',E.H]])V[a]=V[s]>=S?(S-V[s])/2:Math.max(0,Math.min(S-V[s],V[a]))};
const go=v=>{from={...V};to=v;tv=performance.now()};
function side(n,a,b){const i=src(n);g.save();g.beginPath();g.rect(a,0,b-a,can.height);g.clip();if(i.complete&&i.naturalWidth){const s=can.width/V.w;g.imageSmoothingEnabled=s<4;g.imageSmoothingQuality='high';g.drawImage(i,-V.x*s,-V.y*s,it().W*s,it().H*s)}g.restore()}
function tag(n,right){const d=devicePixelRatio||1,v=n==='Original'?null:it().rates[r][n],t=lab(n)+(v?`   ${v[0].toFixed(3)} bpp   CER ${v[1].toFixed(2)}`:'');g.font=`${15*d}px Georgia,serif`;const w=g.measureText(t).width+18*d,x=right?can.width-w:0;g.fillStyle='rgba(255,255,255,.92)';g.fillRect(x,can.height-28*d,w,28*d);g.fillStyle=n==='Ours'?'#c0392b':'#1c1c1c';g.fillText(t,x+9*d,can.height-9*d)}
function draw(){if(!V)return;const d=devicePixelRatio||1,w=can.clientWidth;if(can.width!==Math.round(w*d)){can.width=Math.round(w*d);can.height=Math.round(w*d*9/16)}g.fillStyle='#fff';g.fillRect(0,0,can.width,can.height);const x=div*can.width;side(L,0,x);side(R,x,can.width);g.fillStyle='#c0392b';g.fillRect(x-d,0,2*d,can.height);tag(L,0);tag(R,1)}
function grid(){const G=$('grid'),N=base.concat(['Ours','Original']);if(!G.children.length)N.forEach(n=>{const f=document.createElement('figure');f.className=n==='Ours'?'ours':'';f.innerHTML='<canvas></canvas><figcaption></figcaption>';f.onclick=()=>{if(n==='Ours')return;stop();L=n;sync()};G.append(f)});
N.forEach((n,j)=>{const f=G.children[j],c=f.firstChild,q=c.getContext('2d'),d=devicePixelRatio||1,w=c.clientWidth;c.width=w*d;c.height=w*d*9/16;const i=src(n),Z=to||V,z=Z.w>600?Z:{x:Z.x+Z.w*.15,y:Z.y+Z.h*.15,w:Z.w*.7};if(i.complete&&i.naturalWidth){const s=c.width/z.w;q.imageSmoothingQuality='high';q.drawImage(i,-z.x*s,-z.y*s,it().W*s,it().H*s)}const v=n==='Original'?null:it().rates[r][n];f.lastChild.innerHTML=lab(n)+`<span>${v?`${v[0].toFixed(3)} bpp, CER ${v[1].toFixed(2)}`:'&nbsp;'}</span>`})}
function seg(id,a,on,f){$(id).innerHTML='';a.forEach((t,j)=>{const b=document.createElement('button');b.textContent=t;b.className=j===on?'on':'';b.onclick=()=>{stop();f(j);[...$(id).children].forEach((c,i)=>c.className=i===j?'on':'')};$(id).append(b)})}
function sync(){$('L').value=L;$('R').value=R;draw();grid()}
function load(j){k=j;const E=it();[...$('thumbs').children].forEach((b,i)=>b.className=i===j?'on':'');seg('rates',E.rates.map(x=>x.Ours[0].toFixed(3)),r,i=>{r=i;sync()});seg('views',E.views.map(v=>v[0]),0,i=>{go(fit(E.views[i]));setTimeout(grid,0)});const z=fit(E.views[0]),f=fit(['',0,0,E.W,E.H]);V=f;go(z);sync()}
function stop(){auto=false;$('play').textContent='Play'}
C.items.forEach((E,j)=>{const b=document.createElement('button');b.innerHTML=`<img src="${E.thumb}" alt=""><br>${E.ds} ${E.im}`;b.onclick=()=>{stop();load(j)};$('thumbs').append(b)});
for(const s of['L','R'])$(s).innerHTML=base.concat(['Ours','Original']).map(n=>`<option value="${n}">${lab(n)}</option>`).join('');
$('L').onchange=e=>{stop();L=e.target.value;sync()};$('R').onchange=e=>{stop();R=e.target.value;sync()};
$('play').onclick=()=>{auto=!auto;$('play').textContent=auto?'Pause':'Play';t0=0};
const zoom=(f,u=.5,v=.5)=>{stop();to=null;const a=V.x+u*V.w,b=V.y+v*V.h;V.w*=f;clamp();V.x=a-u*V.w;V.y=b-v*V.h;clamp();draw();grid()};$('in').onclick=()=>zoom(.7);$('out').onclick=()=>zoom(1/.7);
const pos=e=>{const b=can.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
can.onpointerdown=e=>{stop();to=null;const p=pos(e);drag=[Math.abs(p[0]-div)<.04,...p];can.setPointerCapture(e.pointerId)};
can.onpointermove=e=>{const p=pos(e);if(!drag){can.style.cursor=Math.abs(p[0]-div)<.04?'ew-resize':'grab';return}if(drag[0])div=Math.max(0,Math.min(1,p[0]));else{V.x-=(p[0]-drag[1])*V.w;V.y-=(p[1]-drag[2])*V.h;clamp()}drag=[drag[0],...p];draw()};
can.onpointerup=()=>{drag=null;grid()};can.onwheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY<0?.85:1/.85,...pos(e))};
addEventListener('resize',()=>{draw();grid()});
function tick(t){let p=false;if(to&&from){const u=Math.min(1,(t-tv)/900),q=ease(Math.max(0,u));for(const a of['x','y','w','h'])V[a]=from[a]+(to[a]-from[a])*q;if(u>=1){from=null}p=true}
const b=can.getBoundingClientRect();if(auto&&b.bottom>0&&b.top<innerHeight){if(!t0)t0=t;const u=(t-t0)/P;if(u>=1){t0=t;m=(m+1)%base.length;L=base[m];if(m===base.length-1)load((k+1)%C.items.length);else $('L').value=L}else div=.5+.34*Math.sin(2*Math.PI*u);p=true}if(p)draw();requestAnimationFrame(tick)}
load(0);requestAnimationFrame(tick)})();
