const snow0=snowing;snowing=()=>{snow0();const pc=document.querySelector('#m_lvl .pct');if(fx!=='snow'||!pc||!pc.offsetWidth)return;const r=pc.getBoundingClientRect();snowC.getContext('2d').clearRect(r.left-2,r.top-8,r.width+4,r.height+10)};
main.append(home);
let step_=0;const stp=document.createElement('h3');$('setup').prepend(stp);
const goStep=go;go=m=>{if(m==='setup')step_=0;goStep(m)};
for(const[id,v]of[['bf',false],['bc',true]])$(id).onclick=()=>{bot=v;step_=1;save();ui();scrollTo(0,0)};
const startNow=$('go').onclick;$('go').onclick=()=>{if(step_!==1)return startNow();if(!names[0].trim()){const box=$('pl').querySelector('input');box.setAttribute('aria-invalid','true');box.focus();return notice(t('need'))}step_=2;ui();scrollTo(0,0)};
const backStep=hb.onclick;hb.onclick=e=>{if(mode==='setup'&&step_>0){step_--;return ui()}backStep.call(hb,e)};
const uiStep=ui;ui=()=>{uiStep();if(mode!=='setup')return;
stp.textContent=step_===0?L3(['Kim bilan oʻynaysiz?','Who do you play with?','С кем играете?']):bot&&step_===2?L3(['Kompyuter','Computer','Компьютер']):L3([`${step_}-oʻyinchi`,`Player ${step_}`,`Игрок ${step_}`]);
$('bt').hidden=step_!==0;$('pl').hidden=step_===0;[...$('pl').children].forEach((f,i)=>{f.hidden=i!==step_-1;const g=f.querySelector('legend');if(g)g.hidden=true});
ds.hidden=!(bot&&step_===2);$('go').hidden=step_===0;$('learn').hidden=true;
if(step_===1){$('go').textContent=L3(['Keyingi','Next','Далее']);$('go').insertAdjacentHTML('afterbegin',ic('fwd'))}};
ui();
;
/* home slider: drag with a finger, the slide follows and settles */
(()=>{let x0=null,dx=0,t0=0;const later=()=>{clearTimeout(slideT);slideT=setTimeout(()=>{if(mode==='home'){slide=(slide+1)%3;demo()}},4500)};
const mine=e=>mode==='home'&&e.target===cv,back=()=>{cv.animate([{translate:dx+'px'},{translate:'0px'}],{duration:220,easing:'ease-out'});cv.style.translate='';later()};
stage.addEventListener('pointerdown',e=>{if(!mine(e)||!e.isPrimary)return;e.stopPropagation();x0=e.clientX;dx=0;t0=e.timeStamp;clearTimeout(slideT);stage.querySelectorAll('.old').forEach(o=>o.remove());cv.getAnimations().forEach(a=>a.cancel());cv.setPointerCapture(e.pointerId)},true);
stage.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;cv.style.translate=dx+'px'},true);
stage.addEventListener('pointerup',e=>{if(x0===null)return;e.stopPropagation();x0=null;const w=cv.offsetWidth,flick=Math.abs(dx)>25&&e.timeStamp-t0<250;
if(Math.abs(dx)<w*.18&&!flick)return back();
const dir=dx<0?1:-1;cv.style.translate='';slide=(slide+dir+3)%3;demo();
const old=stage.querySelector('.old');cv.getAnimations().forEach(a=>a.cancel());const o={duration:320,easing:'cubic-bezier(.23,1,.32,1)'};
if(old){old.getAnimations().forEach(a=>a.cancel());old.animate([{transform:`translateX(${dx}px)`},{transform:`translateX(${-dir*105}%)`}],{...o,fill:'forwards'}).onfinish=()=>old.remove()}
cv.animate([{transform:`translateX(${dx+dir*w}px)`},{transform:'none'}],o)},true);
stage.addEventListener('pointercancel',()=>{if(x0===null)return;x0=null;back()},true);
const uiSwipe=ui;ui=()=>{uiSwipe();cv.style.touchAction=mode==='home'?'pan-y':''};ui()})();
;
/* computer level on its player card; large top-down board */
(()=>{
let full=false;
const cap=el('div','bigcap',stage),big=el('button','bigbtn',$('game'),()=>setBig(!full));big.type='button';stage.append(big);
function setBig(on){if(on===full)return;full=on;document.body.classList.toggle('bigb',on);
if(on){stage.append(big);document.documentElement.requestFullscreen?.().catch(()=>{})}else{stage.append(big);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}ui();draw()}
addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full)setBig(false)});
const top_=(u,v,z=0)=>{const c=Math.cos(ang),n=Math.sin(ang),f=1/(Math.abs(c)+Math.abs(n)),a=u-4,b=v-4,q=W/8.4;return[W/2+(a*c-b*n)*f*q,W/2+(a*n+b*c)*f*q-z*q*.3,q*f]};
const dot=(X,Y,r,fill)=>{x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=fill;x.fill()};
const man=(u,v,p,lift)=>{const[X,Y,q]=top_(u,v,lift),[c,edge]=C[col[p]],r=q*.4;dot(X,Y+q*.07,r,edge);let fill=c;if(c.map){fill=x.createLinearGradient(X-r,Y-r,X+r,Y+r);fill.addColorStop(0,c[0]);fill.addColorStop(1,c[1])}dot(X,Y,r,fill);x.strokeStyle=edge;x.lineWidth=q*.035;
if(sty===2){x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,k=r*(i%2?.28:.62);x.lineTo(X+Math.cos(a)*k,Y+Math.sin(a)*k)}x.fillStyle=edge;x.fill()}else if(sty===0)for(const k of[.72,.45,.2]){x.beginPath();x.arc(X,Y,r*k,0,7);x.stroke()}else dot(X-r*.3,Y-r*.3,r*.25,'#fff5')};
const deep=draw,normalP=P;draw=()=>{if(!full){P=normalP;return deep()}W=cv.clientWidth;if(!W)return;H=W;P=top_;const d=devicePixelRatio||1;cv.width=cv.height=W*d;x.setTransform(d,0,0,d,0,0);x.fillStyle='#5c3720';x.fillRect(0,0,W,W);
for(let i=0;i<64;i++){const s=quad(i);poly(s,BD[brd][((i>>3)+i)&1]);const h=hint.includes(i)?'#29c5ffaa':marks.includes(i)||(les!==null&&!won&&LS[les][2]===i)?'#ffd000bb':last.includes(i)||sel===i?'#7fa832aa':'';if(h)poly(s,h)}
for(const k of dest.keys()){const[X,Y,q]=top_((k&7)+.5,(k>>3)+.5);dot(X,Y,q*.17,'#2f6b1f')}
B.forEach((p,i)=>{if(p>=0)man((i&7)+.5,(i>>3)+.5,p,sel===i?.25:0)});
if(anim){const{a,b,u,p}=anim;man((a&7)+.5+((b&7)-(a&7))*u,(a>>3)+.5+((b>>3)-(a>>3))*u,p,Math.sin(u*Math.PI))}
if(arrow&&mode==='edit'&&B.join()===akey){x.beginPath();arrow.forEach(i=>{const[X,Y]=top_((i&7)+.5,(i>>3)+.5);x.lineTo(X,Y)});x.strokeStyle='#0a84ff';x.lineWidth=5;x.stroke()}};
/* the move clock stays visible on the large board */
setInterval(()=>{if(full&&clockOn&&live())cap.textContent=$('s').textContent+(bot?` · ${ds.options[diff].text}`:'')+` · ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`},500);
const goBig=go;go=m=>{if(full)setBig(false);goBig(m)};
const uiBig=ui;ui=()=>{uiBig();const lvl=ds.options[diff]?.text||'';
if(mode==='play'&&bot){const card=$('players').children[1];if(card){const e=document.createElement('small');e.className='lvlb';e.textContent=L3(['Daraja: ','Level: ','Уровень: '])+lvl;card.querySelector('div').append(e)}}
big.hidden=!['play','level','lesson','edit'].includes(mode)||$('game').classList.contains('onmap');
big.innerHTML=ic('frost');big.firstChild.firstChild.setAttribute('d',full?'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5');
big.title=full?L3(['Kichraytirish','Smaller board','Уменьшить']):L3(['Doskani kattalashtirish','Enlarge board','Увеличить доску']);big.setAttribute('aria-label',big.title);
cap.textContent=$('s').textContent+(mode==='play'&&bot?` · ${lvl}`:'');if(full)draw()};
ui();
})();
;
/* 1. restart asks first */
E.again2=['O‘yinni qaytadan boshlaysizmi? Yurishlar o‘chadi.','Restart the game? The moves will be lost.','Начать заново? Ходы пропадут.'];E.restart=['Qaytadan boshlash','Restart','Заново'];
const running=()=>mode==='play'&&log.length&&!over&&winner===null;
const restartNow=$('new').onclick;$('new').onclick=e=>{if(!running())return restartNow.call($('new'),e);menu_(t('again2'),[[t('ct')],[t('restart'),()=>{store('game','');restartNow.call($('new'),e)}]])};
/* 2. the running game survives a page reload */
const saved=(()=>{try{return JSON.parse(store('game'))}catch(e){return null}})();
function keepGame(){if(mode!=='play')return;if(over||winner!==null)return store('game','');if(anim||!log.length)return;store('game',JSON.stringify({B,turn,moves,extra,log,hist,bot,diff,names,col,left}))}
const goKeep=go;go=m=>{if(mode==='play'&&m!=='play'&&m!=='edit')store('game','');goKeep(m)};
/* 4. draw the board once per screen update, not after every layer */
let depth=0;const paintNow=draw;draw=()=>{if(depth&&!Object.prototype.hasOwnProperty.call(cv,'clientWidth'))return;paintNow()};
/* 8. translated sound names; rule note; screen name for the styles */
const uiFix=ui;ui=()=>{depth++;try{uiFix();document.body.dataset.mode=mode;
[['Yog‘och','Wood','Дерево'],['Yumshoq','Soft','Мягкий'],['Qo‘ng‘iroq','Bell','Колокольчик']].forEach((n,i)=>{if(ss.options[i])ss.options[i].text=L3(n)});
if(mode==='home')$('r').textContent=L[lang].r+L3([' 40 yurishdan keyin ham o‘z burchagida qolgan tosh raqib uchun to‘ldirilgan katak hisoblanadi.',' After 40 moves, a piece still left in its home corner counts as filled for the opponent.',' После 40 ходов шашка, оставшаяся в своём углу, засчитывается сопернику как занятая клетка.'])}finally{depth--}if(!depth){draw();keepGame()}};
if(saved&&saved.log){({bot,diff}=saved);names.splice(0,2,...saved.names);col.splice(0,2,...saved.col);go('play');({turn,moves,extra,log,hist}=saved);B=saved.B;ui();left=saved.left;spin();botTurn()}else ui();
addEventListener('resize',()=>draw());
