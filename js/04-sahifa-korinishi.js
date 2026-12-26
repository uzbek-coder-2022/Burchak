const I={back:'M15 5l-7 7 7 7',fwd:'M9 5l7 7-7 7',redo:'M20 12a8 8 0 1 1-2.5-5.800M19 2v5h-5',snow:'M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3l3 3 3-3M9 21l3-3 3 3',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',x:'M6 6l12 12M18 6L6 18',tree:'M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4',lights:'M2 6q10 8 20 0M7 9v4M12 10v5M17 9v4',frost:'M4 4h16v16H4zM4 9l5-5M15 20l5-5',fire:'M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500L19 19M19 5l-3.500 3.500M8.500 15.500L5 19',rand:'M4 4h16v16H4zM8 8h.1M16 16h.1M12 12h.1',off:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M6 6l12 12'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
Object.assign(E,{L:['Level','Level','Уровень'],study:['Yaxshiroq yo‘lni o‘rganishni tavsiya qilamiz.','We recommend learning a better route.','Советуем изучить путь получше.'],way:['Yo‘l ko‘rsatish','Show the way','Подсказать путь'],col:['Rang','Colour','Цвет'],hero:['Qahramon','Hero','Герой'],hist:['Yurishlar tarixi','Move history','История ходов'],rot:['Doskani aylantirish','Rotate board','Повернуть доску'],g1:['Til','Language','Язык'],g2:['Ko‘rinish','Appearance','Вид'],g3:['Tovush','Sound','Звук'],g4:['O‘yin','Game','Игра'],g5:['Mening profilim','My profile','Мой профиль'],fx:['Bayram bezagi','Holiday effects','Праздничные эффекты'],
rv:['Tarixdan yurishni tanlang. "?" belgisi zaifroq yurish.','Pick a move. "?" marks a weaker one.','Выберите ход. «?» — слабый ход.'],cmp:['Sariq: sizning yurishingiz. Yashil: tavsiya.','Yellow: the move played. Green: suggestion.','Жёлтый: сделанный ход. Зелёный: совет.'],
tree:['Archa','Tree','Ёлка'],snow:['Qor','Snow','Снег'],lights:['Chiroqlar','Lights','Гирлянда'],frost:['Qirov','Frost','Иней'],fire:['Salyut','Fireworks','Салют'],rand:['Tasodifiy','Random','Случайно'],none:['O‘chirish','Off','Выкл']});
/* heroes: original little faces */
const HR=[['#ffb347','#8a5a44','M8 20L10 6l10 9zM40 20L38 6l-10 9z'],['#7fd4ff','#b5763c','M6 14a6 6 0 1 0 12 0 6 6 0 1 0-12 0M30 14a6 6 0 1 0 12 0 6 6 0 1 0-12 0'],['#c6a4ff','#58b83a','M9 17a7 7 0 1 0 14 0M25 17a7 7 0 1 0 14 0'],['#8fe3b0','#e8742c','M7 24L8 4l14 12zM41 24L40 4 26 16z'],['#ff9bb0','#f4f1ea','M12 22Q8 1 17 3t3 17M28 20Q28 1 33 3t3 19'],['#ffd84d','#5b6b7a','M22 14V6h4v8zM21 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0']];
let av=i=>{const[bg,f,e]=HR[i];return`<svg class="av" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${bg}"/><path d="${e}" fill="${f}"/><ellipse cx="24" cy="29" rx="16" ry="14" fill="${f}"/><g fill="#fff"><circle cx="18" cy="26" r="4.500"/><circle cx="30" cy="26" r="4.500"/></g><g fill="#17222b"><circle cx="19" cy="27" r="2.200"/><circle cx="29" cy="27" r="2.200"/></g><path d="M20 35q4 3.500 8 0" stroke="#17222b" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`};
const hero=[+store('hero')||0,1];col[0]=+store('col')||0;if(col[1]===col[0])col[1]=col[0]?0:1;const opened=new Set;
function picker(p,kind){const d=document.createElement('details'),s=document.createElement('summary'),w=document.createElement('div'),key=p+kind;d.open=opened.has(key);d.ontoggle=()=>d.open?opened.add(key):opened.delete(key);
s.innerHTML=t(kind)+(kind==='hero'?av(hero[p]):'<i class="chip"></i>');if(kind==='col')s.lastChild.style.background=css(col[p]);
(kind==='hero'?HR:C).forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label',t(kind)+' '+(k+1));b.setAttribute('aria-pressed',(kind==='hero'?hero:col)[p]===k);
if(kind==='hero'){b.className='hr';b.innerHTML=av(k)}else{b.className='sw';b.style.background=css(k);b.disabled=col[1-p]===k}
b.onclick=()=>{(kind==='hero'?hero:col)[p]=k;if(!p)store(kind,k);ui()};w.append(b)});d.append(s,w);return d}
const css=k=>{const a=C[k][0];return a.map?`linear-gradient(135deg,${a[1]} 50%,${a[0]} 50%)`:a};
const setupB=setup;setup=()=>{setupB();[...$('pl').children].forEach((f,p)=>{f.querySelectorAll('.sw,br').forEach(e=>e.remove());f.append(picker(p,'hero'),picker(p,'col'))})};
/* layout */
const game_=$('game'),stage=document.createElement('div');stage.id='stage';cv.before(stage);stage.append(cv);
const players=el('div','players',game_);stage.before(players);
const side=el('div','side',game_);side.append($('n'),$('auto'),bar,tools);const histBox=el('div','histbox',side);
const rot=el('button','rot',bar,()=>{const from=ang,g=game,t0=performance.now();requestAnimationFrame(function f(now){if(g!==game)return;const u=Math.max(0,Math.min(1,(now-t0)/500));ang=from+Math.PI/2*u*u*(3-2*u);draw();if(u<1)requestAnimationFrame(f)})});
/* history */
let log=[];const sqn=i=>'abcdefgh'[i&7]+(8-(i>>3));
const move2=move;move=(p,done)=>{if(mode==='play')log.push({b:B.slice(),a:p[0],z:p.at(-1),p:B[p[0]]});return move2(p,done)};
const un=$('undo').onclick;$('undo').onclick=()=>{un();log.length=Math.min(log.length,moves[0]+moves[1]+extra);ui()};
function weak(e){if(e.w===undefined){let low=1e9,mine=0;for(const[b,pt]of children(e.b,e.p)){const s=score(b,e.p);low=Math.min(low,s);if(pt.at(-1)===e.z&&pt[0]===e.a)mine=s}e.w=mine-low>2.500}return e.w}
function review(e){go('edit');B=e.b.slice();marks=[e.a,e.z];const keep=moves[1];past.clear();const m=think(e.p,2);last=m?m.path:[];ui();$('s').textContent=t('cmp');draw()}
function history_(){const open=winner!==null||mode==='edit';histBox.hidden=!(log.length&&(mode==='play'||mode==='edit'));if(histBox.hidden)return;
const h=document.createElement('b'),ol=document.createElement('ol');h.textContent=t('hist');log.forEach((e,i)=>{const li_=document.createElement('li'),b=document.createElement('button');b.textContent=`${i+1}. ${sqn(e.a)}–${sqn(e.z)}${open&&weak(e)?' ?':''}`;b.style.borderLeftColor=[].concat(C[col[e.p]][0])[0];b.disabled=!open;b.onclick=()=>review(e);li_.append(b);ol.append(li_)});histBox.replaceChildren(h,ol);ol.scrollTop=1e6}
/* navigation fixes */
const go1=go;go=m=>{hint=[];clearTimeout(htimer);if(m==='play')log=[];go1(m)};
const lesson1=lesson;lesson=i=>{hint=[];clearTimeout(htimer);lesson1(i)};
$('dots').onclick=e=>{const i=[...$('dots').children].indexOf(e.target);if(i>=0)lesson(i)};
let slideT;demo=()=>{clearTimeout(slideT);game++;const g=game,[bl,p]=[[[],[44,36]],[[36],[44,28]],[[48,41],[56,40,42]]][slide];B=Array(64).fill(-1);bl.forEach(k=>B[k]=1);B[p[0]]=0;busy=true;sel=null;dest=new Map;last=[];marks=[];anim=null;ang=0;ui();cv.animate([{opacity:.35},{opacity:1}],{duration:500,easing:'ease-out'});
setTimeout(()=>{if(g!==game)return;const s=sound;sound=false;animate(p,()=>{last=p;draw()});sound=s},1500);slideT=setTimeout(()=>{if(g===game&&mode==='home'){slide=(slide+1)%3;demo()}},6000)};
/* level win fireworks before the dialog */
const show0=res.showModal.bind(res);res.showModal=()=>{if(mode!=='level'||!won)return show0();const g=game;for(let i=0;i<5;i++)setTimeout(()=>window.confetti&&confetti({particleCount:70,spread:360,startVelocity:30,ticks:90,origin:{x:.15+Math.random()*.7,y:.15+Math.random()*.4}}),i*280);setTimeout(()=>{if(g===game)show0()},1700)};
/* settings and holiday dialogs */
const group=(id,...els)=>{const s=el('section',id,dlg),h=document.createElement('h3');s.append(h,...els);return s};
group('g1',$('langs'));group('g2',th,$('board'),$('style'),$('flip'));group('g3',$('snd'),ss,$('music'));group('g4',hsel,tg,hm);const prof=group('g5');
const head_=document.createElement('h2');ny.prepend(head_);const nyx=el('button','nyx',ny,()=>ny.close());ny.prepend(nyx);nyx.innerHTML=ic('x');x_.innerHTML=ic('x');nyb.innerHTML=ic('snow');hb.innerHTML=ic('back');
const ui3=ui;ui=()=>{ui3();const is=m=>mode===m;
for(const[b,k]of[['prev','back'],['nxt','fwd']]){const e=$(b),over=is('home')||is('lesson');e.classList.toggle('side',over);if(over)stage.append(e);if(over||is('level')){e.innerHTML=ic(k);e.setAttribute('aria-label',t(b==='prev'?'prev':'next'))}}
if(is('home'))$('prev').hidden=$('nxt').hidden=false,$('nxt').disabled=false;
$('new').innerHTML=ic('redo');stage.append(hb_);hb_.innerHTML=ic('bulb')+`<span>${t('way')}</span>`;hb_.setAttribute('aria-label',t('way'));
[...pick.children].forEach((b,i)=>{if(i>unl)b.innerHTML=ic('lock')});
if(is('level')){$('s').textContent=`${t('L')} ${lv+1} / 10`;$('n').hidden=false;$('n').textContent=`${t('mv')}: ${n} (★★★: ${par})`}
players.hidden=!is('play');players.innerHTML='';if(is('play'))[0,1].forEach(p=>{const d=document.createElement('div');d.className='pc'+(turn===p?' on':'');d.innerHTML=av(hero[p])+'<div><b></b><small></small></div>';d.querySelector('b').textContent=nm(p);d.querySelector('small').textContent=`${t('mv')}: ${moves[p]}`;d.style.setProperty('--pc',[].concat(C[col[p]][0])[0]);players.append(d)});
if(is('play')){$('n').hidden=winner===null;if(winner!==null)$('n').textContent=t('rv')}
rot.hidden=!is('edit');rot.textContent=t('rot');game_.classList.toggle('wide',is('play')||is('edit'));document.querySelector('main').classList.toggle('big',is('play')||is('edit'));history_();
for(const k of['g1','g2','g3','g4','g5'])$(k).firstChild.textContent=t(k);prof.replaceChildren(prof.firstChild,picker(0,'hero'),picker(0,'col'));
head_.textContent=t('fx');for(const k of['tree','snow','lights','frost','fire','rand','off'])$('f_'+k).innerHTML=ic(k)+`<span>${t(k==='off'?'none':k)}</span>`;draw()};
go('home');
;
Object.assign(I,{sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',moon:'M20 15A8.500 8.500 0 0 1 9 4a8.500 8.500 0 1 0 11 11',eye:'M2 12q10-14 20 0-10 14-20 0M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4',vol:'M4 9h4l5-4v14l-5-4H4zM17 9q3 3 0 6',play:'M7 4l13 8-13 8z',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21q1-7 8-7t8 7',home:'M3 11l9-8 9 8M5 10v11h14V10',flag:'M5 22V3h13l-3 4 3 4H5',draw:'M5 9h14M5 15h14'});
Object.assign(E,{n1:['Qadam','Step','Шаг'],n2:['Sakrash','Jump','Прыжок'],n3:['Zanjir','Chain','Цепочка'],n4:['Maqsad','Goal','Цель'],dr:['Durang','Draw','Ничья'],rs:['Taslim bo‘lish','Resign','Сдаться'],ct:['Davom etish','Continue','Продолжить'],
time:['Yurish vaqti tugadi. O‘yin to‘xtadi.','Time for the move is up. The game is paused.','Время на ход вышло. Игра на паузе.'],ask:['{p}, durangga rozimisiz?','{p}, do you accept a draw?','{p}, согласны на ничью?'],yes:['Roziman','Accept','Согласен'],no:['Yo‘q','No','Нет'],deny:['Kompyuter durangga rozi emas.','The computer declines the draw.','Компьютер не согласен на ничью.'],lost:['{p} mag‘lubiyatni tan oldi.','{p} resigned.','{p} сдался.'],drawn:['O‘yin durang bilan tugadi.','The game ended in a draw.','Игра окончилась вничью.']});
/* header: language and theme */
const hdr=nyb.parentElement,ls=document.createElement('select');ls.id='ls';ls.setAttribute('aria-label','Language');for(const k of['uz','en','ru'])ls.add(new Option(k.toUpperCase(),k));
ls.onchange=()=>{lang=ls.value;store('bl',lang);ui()};$('gear').before(ls,th);
const dark=()=>(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark';
if(store('th'))document.documentElement.dataset.theme=store('th');
th.onclick=()=>{const v=dark()?'light':'dark';document.documentElement.dataset.theme=v;store('th',v);ui()};
/* full-screen holiday layer */
const fxo=el('div','fxo',document.body),snowC=document.createElement('canvas'),flakes=[...Array(110)].map(()=>[Math.random(),Math.random(),1+Math.random()*3]);
function snowing(){if(fx!=='snow'||!snowC.isConnected)return;const c=snowC.getContext('2d'),w=snowC.width=innerWidth,h=snowC.height=innerHeight;c.fillStyle=dark()?'#fff':'#7db7e8';for(const f of flakes){f[1]=(f[1]+f[2]*.0006)%1;c.beginPath();c.arc(f[0]*w+Math.sin(f[1]*20+f[2])*14,f[1]*h,f[2],0,7);c.fill()}requestAnimationFrame(snowing)}
let shown='';function holiday(){if(shown===fx)return;shown=fx;fxo.className=fx;fxo.replaceChildren();if(fx==='snow'){fxo.append(snowC);snowing()}
if(fx==='lights')fxo.innerHTML=[...Array(16)].map((_,i)=>`<i style="background:${['#ff5a5a','#ffc93c','#3ecf8e','#4aa8ff'][i%4]};animation-delay:${i%4*.3}s"></i>`).join('');
if(fx==='tree')fxo.innerHTML='<svg viewBox="0 0 60 80"><path fill="#1f7a4d" d="M30 6l16 22h-8l14 19h-10l14 19H4l14-19H8l14-19h-8z"/><path fill="#7a4a2a" d="M26 66h8v10h-8z"/><g fill="#ffcf4a"><circle cx="30" cy="7" r="4"/><circle cx="24" cy="30" r="2.500"/><circle cx="37" cy="44" r="2.500"/><circle cx="22" cy="58" r="2.500"/></g></svg>'}
/* slider: old slide leaves, new one arrives */
demo=()=>{clearTimeout(slideT);game++;const g=game,[bl,p]=[[[],[44,36]],[[36],[44,28]],[[48,41],[56,40,42]]][slide];let old;if(cv.width&&mode==='home'&&stage.offsetWidth){stage.querySelectorAll('.old').forEach(e=>e.remove());old=new Image;old.src=cv.toDataURL();old.className='old'}
B=Array(64).fill(-1);bl.forEach(k=>B[k]=1);B[p[0]]=0;busy=true;sel=null;dest=new Map;last=[];marks=[];anim=null;ang=0;ui();
if(old){stage.append(old);const o={duration:600,easing:'cubic-bezier(.65,0,.35,1)'};old.animate([{transform:'none'},{transform:'translateX(-105%)'}],{...o,fill:'forwards'}).onfinish=()=>old.remove();cv.animate([{transform:'translateX(105%)'},{transform:'none'}],o)}
setTimeout(()=>{if(g!==game)return;const s=sound;sound=false;animate(p,()=>{last=p;draw()});sound=s},1400);slideT=setTimeout(()=>{if(g===game&&mode==='home'){slide=(slide+1)%3;demo()}},5500)};
/* analysis: flip to the other side only */
rot.onclick=()=>{const from=ang,to=Math.round(from/Math.PI+1)*Math.PI,g=game,t0=performance.now();requestAnimationFrame(function f(now){if(g!==game)return;const u=Math.max(0,Math.min(1,(now-t0)/600));ang=from+(to-from)*u*u*(3-2*u);draw();if(u<1)requestAnimationFrame(f)})};
tour=()=>{const T=Y[lang],d=window.driver.js.driver({nextBtnText:'›',prevBtnText:'‹',doneBtnText:T.ok,showProgress:true,progressText:'{{current}}/{{total}}',onPopoverRender:p=>{if(d.isLastStep())return;const b=document.createElement('button');b.textContent=t('skip');b.onclick=()=>d.destroy();p.footerButtons.prepend(b)},steps:['#s','#c','#gear'].map((element,i)=>({element,popover:{description:T.tips[i]}}))});d.drive()};
/* turn clock, draw, resign */
let over='',tsec=+localStorage.getItem('tsec')||60,left=tsec,seen='';const end=el('dialog','end',main);end.oncancel=e=>e.preventDefault();
function menu_(text,list){const p=document.createElement('p');p.textContent=text;end.replaceChildren(p,...list.map(([l,f])=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>{end.close();f&&f()};return b}));end.showModal()}
const finish=s=>{over=s;game++;anim=null;busy=true;sel=null;dest=new Map;ui()};
const resign=()=>{const p=bot?0:turn;finish(t('lost').replace('{p}',()=>nm(p)))};
function offer(){if(bot){if(score(B,1)<score(B,0))return menu_(t('deny'),[[t('ct')]]);return finish(t('drawn'))}menu_(t('ask').replace('{p}',()=>nm(1-turn)),[[t('yes'),()=>finish(t('drawn'))],[t('no')]])}
const live=()=>mode==='play'&&!over&&winner===null;
const drb=el('button','drb',side,()=>{if(live()&&!busy&&!(bot&&turn))offer()}),rsb=el('button','rsb',side,()=>{if(live()&&!busy)menu_(t('rs')+'?',[[t('rs'),resign],[t('ct')]])});
setInterval(()=>{const k=[game,turn,moves].join();if(k!==seen){seen=k;left=tsec}if(!clockOn||!live()||busy||document.hidden||document.querySelector('dialog[open]')||(bot&&turn))return;left--;const c=$('clock');if(c)c.textContent=` | ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(left<=0){left=tsec;menu_(t('time'),[[t('dr'),offer],[t('rs'),resign],[t('ct')]])}},1000);
const bt1=botTurn;botTurn=()=>{if(!over)bt1()};const ck=cv.onclick;cv.onclick=e=>{if(mode==='play'&&over)return;ck(e)};
/* history keeps its place */
let picked=-1,top_=0,len=0;
history_=()=>{histBox.hidden=!(log.length&&(mode==='play'||mode==='edit'));if(histBox.hidden)return;const open=!!over||winner!==null||mode==='edit',old=histBox.querySelector('ol');if(old)top_=old.scrollTop;
const h=document.createElement('b'),ol=document.createElement('ol');h.textContent=t('hist');log.forEach((e,i)=>{const li_=document.createElement('li'),b=document.createElement('button');b.textContent=`${i+1}. ${sqn(e.a)}–${sqn(e.z)}${open&&weak(e)?' ?':''}`;b.style.borderLeftColor=[].concat(C[col[e.p]][0])[0];b.disabled=!open;b.setAttribute('aria-pressed',i===picked);
b.onclick=()=>{picked=i;top_=ol.scrollTop;const y=scrollY;review(e);scrollTo(0,y)};li_.append(b);ol.append(li_)});histBox.replaceChildren(h,ol);ol.scrollTop=log.length>len?1e6:top_;len=log.length};
const go2=go;go=m=>{if(m==='play'){over='';picked=-1;top_=len=0}go2(m)};
/* interface */
const ui4=ui;ui=()=>{ui4();const is=m=>mode===m;ls.value=lang;th.innerHTML=ic(dark()?'sun':'moon');th.setAttribute('aria-label',t('theme'));
$('g1').hidden=true;hdr.parentElement.classList.toggle('inner',!is('home'));
for(const[k,i]of[['g2','eye'],['g3','vol'],['g4','play'],['g5','user']])$(k).firstChild.innerHTML=ic(i)+' '+t(k);
for(const[b,i]of[[$('flip'),'redo'],[$('snd'),'vol'],[tg,'bulb'],[hm,'home'],[drb,'draw'],[rsb,'flag']]){const s=b===drb?t('dr'):b===rsb?t('rs'):b.textContent;b.innerHTML=ic(i)+' <span></span>';b.lastChild.textContent=s}
if(is('lesson'))[...$('dots').children].forEach((d,i)=>{d.textContent=`${i+1}. ${t('n'+(i+1))}`;d.classList.toggle('cur',i===les)});
drb.hidden=rsb.hidden=!live();if(is('play')){if(over){$('s').textContent=over;$('undo').hidden=true;$('n').hidden=false;$('n').textContent=t('rv')}const c=players.querySelector('.pc.on small');if(live()&&c&&!(bot&&turn)){const e=document.createElement('span');e.id='clock';e.textContent=` | 0:${String(left%60||0).padStart(2,'0')}`;if(left===60)e.textContent=" | 1:00";c.append(e)}history_()}
for(const k of['tree','snow','lights','frost','fire','rand','off'])$('f_'+k).setAttribute('aria-pressed',k===fx);
holiday();if(window.SC)SC.background=new THREE.Color(dark()?'#141c27':'#cfe4f2');draw()};
for(const k of['tree','snow','lights','frost','fire','rand','off']){const b=$('f_'+k),f=b.onclick;b.onclick=()=>{f();ui();if(!ny.open)ny.showModal()}}
go('home');
