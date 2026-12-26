/* computer levels */
const value=(b,p)=>score(b,p)+(moves[p]>14?zone[p].filter(i=>b[i]===p).length*Math.min(8,(moves[p]-14)/3):0)+(past.has(b.join())?30:0);
const ranked=(b,p)=>[...children(b,p)].map(([c,path])=>({b:c,path,v:value(c,p)+Math.random()*.2})).sort((a,c)=>a.v-c.v);
think=(p,d)=>{const a=ranked(B,p);if(!a.length)return;const win=a.find(m=>!score(m.b,p));if(win&&(d||Math.random()<.7))return win;
/* easy: often a loose move */
if(!d)return Math.random()<.45?a[Math.random()*Math.min(10,a.length)|0]:a[0];
/* medium: best move right now, sometimes the second or third */
if(d===1)return a[Math.random()<.85?0:Math.random()*Math.min(3,a.length)|0];
/* hard: plans 4 of its own moves and tries to block the opponent */
const top=a.slice(0,12);for(const m of top){let row=[m.b],best=m.v;for(let k=1;k<4;k++){const nx=[];for(const b of row)for(const[c]of children(b,p))nx.push([value(c,p),c]);if(!nx.length)break;nx.sort((x,y)=>x[0]-y[0]);row=nx.slice(0,6).map(n=>n[1]);best=Math.min(best,nx[0][0]+k*.6)}
let opp=Infinity;for(const[c]of children(m.b,1-p))opp=Math.min(opp,score(c,1-p));m.w=best*.8+m.v*.2-(opp<Infinity?opp*.35:0)}
return top.sort((x,y)=>x.w-y.w)[0]};
/* heroes */
const HN=[['Botir','Knight','Рыцарь'],['Kosmonavt','Astronaut','Космонавт'],['Ninja','Ninja','Ниндзя'],['Sehrgar','Wizard','Волшебник'],['Qaroqchi','Pirate','Пират'],['Robot','Robot','Робот']];
const eyes=(y,c='#2b1c14')=>[25,39].map(x=>`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="4" fill="${c}"/><circle cx="${x+1}" cy="${y-1.5}" r="1.2" fill="#fff"/>`).join('');
const face=(skin,y=34)=>`<circle cx="32" cy="${y}" r="16" fill="${skin}"/><path d="M45 ${y-9}a16 16 0 0 1-13 25q17-5 13-25z" fill="#0002"/>`;
const smile='<path d="M27 42q5 5 10 0" fill="none" stroke="#7a2a22" stroke-width="2" stroke-linecap="round"/>';
const body=c=>`<path d="M12 56q4-11 20-11t20 11a32 32 0 0 1-40 0z" fill="${c}"/>`;
const art=[
['#c94b3c',body('#8b98a8')+'<path d="M29 14q3-13 17-8-9 1-10 10z" fill="#ffcf3f"/>'+face('#f2bd8d')+'<path d="M14 36Q12 11 32 11t18 25l-6-1V26H20v9z" fill="#b9c4d2"/><path d="M32 11q18 0 18 25l-6-1V26H32z" fill="#8b98a8"/><path d="M19 24h26v4H19z" fill="#e8b33c"/>'+eyes(34)+smile],
['#1d2b5c','<g fill="#fff"><circle cx="11" cy="20" r="1.2"/><circle cx="53" cy="16" r="1.6"/><circle cx="50" cy="44" r="1"/></g>'+body('#e9eef5')+'<circle cx="32" cy="31" r="21" fill="#e9eef5"/><circle cx="32" cy="32" r="16.5" fill="#5bc0eb"/>'+face('#c98a63',35).replace('r="16"','r="13"').replace(/<path.*\/>/,'')+eyes(34)+smile+'<path d="M20 26q4-8 13-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle cx="32" cy="55" r="3" fill="#e5484d"/>'],
['#3fae7a',body('#242938')+'<circle cx="32" cy="32" r="19" fill="#2f3547"/><path d="M48 24l12-6-6 9 8 5-13-2z" fill="#e5484d"/><rect x="17" y="27" width="30" height="13" rx="6.5" fill="#f2bd8d"/>'+eyes(33.5)+'<path d="M13 22q19-7 38 0v5q-19-6-38 0z" fill="#e5484d"/><path d="M20 30l9 2M44 30l-9 2" stroke="#2b1c14" stroke-width="2" stroke-linecap="round"/>'],
['#f0a93b',body('#5b3fa8')+face('#8d5a3b',36)+eyes(35)+'<path d="M19 41q13 6 26 0-2 17-13 19-11-2-13-19z" fill="#f5f3ee"/><path d="M27 44q5 4 10 0" fill="none" stroke="#7a2a22" stroke-width="2"/><path d="M13 27L34 2l5 12 12 13z" fill="#6c4cc4"/><ellipse cx="32" cy="27" rx="23" ry="4.5" fill="#4a3290"/><path d="M32 12l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffe066"/>'],
['#3a8fc4',body('#f4f1ea')+'<path d="M19 54h26M17 58h30" stroke="#c94b3c" stroke-width="2.5"/>'+face('#e9ac7c')+'<path d="M15 29Q14 13 32 13t17 16q-17-6-34 0z" fill="#d7343b"/><path d="M48 26l11 3-7 3 4 7-10-9z" fill="#d7343b"/><g fill="#fff"><circle cx="26" cy="20" r="1.5"/><circle cx="37" cy="19" r="1.5"/></g><path d="M16 27l32 12" stroke="#222" stroke-width="2"/><ellipse cx="39" cy="35" rx="5.5" ry="5" fill="#222"/><circle cx="25" cy="34" r="3.2" fill="#2b1c14"/><circle cx="26" cy="33" r="1.1" fill="#fff"/>'+smile+'<circle cx="15" cy="42" r="3" fill="none" stroke="#ffcf3f" stroke-width="2"/>'],
['#7e57c2',body('#4f6272')+'<path d="M32 18V9" stroke="#cfd8e3" stroke-width="3"/><circle cx="32" cy="8" r="4" fill="#ffcf3f"/><rect x="9" y="28" width="8" height="12" rx="3" fill="#ff8a65"/><rect x="47" y="28" width="8" height="12" rx="3" fill="#ff8a65"/><rect x="14" y="17" width="36" height="34" rx="11" fill="#cfd8e3"/><rect x="19" y="24" width="26" height="15" rx="7" fill="#1f2a38"/>'+[26,38].map(x=>`<circle cx="${x}" cy="31.500" r="3.500" fill="#4ff0d0"/>`).join('')+'<path d="M25 44h14M28 42v4M32 42v4M36 42v4" stroke="#4f6272" stroke-width="1.600"/>']];
av=i=>{const[bg,a]=art[i];return`<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${bg}"/><circle cx="24" cy="22" r="20" fill="#fff" opacity=".14"/>${a}<circle cx="32" cy="32" r="30.500" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></svg>`};
const choose0=choose;choose=(p,kind)=>{choose0(p,kind);if(kind==='hero')pkBody.querySelectorAll('.pkg button').forEach((b,i)=>{const n=document.createElement('span');n.className='hn';n.textContent=HN[i][li()];b.append(n);b.setAttribute('aria-label',n.textContent)})};
ui();
;
/* coming back from another app: redraw and restart sound, no refresh needed */
let away=false;
const leave=()=>{away=true;clearTimeout(timer)};
const comeBack=()=>{if(!away||document.hidden)return;away=false;
if(ac&&ac.state!=="closed")ac.close().catch(()=>{});ac=null;bus=null;
const play=()=>music($('music').selectedIndex);if($('music').selectedIndex>0){play();addEventListener('pointerdown',play,{once:true})}
for(const ms of[0,300,1200])setTimeout(()=>{ui();draw()},ms)};
document.addEventListener('visibilitychange',()=>document.hidden?leave():comeBack());
addEventListener('pagehide',leave);addEventListener('pageshow',comeBack);addEventListener('blur',()=>away=true);addEventListener('focus',comeBack);
;
/* "?" beside the move counter: how stars are earned on this level */
const sq=document.createElement('button'),sinfo=document.createElement('p');sq.id='sq';sq.type='button';sq.className='q';sq.textContent='?';sinfo.id='sinfo';sinfo.hidden=true;$('n').after(sinfo);
sq.onclick=()=>{sinfo.hidden=!sinfo.hidden;sq.setAttribute('aria-expanded',!sinfo.hidden)};
let sLv=-1;
const uiS=ui;ui=()=>{uiS();if(mode!=='level'){sinfo.hidden=true;sLv=-1;return}if(sLv!==lv){sLv=lv;sinfo.hidden=true}
$('n').append(sq);sq.setAttribute('aria-expanded',!sinfo.hidden);sq.setAttribute('aria-label',L3(['Yulduzlar qanday beriladi','How stars are earned','Как даются звёзды']));
sinfo.textContent=L3([`Qancha kam yursangiz, shuncha koʻp yulduz olasiz.\n★★★: ${par} yurishgacha\n★★☆: ${par+1} yurish\n★☆☆: ${par+2} va undan koʻp yurish`,`Fewer moves earn more stars.\n★★★: up to ${par} moves\n★★☆: ${par+1} moves\n★☆☆: ${par+2} moves or more`,`Чем меньше ходов, тем больше звёзд.\n★★★: ходов не больше ${par}\n★★☆: ходов ${par+1}\n★☆☆: ходов ${par+2} и больше`])};
ui();
;
/* star rules and course result, shown in the same kind of window as the hero picker */
const panel=(title,...els)=>{const h=document.createElement('h3');h.textContent=title;pkBody.replaceChildren(h,...els);pkX.setAttribute('aria-label',Y[lang].close);if(!pk.open)pk.showModal()};
const line=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
const row=(a,b)=>{const r=line('div','srow',''),x=document.createElement('b');x.textContent=b;r.append(line('span','',a),x);return r};
const mv=()=>L3([' yurish',' moves',' ход.']);
sq.setAttribute('aria-haspopup','dialog');
sq.onclick=()=>panel(L3(['Yulduzlar','Stars','Звёзды'])+` · ${t("L")} ${lv+1}`,
line('p','',L3(['Qancha kam yursangiz, shuncha koʻp yulduz olasiz.','Fewer moves earn more stars.','Чем меньше ходов, тем больше звёзд.'])),
row('≤ '+par+mv(),'★★★'),row(par+1+mv(),'★★☆'),row(par+2+'+'+mv(),'★☆☆'));
const done=()=>LV.every((_,i)=>stv[i]);
function result(){const total=LV.reduce((a,_,i)=>a+(stv[i]||0),0),missing=LV.map((_,i)=>i+1).filter(i=>!stv[i-1]);
const g=total>=27?['Usta','Master','Мастер']:total>=21?['Yaxshi','Good','Хорошо']:total>=15?['Oʻrtacha','Fair','Средне']:['Boshlovchi','Beginner','Новичок'];
const els=[line('p','grade',missing.length?'…':L3(g)),line('p','',`★ ${total} / 30 (${Math.round(total/.3)}%)`)];
if(missing.length)els.push(line('p','',L3(['Daraja chiqishi uchun bu levellarni qayta oʻynang: ','Replay these levels to get your grade: ','Переиграйте уровни, чтобы получить оценку: '])+missing.join(', ')));
else{const g_=line('div','','');LV.forEach((_,i)=>g_.append(row(`${t("L")} ${i+1}`,'★'.repeat(stv[i])+'☆'.repeat(3-stv[i]))));els.push(line('p','',total<30?L3(['3 yulduzdan kam levellarni qayta oʻynab, natijani oshiring.','Replay levels below 3 stars to improve.','Переиграйте уровни без 3 звёзд.']):L3(['Hamma levelda 3 yulduz. Ajoyib!','Three stars on every level. Excellent!','Три звезды везде. Отлично!'])),g_)}
if(won&&n>par){els.push(line('p','',hintText()));const b=line('button','act',learnText());b.onclick=()=>{pk.close();demoSolve()};els.push(b)}
panel(L3(['Kurs natijasi','Course result','Итог курса']),...els)}
const resShow=res.showModal;res.showModal=()=>{if(mode!=='level'||!won||lv!==9)return resShow();const g=game;window.confetti&&confetti({particleCount:150,spread:100});setTimeout(()=>{if(g===game)result()},1200)};
const crs=el('button','crs',$('game'),result);
const uiR=ui;ui=()=>{uiR();crs.hidden=!(mode==='level'&&done());crs.textContent=L3(['Kurs natijasi','Course result','Итог курса']);$('n').after(crs)};
ui();
;
/* fewer than 3 stars: a note with a button to learn the best moves */
const hintText=()=>L3(['3 yulduz olish usuli','How to get 3 stars','Как получить 3 звезды']);
const learnText=()=>L3(['Eng yaxshi yurishni oʻrganish','Learn the best moves','Изучить лучшие ходы']);
const rn=el('p','rn',res),r3=el('button','r3',res,()=>{res.close();demoSolve()});r3.type='button';
const resNext=res.showModal;res.showModal=()=>{const low=mode==='level'&&won&&n>par;rn.hidden=r3.hidden=!low;rn.textContent=hintText();r3.textContent=learnText();resNext()};
/* all lessons finished */
let praised=false;
function lessonsDone(){const list=line('div','','');[['Qadam','Step','Шаг'],['Sakrash','Jump','Прыжок'],['Zanjir','Chain','Цепочка'],['Maqsad','Goal','Цель']].forEach(k=>list.append(row(L3(k),'✓')));
const act=(text,fn)=>{const b=line('button','act',text);b.onclick=()=>{pk.close();fn()};return b};
panel(L3(['Oʻrganish natijasi','Lessons result','Итог обучения']),line('p','grade',L3(['Barakalla!','Well done!','Молодец!'])),line('p','',L3(['Darslarni muvaffaqiyatli oʻrgandingiz: 4 / 4','You completed all lessons: 4 / 4','Все уроки пройдены: 4 / 4'])),list,act(L3(['Levellarni boshlash','Start the levels','Начать уровни']),()=>go('level')),act(L3(['Oʻyin oʻynash','Play a game','Играть']),()=>go('setup')))}
const uiL=ui;ui=()=>{uiL();const fin=mode==='lesson'&&les===LS.length-1&&won;if(!fin){praised=false;return}if(praised)return;praised=true;const g=game;window.confetti&&confetti({particleCount:150,spread:100});setTimeout(()=>{if(g===game)lessonsDone()},900)};
ui();
;
/* board analysis: put every piece back to its starting square */
E.def=['Boshlang‘ich holat','Starting position','Начальная позиция'];
el('button','t_def',tools,()=>{B.fill(-1);zone.forEach((z,q)=>z.forEach(i=>B[i]=q));last=[];marks=[];hint=[];log=[];dest=new Map;moves=[0,0];turn=0;winner=null;sel=pickd=null;tool='mo';past.clear();ui()}).type='button';
ui();
