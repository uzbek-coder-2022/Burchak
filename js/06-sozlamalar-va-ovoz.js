let stv={};try{stv=JSON.parse(store('st'))||{}}catch(e){}
const L3=(a)=>a[li()];
/* time: toggle + slider + progress */
E.clk=['Yurish vaqti','Move timer','Таймер хода'];
const slider=(parent,min,max,step,val,on)=>{const w=document.createElement('label'),t_=document.createElement('span'),r=document.createElement('input');w.className='rng';r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.oninput=()=>on(+r.value);w.append(t_,r);parent.append(w);return[w,t_,r]};
const[tw,tl]=slider($('g4'),10,180,5,tsec,v=>{tsec=left=v;store('tsec',v);ui()});
($('ckb').closest('.set')||$('ckb')).after(tw);
const tbar=el('progress','tbar',$('game'));$('s').after(tbar);
const paint=()=>{tbar.hidden=!(clockOn&&live());tbar.max=tsec;tbar.value=left};setInterval(paint,250);
/* stars, sliders */
const[vw,vl]=slider($('g3'),0,100,5,+(store('vol')??60),v=>{vol=v;store('vol',v);ui()});let vol=+(store('vol')??60);
const uiA=ui;ui=()=>{uiA();tw.hidden=!clockOn;tl.textContent=L3(['Har yurishga: ','Per move: ','На ход: '])+tsec+L3([' soniya',' s',' с']);vl.textContent=L3(['Musiqa balandligi: ','Music volume: ','Громкость музыки: '])+vol+'%';
[...$('pick').children].forEach((b,i)=>{if(i>unl)return;const k=stv[i]||0,m=document.createElement('small');m.textContent='★'.repeat(k)+'☆'.repeat(3-k);b.append(m);b.setAttribute('aria-label',`${i+1}, ${k}/3`)});
hgb.textContent=L3(['Qahramonlarni ko‘rish','View heroes','Все герои']);paint()};
/* analysis: remove clears everything */
$('t_rm').onclick=()=>{B.fill(-1);last=[];marks=[];hint=[];log=[];moves=[0,0];sel=pickd=null;tool='a0';ui()};
/* hero gallery */
const hg=el('dialog','hg',main),hgb=el('button','hgb',$('g5'),()=>{gallery();hg.showModal()});
function gallery(){const g=document.createElement('div'),x=document.createElement('button');for(let i=0;i<6;i++){const b=document.createElement('button');b.innerHTML=av(i);b.setAttribute('aria-label',t('hero')+' '+(i+1));b.setAttribute('aria-pressed',hero[0]===i);b.onclick=()=>{hero[0]=i;store('hero',i);save();gallery();ui()};g.append(b)}x.textContent=L3(['Yopish','Close','Закрыть']);x.onclick=()=>hg.close();hg.querySelector('.dbody').replaceChildren(g)}
/* sound */
let bus;const out=()=>{ac??=new AudioContext;ac.resume().catch(()=>{});if(!bus){bus=ac.createDynamicsCompressor();bus.connect(ac.destination)}return bus};
const blip=(f,at,dur,v,type,att=.008,end=f)=>{if(!(v>.0001))return;const d=out(),o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,a);if(end!==f)o.frequency.exponentialRampToValueAtTime(end,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+att);g.gain.exponentialRampToValueAtTime(.0001,a+dur);o.connect(g).connect(d);o.start(a);o.stop(a+dur+.05)};
tone=(f,d=.12,v=.2,at=0)=>{if(snd===0){blip(f*1.2,at,.09,v,'sine',.003,f*.55);blip(f*3.1,at,.03,v*.25,'triangle',.002)}else if(snd===1)blip(f,at,Math.max(d,.22),v*.7,'sine',.025);else{blip(f*2,at,.6,v*.45,'sine');blip(f*5.4,at,.25,v*.12,'sine')}};
const SONG=[{ms:330,ch:[[262,330,392],[220,262,330],[175,220,262],[196,247,294]]},{ms:420,ch:[[175,220,262],[196,247,294],[165,196,247],[220,262,330]]},{ms:260,ch:[[294,370,440],[247,294,370],[196,247,294],[220,277,330]]}];
music=k=>{clearTimeout(timer);if(!k||!vol)return;const S=SONG[k-1];let i=0;(function f(){if(!document.hidden){const c=S.ch[(i>>3)%4],p=i%8,v=vol/100*.09,len=S.ms/1000;if(!p){blip(c[0]/2,0,len*8,v,'sine',.08);for(const n of c)blip(n,0,len*8,v*.3,'sine',len*2)}blip(c[[0,1,2,1,2,1,0,1][p]]*2,0,len*2.2,v*(p%4?.5:.8),'triangle',.02)}i++;timer=setTimeout(f,S.ms)})()};
vw.querySelector('input').addEventListener('change',()=>music($('music').selectedIndex));
/* remember settings */
function save(){store('cfg',JSON.stringify({brd,sty,sound,bot,auto,diff,fx,snd,names,h1:hero[1],c1:col[1],mus:$('music').selectedIndex}))}
for(const e of['click','change','input'])document.addEventListener(e,()=>setTimeout(save));
(()=>{let c;try{c=JSON.parse(store('cfg'))}catch(e){}if(!c)return;({brd,sty,sound,bot,auto,diff,fx,snd}=c);names.splice(0,2,...c.names);hero[1]=c.h1;if(c.c1!==col[0])col[1]=c.c1;$('ss').selectedIndex=snd;document.body.className=fx;ui();$('music').selectedIndex=c.mus;if(c.mus>0)addEventListener('pointerdown',()=>music($('music').selectedIndex),{once:true})})();
/* snow: soft mounds on visible buttons only */
const drift=new WeakMap;
ledges=()=>document.querySelector('dialog[open]')?[]:[...document.querySelectorAll('main button,.pc')].filter(e=>!e.closest('#histbox,#stage,dialog')&&e.offsetWidth>30).map(e=>[e,e.getBoundingClientRect()]).filter(([e,r])=>{const h=document.elementFromPoint(r.left+r.width/2,r.top+4);return h&&e.contains(h)});
function heap(e,w){const n=Math.ceil(w/4)+1;let d=drift.get(e);if(!d||d.length!==n)drift.set(e,d=new Float32Array(n));return d}
function add(d,i,a){const n=d.length;for(let j=-3;j<=3;j++){const k=i+j;if(k<0||k>=n)continue;const max=9*Math.sqrt(Math.min(1,Math.min(k,n-1-k)/4));d[k]=Math.min(max,d[k]+a*(1-Math.abs(j)/4))}}
snowing=()=>{if(fx!=='snow'||!snowC.isConnected){pile.fill(0);return}const w=innerWidth,h=innerHeight;if(snowC.width!==w||snowC.height!==h){snowC.width=w;snowC.height=h}const c=snowC.getContext('2d'),Ls=ledges(),col_=dark()?'#eef6ff':'#b9d9f2';c.clearRect(0,0,w,h);c.fillStyle=col_;
for(const f of flakes){const px=(f[0]*w+Math.sin(f[1]*14+f[2]*5)*12+w)%w,y0=f[1]*h;f[1]+=f[2]*.00022;const y=f[1]*h,hit=Ls.find(([,r])=>px>r.left&&px<r.right&&y0<=r.top&&y>r.top);if(hit)add(heap(hit[0],hit[1].width),(px-hit[1].left)/4|0,f[2]*.5);else if(y<h){c.beginPath();c.arc(px,y,f[2],0,7);c.fill();continue}f[0]=Math.random();f[1]=-.02}
for(const[e,r]of Ls){const d=heap(e,r.width),n=d.length;add(d,Math.random()*n|0,.08);for(let i=1;i<n-1;i++)d[i]+=((d[i-1]+d[i+1])/2-d[i])*.08;const X_=i=>r.left+r.width*i/(n-1);c.beginPath();c.moveTo(r.left,r.top+1);for(let i=1;i<n-1;i++)c.quadraticCurveTo(X_(i),r.top+1-d[i],(X_(i)+X_(i+1))/2,r.top+1-(d[i]+d[i+1])/2);c.lineTo(r.right,r.top+1);for(let i=n-2;i>0;i--)c.lineTo(X_(i),r.top+1+Math.min(2,d[i]*.3)+Math.sin(i*1.7)*Math.min(1,d[i]*.2));c.closePath();c.shadowColor='#2a4a6a66';c.shadowBlur=3;c.shadowOffsetY=1;c.fill();c.shadowColor='transparent'}
requestAnimationFrame(snowing)};
ui();
;
/* auto hint: toggle + slider + progress */
let hlast=+store('hslast')||hs||15,hstart=0;
const htg=document.createElement('button');htg.id='htg';hsel.before(htg);hsel.style.display='none';
const[hw,hl,hr_]=slider($('g4'),5,60,5,hs||hlast,v=>{hs=hlast=v;store('hs',v);store('hslast',v);arm();ui()});
(htg.closest('.set')||htg).after(hw);
htg.onclick=()=>{hs=hs?0:hlast;store('hs',hs);store('hslast',hlast);arm();ui()};
const arm0=arm;arm=()=>{arm0();hstart=hs&&mode==='level'?Date.now():0};
const hbar=el('progress','hbar',$('game'));$('s').after(hbar);
const hpaint=()=>{const gone=(Date.now()-hstart)/1000;hbar.hidden=!(hs&&mode==='level'&&hstart&&!busy&&!won&&!hint.length&&gone<hs);hbar.max=hs||1;hbar.value=gone};setInterval(hpaint,200);
const uiB=ui;ui=()=>{uiB();
htg.textContent=L3(['Avto yordam','Auto hint','Автоподсказка']);htg.setAttribute('aria-pressed',!!hs);hw.hidden=!hs;hr_.value=hs||hlast;hl.textContent=hs+L3([' soniyadan keyin',' s until the hint',' с до подсказки']);
const off=$('music').selectedIndex<1;vw.classList.toggle('off',off);vw.querySelector('input').disabled=off;hbar.setAttribute('aria-label',htg.textContent);hpaint()};
$('music').addEventListener('change',()=>ui());
if(mode==='level')arm();ui();
;
/* sound effects volume */
let svol=+(store('svol')??100);
const[sw_,sl_,sr_]=slider($('g3'),0,100,5,svol,v=>{svol=v;store('svol',v);ui()});($('snd').closest('.set')||$('snd')).after(sw_);
sr_.addEventListener('change',()=>sfx(440));
const tone0=tone;tone=(f,d=.12,v=.2,at=0)=>tone0(f,d,v*svol/100,at);
const uiC=ui;ui=()=>{uiC();sl_.textContent=L3(['Tovush balandligi: ','Sound volume: ','Громкость звуков: '])+svol+'%';sw_.classList.toggle('off',!sound);sr_.disabled=!sound};
ui();
;
/* tap outside a window to close it */
for(const d of[dlg,lg,ny,hg]){const outside=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};let down=false;d.addEventListener('pointerdown',e=>down=outside(e));d.addEventListener('click',e=>{if(down&&outside(e))d.close();down=false})}
;
/* close button for the language window */
const lgx=el('button','lgx',lg,()=>lg.close());lgx.className='main';
const uiD=ui;ui=()=>{uiD();lgx.textContent=Y[lang].close};
ui();
;
/* one corner close button for every window; content scrolls inside */
const lgh=document.createElement('h3');lg.prepend(lgh);
const closers=[dlg,lg,ny,hg].map(d=>{const body=document.createElement('div'),x=document.createElement('button');body.className='dbody';body.append(...d.childNodes);x.type='button';x.className='cx';x.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>';x.onclick=()=>d.close();d.append(body,x);return x});
const uiE=ui;ui=()=>{uiE();$('g5').append(hgb);lgh.textContent=t('g1');for(const x of closers)x.setAttribute('aria-label',Y[lang].close)};
ui();
;
/* opening a window must not highlight the close button */
for(const b of document.querySelectorAll('.dbody')){b.tabIndex=-1;b.autofocus=true}
;
/* hero and colour open in a window instead of an accordion */
const pk=el('dialog','pk',main),pkBody=document.createElement('div'),pkX=document.createElement('button');
pkBody.className='dbody';pkBody.tabIndex=-1;pkBody.autofocus=true;pkX.type='button';pkX.className='cx';pkX.innerHTML=document.querySelector('.cx').innerHTML;pkX.onclick=()=>pk.close();pk.append(pkBody,pkX);
let pkDown=false;pk.addEventListener('pointerdown',e=>pkDown=e.target===pk);pk.addEventListener('click',e=>{if(pkDown&&e.target===pk)pk.close()});
function choose(p,kind){const h=document.createElement('h3'),g=document.createElement('div'),hr=kind==='hero';h.textContent=t(kind);g.className='pkg';
(hr?HR:C).forEach((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t(kind)+' '+(k+1));b.setAttribute('aria-pressed',(hr?hero:col)[p]===k);
if(hr)b.innerHTML=av(k);else{const i=document.createElement('i');i.style.background=css(k);b.append(i);b.disabled=col[1-p]===k}
b.onclick=()=>{(hr?hero:col)[p]=k;if(!p)store(kind,k);save();pk.close();ui()};g.append(b)});
pkBody.replaceChildren(h,g);pkX.setAttribute('aria-label',Y[lang].close);pk.showModal()}
picker=(p,kind)=>{const b=document.createElement('button'),n=document.createElement('span');b.type='button';b.className='pkb';n.textContent=t(kind);b.append(n);
if(kind==='hero')b.insertAdjacentHTML('beforeend',av(hero[p]));else{const i=document.createElement('i');i.className='chip';i.style.background=css(col[p]);b.append(i)}
b.onclick=()=>choose(p,kind);return b};
ui();
;
/* board and piece choice with real previews, drawn by the game itself */
const shots={};
function shot(kind,k){const key=[kind,k,kind==='board'?sty:brd,col].join();if(shots[key])return shots[key];
const keep={B,last,sel,dest,marks,hint,anim,les,ang,brd,sty};
B=Array(64).fill(-1);(kind==='board'?[40,49,56,57,7,14,15,23]:[27,36]).forEach((i,n)=>B[i]=kind==='board'?(n<4?0:1):(n?0:1));
last=[];sel=null;dest=new Map;marks=[];hint=[];anim=null;les=null;ang=0;if(kind==='board')brd=k;else sty=k;
Object.defineProperty(cv,'clientWidth',{value:360,configurable:true});let url;
try{draw();const c=document.createElement('canvas'),z=kind==='board'?1:.36;c.width=360;c.height=240;const sw=cv.width*z,sh=sw*2/3;c.getContext('2d').drawImage(cv,(cv.width-sw)/2,(cv.height-sh)/2+(kind==='board'?0:cv.height*.02),sw,sh,0,0,360,240);url=c.toDataURL()}
finally{delete cv.clientWidth;({B,last,sel,dest,marks,hint,anim,les,ang,brd,sty}=keep);draw()}
return shots[key]=url}
const viewBtn=kind=>{const sel_=$(kind),b=document.createElement('button'),n=document.createElement('span'),i=document.createElement('img');b.type='button';b.className='pkb';i.className='th';i.alt='';b.append(n,i);sel_.before(b);sel_.style.display='none';
b.onclick=()=>{const h=document.createElement('h3'),g=document.createElement('div'),names_=X[lang][kind];h.textContent=t(kind==='board'?'bd':'pcs');g.className='pkg two';
names_.forEach((name,k)=>{const o=document.createElement('button'),im=document.createElement('img'),l=document.createElement('span');o.type='button';im.src=shot(kind,k);im.alt='';l.textContent=name;o.append(im,l);o.setAttribute('aria-pressed',(kind==='board'?brd:sty)===k);
o.onclick=()=>{if(kind==='board')brd=k;else sty=k;sel_.selectedIndex=k;save();pk.close();ui();draw()};g.append(o)});
pkBody.replaceChildren(h,g);pkX.setAttribute('aria-label',Y[lang].close);pk.showModal()};
return()=>{const k=kind==='board'?brd:sty;n.textContent=X[lang][kind][k];i.src=shot(kind,k)}};
E.bd=['Doska','Board','Доска'];E.pcs=['Toshlar','Pieces','Шашки'];
const views=[viewBtn('board'),viewBtn('style')];
const uiF=ui;ui=()=>{uiF();if(dlg.open)views.forEach(f=>f())};
$('gear').addEventListener('click',()=>views.forEach(f=>f()));
