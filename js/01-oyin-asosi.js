const L={
uz:{t:"Burchak",w:"Oq",b:"Qora",turn:"{p} yuradi",win:"{p} yutdi! Endi {q} qolgan toshlarini joylaydi.",done:"{p} yutdi. {q} toshlarini {n} ta yurishda joylab bo‘ldi.",auto:"Eng kam yurishda joylash",flip:"Avto aylanish",name:"Ism",player:"{i}-o‘yinchi",go:"O‘yinni boshlash",bot:"Kompyuterga qarshi o‘ynash",cpu:"Kompyuter",new:"Yangi o‘yin",moves:"Yurishlar",extra:"Joylash hisobi",calc:"Hisoblanmoqda…",fail:"Yo‘l topilmadi. Qo‘lda davom eting.",r:"12 ta toshni qarshi burchakka birinchi bo‘lib joylagan yutadi. Tosh yoniga 1 katak yuradi (diagonal emas) yoki bitta tosh ustidan sakraydi. Ketma-ket sakrashlar bitta yurish."},
en:{t:"Corners",w:"Light",b:"Dark",turn:"{p} to move",win:"{p} wins! Now {q} brings the remaining pieces home.",done:"{p} won. {q} finished in {n} moves.",auto:"Finish in fewest moves",flip:"Auto-rotate",name:"Name",player:"Player {i}",go:"Start game",bot:"Play against computer",cpu:"Computer",new:"New game",moves:"Moves",extra:"Finishing count",calc:"Calculating…",fail:"No path found. Continue by hand.",r:"The first to fill the opposite corner with all 12 pieces wins. A piece steps 1 square (no diagonals) or jumps over one piece. A chain of jumps counts as one move."},
ru:{t:"Уголки",w:"Светлые",b:"Тёмные",turn:"Ход: {p}",win:"Победа: {p}! Расставляет оставшиеся шашки: {q}.",done:"Победа: {p}. {q}: расстановка за {n} ходов.",auto:"Расставить за минимум ходов",flip:"Автоповорот",name:"Имя",player:"Игрок {i}",go:"Начать игру",bot:"Играть против компьютера",cpu:"Компьютер",new:"Новая игра",moves:"Ходы",extra:"Счёт расстановки",calc:"Считаю…",fail:"Путь не найден. Продолжайте вручную.",r:"Побеждает тот, кто первым займёт противоположный угол всеми 12 шашками. Шашка ходит на 1 клетку (не по диагонали) или прыгает через одну шашку. Серия прыжков считается одним ходом."}};
const X={
uz:{learn:"O‘rganish darslari",next:"Keyingi dars",end:"Darsni tugatish",good:"Barakalla!",again:"Yana urinib ko‘ring.",snd:"Tovush",board:["Yong‘oq taxta","Yashil taxta","Marmar taxta","Qizil daraxt"],style:["Halqali shashka","Silliq shashka","Sharcha","Yulduzli"],music:["Musiqasiz","Sokin kuy","Vals","Sho‘x kuy"],
les:["1/5. Toshni bosing va sariq katakka 1 qadam yuring.","2/5. Bitta tosh ustidan sakrab sariq katakka tushing.","3/5. Ketma-ket ikki marta sakrang. Bu bitta yurish.","4/5. Maqsad qarshi burchak. Toshni u yerdagi sariq katakka olib boring.","5/5. Maslahat: toshlaringiz bir-biriga zina bo‘lsin, uzun sakrash yo‘lini qidiring va birorta toshni uyda yolg‘iz qoldirmang."]},
en:{learn:"Lessons for beginners",next:"Next lesson",end:"Finish lessons",good:"Well done!",again:"Try again.",snd:"Sound",board:["Walnut board","Green board","Marble board","Rosewood board"],style:["Ringed pieces","Smooth pieces","Balls","Star pieces"],music:["No music","Calm tune","Waltz","Lively tune"],
les:["1/5. Tap your piece and step 1 square to the yellow one.","2/5. Jump over one piece onto the yellow square.","3/5. Jump twice in a row. It counts as one move.","4/5. The goal is the opposite corner. Bring your piece to the yellow square there.","5/5. Tips: use your pieces as ladders, look for long jump chains, and don’t leave one piece alone at home."]},
ru:{learn:"Уроки для новичков",next:"Следующий урок",end:"Закончить уроки",good:"Отлично!",again:"Попробуйте ещё раз.",snd:"Звук",board:["Орех","Зелёная доска","Мрамор","Красное дерево"],style:["Шашки с кольцами","Гладкие шашки","Шарики","Шашки со звездой"],music:["Без музыки","Спокойная мелодия","Вальс","Весёлая мелодия"],
les:["1/5. Нажмите на шашку и сделайте 1 шаг на жёлтую клетку.","2/5. Перепрыгните через шашку на жёлтую клетку.","3/5. Прыгните два раза подряд. Это один ход.","4/5. Цель — противоположный угол. Доведите шашку до жёлтой клетки там.","5/5. Советы: используйте шашки как лестницу, ищите длинные прыжки и не оставляйте одну шашку дома."]}};
const BD=[['#edcd94','#704633'],['#eeeed2','#769656'],['#eae8e4','#7d8490'],['#f0c9a0','#8c2f22']];
let brd=0,sty=0,les=null,won=false,sound=true,ac,timer;
/* [start, blockers, target] */
const LS=[[44,[],36],[44,[36],28],[56,[48,41],42],[21,[13],5]];
function tone(f,d=.12,v=.2,t=0,type='triangle'){ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d)}
const sfx=(...a)=>{if(sound)tone(...a)},fanfare=()=>[523,659,784,1047].forEach((f,i)=>sfx(f,.3,.2,i*.13));
/* scale steps, 0 = rest */
const TUNES=[[420,[262,0,330,392,440,0,392,330,294,0,330,392,330,0,262,0]],[300,[196,330,392,175,349,440,196,392,494,262,392,523]],[200,[392,440,523,440,587,523,440,392,330,392,440,392,330,294,262,0]]];
function music(k){clearInterval(timer);if(!k)return;const[ms,n]=TUNES[k-1];let i=0;tone(n[0],.5,.06);timer=setInterval(()=>{const f=n[++i%n.length];if(f&&!document.hidden)tone(f,ms/600,.06,0,'sine')},ms)}
const Y={
uz:{tag:"12 ta toshni qarshi burchakka birinchi bo‘lib olib o‘ting.",bf:"Do‘st bilan",bc:"Kompyuter bilan",back:"Orqaga",close:"Yopish",tour:"Ekran bilan tanishish",ok:"Tushundim",
tips:["Bu yerda navbat va dars vazifasi yoziladi.","Toshni bosing, keyin yashil nuqtaga yuring. Darsda sariq katakka boring.","Til, tovush, taxta va shashka turlari shu yerda.","Istalgan payt bosh sahifaga qaytish tugmasi."],
les:["Qadam: toshni bosing va sariq katakka 1 katak yuring.","Sakrash: bitta tosh ustidan sariq katakka sakrang.","Zanjir: toshni bosib, sariq katakni tanlang. U ikki marta sakraydi.","Maqsad: toshni qarshi burchakdagi sariq katakka olib boring."],fin:"Darslar tugadi. Toshlarni bir-biriga zina qilib, uzun sakrashlar quring."},
en:{tag:"Be first to move all 12 pieces into the opposite corner.",bf:"With a friend",bc:"With computer",back:"Back",close:"Close",tour:"Show me around",ok:"Got it",
tips:["The turn and the lesson task appear here.","Tap a piece, then a green dot. In lessons, go to the yellow square.","Language, sound, board and piece styles are here.","Return to the start screen any time."],
les:["Step: tap your piece and move 1 square to the yellow one.","Jump: leap over one piece onto the yellow square.","Chain: tap your piece, then the yellow square. It jumps twice.","Goal: bring your piece to the yellow square in the opposite corner."],fin:"Lessons done. Use your pieces as ladders to build long jumps."},
ru:{tag:"Первым переведите все 12 шашек в противоположный угол.",bf:"С другом",bc:"С компьютером",back:"Назад",close:"Закрыть",tour:"Обзор экрана",ok:"Понятно",
tips:["Здесь показаны очередь хода и задание урока.","Нажмите на шашку, затем на зелёную точку. В уроке идите на жёлтую клетку.","Здесь язык, звук, доска и виды шашек.","Вернуться на главный экран можно в любой момент."],
les:["Шаг: нажмите на шашку и сходите на 1 клетку, на жёлтую.","Прыжок: перепрыгните через шашку на жёлтую клетку.","Цепочка: нажмите на шашку, затем на жёлтую клетку. Она прыгнет дважды.","Цель: доведите шашку до жёлтой клетки в противоположном углу."],fin:"Уроки пройдены. Стройте из шашек лестницы для длинных прыжков."}};
function tour(){$('dlg').close();const T=Y[lang];window.driver.js.driver({showProgress:true,progressText:'{{current}}/{{total}}',nextBtnText:'›',prevBtnText:'‹',doneBtnText:T.ok,steps:['#s','#c','#gear','#new'].map((element,i)=>({element,popover:{description:T.tips[i]}}))}).drive()}
function lesson(i){game++;spinId++;ang=0;les=i;won=false;B=Array(64).fill(-1);const[a,bl]=LS[i];B[a]=0;bl.forEach(k=>B[k]=1);turn=0;sel=null;dest=new Map;last=[];anim=null;busy=false;winner=null;ui()}
const $=i=>document.getElementById(i),cv=$('c'),x=cv.getContext('2d');
let lang='uz';try{lang=localStorage.getItem('bl')||'uz'}catch(e){}
const zone=[[],[]];for(let r=0;r<3;r++)for(let c=0;c<4;c++){zone[0].push((5+r)*8+c);zone[1].push(r*8+4+c)}
let B,turn,sel,dest,moves,extra,winner,busy,last,anim,game=0,ang=0,spinId=0,auto=true,bot=false,past=new Set;
const C=[['#e5b565','#b97f35'],['#6a3c22','#3b2012'],['#f4eee0','#b7a88a'],['#b83a30','#741d18'],['#2f649c','#1b3c63'],['#3a3532','#100d0b']];
const names=['',''],col=[0,1],nm=p=>bot&&p?L[lang].cpu:names[p].trim()||L[lang].player.replace('{i}',p+1);
function spin(){const id=++spinId,from=ang,to=auto?(bot?0:turn*Math.PI):ang;if(from===to)return;let t0;
requestAnimationFrame(function f(now){if(id!==spinId)return;t0??=now;const u=Math.min(1,(now-t0)/800);ang=from+(to-from)*u*u*(3-2*u);draw();if(u<1)requestAnimationFrame(f)})}
function reset(){les=null;won=false;game++;past.clear();B=Array(64).fill(-1);zone.forEach((z,p)=>z.forEach(i=>B[i]=p));turn=0;sel=null;dest=new Map;moves=[0,0];extra=0;winner=null;busy=false;last=[];anim=null;spinId++;ang=0;ui()}
const D=[[1,0],[-1,0],[0,1],[0,-1]],ok=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
/* all moves of the piece on s: Map(target -> path) */
function targets(b,s){const m=new Map,r=s>>3,c=s&7,q=[[s,[s]]],seen=new Set([s]);
for(const[dr,dc]of D)if(ok(r+dr,c+dc)&&b[s+dr*8+dc]<0)m.set(s+dr*8+dc,[s,s+dr*8+dc]);
while(q.length){const[a,p]=q.shift(),ar=a>>3,ac=a&7;for(const[dr,dc]of D){const R=ar+2*dr,C=ac+2*dc,t=R*8+C,mid=a+dr*8+dc;
if(ok(R,C)&&!seen.has(t)&&b[t]<0&&b[mid]>=0&&mid!==s){seen.add(t);const np=[...p,t];m.set(t,np);q.push([t,np])}}}return m}
const goal=p=>zone[1-p],filled=p=>goal(p).every(i=>B[i]===p||(moves&&moves[1-p]>=40&&B[i]===1-p))&&goal(p).some(i=>B[i]===p);
function move(path,done){const g=game,s=path[0],p=B[s];busy=true;sel=null;dest=new Map;B[s]=-1;let k=0,t0=performance.now();
(function step(now){if(g!==game)return;const u=Math.max(0,Math.min(1,(now-t0)/220));anim={a:path[k],b:path[k+1],u,p};draw();
if(u<1)return requestAnimationFrame(step);sfx(Math.abs(path[k+1]-path[k])%8&&Math.abs(path[k+1]-path[k])===1||Math.abs(path[k+1]-path[k])===8?220:330+k*70);if(++k<path.length-1){t0=now;return requestAnimationFrame(step)}
B[path[k]]=p;anim=null;last=[s,path[k]];busy=false;
if(les!==null){won=true;fanfare();ui();return}
if(winner===null){moves[p]++;if(filled(p)){fanfare();winner=p;turn=1-p}else turn=1-p}else extra++;ui();setTimeout(()=>{if(g===game){spin();botTurn()}},250);done&&done()})(t0)}
/* beam search: short (not provably shortest) finishing sequence */
function score(b,p){const G=goal(p),depth=i=>p?(7-(i>>3))+(i&7):(i>>3)+7-(i&7);const free=[],open=[];for(let i=0;i<64;i++)if(b[i]===p&&!G.includes(i))free.push(i);for(const g of G)if(b[g]!==p)open.push(g);
const pairs=[];for(const a of free)for(const g of open)pairs.push([Math.abs((a>>3)-(g>>3))+Math.abs((a&7)-(g&7)),a,g]);
pairs.sort((u,v)=>u[0]-v[0]);const ua=new Set,ug=new Set;let s=0;for(const[d,a,g]of pairs)if(!ua.has(a)&&!ug.has(g)){ua.add(a);ug.add(g);s+=d}
for(const g of open)s+=(14-depth(g))*.15;return s+open.length}
function*children(b,p){for(let f=0;f<64;f++)if(b[f]===p)for(const[t,path]of targets(b,f)){const n=b.slice();n[f]=-1;n[t]=p;yield[n,path]}}
function botMove(){const first=[...children(B,1)].map(([b,path])=>({b,path,h:score(b,1)+(past.has(b.join())?30:0)+Math.random()*.3})).sort((a,b)=>a.h-b.h).slice(0,10);
for(const m of first){let low=m.h;for(const[b]of children(m.b,1))low=Math.min(low,score(b,1)+(past.has(m.b.join())?30:0));m.v=m.h*.4+low*.6}
first.sort((a,b)=>a.v-b.v);if(first[0]){past.add(first[0].b.join());move(first[0].path)}}
function botTurn(){if(!bot||turn!==1||busy||$('game').hidden||filled(1))return;const g=game;
if(winner===0)return $('auto').onclick();busy=true;setTimeout(()=>{if(g!==game)return;busy=false;botMove()},500)}
function solve(p){const G=goal(p),h=b=>score(b,p);
let best=null;const end=Date.now()+6000;
for(const W of[60,250,900]){let beam=[{b:B.slice(),path:[]}];const seen=new Set([B.join()]);
for(let d=0;d<120&&beam.length&&Date.now()<end&&(!best||d+1<best.length);d++){const next=[];let found;
for(const n of beam){for(let s=0;s<64;s++)if(n.b[s]===p)for(const[t,path]of targets(n.b,s)){const b=n.b.slice();b[s]=-1;b[t]=p;const key=b.join();if(seen.has(key))continue;seen.add(key);
const node={b,path:[...n.path,path],h:h(b)+Math.random()*.1};if(G.every(i=>b[i]===p))found=node;next.push(node)}if(found)break}
if(found){best=found.path;break}next.sort((a,b)=>a.h-b.h);beam=next.slice(0,W)}}return best}
$('auto').onclick=()=>{if(winner===null||busy)return;const p=1-winner,g=game;if(filled(p))return;busy=true;sel=null;dest=new Map;$('s').textContent=L[lang].calc;draw();
setTimeout(()=>{if(g!==game)return;const seq=solve(p);busy=false;if(!seq){ui();$('s').textContent=L[lang].fail;return}
busy=true;(function play(i){if(g!==game)return;if(i>=seq.length){busy=false;ui();return}move(seq[i],()=>{busy=true;setTimeout(()=>play(i+1),350)})})(0)},60)};
/* 3D projection */
let W,H;function P(u,v,z=0){const c=Math.cos(ang),n=Math.sin(ang),f=1/(Math.abs(c)+Math.abs(n)),a=u-4,b=v-4;u=4+(a*c-b*n)*f;v=4+(a*n+b*c)*f;const k=1/(1+(8-v)*.052);return[W/2+(u-4)*W*.118*k,H*.9-(H*.9-H*.11)*(1-k)/(1-1/1.416)-z*W*.118*k,W*.118*k]}
function poly(pts,f){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle=f;x.fill()}
const quad=(i,z=0)=>{const c=i&7,r=i>>3;return[P(c,r,z),P(c+1,r,z),P(c+1,r+1,z),P(c,r+1,z)]};
function disc(X,Y,rx,f){x.beginPath();x.ellipse(X,Y,rx,rx*.62,0,0,7);x.fillStyle=f;x.fill()}
function piece(u,v,p,lift){const[sx,sy,s]=P(u,v),[X,Y]=P(u,v,.16+lift),R=s*.38/(Math.abs(Math.cos(ang))+Math.abs(Math.sin(ang))),[top,side]=C[col[p]];
disc(sx,sy+3,R*1.05,'#0004');if(sty===2){const cy=Y-R*.45,g=x.createRadialGradient(X-R*.3,cy-R*.35,R*.08,X,cy,R);g.addColorStop(0,'#fff');g.addColorStop(.25,top);g.addColorStop(1,side);x.beginPath();x.arc(X,cy,R*.9,0,7);x.fillStyle=g;x.fill();return}for(let y=sy-lift*s;y>Y;y--)disc(X,y,R,side);disc(X,Y,R,top);disc(X,Y,R*.84,side);disc(X,Y+1,R*.77,top);
if(sty===1){disc(X-R*.25,Y-R*.12,R*.28,'#fff5');return}
if(sty===3){poly([...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,k=R*(i%2?.25:.58);return[X+Math.cos(a)*k,Y+Math.sin(a)*k*.62]}),side);return}
x.strokeStyle=side;x.lineWidth=Math.max(1,s*.018);for(const k of[.57,.38,.18]){x.beginPath();x.ellipse(X,Y+1,R*k,R*k*.62,0,0,7);x.stroke()}}
function draw(){W=cv.clientWidth;if(!W)return;H=W*.82;const d=devicePixelRatio||1;if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
/* visible board sides: far, near, left, right */
for(const[nx,ny,at]of[[0,-1,i=>[i,0,i+1,0,i]],[0,1,i=>[i,8,i+1,8,56+i]],[-1,0,i=>[0,i,0,i+1,i*8]],[1,0,i=>[8,i,8,i+1,i*8+7]]]){if(nx*Math.sin(ang)+ny*Math.cos(ang)<.01)continue;
for(let i=0;i<8;i++){const[u,v,U,V,q]=at(i),a=P(u,v),b=P(U,V),t=W*.04;poly([a,b,[b[0],b[1]+t],[a[0],a[1]+t]],BD[brd][((q>>3)+q)&1])}}
for(let i=0;i<64;i++){const q=quad(i);poly(q,BD[brd][((i>>3)+i)&1]);if(last.includes(i)||sel===i)poly(q,'#7fa83299')}
if(les!==null&&!won&&true)poly(quad(LS[les][2]),'#ffd000cc');
for(const t of dest.keys()){poly(quad(t),'#7fa83266');const[X,Y,s]=P((t&7)+.5,(t>>3)+.5);disc(X,Y,s*.14,'#2f6b1f')}
const list=[];B.forEach((p,i)=>{if(p>=0)list.push([(i&7)+.5,(i>>3)+.5,p,sel===i?.1:0])});
if(anim){const{a,b,u,p}=anim,far=Math.abs(a-b)==2||Math.abs(a-b)==16;list.push([(a&7)+.5+((b&7)-(a&7))*u,(a>>3)+.5+((b>>3)-(a>>3))*u,p,Math.sin(u*Math.PI)*(far?.7:.15)])}
list.sort((a,b)=>P(a[0],a[1])[1]-P(b[0],b[1])[1]).forEach(a=>piece(...a))}
cv.onclick=e=>{if(busy||won||(bot&&turn===1))return;const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
for(let i=0;i<64;i++){const q=quad(i);let inside=false;for(let a=0,b=3;a<4;b=a++){const A=q[a],C=q[b];if((A[1]>my)!=(C[1]>my)&&mx<(C[0]-A[0])*(my-A[1])/(C[1]-A[1])+A[0])inside=!inside}
if(!inside)continue;if(dest.has(i))return move(dest.get(i));
if(B[i]===turn&&!(les!==null&&turn)&&!(winner!==null&&filled(turn))){sel=i;dest=targets(B,i);if(les!==null)dest=new Map([[LS[les][2],dest.get(LS[les][2])]]);sfx(520,.06,.1)}else{sel=null;dest=new Map}draw()}};
function setup(){const T=L[lang];$('pl').replaceChildren(...[0,1].map(p=>{const f=document.createElement('fieldset'),g=document.createElement('legend'),i=document.createElement('input');
g.textContent=bot&&p?T.cpu:T.player.replace('{i}',p+1);i.hidden=bot&&p===1;i.placeholder=T.name;i.setAttribute('aria-label',T.name);i.maxLength=16;i.value=names[p];i.oninput=()=>names[p]=i.value;f.append(g,i,document.createElement('br'));
C.forEach(([top,side],k)=>{const b=document.createElement('button');b.className='sw';b.style.background=top;b.style.borderColor=side;b.disabled=col[1-p]===k;b.setAttribute('aria-pressed',col[p]===k);b.setAttribute('aria-label',T.name+' '+(k+1));b.onclick=()=>{col[p]=k;setup()};f.append(b)});return f}))}
function extras(){const T=X[lang];for(const[id,v]of[['board',brd],['style',sty],['music',$('music').selectedIndex]]){$(id).replaceChildren(...T[id].map(n=>new Option(n)));$(id).selectedIndex=Math.max(0,v);$(id).setAttribute('aria-label',T[id][0])}
$('snd').textContent=T.snd;$('gear').setAttribute('aria-label',{uz:'Sozlamalar',en:'Settings',ru:'Настройки'}[lang]);$('snd').setAttribute('aria-pressed',sound);$('learn').textContent=T.learn;
const on=les!==null,y=Y[lang];$('n').hidden=$('flip').hidden=on;$('next').hidden=!(on&&won&&les<3);$('next').textContent=T.next;$('back').hidden=!(on&&les>0);$('back').textContent=y.back;
$('dots').innerHTML=on?LS.map((_,i)=>`<i class="${i<les||(i===les&&won)?'on':''}"></i>`).join(''):'';
for(const k of['tag','bf','bc','close','tour'])$(k==='tag'?'tag':k).textContent=y[k];$('bf').setAttribute('aria-pressed',!bot);$('bc').setAttribute('aria-pressed',bot);$('tour').hidden=$('game').hidden;
if(on){$('s').textContent=won?(les===3?y.fin:T.good):y.les[les];$('auto').hidden=true}}
function ui(){const T=L[lang];let s=T.turn.replace('{p}',()=>nm(turn));
if(winner!==null){const q=1-winner;s=(filled(q)?T.done:T.win).replace('{p}',()=>nm(winner)).replace('{q}',()=>nm(q)).replace('{n}',extra)}
document.documentElement.lang=lang;$('t').textContent=T.t;$('s').textContent=s;$('r').textContent=T.r;
$('n').textContent=`${T.moves}: ${nm(0)} ${moves[0]}, ${nm(1)} ${moves[1]}`+(winner===null?'':`. ${T.extra}: ${extra}`);
for(const k of['auto','flip','new'])$(k).textContent=T[k];$('auto').hidden=winner===null||filled(1-winner);
$('go').textContent=T.go;$('flip').setAttribute('aria-pressed',auto);setup();
for(const b of $('langs').children)b.setAttribute('aria-pressed',b.dataset.l===lang);extras();draw()}
for(const[k,n]of[['uz','O‘zbekcha'],['en','English'],['ru','Русский']]){const b=document.createElement('button');b.textContent=n;b.dataset.l=k;b.onclick=()=>{lang=k;try{localStorage.setItem('bl',k)}catch(e){}ui()};$('langs').append(b)}
$('flip').onclick=()=>{auto=!auto;ui();spin()};
function show(play){$('setup').hidden=play;$('game').hidden=!play;reset()}
$('board').onchange=e=>{brd=e.target.selectedIndex;draw()};$('style').onchange=e=>{sty=e.target.selectedIndex;draw()};$('music').onchange=e=>music(e.target.selectedIndex);
$('gear').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
$('snd').onclick=()=>{sound=!sound;ui()};$('learn').onclick=()=>{$('setup').hidden=true;$('game').hidden=false;lesson(0);tour()};$('next').onclick=()=>lesson(les+1);
$('bf').onclick=()=>{bot=false;ui()};$('bc').onclick=()=>{bot=true;ui()};$('tour').onclick=tour;$('back').onclick=()=>lesson(les-1);
$('go').onclick=()=>show(true);$('new').onclick=()=>show(false);onresize=draw;reset();
