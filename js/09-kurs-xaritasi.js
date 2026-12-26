/* course map: a road of 10 tiles, a game piece on the current one, the rest locked */
(()=>{
const map=el('div','map',$('game'));let onMap=false,scroll=false;
const X_=[50,68,78,66,48,30,22,34,52,68],tr=a=>a[li()];
const sh='<ellipse cx="52" cy="112" rx="36" ry="7" fill="#0b2a1c" opacity=".18"/>',ball=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2f7d4f"/><circle cx="${x-r*.15}" cy="${y-r*.18}" r="${r*.8}" fill="#43995f"/><circle cx="${x-r*.3}" cy="${y-r*.38}" r="${r*.42}" fill="#6dbb77"/>`;
const ART={oak:sh+'<path d="M44 112q5-18 3-44h12q-2 26 4 44q-9-4-19 0z" fill="#8a5a36"/><path d="M54 68q0 26 9 44l-8-2q-3-22-1-42z" fill="#6b4226"/><path d="M50 80L36 66M55 76l13-12" stroke="#7a4d2e" stroke-width="4" stroke-linecap="round"/>'+ball(30,58,22)+ball(72,56,23)+ball(50,34,28)+ball(52,60,20),
pine:sh+'<path d="M45 92h11v20H45z" fill="#7a4d2e"/>'+[[96,40],[72,33],[48,26]].map(([y,w])=>`<path d="M50 ${y-48}L${50+w} ${y}q-${w} 12-${w*2} 0z" fill="#2a7a55"/><path d="M50 ${y-48}L${50-w} ${y}q${w/2} 6 ${w} 6z" fill="#3f9a6b"/>`).join(''),
rock:sh+'<path d="M16 110l8-30 22-14 24 10 16 34z" fill="#9aa8ae"/><path d="M24 80l22-14 6 22-18 22H16z" fill="#c3ced2"/><path d="M52 88l18-12 16 34H58z" fill="#7d8b92"/><path d="M14 112q4-16 10 0q5-12 10 0zM70 112q6-18 11 0q4-10 9 0z" fill="#43995f"/>',
bush:sh+ball(30,98,16)+ball(70,98,16)+ball(50,88,22)+[[34,90,'#fff'],[58,78,'#ffd54a'],[72,96,'#fff'],[48,100,'#ff8a9a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4.500" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.600" fill="#e89a00"/>`).join('')};
const DECO=[[3,960,'bush'],[5,790,'oak'],[72,560,'pine'],[72,335,'oak'],[4,140,'pine'],[8,20,'rock'],[78,900,'rock'],[3,500,'bush']];
function open_(i){onMap=false;level(i);scrollTo(0,0)}
function build(){const total=LV.reduce((a,_,i)=>a+(stv[i]||0),0),all=LV.every((_,i)=>stv[i]),cur=all?-1:(stv[unl]?lv:unl);
const road=document.createElement('div');road.className='road';
road.innerHTML=DECO.map(([x,y,k])=>`<svg class="deco ${k}" viewBox="0 0 100 120" style="left:${x}%;top:${y}px" aria-hidden="true">${ART[k]}</svg>`).join('');
LV.forEach((_,i)=>{const b=document.createElement('button'),k=stv[i]||0,locked=i>unl,done=!locked&&i!==cur&&(k>0||i<unl);
b.type='button';b.className='node'+(done?' done':'')+(i===cur?' cur':'');b.disabled=locked;b.style.left=X_[i]+'%';b.style.top=(1040-i*112)+'px';
b.setAttribute('aria-label',`Level ${i+1}`+(locked?tr([', yopiq',', locked',', закрыт']):`, ${k}/3`));
let pawn='';if(i===cur){const c=[].concat(C[col[0]][0])[0],s=C[col[0]][1];pawn=`<span class="pawn">${av(hero[0])}<svg class="disc" viewBox="0 0 56 34" aria-hidden="true"><ellipse cx="28" cy="22" rx="24" ry="11" fill="${s}"/><ellipse cx="28" cy="15" rx="24" ry="11" fill="${c}" stroke="${s}" stroke-width="2"/><ellipse cx="28" cy="15" rx="14" ry="6" fill="none" stroke="${s}" stroke-width="2"/></svg></span>`}
b.innerHTML=`<span class="tile"><span class="mark">${i===cur?'':done?'✓':i+1}</span></span>${pawn}<span class="stars">${k?'★'.repeat(k)+'☆'.repeat(3-k):''}</span>`;
b.onclick=()=>open_(i);road.append(b)});
const foot=document.createElement('div');foot.className='foot';
foot.innerHTML=`<div class="info"><span></span><span>★ ${total} / 30</span></div><div class="bar"><i style="width:${total/.3}%"></i></div><div class="acts"><button type="button" class="res">${ic('cup')}</button><button type="button" class="main"></button></div>`;
foot.querySelector('.info span').textContent=tr(['Kurs','Course','Курс']);
const res_=foot.querySelector('.res'),go_=foot.querySelector('.main');go_.innerHTML=`<span class="pl">${ic('play')}</span><span></span>`;go_.lastChild.textContent=`Level ${(cur<0?lv:cur)+1} · `+tr(['Boshlash','Start','Начать']);go_.onclick=()=>open_(cur<0?lv:cur);
res_.setAttribute('aria-label',tr(['Kurs natijasi','Course result','Итог курса']));res_.onclick=()=>result();
const sc_=document.createElement('div');sc_.className='scroll';sc_.append(road);const keep=map.querySelector('.scroll')?.scrollTop;
map.replaceChildren(sc_,foot);if(keep)sc_.scrollTop=keep}
const ledge0=ledges;ledges=()=>ledge0().filter(([e])=>!e.classList.contains('node'));
const goMap=go;go=m=>{onMap=m==='level';scroll=onMap;goMap(m);if(onMap){clearTimeout(htimer);hstart=0}};
const backMap=hb.onclick;hb.onclick=e=>{if(mode==='level'&&!onMap)return go('level');backMap.call(hb,e)};
const uiMap=ui;ui=()=>{game_.classList.toggle('onmap',mode==='level'&&onMap);/* show the board before it is drawn */uiMap();const lvl=mode==='level',show=lvl&&onMap;game_.classList.toggle('onmap',show);map.hidden=!show;
if(lvl){$('pager').hidden=true;$('s').textContent=show?'':`Level ${lv+1} / 10`}
if(show){build();if(scroll){scroll=false;requestAnimationFrame(()=>map.querySelector('.cur')?.scrollIntoView({block:'center'}))}}};
ui();
})();
;
/* the computer must not wall in the opponent's piece inside the corner it wants to fill */
const canLeave=(b,at,p)=>{const home=goal(p),seen=new Set([at]),q=[[at,b]];while(q.length){const[s0,now]=q.shift();for(const k of targets(now,s0).keys()){if(!home.includes(k))return true;if(seen.has(k))continue;seen.add(k);const next=now.slice();next[k]=next[s0];next[s0]=-1;q.push([k,next])}}return false};
const walled=(b,p)=>goal(p).filter(i=>b[i]===1-p&&!canLeave(b,i,p)).length;
const think0=think;think=(p,d)=>{const m=think0(p,d),now=walled(B,p);if(!m||(!now&&!walled(m.b,p)))return m;
const all=[...children(B,p)].map(([b,path])=>({b,path,w:walled(b,p),v:score(b,p)+(past.has(b.join())?30:0)})).sort((a,c)=>a.w-c.w||a.v-c.v);
if(!all.length||!now||all[0].w<now)return all[0]||m;
/* one move is not enough: take the first of two that opens the way */
for(const a of all)for(const[c]of children(a.b,p))if(walled(c,p)<now)return a;
return m};
/* history review is view-only until board analysis is switched on */
let shownPos=null;const reviewLock=review;review=e=>{reviewLock(e);shownPos={B:B.slice(),last:last.slice(),marks:marks.slice(),arrow:arrow&&arrow.slice(),akey}};
const lockClick=cv.onclick;cv.onclick=e=>{if(mode==='edit'&&rev&&!toolsOn)return;lockClick(e)};
const flip_=antools.onclick;antools.onclick=e=>{const closing=toolsOn;flip_.call(antools,e);if(closing&&shownPos){({akey}=shownPos);B=shownPos.B.slice();last=shownPos.last.slice();marks=shownPos.marks.slice();arrow=shownPos.arrow&&shownPos.arrow.slice();sel=pickd=null;ui();$('s').textContent=t('cmp')}};
;
const uiSteps=ui;ui=()=>{uiSteps();if(mode==='lesson')[...$('dots').children].forEach((d,i)=>{d.dataset.n=i+1;d.textContent=t('n'+(i+1))})};
ui();
