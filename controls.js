(()=>{
const VERSAO='v32';
const touch=matchMedia('(pointer:coarse)').matches;
const canvas=renderer.domElement;

// ===== AÇÕES =====
// id, nome, tecla original do jogo, tecla inicial, botão inicial do controle
const GAME=[['up','Andar para frente','KeyW','KeyW'],['down','Andar para trás','KeyS','KeyS'],['left','Andar para esquerda','KeyA','KeyA'],['right','Andar para direita','KeyD','KeyD'],
 ['run','Correr','ShiftLeft','ShiftLeft',5],['jump','Pular (2x = dash)','Space','Space',0],['crouch','Agachar','ControlLeft','ControlLeft',1],['slide','Deslizar','KeyC','KeyC',13],['dash','Dash','Dash','',14],
 ['fire','Atirar','Fire','Mouse0',7],['aim','Mirar','Aim','Mouse2',6],['reload','Recarregar','KeyT','KeyT',2],['weapon','Trocar arma','KeyQ','KeyQ',3],
 ['w1','Arma 1','Digit1','Digit1'],['w2','Arma 2','Digit2','Digit2'],['w3','Arma 3','Digit3','Digit3'],['w4','Arma 4 (soco)','Digit4','Digit4'],
 ['ice','Gelo','KeyE','KeyE',4],['nade','Granada','KeyG','KeyG',15],['gtype','Trocar granada (explosiva/fumaça/flash)','KeyH','KeyH',11],['kit','Kit médico','KeyR','KeyR',12],['revive','Reviver / interagir','KeyF','KeyF',2],['pause','Pausar','Pause','',9]];
// comandos dos menus (só do controle)
const MENU=[['uiOk','Confirmar',null,null,0],['uiBack','Voltar',null,null,1],['uiUp','Navegar para cima',null,null,12],['uiDown','Navegar para baixo',null,null,13],['uiLeft','Navegar para esquerda',null,null,14],['uiRight','Navegar para direita',null,null,15]];
const AXES=[['mx','Mover: analógico para a DIREITA',0],['my','Mover: analógico para BAIXO',1],['lx','Câmera: analógico para a DIREITA',2],['ly','Câmera: analógico para BAIXO',3]];
// ações de toque único: podem esperar soltar o botão quando ele também faz parte de uma combinação
const TAP=['jump','crouch','slide','dash','reload','weapon','w1','w2','w3','w4','ice','nade','gtype','kit','pause'];
const DEVS=['ps','xb','gen'];

const freshKb=()=>Object.fromEntries(GAME.map(a=>[a[0],a[3]]));
const freshPad=()=>({...Object.fromEntries([...GAME,...MENU].map(a=>[a[0],a[4]??-1])),...Object.fromEntries(AXES.map(a=>[a[0],[a[2],1]]))});
const fresh=()=>({kb:freshKb(),ps:freshPad(),xb:freshPad(),gen:freshPad()});
let C={cur:0,p:[fresh(),fresh()],mira:0,sens:50,dead:15,assist:40,vib:50};
try{Object.assign(C,JSON.parse(localStorage.getItem('duelo-controles')));}catch(e){}
// completa configurações salvas por versões anteriores sem apagar o que o jogador escolheu
C.p=[0,1].map(i=>{const old=C.p?.[i]||{},base=fresh();for(const d of ['kb',...DEVS])base[d]={...base[d],...old[d]};return base;});
const save=()=>{try{localStorage.setItem('duelo-controles',JSON.stringify(C));}catch(e){}};
const P=()=>C.p[C.cur];

let device='kb',type='xb',padName='';   // aparelho em uso e tipo do último controle
let wait=null;                           // remapeamento em andamento

// ===== NOMES DOS BOTÕES =====
const NAMES={ps:['✕','○','□','△','L1','R1','L2','R2','Create','Options','L3','R3','↑','↓','←','→','PS','Touchpad'],
 xb:['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','↑','↓','←','→','Xbox'],gen:[]};
const padLabel=v=>Array.isArray(v)?v.map(padLabel).join(' + '):v<0||v===undefined?'—':NAMES[type][v]||'Botão '+v;
const kbLabel=v=>({Mouse0:'Mouse esq.',Mouse1:'Mouse meio',Mouse2:'Mouse dir.',Space:'Espaço',ShiftLeft:'Shift',ShiftRight:'Shift dir.',ControlLeft:'Ctrl',ControlRight:'Ctrl dir.','':'—'}[v]??String(v??'—').replace(/^(Key|Digit)/,''));
const key=id=>device==='pad'?padLabel(P()[type][id]):kbLabel(P().kb[id]);

// ===== EXECUÇÃO DAS AÇÕES =====
const fake=(code,t)=>{const e=new KeyboardEvent(t,{code});e.fake=1;dispatchEvent(e);};
let auto=false,adsBefore=false,lastShot=0;
function pauseGame(){if(state!=='play')return;state='pause';firing=ads=false;auto=false;for(const k in keys)keys[k]=false;
 if(document.pointerLockElement)document.exitPointerLock();menu('Pausado','Continuar');}
function act(a,on){const code=a[2];
 if(code==='Fire')firing=on;
 else if(code==='Aim'){ads=on;if(auto)adsBefore=on;}
 else if(code==='Dash'){if(on&&dashCool<=0){const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0);
   dashDir.set(-Math.sin(yaw)*(f||(r?0:1))+Math.cos(yaw)*r,0,-Math.cos(yaw)*(f||(r?0:1))-Math.sin(yaw)*r).normalize();dash=0.18;dashCool=1.2;beep(250,0.2,'sine');}}
 else if(code==='Pause'){if(on)pauseGame();}
 else fake(code,on?'keydown':'keyup');}
// mirar ao atirar: 1 = mira e continua um instante; 2 = só enquanto o gatilho estiver segurado
function autoAim(now){
 if(touch)return;
 if(C.mira&&firing&&state==='play'){if(!auto){adsBefore=ads;auto=true;}ads=true;lastShot=now;}
 else if(auto&&(C.mira!==1||state!=='play'||now-lastShot>600)){ads=state==='play'&&adsBefore;auto=false;}}

// ===== TECLADO E MOUSE =====
let swallow=false;
function input(code,on,e){if(window.split)return;
 if(wait&&wait.dev==='kb'){if(on){e.preventDefault();e.stopImmediatePropagation();swallow=code.startsWith('Mouse');
   if(code==='Escape'){wait=null;draw();}else assign(code);}return;}
 const hit=GAME.filter(a=>P().kb[a[0]]===code);
 if(state!=='play'){if(!on)hit.forEach(a=>act(a,false));return;}
 if(code==='Escape'&&on&&!document.pointerLockElement){pauseGame();return;}
 const known=GAME.some(a=>a[2]===code)||code.startsWith('Mouse')||code.startsWith('Control');
 if(!hit.length&&!known)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(!e.repeat)hit.forEach(a=>act(a,on));}
// eventos criados por script (botões de toque) não passam pelo remapeamento
for(const [t,on] of [['keydown',true],['keyup',false]])addEventListener(t,e=>{if(e.fake||!e.isTrusted)return;if(on)setDevice('kb');input(e.code,on,e);},true);
for(const [t,on] of [['mousedown',true],['mouseup',false]])addEventListener(t,e=>{if(touch||!e.isTrusted)return;
 if(on){swallow=false;setDevice('kb');if(state==='play'&&!document.pointerLockElement&&!wait)lock();}
 input('Mouse'+e.button,on,e);},true);
for(const t of ['click','contextmenu','auxclick'])addEventListener(t,e=>{if(swallow&&e.isTrusted){e.preventDefault();e.stopImmediatePropagation();if(t!=='contextmenu')swallow=false;}},true);
addEventListener('mousemove',e=>{if(!touch&&e.isTrusted&&Math.abs(e.movementX)+Math.abs(e.movementY)>4)setDevice('kb');},true);
const resumeAudio=()=>{if(audio&&audio.state==='suspended')audio.resume();};
for(const t of ['keydown','mousedown','touchstart'])addEventListener(t,resumeAudio,true);

// ===== ENTRAR NA PARTIDA =====
// o navegador não deixa o controle "travar o mouse", então com controle a partida começa sem isso
const oLock=canvas.requestPointerLock;
const lock=()=>{const r=oLock.call(canvas);r&&r.catch&&r.catch(()=>{});};
canvas.requestPointerLock=()=>{if(window.split||device!=='pad')return lock();state='play';$('menu').style.display=$('lobby').style.display='none';stale=new Set(downNow());};

// ===== ELEMENTOS =====
const el=(tag,css,text,parent)=>{const d=document.createElement(tag);d.style.cssText=css;d.textContent=text;parent&&parent.append(d);return d;};
const style=el('style','',`.padfocus{outline:4px solid #fff!important;outline-offset:2px;box-shadow:0 0 0 7px #ff9d00,0 0 24px 8px #ffc83d!important;position:relative;z-index:3}
#btn.padfocus{position:absolute}.ctl{margin:3px;padding:8px 12px;font-size:15px}.ctl.on{border-color:#ffd400;color:#ffd400}`,document.head);
const toast=t=>{const d=el('div','position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:30;background:#000d;color:#fff;padding:10px 16px;border:2px solid #ffd400;border-radius:10px;pointer-events:none',t,document.body);setTimeout(()=>d.remove(),2500);};

// ===== TELA DE CONFIGURAÇÕES =====
const box=el('div','display:none;position:fixed;inset:0;z-index:12;overflow:auto;background:#0b1020f7;color:#fff;text-align:center;padding:14px;font-size:15px','',document.body);
box.id='ctlBox';
const btn_=(t,f,parent=box,on)=>{const b=el('button','',t,parent);b.className='ctl'+(on?' on':'');b.onclick=f;return b;};
let tab='kb',conflict=null;
const openBox=()=>{tab=device;wait=conflict=null;draw();box.style.display='block';};
const closeBox=()=>{wait=conflict=null;box.style.display='none';};
const shared=(a,b)=>['reload','revive'].includes(a)&&['reload','revive'].includes(b);
const same=(a,b)=>Array.isArray(a)||Array.isArray(b)?Array.isArray(a)&&Array.isArray(b)&&[...a].sort().join()===[...b].sort().join():a===b;
function assign(v){const {id,dev}=wait,map=P()[dev==='kb'?'kb':type];wait=null;
 // jogo e menus são contextos separados: o mesmo botão pode servir aos dois
 const group=MENU.some(a=>a[0]===id)?MENU:GAME;
 const other=group.find(a=>a[0]!==id&&same(map[a[0]],v)&&!(dev==='pad'&&shared(id,a[0])));
 if(!other){map[id]=v;save();return draw();}
 conflict={id,v,map,other,dev};draw();}
function capture(id,dev){conflict=null;wait={id,dev,t0:performance.now(),armed:false,got:[]};draw();}
function rows(list,title){
 el('h4','margin:14px 0 4px;color:#ffd400',title,box);
 for(const a of list){const row=el('div','display:flex;gap:8px;justify-content:center;align-items:center;margin:2px auto;max-width:560px','',box);
  el('span','flex:1;text-align:right',a[1],row);
  const dev=tab,active=wait&&wait.id===a[0],v=P()[dev==='kb'?'kb':type][a[0]];
  const text=active?(dev==='kb'?'PRESSIONE UMA TECLA':list===AXES?'MEXA O ANALÓGICO':'PRESSIONE UM BOTÃO'):
   list===AXES?`Eixo ${v[0]}${v[1]<0?' invertido':''}`:dev==='kb'?kbLabel(v):v===-1&&['up','down','left','right'].includes(a[0])?'Analógico':padLabel(v);
  const b=btn_(text,()=>capture(a[0],dev),row,active);b.style.minWidth='220px';b.dataset.bind=a[0];
  b.oncontextmenu=e=>{e.preventDefault();capture(a[0],dev);};}}
function draw(){
 const top=box.scrollTop;box.textContent='';
 el('h3','margin:4px',`CONTROLES · ${VERSAO}`,box);
 btn_('⌨ Teclado e mouse',()=>{tab='kb';wait=conflict=null;draw();},box,tab==='kb');
 btn_('🎮 Controle',()=>{tab='pad';wait=conflict=null;draw();},box,tab==='pad');
 el('p','margin:6px',tab==='kb'?'Clique (direito ou esquerdo) no comando e aperte a nova tecla. Esc cancela.':
  `${padName||'Nenhum controle conectado (aperte um botão dele)'} · Selecione o comando e aperte o novo botão. Para uma combinação, segure um botão, aperte o outro e solte.`,box);
 ['Perfil padrão','Perfil alternativo'].forEach((n,i)=>btn_((C.cur===i?'✔ ':'')+n,()=>{C.cur=i;save();draw();},box,C.cur===i));
 btn_(tab==='kb'?'Restaurar teclado':'Restaurar controle',()=>{if(tab==='kb')P().kb=freshKb();else P()[type]=freshPad();wait=conflict=null;save();draw();});
 btn_('PRONTO',closeBox).dataset.back=1;
 el('br','','',box);btn_('Mirar ao atirar: '+['DESATIVADO','ATIVADO','SEGURAR PARA MIRAR'][C.mira],()=>{C.mira=(C.mira+1)%3;save();draw();});
 el('p','margin:2px;font-size:13px;opacity:.8',['','A mira fica por um instante depois que você solta o tiro.','A mira dura só enquanto o tiro estiver segurado.'][C.mira],box);
 if(tab==='pad'){
  for(const [t,k,min] of [['Sensibilidade da câmera','sens',5],['Zona morta','dead',0],['Assistência de mira','assist',0],['Vibração','vib',0]]){
   const l=el('label','display:block;margin:6px',t+' ',box),i=el('input','vertical-align:middle;width:200px','',l);i.type='range';i.min=min;i.max=k==='dead'?60:100;i.step=5;i.value=C[k];i.oninput=()=>{C[k]=+i.value;save();};}
  rows(GAME,'PARTIDA');rows(AXES,'ANALÓGICOS');rows(MENU,'MENUS');}
 else rows(GAME,'PARTIDA');
 if(conflict){const {id,v,map,other,dev}=conflict;
  const w=el('div','position:sticky;bottom:0;background:#7a1010;padding:12px;border-radius:10px',`${dev==='kb'?kbLabel(v):padLabel(v)} JÁ ESTÁ EM USO (${other[1]}). `,box);w.id='ctlConflict';
  btn_('Trocar',()=>{map[other[0]]=map[id];map[id]=v;conflict=null;save();draw();},w);
  btn_('Cancelar',()=>{conflict=null;draw();},w).dataset.back=1;}
 box.scrollTop=top;}
btn_('🎮 Teclado, mouse e controle',openBox,$('sec-ajustes')||document.body);
// acesso também pela tela de pausa
const pauseBtn=btn_('🎮 Controles',openBox,$('menu'));pauseBtn.style.marginTop='10px';
el('div','position:fixed;left:8px;top:48%;z-index:9;font-size:13px;pointer-events:none;opacity:.8','Duelo '+VERSAO,document.body);

// ===== TECLADO NA TELA (nome e código da sala pelo controle) =====
let osk=null,oskFor=null;
function closeOsk(){if(!osk)return;osk.remove();osk=null;}
function openOsk(field){closeOsk();oskFor=field;
 osk=el('div','position:fixed;inset:0;z-index:20;background:#0b1020fa;color:#fff;text-align:center;padding:20px;overflow:auto','',document.body);
 const view=el('h2','min-height:32px;letter-spacing:3px',field.value||' ',osk);
 const set=v=>{field.value=v.slice(0,field.maxLength>0?field.maxLength:20);view.textContent=field.value||' ';};
 const chars=field.inputMode==='numeric'?['123','456','789','0']:['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
 for(const line of chars){const row=el('div','','',osk);for(const c of line)btn_(c,()=>set(field.value+c),row).style.minWidth='48px';}
 const row=el('div','margin-top:8px','',osk);
 if(field.inputMode!=='numeric')btn_('Espaço',()=>set(field.value+' '),row);
 btn_('⌫ Apagar',()=>set(field.value.slice(0,-1)),row);btn_('OK',closeOsk,row).dataset.back=1;}

// ===== NAVEGAÇÃO PELOS MENUS =====
const shown=n=>n.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden';
// a tela ativa é a camada de tela cheia mais alta; se não houver, é o menu principal
function screenRoots(){
 let top=null,z=0;
 for(const n of document.body.children){const s=getComputedStyle(n);if(s.display==='none'||s.position!=='fixed')continue;
  const zi=+s.zIndex||0,r=n.getBoundingClientRect();
  if(zi>=6&&zi>=z&&r.width>=innerWidth*.9&&r.height>=innerHeight*.9){top=n;z=zi;}}
 if(top)return[top];
 if(!shown($('menu')))return[];
 return[$('menu'),...[...document.body.children].filter(n=>getComputedStyle(n).zIndex==='9')];}
function focusables(roots){
 const all=roots.flatMap(r=>[r,...r.querySelectorAll('*')]).filter(n=>(/^(BUTTON|INPUT|SELECT)$/.test(n.tagName)||n.onclick)&&!n.disabled&&!roots.slice(0,1).includes(n)&&!n.closest('#reel')&&shown(n));
 return all.filter(n=>!all.some(o=>o!==n&&n.contains(o)));}
let sel=null,selRoot=null,lastPos=null;
const memory=new WeakMap();
const center=n=>{const r=n.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};};
function focus(n){
 if(sel!==n){sel&&sel.classList.remove('padfocus');sel=n;}
 if(!n)return;n.classList.add('padfocus');lastPos=center(n);if(selRoot)memory.set(selRoot,n);}
function sync(){
 const roots=screenRoots(),list=focusables(roots);
 if(roots[0]!==selRoot){selRoot=roots[0]||null;lastPos=null;const m=selRoot&&memory.get(selRoot);focus(list.includes(m)?m:null);}
 if(!list.includes(sel)){
  let n=null;
  if(lastPos)n=list.slice().sort((a,b)=>{const p=center(a),q=center(b);return Math.hypot(p.x-lastPos.x,p.y-lastPos.y)-Math.hypot(q.x-lastPos.x,q.y-lastPos.y);})[0];
  focus(n||list.find(x=>x.id==='btn'||x.id==='mapOk')||list[0]||null);}
 else focus(sel);
 return{roots,list};}
function navigate(dx,dy){
 const {roots,list}=sync();if(!sel)return;
 if(dx&&sel.type==='range'){sel.value=+sel.value+dx*(+sel.step||1);sel.dispatchEvent(new Event('input',{bubbles:true}));return;}
 if(dx&&sel.tagName==='SELECT'){cycle(sel,dx);return;}
 const from=sel.getBoundingClientRect(),c=center(sel);
 // distância entre as bordas no eixo do movimento + desalinhamento no outro eixo
 let best=null,score=Infinity;
 for(const n of list){if(n===sel)continue;const r=n.getBoundingClientRect(),p=center(n);
  if(dx?(p.x-c.x)*dx<=4:(p.y-c.y)*dy<=4)continue;
  const main=dx?Math.max(0,dx>0?r.left-from.right:from.left-r.right):Math.max(0,dy>0?r.top-from.bottom:from.top-r.bottom);
  const gap=dx?Math.max(0,r.top-from.bottom,from.top-r.bottom):Math.max(0,r.left-from.right,from.left-r.right);
  const s=main+gap*3+(dx?Math.abs(p.y-c.y):Math.abs(p.x-c.x))*.3+(dx?Math.abs(p.x-c.x):Math.abs(p.y-c.y))*.1;
  if(s<score){score=s;best=n;}}
 // sem vizinho naquela direção: segue a ordem da tela (e dá a volta)
 if(!best)best=list[(list.indexOf(sel)+(dx+dy)+list.length)%list.length];
 focus(best);best.scrollIntoView({block:'nearest',inline:'nearest'});lastPos=center(best);}
function cycle(s,d){s.selectedIndex=(s.selectedIndex+d+s.options.length)%s.options.length;s.dispatchEvent(new Event('change',{bubbles:true}));}
function confirm_(){
 sync();if(!sel)return;
 if(sel.tagName==='SELECT')return cycle(sel,1);
 if(sel.tagName==='INPUT'&&sel.type!=='range')return openOsk(sel);
 audio=audio||new AudioContext();sel.click();}
function back(){
 const {roots,list}=sync();if(!roots.length)return;
 if(roots[0]===osk)return closeOsk();
 if(roots[0]===box){if(conflict){conflict=null;return draw();}return closeBox();}
 const exit=list.find(n=>n.matches('[data-back],#close,[data-a=back],[data-q=x],#mapNo,#mpBack,#qb,#qx,#mpBot')||/^(PRONTO|SALVAR E SAIR|VOLTAR)$/i.test(n.textContent.trim()));
 if(exit)return exit.click();
 const leave=list.find(n=>n.matches('#mpOut,#qout'));if(leave)return focus(leave); // sair da sala pede confirmação
 if(roots[0]===$('menu')){if(shown($('drawer')))return openSec(null);if(state==='pause')$('btn').click();}}

// ===== CONTROLE (Gamepad API) =====
const kind=id=>/054c|dualsense|dualshock|playstation|wireless controller/i.test(id)?'ps':/045e|xbox|xinput/i.test(id)?'xb':'gen';
const pads=()=>[...(navigator.getGamepads?navigator.getGamepads():[])].filter(p=>p&&p.connected!==false);
const bits=g=>g.buttons.map(b=>b.pressed||b.value>.3);
const downNow=()=>{const g=pads()[activePad]||pads()[0];return g?bits(g).flatMap((d,i)=>d?[i]:[]):[];};
let activePad=0,was=[],rest=[],stale=new Set(),used=new Set(),held=new Set(),moved={},dirHeld='',dirNext=0,last=performance.now(),buzz=0;
const move=m=>{for(const k of ['KeyW','KeyS','KeyA','KeyD'])if(!!m[k]!==!!moved[k])keys[k]=!!m[k];moved=m;};
const drop=()=>{held.forEach(id=>{const a=GAME.find(x=>x[0]===id);if(a)act(a,false);});held.clear();move({});};
function setDevice(d){
 if(d===device)return;device=d;
 if(d==='kb'){drop();sel&&sel.classList.remove('padfocus');sel=null;selRoot=null;closeOsk();}
 refresh();
 if(box.style.display!=='none'&&!wait){tab=d;draw();}}
function identify(g){const k=kind(g.id);if(k!==type||!padName){type=k;padName={ps:'PlayStation',xb:'Xbox',gen:'Controle genérico'}[k];refresh();if(box.style.display!=='none'&&!wait)draw();}}
addEventListener('gamepadconnected',e=>{identify(e.gamepad);setDevice('pad');toast('🎮 CONTROLE CONECTADO: '+padName);});
addEventListener('gamepaddisconnected',()=>{
 drop();firing=false;auto=false;ads=false;was=[];stale.clear();used.clear();
 if(wait&&wait.dev==='pad'){wait=null;draw();}
 if(pads().length)return;
 const playing=state==='play'&&device==='pad';padName='';setDevice('kb');
 if(playing&&!document.pointerLockElement)pauseGame();
 toast('CONTROLE DESCONECTADO · usando teclado e mouse');});

function listen(g,down,now){ // remapeamento pelo controle
 if(now-wait.t0>8000){wait=null;draw();return;}
 const axis=AXES.some(a=>a[0]===wait.id);
 if(!wait.armed){if(!down.some(Boolean)){wait.armed=true;rest=[...g.axes];}return;}
 if(axis){const i=g.axes.findIndex((v,i)=>Math.abs(v)>.7&&Math.abs(v-(rest[i]||0))>.5);
  if(i>=0){P()[type][wait.id]=[i,g.axes[i]>0?1:-1];wait=null;save();draw();}return;}
 down.forEach((d,i)=>{if(d&&!wait.got.includes(i))wait.got.push(i);});
 if(wait.got.length&&wait.got.every(i=>!down[i])){const v=wait.got.length>1?wait.got.slice(0,2):wait.got[0];
  if(MENU.some(a=>a[0]===wait.id))assign(wait.got[0]);else assign(v);}}

function play(g,down,now,dt){
 const map=P()[type],combos=GAME.map(a=>map[a[0]]).filter(Array.isArray);
 for(const i of stale)if(!down[i])stale.delete(i);
 const on=i=>!!down[i]&&!stale.has(i);
 const comboOn=c=>c.every(on);
 for(const c of combos)if(comboOn(c))c.forEach(i=>used.add(i));
 for(const a of GAME){const b=map[a[0]],id=a[0];
  if(!Array.isArray(b)&&b>=0&&TAP.includes(id)&&combos.some(c=>c[0]===b)){ // espera soltar para saber se era combinação
   if(was[b]&&!down[b]&&!used.has(b)&&!stale.has(b)){act(a,true);act(a,false);if(state!=='play')return;}continue;}
  const is=Array.isArray(b)?comboOn(b):b>=0&&on(b)&&!used.has(b);
  if(is&&!held.has(id)){held.add(id);act(a,true);}else if(!is&&held.has(id)){held.delete(id);act(a,false);}
  if(state!=='play')return;}
 for(const i of used)if(!down[i])used.delete(i);
 const dz=C.dead/100,ax=k=>{const [i,s]=map[k],v=(g.axes[i]||0)*s;return Math.abs(v)<=dz?0:(v-Math.sign(v)*dz)/(1-dz);};
 const x=ax('mx'),y=ax('my'),s=C.sens*.06*(ads?.55:1)*dt;
 move({KeyA:x<-.3,KeyD:x>.3,KeyW:y<-.3,KeyS:y>.3});
 yaw-=ax('lx')*s;pitch=Math.max(-1,Math.min(.8,pitch-ax('ly')*s*.7));
 if(firing&&C.vib&&now>buzz){buzz=now+150;g.vibrationActuator?.playEffect('dual-rumble',{duration:80,weakMagnitude:C.vib/100,strongMagnitude:C.vib/200})?.catch(()=>{});}
 // assistência de mira: só quando o alvo está visível e já perto da mira
 if(window.net1?.()||window.net2?.()||!C.assist||!bot.group.visible||bot.pos.distanceTo(player.pos)>20||!canSee(eye(player),eye(bot)))return;
 const d=bot.pos.clone().add(V(0,1.2-.35*bot.low,0)).sub(camera.position).normalize();
 const a=Math.atan2(-d.x,-d.z)-yaw,dy=Math.atan2(Math.sin(a),Math.cos(a)),dp=Math.asin(d.y)-recoil-pitch;
 if(Math.hypot(dy,dp)>.3)return;
 const k=1-Math.exp(-C.assist*.05*dt);yaw+=dy*k;pitch+=dp*k;}

function menus(g,down,now,dt){
 const map=P()[type],pressed=i=>i>=0&&down[i]&&!was[i]&&!stale.has(i);
 if(device!=='pad')return;
 const {roots}=sync();
 const [mx,my]=[map.mx,map.my].map(([i,s])=>(g.axes[i]||0)*s);
 const is=k=>map[k]>=0&&down[map[k]]&&!stale.has(map[k]);
 let dx=is('uiRight')?1:is('uiLeft')?-1:Math.abs(mx)>.6&&Math.abs(mx)>=Math.abs(my)?Math.sign(mx):0;
 let dy=dx?0:is('uiDown')?1:is('uiUp')?-1:Math.abs(my)>.6?Math.sign(my):0;
 const dir=dx+','+dy;
 if(!dx&&!dy)dirHeld='';
 else if(dir!==dirHeld){dirHeld=dir;dirNext=now+400;navigate(dx,dy);}
 else if(now>dirNext){dirNext=now+130;navigate(dx,dy);}
 // analógico da câmera: gira o personagem no lobby ou rola a tela
 const [rx,ry]=[map.lx,map.ly].map(([i,s])=>{const v=(g.axes[i]||0)*s;return Math.abs(v)>.3?v:0;});
 if(rx){if(state==='menu'&&roots[0]===$('menu'))lobbyRot+=rx*dt*3;else if(model&&shown($('studio')))model.rotation.y+=rx*dt*3;}
 if(ry&&roots[0])roots[0].scrollTop+=ry*dt*900;
 if(pressed(map.uiOk))confirm_();
 else if(pressed(map.uiBack))back();
 else if(pressed(map.pause)&&state==='pause'&&roots[0]===$('menu'))$('btn').click();}

let lastState=state;
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
 if(window.split||window.juntando)return;
 pauseBtn.style.display=state==='pause'&&!touch?'inline-block':'none';
 autoAim(now);
 if(state!==lastState){ // botões segurados na troca de tela não valem na próxima
  if(state!=='play'){drop();firing=false;}else dirHeld='';
  stale=new Set(downNow());used.clear();lastState=state;}
 const list=pads();if(!list.length)return;
 // com mais de um controle, vale o último que foi usado
 const busy=list.findIndex(p=>bits(p).some(Boolean));
 if(busy>=0&&busy!==activePad){drop();activePad=busy;was=[];}
 const g=list[activePad]||list[0],down=bits(g);
 if(down.some((d,i)=>d&&!was[i])||g.axes.some(v=>Math.abs(v)>.6)){identify(g);setDevice('pad');}
 for(const i of stale)if(!down[i])stale.delete(i);
 if(wait&&wait.dev==='pad'){listen(g,down,now);was=down;if(!wait)stale=new Set(downNow());return;}
 if(state==='play'){if(device==='pad'&&box.style.display==='none')play(g,down,now,dt);}
 else menus(g,down,now,dt);
 was=down;}
requestAnimationFrame(loop);

// ===== TEXTOS NA TELA CONFORME O APARELHO =====
const help=$('help'),helpKb=help.textContent;
function refresh(){
 help.textContent=device==='pad'?`Analógicos andam e miram · ${key('fire')} atira · ${key('aim')} mira · ${key('jump')} pula (2x dash) · ${key('weapon')} troca arma · ${key('reload')} recarrega · ${key('run')} corre · ${key('ice')} gelo · ${key('nade')} granada · ${key('kit')} kit · ${key('revive')} reanima · ${key('pause')} pausa`:helpKb;}
const oHud=updateHud,oDown=downHud,oNotice=notice;
updateHud=dt=>{oHud(dt);if(touch&&device!=='pad')return;const s=$('slots').querySelector('small');
 if(s)s.textContent=`${key('weapon')} troca, ${key('ice')} gelo ${iceCool>0?Math.ceil(iceCool)+'s':'pronto'} · ${key('nade')} ${NADES[gType]} x${gren[gType]} (${key('gtype')} muda) · ${key('kit')} kit x${player.kits??2} · ${key('reload')} recarrega`;};
downHud=()=>{oDown();const d=$('down');if(!touch||device==='pad')d.textContent=d.textContent.replace('Segure F',()=>'Segure '+key('revive'));};
notice=t=>oNotice(touch&&device!=='pad'?t:t.replace('segure F',()=>'segure '+key('revive')));
})();
