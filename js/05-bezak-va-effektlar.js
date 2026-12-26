Object.assign(E,{retry:['Qayta boshlash','Restart','Заново'],clk:['1 daqiqalik taymer','1-minute timer','Таймер 1 минута']});
let clockOn=store('clk')!=='0';
/* tree */
const TREE='<svg viewBox="0 0 100 140"><path fill="#7a4a2a" d="M44 112h12v14H44z"/><path fill="#b3362f" d="M32 124h36l-5 15H37z"/>'+[[62,116,46],[40,92,39],[24,66,31],[12,42,22]].map(([top,bot,w])=>`<path fill="#17633f" d="M50 ${top}Q${50+w*.35} ${bot-18} ${50+w} ${bot}q-${w*.25} -3 -${w*.34} 5q-${w*.3} -8 -${w*.34} 0q-${w*.3} -8 -${w*.32} 1q-${w*.02} -9 -${w*.32} -1q-${w*.04} -8 -${w*.34} 0q-${w*.09} -8 -${w*.34} -5Q${50-w*.35} ${bot-18} 50 ${top}z"/>`).join('')+'<path fill="none" stroke="#ffd768" stroke-width="1.6" d="M33 47q18 9 30-1M27 70q24 14 45-2M17 95q33 18 65-3"/><g class="orn">'+[[44,36,'#e5484d'],[58,44,'#4aa8ff'],[36,66,'#ffc93c'],[61,70,'#e5484d'],[48,82,'#c58bff'],[28,93,'#4aa8ff'],[70,92,'#ffc93c'],[50,104,'#e5484d']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="3.6" fill="${c}"/><circle cx="${a-1}" cy="${b-1}" r="1" fill="#fff"/>`).join('')+'</g><path fill="#ffcf3f" d="M50 1l4 9 10 1-7.500 6.500 2.500 10-9-5.500-9 5.500 2.500-10L36 11l10-1z"/></svg>';
const hol=holiday;holiday=()=>{const was=shown;hol();if(fx==='tree'&&was!==fx)fxo.innerHTML=TREE};
/* slow snow that settles */
const pile=new Float32Array(80);
snowing=()=>{if(fx!=='snow'||!snowC.isConnected){pile.fill(0);return}const w=innerWidth,h=innerHeight;if(snowC.width!==w||snowC.height!==h){snowC.width=w;snowC.height=h}const c=snowC.getContext('2d');c.clearRect(0,0,w,h);c.fillStyle=dark()?'#eef6ff':'#8fc2ea';
for(const f of flakes){f[1]+=f[2]*.00022;const px=(f[0]*w+Math.sin(f[1]*14+f[2]*5)*12+w)%w,i=Math.min(79,px/w*80|0),y=f[1]*h;if(y>=h-pile[i]){for(const[j,a]of[[i-1,.35],[i,.8],[i+1,.35]])if(j>=0&&j<80)pile[j]=Math.min(30,pile[j]+a*f[2]*.5);f[0]=Math.random();f[1]=-.02}else{c.beginPath();c.arc(px,y,f[2],0,7);c.fill()}}
c.beginPath();c.moveTo(0,h);for(let i=0;i<80;i++)c.lineTo(i*w/79,h-pile[i]);c.lineTo(w,h);c.fill();requestAnimationFrame(snowing)};
/* flags */
const F={uz:'<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#0099b5" d="M0 0h30v6.500H0z"/><path fill="#1eb53a" d="M0 13.500h30V20H0z"/><path fill="#ce1126" d="M0 6.200h30v.8H0zM0 13h30v.8H0z"/><circle cx="6" cy="3.300" r="2.300" fill="#fff"/><circle cx="7" cy="3.300" r="2" fill="#0099b5"/>',
en:'<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#c8102e" stroke-width="1.600" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="7" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>',
ru:'<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#0039a6" d="M0 6.700h30V20H0z"/><path fill="#d52b1e" d="M0 13.300h30V20H0z"/>'};
const flag=k=>`<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${F[k]}</svg>`,lg=el('dialog','lg',main);
ls.hidden=true;const lb=document.createElement('button');lb.id='lb';ls.before(lb);lb.onclick=()=>lg.showModal();
for(const[k,name]of[['uz','O‘zbekcha'],['en','English'],['ru','Русский']]){const b=el('button','lg_'+k,lg,()=>{lg.close();lang=k;store('bl',k);ui()});b.innerHTML=flag(k)+' '+name}
/* actions stay right under the board */
const acts=document.createElement('div');acts.id='acts';side.prepend(acts);$('n').after(acts);acts.append($('new'),drb,rsb);
/* settings with explanations */
const ck_=document.createElement('button');ck_.id='ckb';ck_.onclick=()=>{clockOn=!clockOn;store('clk',clockOn?1:0);left=tsec;ui()};
const INFO=[['flip',['Har yurishdan keyin taxta navbatdagi o‘yinchiga buriladi.','The board turns to the player whose move it is.','Доска поворачивается к тому, кто ходит.']],['board',['Taxtaning yog‘och yoki rang turi.','The look of the board.','Вид доски.']],['style',['Toshlarning shakli.','The shape of the pieces.','Форма шашек.']],['snd',['Yurish va g‘alaba tovushlarini yoqadi yoki o‘chiradi.','Turns move and win sounds on or off.','Включает звуки ходов и победы.']],['ss',['Tovush ohangi: yog‘och, yumshoq yoki qo‘ng‘iroq.','Sound tone: wood, soft or bell.','Тембр: дерево, мягкий или колокольчик.']],['music',['Sekin fon musiqasi.','Quiet background music.','Тихая фоновая музыка.']],['hsel',['Levelda shuncha vaqtdan keyin yo‘l o‘zi ko‘rsatiladi.','In levels, the way is shown after this long.','В уровнях подсказка появится через это время.']],['ckb',['Har yurishga beriladigan vaqt. Tugasa o‘yin to‘xtaydi.','Time allowed for each move. The game pauses when it runs out.','Время на каждый ход. Когда оно выйдет, игра встанет на паузу.']],['tg',['Darslar boshida ekran bilan tanishtirish.','A short screen tour before lessons.','Обзор экрана перед уроками.']]];
$('g4').append(ck_);const notes=INFO.map(([id,text])=>{const row=document.createElement('div'),q=document.createElement('button'),p=document.createElement('p');row.className='set';q.className='q';q.textContent='?';p.hidden=true;q.onclick=()=>p.hidden=!p.hidden;$(id).before(row);row.append($(id),q);row.after(p);return[p,q,text]});
const ui5=ui;ui=()=>{ui5();const is=m=>mode===m;lb.innerHTML=flag(lang);lb.setAttribute('aria-label','Language');hm.hidden=true;
ck_.innerHTML=ic('play')+' <span></span>';ck_.lastChild.textContent=t('clk');ck_.setAttribute('aria-pressed',clockOn);
for(const[p,q,text]of notes){p.textContent=text[li()];q.setAttribute('aria-label',p.textContent)}
$('new').hidden=!(is('play')||is('level')||is('lesson'));$('new').innerHTML=ic('redo')+' <span></span>';$('new').lastChild.textContent=t('retry');
if(is('play')&&!log.length&&(over||winner!==null))$('n').hidden=true;if(!clockOn)$('clock')?.remove()};
shown='';go('home');
;
/* heroes: flat characters with big eyes and winter gear (original) */
const H2=[ /* bg, skin, shirt, back hair, front/accessory */
['#f4a259','#ffd1a6','#ffe27a','','<path fill="#2868c7" d="M14 27Q14 8 32 8t18 19z"/><circle cx="32" cy="8" r="5" fill="#9fe0ff"/><path fill="#1c4b91" d="M13 25h38v6H13z"/>'],
['#7ac7f0','#c98a63','#e5484d','<path fill="#2b1b17" d="M11 34Q8 9 32 10t21 24l-4 14H15z"/>','<path fill="#2b1b17" d="M16 28q3-15 20-13 10 2 12 13-16 0-22-8-3 6-10 8z"/><g fill="none" stroke="#7d3fc9" stroke-width="3"><path d="M14 33q0-25 18-25t18 25"/></g><path stroke="#7d3fc9" stroke-width="7" stroke-linecap="round" d="M14 31v8M50 31v8"/>'],
['#9ad36a','#f2bd8d','#3b6ea8','','<path fill="#e8742c" d="M15 28Q12 10 34 11q17 2 15 18-5-9-13-9-9 9-21 8z"/><g fill="none" stroke="#233" stroke-width="2"><circle cx="24" cy="33" r="7"/><circle cx="40" cy="33" r="7"/><path d="M31 33h2"/></g>'],
['#c7a6f5','#8d5a3b','#2fb59a','','<path fill="#ffcf3f" d="M17 23l-1-16 9 8 7-11 7 11 9-8-1 16z"/><circle cx="32" cy="18" r="2.500" fill="#e5484d"/>'],
['#86d6c4','#ffd9b8','#2f8f5b','','<path fill="#d7343b" d="M14 26Q20 5 44 10q10 4 11 20-8-9-12-7z"/><circle cx="55" cy="31" r="5" fill="#fff"/><rect x="12" y="22" width="40" height="7" rx="3.500" fill="#fff"/><path fill="#fff" d="M20 43q12 16 24 0-6 4-12 1-6 3-12-1z"/>'],
['#f79ac0','#e9ac7c','#44506b','<circle cx="14" cy="22" r="9" fill="#5b3a8e"/><circle cx="50" cy="22" r="9" fill="#5b3a8e"/>','<path fill="#5b3a8e" d="M15 30q-1-19 17-19t17 19q-9-3-14-11-6 9-20 11z"/><path fill="#ffd84d" d="M44 12l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z"/>']];
av=i=>{const[bg,skin,shirt,back,front]=H2[i];return`<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="hc"><circle cx="32" cy="32" r="32"/></clipPath><g clip-path="url(#hc)"><path fill="${bg}" d="M0 0h64v64H0z"/>${back}<path fill="${shirt}" d="M10 66q2-18 22-18t22 18z"/><ellipse cx="32" cy="33" rx="18" ry="18" fill="${skin}"/><g fill="#fff"><ellipse cx="24.500" cy="33" rx="5" ry="6"/><ellipse cx="39.500" cy="33" rx="5" ry="6"/></g><g fill="#3a2a1e"><circle cx="25.500" cy="34" r="3"/><circle cx="38.500" cy="34" r="3"/></g><g fill="#fff"><circle cx="26.500" cy="32.500" r="1"/><circle cx="39.500" cy="32.500" r="1"/></g><g fill="#ff7d7d" opacity=".45"><circle cx="19" cy="41" r="3"/><circle cx="45" cy="41" r="3"/></g><path fill="#8f2f35" d="M27 42q5 7 10 0z"/>${front}</g></svg>`};
/* snow also settles on buttons and player cards */
const caps=new WeakMap,base=snowing;
function ledges(){return document.querySelector('dialog[open]')?[]:[...document.querySelectorAll('main button:not(.side):not(dialog button),.pc')].filter(e=>e.offsetWidth>30).map(e=>[e,e.getBoundingClientRect()])}
snowing=()=>{if(fx!=='snow'||!snowC.isConnected){pile.fill(0);return}const w=innerWidth,h=innerHeight;if(snowC.width!==w||snowC.height!==h){snowC.width=w;snowC.height=h}const c=snowC.getContext('2d'),L_=ledges();c.clearRect(0,0,w,h);c.fillStyle=dark()?'#eef6ff':'#8fc2ea';
for(const f of flakes){const px=(f[0]*w+Math.sin(f[1]*14+f[2]*5)*12+w)%w,y0=f[1]*h;f[1]+=f[2]*.00022;const y=f[1]*h;let hit=null;for(const[e,r]of L_)if(px>r.left+4&&px<r.right-4&&y0<=r.top&&y>r.top){hit=e;break}const i=Math.min(79,px/w*80|0);
if(hit)caps.set(hit,Math.min(9,(caps.get(hit)||0)+f[2]*.3));else if(y>=h-pile[i]){for(const[j,a]of[[i-1,.35],[i,.8],[i+1,.35]])if(j>=0&&j<80)pile[j]=Math.min(30,pile[j]+a*f[2]*.5)}else{c.beginPath();c.arc(px,y,f[2],0,7);c.fill();continue}f[0]=Math.random();f[1]=-.02}
for(const[e,r]of L_){const d=caps.get(e);if(!d)continue;const a=r.left+5,b=r.right-5,n=6,s=(b-a)/n;c.beginPath();c.moveTo(a,r.top+2);for(let k=0;k<n;k++)c.quadraticCurveTo(a+s*(k+.5),r.top+2-d*(1.4+(k%2)*.6),a+s*(k+1),r.top+2-d*.4*(k<n-1));c.closePath();c.fill()}
c.beginPath();c.moveTo(0,h);for(let i=0;i<80;i++)c.lineTo(i*w/79,h-pile[i]);c.lineTo(w,h);c.fill();requestAnimationFrame(snowing)};
/* frost: ice crystals growing in from the edges */
function frost(){const cn=document.createElement('canvas'),w=innerWidth,h=innerHeight,c=cn.getContext('2d'),seg=[];cn.width=w;cn.height=h;fxo.append(cn);
function branch(x0,y0,a,len,from,depth){const step=6;for(let d=0;d<len;d+=step){const x1=x0+Math.cos(a)*step,y1=y0+Math.sin(a)*step;seg.push([x0,y0,x1,y1,from+d,depth]);if(depth&&d%12===6)for(const s of[-1,1])branch(x1,y1,a+s*Math.PI/3,(len-d)*.45,from+d,depth-1);x0=x1;y0=y1}}
const seed=(x_,y,a)=>{for(let k=0;k<3;k++)branch(x_,y,a+(k-1)*.8+Math.random()*.3-.15,10+Math.random()*(k===1?28:14),Math.random()*15,2)};
for(let x_=10;x_<w;x_+=34){seed(x_,0,Math.PI/2);seed(x_,h,-Math.PI/2)}for(let y=30;y<h;y+=34){seed(0,y,0);seed(w,y,Math.PI)}seg.sort((a,b)=>a[4]-b[4]);
let i=0;const t0=performance.now(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;c.lineCap='round';
(function grow(now){if(!cn.isConnected)return;const reach=still?1e9:(now-t0)/1000*3;c.strokeStyle=dark()?'#e8f6ffb0':'#6fb4e6a0';for(;i<seg.length&&seg[i][4]<=reach;i++){const[a,b,d,e,,dp]=seg[i];c.lineWidth=.6+dp*.5;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()}if(i<seg.length)requestAnimationFrame(grow)})(t0)}
const hol2=holiday;holiday=()=>{const was=shown;hol2();if(fx==='frost'&&was!==fx)frost()};
/* choosing a decoration no longer reopens the window */
for(const k of['tree','snow','lights','frost','fire','rand','off'])$('f_'+k).onclick=()=>{fx=k==='rand'?['tree','snow','lights','frost','fire'].filter(v=>v!==fx)[Math.random()*4|0]:k;document.body.className=fx;ui()};
/* weak move notice */
Object.assign(E,{weak:['"?" zaif yurish: {m}. Yashil katak yaxshiroq yo‘lni ko‘rsatadi.','"?" marks a weak move: {m}. Green shows a better one.','«?» — слабый ход: {m}. Зелёным показан лучший.']});
let tt;const rv0=review;review=e=>{const bad=weak(e);rv0(e);clearTimeout(tt);toast.className='';if(bad){toast.textContent=t('weak').replace('{m}',sqn(e.a)+'–'+sqn(e.z));toast.className='on';tt=setTimeout(()=>toast.className='',4000)}};
/* restart sits on the board corner */
const ui6=ui;ui=()=>{ui6();const b=$('new');stage.append(b);b.innerHTML=ic('redo');b.setAttribute('aria-label',t('retry'));b.title=t('retry')};
shown='';go('home');
;
Object.assign(E,{need:['Avval ismingizni yozing.','Enter your name first.','Сначала введите имя.']});
/* one notice at the top: time bar and close button */
const note=document.createElement('div');note.id='note';note.setAttribute('role','status');let nt;
const notice=text=>{clearTimeout(nt);const p=document.createElement('p'),b=document.createElement('button'),bar_=document.createElement('i');p.textContent=text;b.innerHTML=ic('x');b.setAttribute('aria-label','Close');b.onclick=()=>note.remove();note.replaceChildren(p,b,bar_);(document.querySelector('dialog[open]')||document.body).append(note);bar_.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:5000,fill:'forwards'});nt=setTimeout(()=>note.remove(),5000)};
for(const[p,q]of notes)q.onclick=()=>notice(p.textContent);
const rv1=review;review=e=>{rv1(e);clearTimeout(tt);toast.className='';if(weak(e))notice(t('weak').replace('{m}',sqn(e.a)+'–'+sqn(e.z)))};
/* a name is required */
const start=$('go').onclick;$('go').onclick=()=>{const boxes=[...$('pl').querySelectorAll('input')],bad=boxes.find((b,p)=>!(bot&&p)&&!names[p].trim());boxes.forEach(b=>b.removeAttribute('aria-invalid'));if(!bad)return start();bad.setAttribute('aria-invalid','true');bad.focus();notice(t('need'))};
/* undo joins restart on the board */
const ui7=ui;ui=()=>{ui7();const b=$('undo');stage.append(b);b.innerHTML=ic('undo');b.setAttribute('aria-label',t('undo'));b.title=t('undo')};
I.undo='M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 12h-2';
shown='';go('home');
;
E.edit=['Asbobni tanlang, so‘ng katakni bosing.','Pick a tool, then tap a square.','Выберите инструмент и нажмите клетку.'];
Object.assign(E,{b1:['Eng yaxshi yurish: 1-tosh','Best move: side 1','Лучший ход: шашка 1'],b2:['Eng yaxshi yurish: 2-tosh','Best move: side 2','Лучший ход: шашка 2'],bm:['Tavsiya: {m}','Suggested: {m}','Совет: {m}'],nomove:['Bu toshlar uchun yurish topilmadi.','No move found for these pieces.','Для этих шашек хода нет.']});
let arrow=null,akey='';
const draw1=draw;draw=()=>{draw1();if(!arrow||mode!=='edit'||B.join()!==akey||!W)return;const q=arrow.map(i=>P((i&7)+.5,(i>>3)+.5,.3));x.save();x.lineCap=x.lineJoin='round';
for(const[c,lw]of[['#fff',9],['#0a84ff',5]]){x.strokeStyle=c;x.lineWidth=lw;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
const[a,b]=q.at(-1),[c0,d0]=q.at(-2),g=Math.atan2(b-d0,a-c0);x.beginPath();x.moveTo(a-14*Math.cos(g-.55),b-14*Math.sin(g-.55));x.lineTo(a,b);x.lineTo(a-14*Math.cos(g+.55),b-14*Math.sin(g+.55));x.stroke()}x.restore()};
const suggest=path=>{arrow=path;akey=B.join();last=[path[0],path.at(-1)];draw()};
const advise=p=>{sel=pickd=null;marks=[];const m=B.includes(p)&&think(p,2);if(!m)return notice(t('nomove'));suggest(m.path);notice(t('bm').replace('{m}',m.path.map(sqn).join(' → ')))};
$('best1').onclick=()=>advise(0);$('best2').onclick=()=>advise(1);
const rv2=review;review=e=>{rv2(e);if(last.length)suggest(last.slice())};
const ui8=ui;ui=()=>{ui8();if(mode!=='edit')arrow=null;for(const[id,k,p]of[['best1','b1',0],['best2','b2',1]]){const b=$(id);b.innerHTML='<i class="chip"></i> <span></span>';b.firstChild.style.background=css(col[p]);b.lastChild.textContent=t(k)}};
shown='';go('home');
;
const ui9=ui;ui=()=>{ui9();for(const[id,k,i]of[['drb','dr','draw'],['rsb','rs','flag']]){const b=$(id);stage.append(b);b.innerHTML=ic(i);b.setAttribute('aria-label',t(k));b.title=t(k)}};
ui();
