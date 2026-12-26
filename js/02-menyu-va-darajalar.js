const E={home:['Bosh sahifa','Home','Главная'],play:['O‘ynash','Play','Играть'],les:['Darslar','Lessons','Уроки'],lvl:['10 ta level','10 levels','10 уровней'],an:['Doska tahlili','Board analysis','Анализ доски'],undo:['Yurishni qaytarish','Undo','Отменить'],prev:['‹ Orqaga','‹ Back','‹ Назад'],next:['Oldinga ›','Next ›','Вперёд ›'],best1:['Oqlar uchun eng yaxshi','Best for side 1','Лучший за 1'],best2:['Qoralar uchun','Best for side 2','Лучший за 2'],clr:['Tozalash','Clear','Очистить'],edit:['Katakni bosing: bo‘sh, 1-tosh, 2-tosh.','Tap a square: empty, side 1, side 2.','Нажимайте клетку: пусто, шашка 1, шашка 2.'],lv:['Sariq kataklarni egallang','Fill the yellow squares','Займите жёлтые клетки'],par:['Eng yaxshisi','Best','Лучший результат'],theme:['Yorug‘ / tungi','Light / dark','Светлая / тёмная'],tg:['Darsda tanishtiruv','Tour in lessons','Обзор в уроках'],skip:['O‘tkazib yuborish','Skip','Пропустить'],
d0:['Yurish: yonidagi bo‘sh katakka.','Step to an empty neighbour.','Шаг на соседнюю клетку.'],d1:['Sakrash: bitta tosh ustidan.','Jump over one piece.','Прыжок через одну шашку.'],d2:['Zanjir: ketma-ket sakrash bitta yurish.','A jump chain is one move.','Серия прыжков — один ход.'],easy:['Oson','Easy','Лёгкий'],mid:['O‘rta','Medium','Средний'],hard:['Qiyin','Hard','Сложный']};
const li=()=>['uz','en','ru'].indexOf(lang),t=k=>E[k][li()];
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
let mode='home',diff=1,n=0,lv=0,par=0,marks=[],hist=[],slide=0,cheered=false,fx='tree',snd=0,useTour=store('tour')!=='0',seenTour=false;
const el=(tag,id,parent,click)=>{const e=document.createElement(tag);e.id=id;parent.append(e);if(click)e.onclick=click;return e};
const head=document.querySelector('header'),dlg=$('dlg'),main=document.querySelector('main');
const hb=el('button','hb',head,()=>go('home'));head.prepend(hb);hb.textContent='←';
const hr=el('span','hr',head);hr.append($('new'),$('gear'));$('new').textContent='↻';
const nyb=el('button','nyb',hr,()=>ny.showModal());nyb.textContent='❄';
const home=el('section','home',main);$('setup').before(home);home.append($('tag'),$('r'));$('game').before(home);
const menu=el('nav','menu',main);for(const k of['play','les','lvl','an'])el('button','m_'+k,menu,()=>go({play:'setup',les:'lesson',lvl:'level',an:'edit'}[k]));
const ds=el('select','diff',$('setup'));$('go').before(ds);ds.onchange=()=>diff=ds.selectedIndex;
const bar=el('div','bar',$('game'));const pick=el('div','pick',$('game'));
const B_=(id,f)=>el('button',id,bar,f);
B_('prev',()=>step(-1));B_('nxt',()=>step(1));B_('undo',()=>{if(busy||!hist.length)return;let h;do h=hist.pop();while(bot&&h[1]!==0&&hist.length);[B,turn,moves,winner,extra]=h;game++;sel=null;dest=new Map;last=[];cheered=false;ui();spin()});
B_('best1',()=>best(0));B_('best2',()=>best(1));B_('clr',()=>{B.fill(-1);last=[];draw()});
for(let i=0;i<10;i++)el('button','l'+i,pick,()=>level(i));
const x_=el('button','xx',dlg,()=>dlg.close());dlg.prepend(x_);x_.textContent='✕';for(const k of['close','learn','tour'])$(k).style.display='none';
const th=el('button','theme',dlg,()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark';r.dataset.theme=d?'light':'dark';draw()});
const tg=el('button','tg',dlg,()=>{useTour=!useTour;seenTour=false;store('tour',useTour?1:0);ui()});
const ss=el('select','ss',dlg);for(const k of['Wood','Soft','Bell'])ss.add(new Option(k));ss.onchange=()=>{snd=ss.selectedIndex;sfx(330)};
const hm=el('button','hm',dlg,()=>{dlg.close();go('home')});
const ny=el('dialog','ny',main);for(const[k,l]of[['tree','🎄 Archa'],['snow','❄ Qor'],['lights','💡 Chiroqlar'],['frost','🧊 Qirov'],['fire','🎆 Salyut'],['rand','🎲 Tasodifiy'],['off','O‘chirish']]){const b=el('button','f_'+k,ny,()=>{fx=k==='rand'?['tree','snow','lights','frost','fire'][Math.random()*5|0]:k;document.body.className=fx;ny.close();draw()});b.textContent=l}
setInterval(()=>{if(document.hidden||!window.confetti)return;if(0)confetti({particleCount:3,startVelocity:0,gravity:.35,ticks:300,shapes:['circle'],colors:['#fff','#bfe3ff'],origin:{x:Math.random(),y:-.05},disableForReducedMotion:true});if(fx==='fire'&&Math.random()<.2)confetti({particleCount:50,spread:360,startVelocity:22,origin:{x:Math.random(),y:Math.random()*.5},disableForReducedMotion:true})},500);
/* colours and pieces */
for(const l in X){X[l].style.splice(2,1)}
for(const[a,b]of[['#72d4ee','#4f8fce'],['#a6cf58','#3d9758'],['#e8a93c','#d07242'],['#e87ce2','#9661d4'],['#f28c98','#c65083']])C.push([[a,b],b]);
const setup0=setup;setup=()=>{setup0();$('pl').querySelectorAll('.sw').forEach((b,i)=>{const[a,s]=C[i%C.length];if(a.map)b.style.background=`linear-gradient(135deg,${a[1]} 50%,${a[0]} 50%)`})};
piece=(u,v,p,lift)=>{const[,,s]=P(u,v),[sx,sy]=P(u,v),[X_,Y]=P(u,v,.18+lift);let[top,side]=C[col[p]];const R=s*.38;disc(sx,sy+3,R*1.08,'#0005');for(let y=Y+(.18*s*.6);y>Y;y--)disc(X_,y,R,side);
if(top.map){const g=x.createLinearGradient(X_-R,Y-R*.6,X_+R,Y+R*.6);g.addColorStop(0,top[0]);g.addColorStop(1,top[1]);top=g}disc(X_,Y,R,top);x.strokeStyle=side;x.lineWidth=Math.max(1,s*.025);
if(sty===2)poly([...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,k=R*(i%2?.25:.6);return[X_+Math.cos(a)*k,Y+Math.sin(a)*k*.62]}),side);else if(sty===1)disc(X_-R*.25,Y-R*.12,R*.28,'#fff5');else for(const k of[.75,.5,.25]){x.beginPath();x.ellipse(X_,Y,R*k,R*k*.62,0,0,7);x.stroke()}};
/* camera: real perspective, smooth fit while rotating */
let Z=1;const raw=(u,v,z)=>{const c=Math.cos(ang),s=Math.sin(ang),a=u-4,b=v-4,X_=a*c-b*s,Y=a*s+b*c,k=16/(16-Y*.57-z*.82);return[X_*k,(Y*.82-z*.57)*k,k]};
P=(u,v,z=0)=>{const[a,b,k]=raw(u,v,z);return[W/2+a*Z,H*.53+b*Z,k*Z]};
draw=()=>{W=cv.clientWidth;if(!W)return;H=W*.86;const d=devicePixelRatio||1;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
const K=[[-.4,-.4],[8.4,-.4],[8.4,8.4],[-.4,8.4]];Z=W*.48/Math.max(...K.map(k=>Math.abs(raw(...k,0)[0])));
const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d3350');g.addColorStop(.45,'#56708a');g.addColorStop(.46,'#8a5a3b');g.addColorStop(1,'#4a2c1c');x.fillStyle=g;x.fillRect(0,0,W,H);
if(fx==='tree')for(let i=0;i<3;i++)poly([[W*.09,H*(.01+i*.04)],[W*(.15+i*.02),H*(.09+i*.045)],[W*(.03-i*.02),H*(.09+i*.045)]],'#1f6b45');
disc(W/2,H*.62,W*.5,'#0003');const q=K.map(k=>P(...k)),low=K.map(k=>P(...k,-.6));
[0,1,2,3].forEach(i=>{const j=(i+1)%4;if((q[j][0]-q[i][0])<0)poly([q[i],q[j],low[j],low[i]],'#3f2415')});poly(q,'#5c3720');
for(let i=0;i<64;i++){const s=quad(i);poly(s,BD[brd][((i>>3)+i)&1]);if(last.includes(i)||sel===i)poly(s,'#7fa832aa');if(marks.includes(i)||(les!==null&&!won&&LS[les][2]===i))poly(s,'#ffd000bb')}
for(const k of dest.keys()){const[a,b,s]=P((k&7)+.5,(k>>3)+.5);disc(a,b,s*.14,'#2f6b1f')}
const L_=[];B.forEach((p,i)=>{if(p>=0)L_.push([(i&7)+.5,(i>>3)+.5,p,sel===i?.15:0])});if(anim){const{a,b,u,p}=anim;L_.push([(a&7)+.5+((b&7)-(a&7))*u,(a>>3)+.5+((b>>3)-(a>>3))*u,p,Math.sin(u*Math.PI)*.6])}
L_.sort((a,b)=>P(a[0],a[1])[1]-P(b[0],b[1])[1]).forEach(a=>piece(...a))};onresize=()=>draw();
/* sound: short soft effects, sparse ambient music */
tone=(f,dur=.12,v=.2,at=0,type)=>{ac??=new AudioContext;ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+at;o.type=type||['triangle','sine','sine'][snd];o.frequency.value=f*[.7,1,2][snd];g.gain.setValueAtTime(.001,a);g.gain.exponentialRampToValueAtTime(v*.6,a+.015);g.gain.exponentialRampToValueAtTime(.001,a+dur*[.8,1.5,4][snd]);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+dur*5)};
music=k=>{clearTimeout(timer);if(!k)return;const N=[[196,220,262,294,330],[175,220,262,330,349],[262,294,330,392,440]][k-1];(function f(){if(!document.hidden){ac??=new AudioContext;const a=N[Math.random()*5|0],o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime;o.frequency.value=a;g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.025,s+1.2);g.gain.linearRampToValueAtTime(.001,s+4);o.connect(g).connect(ac.destination);ac.resume();o.start();o.stop(s+4)}timer=setTimeout(f,2500+Math.random()*3000)})()};
/* bot: difficulty, and it must clear its own corner */
const val=(b,p)=>score(b,p)+(bot&&p===1&&moves[1]>14?zone[1].filter(i=>b[i]===1).length*Math.min(8,(moves[1]-14)/3):0)+(past.has(b.join())?30:0);
function think(p,d){const a=[...children(B,p)].map(([b,path])=>({b,path,v:val(b,p)+Math.random()*.2})).sort((a,b)=>a.v-b.v);if(!d)return a[Math.random()*Math.min(8,a.length)|0];
const top=a.slice(0,d>1?8:5);for(const m of top){let row=[m.b];for(let k=0;k<d;k++){const nx=[];for(const b of row)for(const[c]of children(b,p))nx.push([val(c,p),c]);nx.sort((a,b)=>a[0]-b[0]);row=nx.slice(0,d>1?6:1).map(a=>a[1]);if(nx[0])m.v=Math.min(m.v,nx[0][0]+k*.3+.3)}}return top.sort((a,b)=>a.v-b.v)[0]}
botMove=()=>{const m=think(1,diff);if(m){past.add(m.b.join());move(m.path)}};
function best(p){const m=think(p,2);if(!m)return;last=m.path;draw()}
/* moves, demo, levels */
function animate(path,then){const g=game,s=path[0],p=B[s];B[s]=-1;let k=0,t0=performance.now();requestAnimationFrame(function f(now){if(g!==game)return;const u=Math.max(0,Math.min(1,(now-t0)/350));anim={a:path[k],b:path[k+1],u,p};draw();if(u<1)return requestAnimationFrame(f);sfx(330+k*60);if(++k<path.length-1){t0=now;return requestAnimationFrame(f)}B[path[k]]=p;anim=null;draw();then()})}
const move0=move;move=(path,done)=>{if(mode!=='level'){if(mode==='play'&&!done)hist.push([B.slice(),turn,moves.slice(),winner,extra]);return move0(path,done)}busy=true;sel=null;dest=new Map;animate(path,()=>{n++;last=[path[0],path.at(-1)];won=marks.every(i=>B[i]===0);busy=false;if(won){fanfare();window.confetti&&confetti({particleCount:120,spread:80})}ui()})};
const LV=[[[56],[48],[40]],[[56],[48,41],[42]],[[56],[48,41,34],[35]],[[56],[48,32,25],[26]],[[63],[55,39,30,21],[5]],[[56,57],[48,49],[40,41]],[[56],[48,41,34,27,20,13],[6]],[[58,59],[50,43,35,28],[4,5]],[[56,57,58],[48,41,34],[5,6,7]],[[56,57,49],[40,33,26,19,12],[6,7,15]]];
function solveLv(a,bl,goal){let q=[a.slice().sort((a,b)=>a-b)],seen=new Set([q[0].join()]),d=0;const G=goal.join();while(q.length&&d<30){const nx=[];for(const s of q){if(s.join()===G)return d;const b=Array(64).fill(-1);bl.forEach(i=>b[i]=1);s.forEach(i=>b[i]=0);for(const f of s)for(const k of targets(b,f).keys()){const c=s.map(i=>i===f?k:i).sort((a,b)=>a-b),key=c.join();if(!seen.has(key)){seen.add(key);nx.push(c)}}}q=nx;d++}return d}
function level(i){game++;lv=i;const[a,bl,g]=LV[i];B=Array(64).fill(-1);bl.forEach(k=>B[k]=1);a.forEach(k=>B[k]=0);marks=g;n=0;won=false;busy=false;turn=0;sel=null;dest=new Map;last=[];anim=null;winner=null;ang=0;par=solveLv(a,bl,g);ui()}
function step(k){if(mode==='home'){slide=(slide+k+3)%3;demo()}else if(mode==='lesson')lesson(Math.max(0,Math.min(3,les+k)));else level(Math.max(0,Math.min(9,lv+k)))}
function demo(){game++;const g=game,[bl,path]=[[[],[44,36]],[[36],[44,28]],[[48,41],[56,40,42]]][slide];B=Array(64).fill(-1);bl.forEach(k=>B[k]=1);B[path[0]]=0;busy=true;sel=null;dest=new Map;last=[];anim=null;ang=0;ui();const s=sound;setTimeout(()=>{if(g!==game)return;sound=false;animate(path,()=>{last=path;draw();setTimeout(()=>{if(g===game)demo()},1400)});setTimeout(()=>sound=s,1200)},600)}
function go(m){reset();mode=m;hist=[];marks=[];cheered=false;$('setup').hidden=m!=='setup';$('game').hidden=m==='setup';if(m==='home')demo();else if(m==='lesson'){lesson(0);if(useTour&&!seenTour){seenTour=true;tour()}}else if(m==='level')level(lv);else{if(m==='edit')busy=false;ui()}}
$('go').onclick=()=>{go('play')};$('new').onclick=()=>{const m=mode;go(m==='play'?'play':m)};
const click0=cv.onclick;cv.onclick=e=>{if(mode!=='edit'){if(won&&mode==='level')return;return click0(e)}const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let hit=-1,md=1e9;for(let i=0;i<64;i++){const[a,b]=P((i&7)+.5,(i>>3)+.5),d=Math.hypot(a-mx,b-my);if(d<md){md=d;hit=i}}B[hit]=B[hit]===1?-1:B[hit]+1;last=[];draw()};
tour=()=>{const T=Y[lang],d=window.driver.js.driver({nextBtnText:'›',prevBtnText:'‹',doneBtnText:T.ok,showProgress:true,progressText:'{{current}}/{{total}}',onPopoverRender:p=>{const b=document.createElement('button');b.textContent=t('skip');b.onclick=()=>d.destroy();p.footerButtons.prepend(b)},steps:['#s','#c','#gear'].map((element,i)=>({element,popover:{description:T.tips[i]}}))});d.drive()};
const Q=[['Mag‘lubiyat — g‘alabaning darsi.','Every loss is a lesson.','Каждое поражение — урок.'],['Yiqilgan emas, turmagan yutqazadi.','Fall seven times, rise eight.','Семь раз упади, восемь раз встань.'],['Sabr qilgan murodga yetar.','Patience wins in the end.','Терпение и труд всё перетрут.']];
const toast=el('div','toast',main);
const ui0=ui;ui=()=>{ui0();const is=m=>mode===m;home.hidden=menu.hidden=!is('home');hb.hidden=is('home');$('new').hidden=is('home')||is('setup')||is('edit');$('t').hidden=!is('home');
for(const k of['play','les','lvl','an'])$('m_'+k).textContent=t(k);['easy','mid','hard'].forEach((k,i)=>ds.options[i]?ds.options[i].text=t(k):ds.add(new Option(t(k))));ds.selectedIndex=diff;ds.hidden=!bot;
const nav=is('home')||is('lesson')||is('level');for(const k of['prev','nxt'])$(k).hidden=!nav;$('prev').textContent=t('prev');$('nxt').textContent=t('next');$('undo').hidden=!is('play');$('undo').textContent=t('undo');for(const k of['best1','best2','clr']){$(k).hidden=!is('edit');$(k).textContent=t(k)}
$('next').hidden=$('back').hidden=true;$('n').hidden=!is('play');$('dots').hidden=!is('lesson');pick.hidden=!is('level');pick.childNodes.forEach((b,i)=>{b.textContent=i+1;b.setAttribute('aria-pressed',i===lv)});
if(!is('play'))$('auto').hidden=true;if(is('home'))$('s').textContent=t('d'+slide);if(is('edit'))$('s').textContent=t('edit');if(is('level'))$('s').textContent=`${lv+1}. ${t('lv')}: ${n} / ${t('par')} ${par}${won?' '+'★'.repeat(n<=par?3:n<=par+2?2:1):''}`;
th.textContent=t('theme');$('new').textContent='↻';$('tag').hidden=true;tg.textContent=t('tg');tg.setAttribute('aria-pressed',useTour);hm.textContent=t('home');
if(is('play')&&winner!==null&&!cheered){cheered=true;if(bot&&winner===1){toast.textContent=Q[Math.random()*3|0][li()];toast.className='on';setTimeout(()=>toast.className='',5000)}else window.confetti&&confetti({particleCount:220,spread:100,origin:{y:.7}})}draw()};
go('home');
