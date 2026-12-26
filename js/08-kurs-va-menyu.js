/* course: name, rank badge on the board, full data behind "?" */
I.cup='M7 4h10v5a5 5 0 0 1-10 0zM7 6H4q0 5 4 5M17 6h3q0 5-4 5M12 14v4M8 20h8';
const RK=[[0,['Yangi boshlovchi','Novice','Новичок']],[6,['Havaskor','Amateur','Любитель']],[12,['Tajribali','Skilled','Опытный']],[18,['Usta','Expert','Знаток']],[24,['Mohir usta','Master','Мастер']],[30,['Grossmeyster','Grandmaster','Гроссмейстер']]];
const stars=()=>LV.reduce((a,_,i)=>a+(stv[i]||0),0),rank=()=>RK.reduce((r,[need],i)=>stars()>=need?i:r,0),course=()=>L3(['Kurs','Course','Курс']);
result=()=>{const s=stars(),r=rank(),next=RK[r+1];
const els=[line('p','grade',L3(RK[r][1])),line('p','',`★ ${s} / 30`),line('p','',next?L3([`Keyingi daraja: ${next[1][0]}. Yana ${next[0]-s} ★ kerak.`,`Next rank: ${next[1][1]}. ${next[0]-s} ★ to go.`,`Следующее звание: ${next[1][2]}. Ещё ${next[0]-s} ★.`]):L3(['Eng yuqori darajadasiz!','You have the top rank!','У вас высшее звание!']))];
els.push(line('h4','',L3(['Darajalar','Ranks','Звания'])));RK.forEach(([need,name],i)=>{const e=row(`${i<=r?'✓ ':''}${L3(name)}`,need+' ★');if(i===r)e.classList.add('now');els.push(e)});
els.push(line('h4','',L3(['Levellar','Levels','Уровни'])));LV.forEach((_,i)=>els.push(row(`Level ${i+1}`,i>unl?L3(['yopiq','locked','закрыт']):'★'.repeat(stv[i]||0)+'☆'.repeat(3-(stv[i]||0)))));
panel(L3(['Kurs natijasi','Course result','Итог курса']),...els)};
const badge=el('button','rank',stage,()=>result());badge.type='button';
let seenRank=rank();
const uiCourse=ui;ui=()=>{uiCourse();$('crs').hidden=true;$('m_lvl').textContent=course();if(mode==='level')$('s').textContent=course();
badge.hidden=mode!=='level';badge.innerHTML=ic('cup')+'<span></span><b>?</b>';badge.querySelector('span').textContent=`${L3(RK[rank()][1])} · ★ ${stars()}`;
if(rank()>seenRank){seenRank=rank();const name=L3(RK[seenRank][1]);setTimeout(()=>notice(L3(['Yangi daraja: ','New rank: ','Новое звание: '])+name),2200)}};
ui();
;
I.book='M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zM12 6v14';I.check='M4 12l5 5L20 6';
/* a suggestion belongs to one position: drop it for good once the board changes */
const draw2=draw;draw=()=>{if(arrow&&(mode!=='edit'||B.join()!==akey)){arrow=null;akey='';last=[];marks=[];note.remove()}draw2()};
for(const id of['t_rm','t_def','clr']){const b=$(id),f=b.onclick;b.onclick=e=>{arrow=null;akey='';last=[];marks=[];note.remove();f.call(b,e)}}
/* draw / resign / time windows look like the language window */
menu_=(text,list)=>{const body=document.createElement('div'),h=document.createElement('h3'),cx=document.createElement('button');body.className='dbody';h.textContent=text;cx.type='button';cx.className='cx';cx.setAttribute('aria-label',Y[lang].close);cx.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>';cx.onclick=()=>end.close();
const icons={[t('dr')]:'draw',[t('rs')]:'flag',[t('ct')]:'play',[t('yes')]:'check',[t('no')]:'x'};body.append(h,...list.map(([l,f])=>{const b=document.createElement('button'),s=document.createElement('span');b.type='button';s.textContent=l;b.innerHTML=ic(icons[l]||'check');b.append(s);b.onclick=()=>{end.close();f&&f()};return b}));end.replaceChildren(body,cx);end.showModal()};
/* finish button on the board edge, course card with progress */
const uiCard=ui;ui=()=>{uiCard();const a=$('auto');stage.append(a);if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',ic('fwd'));
const pct=LV.filter((_,i)=>stv[i]).length*10,m=$('m_lvl');m.innerHTML=`<span class="blob">${ic('book')}</span><span class="name"></span><span class="pct">${pct}%</span><span class="prog"><i style="width:${pct}%"></i></span>`;m.querySelector('.name').textContent=course()};
ui();
;
I.cpu='M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4';I.move='M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3';I.plus='M12 5v14M5 12h14';
const deco=(id,k)=>{const b=$(id);if(b&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',ic(k))};
const uiIcons=ui;ui=()=>{uiIcons();for(const[id,k]of[['m_play','play'],['m_les','book'],['m_an','eye'],['bf','user'],['bc','cpu'],['go','play'],['rot','redo'],['t_mo','move'],['t_a0','plus'],['t_a1','plus'],['t_rm','x'],['t_def','home'],['best1','bulb'],['best2','bulb']])deco(id,k);const blob=document.querySelector('#m_lvl .blob');if(blob)blob.innerHTML=ic('cup')};
const resOpen=res.showModal;res.showModal=()=>{deco('r1','fwd');deco('r2','redo');resOpen()};
E.a0=['1-tosh','Side 1','Шашка 1'];E.a1=['2-tosh','Side 2','Шашка 2'];
ui();
;
/* the icon follows the label: retry, show, or next */
const resIcons=res.showModal;res.showModal=()=>{for(const b of[r1,r2]){b.querySelector('svg')?.remove();const s=b.textContent;if(s)b.insertAdjacentHTML('afterbegin',ic(s===t('again')?'redo':s===t('show')?'eye':'fwd'))}resIcons()};
;
/* after a game: only the history and the suggestion; analysis tools wait behind one button */
let rev=false,toolsOn=false;const antools=el('button','antools',stage,()=>{toolsOn=!toolsOn;ui()});
const goRev=go;go=m=>{rev=false;toolsOn=false;goRev(m)};
const reviewOnly=review;review=e=>{reviewOnly(e);rev=true;const text=$('s').textContent;ui();$('s').textContent=text};
const uiRev=ui;ui=()=>{uiRev();const edit=mode==='edit';if(edit&&!rev)histBox.hidden=true;game_.classList.toggle('quiet',edit&&rev&&!toolsOn);antools.hidden=!(edit&&rev);antools.innerHTML=ic(toolsOn?'x':'eye')+'<span></span>';antools.lastChild.textContent=t('an');antools.setAttribute('aria-pressed',toolsOn);if(edit&&rev)$('s').textContent=t('cmp')};
/* the back arrow must not drop a running game without asking */
E.leave=['O‘yindan chiqasizmi? Yurishlar saqlanmaydi.','Leave the game? Your moves will be lost.','Выйти из игры? Ходы не сохранятся.'];E.exit=['Chiqish','Leave','Выйти'];
const backHome=hb.onclick;let snap=null;
/* one step back: review -> the finished game, game -> the game setup page, anything else -> home */
const reviewKeep=review;review=e=>{if(mode==='play')snap={B:B.slice(),turn,moves:moves.slice(),winner,extra,over,log:log.slice()};reviewKeep(e)};
function resume(){const s=snap;go('play');B=s.B.slice();turn=s.turn;moves=s.moves.slice();winner=s.winner;extra=s.extra;over=s.over;log=s.log.slice();busy=!!over;cheered=true;sel=null;dest=new Map;last=[];ui();spin();botTurn()}
hb.onclick=e=>{if(mode==='edit'&&rev&&snap)return resume();if(mode!=='play')return backHome.call(hb,e);if(log.length&&!over&&winner===null)return menu_(t('leave'),[[t('ct')],[t('exit'),()=>go('setup')]]);go('setup')};
ui();
