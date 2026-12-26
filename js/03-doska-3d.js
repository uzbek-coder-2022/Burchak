/* real 3D */
if(window.THREE)try{const T=THREE,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene,cam=new T.PerspectiveCamera(32,1/.86,1,80),world=new T.Group,V=new T.Vector3,UP=new T.Vector3(0,1,0),cache={};
cam.position.set(0,10,12.2);cam.lookAt(0,0,-.7);
const tex=(a,b=a)=>cache[a+b]??=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,256,256);l.addColorStop(0,a);l.addColorStop(1,b);g.fillStyle=l;g.fillRect(0,0,256,256);
for(let i=0;i<70;i++){g.strokeStyle=`rgba(70,35,10,${.02+Math.random()*.07})`;g.lineWidth=.5+Math.random()*2.5;let y=Math.random()*256;g.beginPath();g.moveTo(0,y);for(let X_=32;X_<=256;X_+=32)g.lineTo(X_,y+=Math.random()*8-4);g.stroke()}return new T.CanvasTexture(c)})();
const mat=(a,b,r=.42)=>cache['m'+a+b+r]??=new T.MeshStandardMaterial({map:tex(a,b),roughness:r,side:T.DoubleSide});
const add=(g,m,x_,y,z,p=world)=>{const o=new T.Mesh(g,m);o.position.set(x_,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const lathe=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),48);
const G=[lathe([[0,0],[.37,0],[.41,.04],[.41,.17],[.38,.2],[.34,.19],[.32,.12],[.26,.12],[.235,.15],[.21,.12],[.16,.12],[.135,.15],[.11,.12],[.06,.12],[.04,.16],[0,.165]]),lathe([[0,0],[.37,0],[.41,.04],[.4,.16],[.3,.21],[0,.23]])];
const star=new T.Shape([...Array(10)].map((_,i)=>{const a=i*Math.PI/5,k=i%2?.1:.24;return new T.Vector2(Math.sin(a)*k,Math.cos(a)*k)}));G.push(new T.ShapeGeometry(star));
const sq=new T.BoxGeometry(1,.45,1),flat=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),dot=new T.CircleGeometry(.15,24).rotateX(-Math.PI/2);
const glow=(c,o)=>cache[c+o]??=new T.MeshBasicMaterial({color:c,transparent:true,opacity:o});
sc.add(new T.HemisphereLight('#fff6e8','#5a4030',.75));const sun=new T.DirectionalLight('#ffe9c8',.7);sun.position.set(-5,11,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sc.add(sun,world);window.SC=sc;
/* room: wall, table, tree, warm lamps */
sc.background=tex('#2d4358','#1a2430').clone();sc.background=(()=>{const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,'#14202e');l.addColorStop(1,'#4d5f6c');g.fillStyle=l;g.fillRect(0,0,4,256);return new T.CanvasTexture(c)})();
add(new T.BoxGeometry(30,.5,12),mat('#6e3f24','#4a2818',.6),0,-.72,.8,sc);
const tree=new T.Group;sc.add(tree);tree.scale.setScalar(.6);tree.position.set(-1.1,-.1,-1.2);for(let i=0;i<3;i++)add(new T.ConeGeometry(1.25-i*.28,1.3,24),new T.MeshStandardMaterial({color:'#1f6b45'}),-5.6,.5+i*.65,-6,tree);
for(let i=0;i<14;i++)add(new T.SphereGeometry(.1,12,8),glow(['#ffcf5a','#ff6a5a','#7fd4ff'][i%3],1),-5.6+Math.sin(i*2.4)*(1-i*.06),.1+i*.15,-6+Math.cos(i*2.4)*(1-i*.06),tree);
for(let i=0;i<22;i++)add(new T.SphereGeometry(.09,8,8),glow('#ffd27a',.8),-10+i,1.6+Math.sin(i)*.3,-9,sc);
const flatDraw=draw,flatP=P;P=(u,v,z=0)=>{V.set(u-4,z,v-4).applyAxisAngle(UP,-ang).project(cam);return[(V.x+1)/2*W,(1-V.y)/2*H,W/10]};
const deepP=P;R.domElement.addEventListener('webglcontextrestored',()=>setTimeout(()=>draw(),60));draw=()=>{if(R.getContext().isContextLost()){P=flatP;return flatDraw()}P=deepP;W=cv.clientWidth;if(!W)return;H=W*.86;const d=Math.min(1.5,devicePixelRatio||1),pw=Math.floor(W*d),ph=Math.floor(H*d);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;R.setSize(pw,ph,false)}
world.clear();world.rotation.y=-ang;tree.visible=false;
for(let i=0;i<64;i++){const c=BD[brd][((i>>3)+i)&1],X_=(i&7)-3.5,Z_=(i>>3)-3.5;add(sq,mat(c),X_,-.225,Z_);
const h=hint.includes(i)?'#29c5ff':marks.includes(i)||(les!==null&&!won&&LS[les][2]===i)?'#ffd000':last.includes(i)||sel===i?'#7fa832':null;if(h)add(flat,glow(h,.6),X_,.006,Z_).castShadow=false;if(dest.has(i))add(dot,glow('#2f6b1f',.9),X_,.012,Z_)}
const one=(u,v,p,y)=>{const[a,s]=C[col[p]],m=a.map?mat(a[0],a[1],.3):mat(a,a,.3);add(G[sty===0?0:1],m,u-4,y,v-4);if(sty===2)add(G[2],mat(s,s),u-4,y+.235,v-4).rotation.x=-Math.PI/2};
B.forEach((p,i)=>{if(p>=0)one((i&7)+.5,(i>>3)+.5,p,sel===i?.18:0)});if(anim){const{a,b,u,p}=anim;one((a&7)+.5+((b&7)-(a&7))*u,(a>>3)+.5+((b>>3)-(a>>3))*u,p,Math.sin(u*Math.PI)*.8)}
cam.zoom=1;cam.updateProjectionMatrix();cam.updateMatrixWorld();const keep=ang,fit=a=>{ang=a;let m=0;for(const[u,v]of[[0,0],[8,0],[8,8],[0,8]]){const[px,py]=P(u,v);m=Math.max(m,Math.abs(px/W*2-1),Math.abs(py/H*2-1))}return m},m0=fit(0),m1=fit(Math.PI/4);ang=keep;const m=m0+Math.max(0,m1-m0)*Math.sin(2*ang)**2;cam.zoom=.96/m;cam.updateProjectionMatrix();R.render(sc,cam);x.setTransform(1,0,0,1,0,0);x.drawImage(R.domElement,0,0,cv.width,cv.height);x.setTransform(d,0,0,d,0,0)}}catch(e){console.warn(e)}
/* texts */
Object.assign(E,{ok:['Barakalla!','Well done!','Отлично!'],nl:['Keyingi level','Next level','Следующий уровень'],out:['Urinishlar tugadi','Out of moves','Ходы закончились'],show:['Yechimni ko‘rsatish','Show the solution','Показать решение'],again:['Qayta urinish','Try again','Ещё раз'],you:['Endi o‘zingiz bajaring','Now you try','Теперь вы'],hint:['💡 Yo‘l ko‘rsatish','💡 Hint','💡 Подсказка'],hs:['Avto yordam','Auto hint','Авто-подсказка'],off:['o‘chiq','off','выкл'],mv:['Yurish','Moves','Ходы'],
a0:['+ 1-tosh','+ Side 1','+ Шашка 1'],a1:['+ 2-tosh','+ Side 2','+ Шашка 2'],mo:['Surish','Move','Двигать'],rm:['O‘chirish','Remove','Убрать']});
let hint=[],htimer,tool='mo',pickd=null,unl=+store('unl')||0,hs=+(store('hs')??15);lv=Math.min(9,unl,+store('lv')||0);
const res=el('dialog','res',main),rt=el('p','rt',res),r1=el('button','r1',res),r2=el('button','r2',res);
const ask=(a,b,f,c,g)=>{rt.textContent=a;r1.textContent=b;r1.onclick=()=>{res.close();f()};r2.hidden=!c;r2.textContent=c||'';r2.onclick=()=>{res.close();g()};res.showModal()};
res.oncancel=e=>e.preventDefault();
/* levels */
function path(){const[,bl,goal]=LV[lv],base=Array(64).fill(-1);bl.forEach(i=>base[i]=1);const start=[];B.forEach((p,i)=>{if(p===0)start.push(i)});const G_=goal.join(),q=[[start,null]],seen=new Set([start.join()]);
for(let h=0;h<q.length&&h<3e5;h++){const[s]=q[h];if(s.join()===G_){const out=[];for(let n_=q[h];n_[1];n_=n_[1])out.unshift(n_[2]);return out}const b=base.slice();s.forEach(i=>b[i]=0);for(const f of s)for(const[k,pt]of targets(b,f)){const c=s.map(i=>i===f?k:i).sort((a,b)=>a-b),key=c.join();if(!seen.has(key)){seen.add(key);q.push([c,q[h],pt])}}}return[]}
const lim=()=>par+2;
function showHint(){if(mode!=='level'||busy||won)return;hint=path()[0]||[];draw()}
function arm(){clearTimeout(htimer);if(hs&&mode==='level')htimer=setTimeout(showHint,hs*1000)}
function demoSolve(){level(lv);clearTimeout(htimer);busy=true;const list=path(),g=game;(function f(i){if(g!==game)return;if(i>=list.length)return ask(t('you'),t('again'),()=>level(lv));hint=list[i];animate(list[i],()=>{n++;hint=[];ui();setTimeout(()=>f(i+1),700)})})(0)}
const level0=level;level=i=>{i=Math.max(0,Math.min(i,unl,9));res.close();hint=[];level0(i);store('lv',i);arm()};
const move1=move;move=(p,done)=>{if(mode!=='level')return move1(p,done);clearTimeout(htimer);hint=[];busy=true;sel=null;dest=new Map;animate(p,()=>{n++;last=[p[0],p.at(-1)];won=marks.every(i=>B[i]===0);busy=false;
if(won){unl=Math.max(unl,Math.min(9,lv+1));store('unl',unl);fanfare();ui();const k=n<=par?3:n<=par+1?2:1;stv[lv]=Math.max(stv[lv]||0,k);store('st',JSON.stringify(stv));const stars=' '+'★'.repeat(k)+'☆'.repeat(3-k);ui();lv<9?ask(t('ok')+stars,t('nl'),()=>level(lv+1),t('again'),()=>level(lv)):ask(t('ok')+stars,t('again'),()=>level(lv))}
else{ui();arm()}})};
/* home slider */
const dots=el('div','sd',$('game'));[0,1,2].forEach(i=>el('button','s'+i,dots,()=>{slide=i;demo()}));
demo=()=>{game++;const g=game,[bl,p]=[[[],[44,36]],[[36],[44,28]],[[48,41],[56,40,42]]][slide];B=Array(64).fill(-1);bl.forEach(k=>B[k]=1);B[p[0]]=0;busy=true;sel=null;dest=new Map;last=[];anim=null;ang=0;ui();cv.animate([{opacity:.2,transform:'translateX(32px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});
setTimeout(()=>{if(g!==game)return;const s=sound;sound=false;animate(p,()=>{sound=s;last=p;draw();setTimeout(()=>{if(g===game){slide=(slide+1)%3;demo()}},1800)});sound=s},800)};
let sx0=null;cv.addEventListener('pointerdown',e=>sx0=e.clientX);cv.addEventListener('pointerup',e=>{const d=e.clientX-sx0;if(mode==='home'&&Math.abs(d)>40)step(d<0?1:-1)});
/* pagination */
const pager=el('nav','pager',$('game'));
/* board editor */
const tools=el('div','tools',$('game'));for(const k of['mo','a0','a1','rm'])el('button','t_'+k,tools,()=>{tool=k;pickd=sel=null;ui()});
const click1=cv.onclick;cv.onclick=e=>{if(mode==='home')return;if(mode!=='edit')return click1(e);const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let h=-1,md=W/10;for(let i=0;i<64;i++){const[a,b]=P((i&7)+.5,(i>>3)+.5),d=Math.hypot(a-mx,b-my);if(d<md){md=d;h=i}}if(h<0)return;last=[];
if(tool==='rm')B[h]=-1;else if(tool==='mo'){if(B[h]>=0){if(pickd===h){B[h]=-1;pickd=null}else pickd=h}else if(pickd!==null){B[h]=B[pickd];B[pickd]=-1;pickd=null}sel=pickd}else{const p=+tool[1];if(B[h]<0&&B.filter(q=>q===p).length<12)B[h]=p}ui()};
$('clr').onclick=()=>{B.fill(-1);last=[];sel=pickd=null;tool='a0';ui()};
/* settings */
const hsel=el('select','hsel',dlg);for(const v of[10,15,20,25,30,0])hsel.add(new Option(v,v));hsel.value=hs;hsel.onchange=()=>{hs=+hsel.value;store('hs',hs);arm()};
const hb_=el('button','hintb',$('game'),showHint);
const ui2=ui;ui=()=>{ui2();const is=m=>mode===m,lvl=is('level');
[...hsel.options].forEach(o=>o.text=t('hs')+': '+(+o.value?o.value+' s':t('off')));
dots.hidden=!is('home');[...dots.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===slide));
if(lvl){pager.append($('prev'),pick,$('nxt'));$('game').append(hb_,pager)}else bar.prepend($('prev'),$('nxt'));
pager.hidden=!lvl;hb_.hidden=!lvl;hb_.textContent=t('hint');
$('prev').textContent=lvl?'‹':t('prev');$('nxt').textContent=lvl?'›':t('next');
$('prev').hidden=!(is('lesson')&&les>0||lvl&&lv>0);$('nxt').hidden=!(is('lesson')&&les<3||lvl&&lv<9);$('nxt').disabled=lvl&&lv>=unl;
[...pick.children].forEach((b,i)=>{b.disabled=i>unl;b.textContent=i>unl?'🔒':i+1});
if(lvl)$('s').textContent=`${lv+1}. ${t('lv')}. ${t('mv')}: ${n} (★★★: ${par})`;
tools.hidden=!is('edit');for(const b of tools.children){const k=b.id.slice(2);b.textContent=t(k)+(k[0]==='a'?` (${B.filter(q=>q===+k[1]).length}/12)`:'');b.setAttribute('aria-pressed',k===tool)}
if(bot&&winner===0)$('auto').hidden=true;draw()};
go('home');
