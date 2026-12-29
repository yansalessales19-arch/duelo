(()=>{
// id, nome, tecla padrão do jogo, tecla inicial, botão inicial do controle
const A=[['up','Andar para frente','KeyW','KeyW'],['down','Andar para trás','KeyS','KeyS'],['left','Andar para esquerda','KeyA','KeyA'],['right','Andar para direita','KeyD','KeyD'],
['run','Correr','ShiftLeft','ShiftLeft',5],['jump','Pular','Space','Space',0],['crouch','Agachar','ControlLeft','ControlLeft',1],['slide','Deslizar','KeyC','KeyC',13],['dash','Dash','Dash','',14],
['fire','Atirar','Fire','Mouse0',7],['aim','Mirar','Aim','Mouse2',6],['reload','Recarregar','KeyT','KeyT',2],['weapon','Trocar arma','KeyQ','KeyQ',3],
['w1','Arma 1','Digit1','Digit1'],['w2','Arma 2','Digit2','Digit2'],['w3','Arma 3','Digit3','Digit3'],
['ice','Gelo','KeyE','KeyE',4],['nade','Granada','KeyG','KeyG',15],['gtype','Trocar granada','KeyH','KeyH',11],['kit','Kit médico','KeyR','KeyR',12],['revive','Reviver aliado','KeyF','KeyF',2],['pause','Pausar','Pause','',9]];
const fresh=()=>{const pad=Object.fromEntries(A.map(a=>[a[0],a[4]??-1]));return{kb:Object.fromEntries(A.map(a=>[a[0],a[3]])),ps:{...pad},xb:{...pad}};};
let C={cur:0,p:[fresh(),fresh()],mira:0,sens:50,dead:15,assist:40,vib:50};
try{Object.assign(C,JSON.parse(localStorage.getItem('duelo-controles')));}catch(e){}
const save=()=>{try{localStorage.setItem('duelo-controles',JSON.stringify(C));}catch(e){}};
const P=()=>C.p[C.cur],touch=matchMedia('(pointer:coarse)').matches;
let type='xb',wait=null,prevAds=false,autoAimApplied=false;
const fake=(code,t)=>{const e=new KeyboardEvent(t,{code});e.fake=1;dispatchEvent(e);};
function act(a,on){const code=a[2];
 if(code==='Fire'){firing=on;if(C.mira&&!touch){if(on){if(!autoAimApplied){prevAds=ads;autoAimApplied=true;}ads=true;}else if(autoAimApplied){ads=prevAds;autoAimApplied=false;}}}
 else if(code==='Aim'){ads=on;if(!on)autoAimApplied=false;}
 else if(code==='Dash'){if(on && dashCool<=0){const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0);dashDir.set(-Math.sin(yaw)*(f||(r?0:1))+Math.cos(yaw)*r,0,-Math.cos(yaw)*(f||(r?0:1))-Math.sin(yaw)*r).normalize();dash=0.18;dashCool=1.2;beep(250,0.2,'sine');}}
 else if(code==='Pause'){if(on){state='pause';firing=ads=false;autoAimApplied=false;for(const k in keys)keys[k]=false;document.exitPointerLock&&document.exitPointerLock();menu('Pausado','Continuar');}}
 else fake(code,on?'keydown':'keyup');}
// teclado e mouse
function input(code,on,e){
 if(wait&&wait.dev==='kb'){if(on){e.preventDefault();e.stopImmediatePropagation();if(code!=='Escape')assign(code);else{wait=null;draw();}}return;}
 if(state!=='play')return;
 const hit=A.filter(a=>P().kb[a[0]]===code),known=A.some(a=>a[2]===code)||code.startsWith('Mouse')||code.startsWith('Control');
 if(!hit.length&&!known)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(!e.repeat)hit.forEach(a=>act(a,on));}
for(const [t,on] of [['keydown',true],['keyup',false]])addEventListener(t,e=>{if(!e.fake)input(e.code,on,e);},true);
for(const [t,on] of [['mousedown',true],['mouseup',false]])addEventListener(t,e=>{if(!touch)input('Mouse'+e.button,on,e);},true);
// tela de configurações
const el=(tag,css,text,parent)=>{const d=document.createElement(tag);d.style.cssText=css;d.textContent=text;parent&&parent.append(d);return d;};
const box=el('div','display:none;position:fixed;inset:0;z-index:12;overflow:auto;background:#0b1020f7;color:#fff;text-align:center;padding:14px;font:15px sans-serif','',document.body);
const btn=(t,f,parent=box)=>{const b=el('button','margin:3px;padding:8px 12px;border-radius:8px;border:2px solid #ffd400;background:#161d36;color:#fff',t,parent);b.onclick=f;return b;};
const NAMES={ps:['X','Círculo','Quadrado','Triângulo','L1','R1','L2','R2','Create','Options','L3','R3','↑','↓','←','→'],xb:['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','↑','↓','←','→']};
const label=(dev,v)=>wait&&false?'':dev==='kb'?({Mouse0:'Mouse esq.',Mouse1:'Mouse meio',Mouse2:'Mouse dir.','':'—'}[v]??v.replace(/^(Key|Digit)/,'')):(NAMES[type][v]||(v<0?'—':'Botão '+v));
function assign(v){const {id,dev}=wait,map=P()[dev==='kb'?'kb':type],other=A.find(a=>a[0]!==id&&map[a[0]]===v&&!(dev==='pad'&&['reload','revive'].includes(id)&&['reload','revive'].includes(a[0])));
 wait=null;
 if(!other){map[id]=v;save();return draw();}
 draw();const w=el('div','position:sticky;bottom:0;background:#7a1010;padding:12px;border-radius:10px',`ESSA TECLA JÁ ESTÁ SENDO UTILIZADA (${other[1]}).`,box);el('br','','',w);
 btn('Substituir',()=>{map[other[0]]=dev==='kb'?'':-1;map[id]=v;save();draw();},w);btn('Cancelar',draw,w);}
function slider(t,k,min){const l=el('label','display:block;margin:6px',t+' ',box),i=el('input','vertical-align:middle','',l);i.type='range';i.min=min;i.max=100;i.value=C[k];i.oninput=()=>{C[k]=+i.value;save();};}
function draw(){box.textContent='';el('h3','','CONFIGURAR TECLADO, MOUSE E CONTROLE',box);
 el('p','','Clique com o botão DIREITO no botão que quer trocar. Esc cancela.',box);
 ['Perfil padrão','Perfil alternativo'].forEach((n,i)=>btn((C.cur===i?'✔ ':'')+n,()=>{C.cur=i;save();draw();}));
 btn('Restaurar padrão',()=>{C.p[C.cur]=fresh();save();draw();});btn('PRONTO',()=>{wait=null;box.style.display='none';});
 el('br','','',box);btn('Mirar ao atirar: '+['DESATIVADO','ATIVADO','SEGURAR'][C.mira],()=>{C.mira=(C.mira+1)%3;save();draw();});
 slider('Sensibilidade do analógico','sens',5);slider('Zona morta','dead',0);slider('Assistência de mira (controle)','assist',0);slider('Vibração','vib',0);
 el('p','',`Botões mostrados: ${type==='ps'?'PlayStation':'Xbox'}`,box);
 for(const a of A){const row=el('div','margin:2px','',box);el('span','display:inline-block;width:170px;text-align:left',a[1],row);
  for(const dev of ['kb','pad']){const on=wait&&wait.id===a[0]&&wait.dev===dev,b=btn(on?'PRESSIONE…':label(dev,P()[dev==='kb'?'kb':type][a[0]]),null,row);b.style.minWidth='110px';
   b.oncontextmenu=e=>{e.preventDefault();wait={id:a[0],dev};draw();};}}}
btn('⌨ Teclado, mouse e controle',()=>{draw();box.style.display='block';},document.getElementById('sec-ajustes')||document.body);
// controle (Gamepad API)
const toast=t=>{const d=el('div','position:fixed;top:12px;right:12px;z-index:13;background:#000c;color:#fff;padding:8px 12px;border-radius:8px',t,document.body);setTimeout(()=>d.remove(),2500);};
addEventListener('gamepadconnected',e=>{type=/054c|dualsense|dualshock|playstation/i.test(e.gamepad.id)?'ps':'xb';toast('CONTROLE CONECTADO');});
let held=new Set(),was=[],moved={},last=performance.now(),buzz=0;
const move=m=>{for(const k of ['KeyW','KeyS','KeyA','KeyD'])if(!!m[k]!==!!moved[k])keys[k]=!!m[k];moved=m;};
const drop=()=>{held.forEach(id=>{const a=A.find(x=>x[0]===id);if(a)act(a,false);});held.clear();move({});firing=false;if(autoAimApplied){ads=prevAds;autoAimApplied=false;}};
addEventListener('gamepaddisconnected',()=>{drop();was=[];toast('CONTROLE DESCONECTADO');});
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
 const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(Boolean);if(!g)return;
 const down=g.buttons.map(b=>b.pressed||b.value>.3);
 if(wait&&wait.dev==='pad'){const i=down.findIndex((d,i)=>d&&!was[i]);was=down;if(i>=0)assign(i);return;}
 if(state!=='play'){drop();was=down;return;}
 const map=P()[type];
 for(const a of A){const i=map[a[0]],on=i>=0&&!!down[i];
  if(on&&!was[i]){held.add(a[0]);act(a,true);}else if(!on&&held.has(a[0])){held.delete(a[0]);act(a,false);}}
 was=down;if(state!=='play')return;
 const dz=C.dead/100,ax=i=>{const v=g.axes[i]||0;return Math.abs(v)<=dz?0:(v-Math.sign(v)*dz)/(1-dz);};
 const x=ax(0),y=ax(1),rx=ax(2),ry=ax(3),s=C.sens*.06*(ads?.55:1)*dt;
 move({KeyA:x<-.3,KeyD:x>.3,KeyW:y<-.3,KeyS:y>.3});
 yaw-=rx*s;pitch=Math.max(-1,Math.min(.8,pitch-ry*s*.7));
 if(firing&&C.vib&&now>buzz){buzz=now+150;g.vibrationActuator?.playEffect('dual-rumble',{duration:80,weakMagnitude:C.vib/100,strongMagnitude:C.vib/200}).catch(()=>{});}
 // assistência de mira: só contra o bot, visível e já perto da mira
 if(!C.assist||!bot.group.visible||bot.pos.distanceTo(player.pos)>20||!canSee(eye(player),eye(bot)))return;
 const d=bot.pos.clone().add(V(0,1.2-.35*bot.low,0)).sub(camera.position).normalize();
 const a=Math.atan2(-d.x,-d.z)-yaw,dy=Math.atan2(Math.sin(a),Math.cos(a)),dp=Math.asin(d.y)-recoil-pitch;
 if(Math.hypot(dy,dp)>.3)return;
 const k=1-Math.exp(-C.assist*.05*dt);yaw+=dy*k;pitch+=dp*k;}
requestAnimationFrame(loop);
})();
