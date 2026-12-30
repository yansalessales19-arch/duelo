(()=>{
if(!matchMedia('(pointer:coarse)').matches)return;
const make=(css,html='',parent=document.body)=>{const d=document.createElement('div');d.style.cssText=css;d.innerHTML=html;parent.append(d);return d;};
const svg=p=>`<svg viewBox="0 0 48 48" width="68%" height="68%" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">${p}</svg>`;
const I={
 fire:'<path fill="#fff" d="M4 15h36l4 3v7H27l-3 5h-4l-3 11H8l5-16H4z"/>',
 aim:'<circle cx="24" cy="24" r="14"/><path d="M24 3v13M24 32v13M3 24h13M32 24h13"/>',
 jump:'<circle cx="27" cy="8" r="4" fill="#fff"/><path d="M13 14l10 4 11-7M23 18l-2 11 9 3-3 9M21 29l-10 4M14 45h20"/>',
 run:'<circle cx="31" cy="8" r="4" fill="#fff"/><path d="M14 18l11-4 6 8 9 2M27 17l-6 12 10 6-3 11M21 29l-6 8H5M3 14h7M2 24h9"/>',
 reload:'<path fill="#fff" d="M16 6h14l1 14 5 21-14 3-6-22z"/><path stroke="#333" d="M19 14h9M20 22h10"/>',
 weapon:'<path d="M8 17h30l-8-9M40 31H10l8 9"/>',
 ice:'<path d="M24 4l17 9v22l-17 9-17-9V13zM7 13l17 9 17-9M24 22v22"/>',
 nade:'<circle cx="22" cy="30" r="13" fill="#fff"/><path d="M17 11h11v7H17zM28 11l11 4v10"/>',
 dash:'<path d="M20 10l14 14-14 14M32 10l14 14-14 14M2 16h14M2 32h14"/>',
 crouch:'<circle cx="28" cy="13" r="5" fill="#fff"/><path d="M24 20l-9 11 15 2-7 10h-9M24 22l12 5M6 45h36"/>',
 kit:'<path d="M19 6h10v13h13v10H29v13H19V29H6V19h13z"/>',
 revive:'<path d="M24 42L7 25c-6-8 5-21 17-10 12-11 23 2 17 10z"/>',
 slide:'<circle cx="12" cy="17" r="5" fill="#fff"/><path d="M15 23l11 11 18 2M26 34l-9 4H6M20 26l13-5M4 45h40"/>'};
// nome, direita, baixo, tamanho (em % da altura), ligado por padrão
const B={jump:['Pulo',4,3,18,1],aim:['Mira',31,30,17,1],reload:['Recarregar',24,8,17,1],weapon:['Trocar arma',4,52,17,1],
 ice:['Parede de gelo',44,8,17,1],run:['Correr',0,4,17,1],nade:['Granada',24,52,17,0],dash:['Dash',51,30,17,0],crouch:['Agachar',51,52,17,0],slide:['Deslizar',64,8,17,0],kit:['Kit médico',4,70,15,1],revive:['Reviver (segure)',24,70,15,1]};
let cfg={};try{cfg=JSON.parse(localStorage.getItem('duelo-botoes'))||{};}catch(e){}
for(const k in B)if(cfg[k]===undefined)cfg[k]=!!B[k][4];
document.exitPointerLock=()=>{};
renderer.domElement.requestPointerLock=()=>{state='play';$('menu').style.display=$('lobby').style.display='none';};
const hud=make('display:none;position:fixed;inset:0;z-index:4;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none');
const key=(code,type='keydown')=>dispatchEvent(new KeyboardEvent(type,{code}));
const turn=(dx,dy)=>{const s=.006*(ads?.55:1);yaw-=dx*s;pitch=Math.max(-1,Math.min(.8,pitch-dy*s));};
// cada dedo é capturado pelo próprio controle, então todos funcionam juntos
function control(node,down,move,up){let id=null,x,y;
  node.style.touchAction='none';
  node.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(id!==null)up&&up();id=e.pointerId;x=e.clientX;y=e.clientY;
    try{node.setPointerCapture(id);}catch(_){}down&&down(e);};
  node.onpointermove=e=>{if(e.pointerId!==id)return;e.stopPropagation();move&&move(e,e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY;};
  node.onpointerup=node.onpointercancel=node.onlostpointercapture=e=>{if(e.pointerId!==id)return;e.stopPropagation();id=null;up&&up();};
  resets.push(()=>{if(id!==null){id=null;up&&up();}});}
const resets=[],release=()=>resets.forEach(f=>f());
addEventListener('blur',release);document.addEventListener('visibilitychange',()=>document.hidden&&release());
control(make('position:absolute;inset:0','',hud),null,(e,dx,dy)=>turn(dx,dy));
const round='position:absolute;box-sizing:border-box;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff9;background:radial-gradient(circle at 35% 30%,#4a5575cc,#0b1020aa);box-shadow:0 3px 10px #0008;';
const button=(icon,r,b,s)=>make(`${round}right:${r}vh;bottom:${b}vh;width:${s}vh;height:${s}vh`,svg(I[icon]),hud);
// analógico
const base=make(round+'left:6vh;bottom:8vh;width:36vh;height:36vh;background:#0b102066','',hud);
const knob=make(round+'left:30%;top:30%;width:40%;height:40%;pointer-events:none;background:radial-gradient(circle at 35% 30%,#fff,#8892b0)','',base);
const stick=e=>{const r=base.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const l=Math.max(1,Math.hypot(x,y));x/=l;y/=l;
  knob.style.transform=`translate(${x*R*.75}px,${y*R*.75}px)`;Object.assign(keys,{KeyA:x<-.35,KeyD:x>.35,KeyW:y<-.35,KeyS:y>.35});};
const stop=()=>{knob.style.transform='';Object.assign(keys,{KeyA:false,KeyD:false,KeyW:false,KeyS:false});};
control(base,stick,stick,stop);
const fire=button('fire',4,24,25);fire.style.background='radial-gradient(circle at 35% 30%,#ff7a45dd,#a51d12cc)';
control(fire,()=>firing=true,(e,dx,dy)=>turn(dx,dy),()=>firing=false);
const act={jump:()=>{key('Space');key('Space','keyup');},aim:()=>ads=!ads,reload:()=>key('KeyT'),kit:()=>key('KeyR'),revive:()=>keys.KeyF=true,weapon:()=>key('KeyQ'),ice:()=>key('KeyE'),
 run:()=>keys.ShiftLeft=!keys.ShiftLeft,nade:()=>key('KeyG'),dash:()=>{lastSpace=performance.now();tryDash();},crouch:()=>key('ControlLeft'),slide:()=>key('KeyC')};
const nodes={};
for(const k in B){const [,r,b,s]=B[k],n=nodes[k]=button(k,r,b,s);if(k==='run'){n.style.right='';n.style.left='45vh';}
  control(n,()=>{n.style.transform='scale(.9)';act[k]();},null,()=>{n.style.transform='';if(k==='revive')keys.KeyF=false;});}
const pause=make('position:absolute;left:47%;top:60px;padding:6px 14px;border-radius:8px;background:#000a','❚❚',hud);
control(pause,()=>{state='pause';firing=ads=false;keys.ShiftLeft=false;stop();menu('Pausado','Continuar');});
const apply_=()=>{layout();if(!cfg.run)keys.ShiftLeft=false;save();};
// ===== editor de HUD (HUD 1 e HUD 2) =====
const items={stick:['Analógico',base],fire:['Tiro',fire],aim_:['Mira',$('aim')],vida:['Vida, kit e granada',$('vitals')],ammo:['Munição',$('ammo')]};
for(const k in B)items[k]=[B[k][0],nodes[k]];
let H;try{H=JSON.parse(localStorage.getItem('duelo-hud'));}catch(e){}
if(!H||!H.p)H={cur:0,p:[0,1].map(()=>({on:{...cfg},el:{}}))};
let editing=false,sel='fire';cfg=H.p[H.cur].on;
const save=()=>{try{localStorage.setItem('duelo-hud',JSON.stringify(H));}catch(e){}};
const get=k=>H.p[H.cur].el[k]||(H.p[H.cur].el[k]={x:0,y:0,s:1,o:1});
function layout(){for(const k in items){const n=items[k][1],c=get(k),off=cfg[k]===false;if(!n)continue;
  n.style.translate=`${c.x*innerWidth}px ${c.y*innerHeight}px`;n.style.scale=c.s;
  n.style.opacity=off?(editing?.25:''):(c.o<1?c.o:'');n.style.visibility=off&&!editing?'hidden':'';
  if(k in B)n.style.display=off&&!editing?'none':'flex';}}
addEventListener('resize',()=>{layout();if(editing)draw();});
const ed=make('display:none;position:fixed;inset:0;z-index:11;touch-action:none;user-select:none;-webkit-user-select:none;font:14px sans-serif;color:#fff');
function draw(){ed.innerHTML='';layout();
  for(const k in items){const n=items[k][1];if(!n)continue;const q=n.getBoundingClientRect(),w=Math.max(q.width,44),h=Math.max(q.height,30);
    const b=make(`position:absolute;left:${q.left+q.width/2-w/2}px;top:${q.top+q.height/2-h/2}px;width:${w}px;height:${h}px;border:2px ${k===sel?'solid #ffd400':'dashed #fff7'};font-size:10px;text-shadow:0 0 3px #000`,items[k][0],ed);
    let px,py;b.onpointerdown=e=>{e.preventDefault();sel=k;px=e.clientX;py=e.clientY;b.setPointerCapture(e.pointerId);b.style.border='2px solid #ffd400';};
    b.onpointermove=e=>{if(!b.hasPointerCapture(e.pointerId))return;const c=get(k),dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;
      const z=n.getBoundingClientRect(),mx=Math.max(-z.left,Math.min(innerWidth-z.right,dx)),my=Math.max(-z.top,Math.min(innerHeight-z.bottom,dy));
      c.x+=mx/innerWidth;c.y+=my/innerHeight;b.style.left=parseFloat(b.style.left)+mx+'px';b.style.top=parseFloat(b.style.top)+my+'px';layout();};
    b.onpointerup=b.onpointercancel=()=>{save();draw();};}
  const bar=make('position:absolute;left:50%;top:4px;transform:translateX(-50%);width:min(320px,70vw);background:#000d;border-radius:10px;padding:6px;text-align:center','',ed);
  const bt=(t,f,on)=>{const d=make(`display:inline-block;margin:2px;padding:7px 10px;border-radius:6px;background:${on?'#e0a000':'#333'}`,t,bar);d.onclick=f;};
  for(const i of [0,1])bt('HUD '+(i+1),()=>{H.cur=i;cfg=H.p[i].on;save();draw();},H.cur===i);
  bt('Restaurar',()=>{H.p[H.cur]={on:Object.fromEntries(Object.keys(B).map(k=>[k,!!B[k][4]])),el:{}};cfg=H.p[H.cur].on;save();draw();});
  bt(cfg[sel]===false?'Ligar':'Desligar',()=>{cfg[sel]=cfg[sel]===false;save();draw();});
  bt('Salvar e sair',()=>{editing=false;save();ed.style.display='none';for(const id of ['aim','vitals','ammo'])$(id).style.display='';$('menu').style.display=menuWas;layout();});
  make('margin-top:4px',items[sel][0],bar);
  for(const [p,t,min,max] of [['o','Transparência',20,100],['s','Tamanho',50,200]]){
    const l=make('display:flex;gap:6px;align-items:center',`<span style="width:100px">${t}</span><input type="range" min="${min}" max="${max}" value="${get(sel)[p]*100}" style="flex:1">`,bar);
    l.querySelector('input').oninput=e=>{get(sel)[p]=e.target.value/100;layout();save();};l.querySelector('input').onchange=draw;}}
let menuWas='';
function edit(){release();editing=true;menuWas=$('menu').style.display;panel.style.display=$('menu').style.display='none';
  hud.style.display='block';for(const id of ['aim','vitals','ammo'])$(id).style.display=id==='vitals'?'flex':'block';ed.style.display='block';draw();}
layout();
// configuração dos botões
const open=make('margin:8px auto;max-width:280px;padding:12px;border-radius:10px;background:#000c;border:2px solid #ffd400;cursor:pointer','⚙ Controles e HUD (v13)',$('sec-ajustes')||document.body);
const panel=make('display:none;position:fixed;inset:0;z-index:10;overflow:auto;background:#0b1020f7;text-align:center;padding:14px');
open.onclick=()=>{panel.innerHTML='<h3>Controles e HUD (v13)</h3>';
  make('margin:8px auto;max-width:280px;padding:12px;border-radius:10px;background:#e0a000','PERSONALIZAR HUD',panel).onclick=edit;
  for(const k in B){const t=make('display:inline-block;margin:5px;padding:10px 14px;border-radius:10px;border:2px solid','',panel);
    const paint=()=>{t.textContent=`${B[k][0]}: ${cfg[k]?'LIGADO':'desligado'}`;t.style.borderColor=cfg[k]?'#ffd400':'#555';};paint();
    t.onclick=()=>{cfg[k]=!cfg[k];paint();apply_();try{localStorage.setItem('duelo-botoes',JSON.stringify(cfg));}catch(e){}};}
  for(const [k,n] of [['mira','Mirar ao atirar'],['aim','Aimbot fraco']]){const t=make('margin:8px auto;max-width:280px;padding:12px;border-radius:10px;border:2px solid','',panel);
    const paint=()=>{t.textContent=`${n}: ${opt[k]?'LIGADO':'desligado'}`;t.style.borderColor=opt[k]?'#ffd400':'#555';};paint();
    t.onclick=()=>{opt[k]=!opt[k];paint();try{localStorage.setItem('duelo-opcoes',JSON.stringify(opt));}catch(e){}};}
  make('margin:10px auto;width:140px;padding:12px;border-radius:10px;background:#e08a00','PRONTO',panel).onclick=()=>panel.style.display='none';
  panel.style.display='block';};
setInterval(()=>{if(editing)return;hud.style.display=state==='play'?'block':'none';
  nodes.aim.style.borderColor=ads?'#ffd400':'#fff9';nodes.run.style.borderColor=keys.ShiftLeft?'#ffd400':'#fff9';},100);
// opções: mirar ao atirar e aimbot fraco (só contra o bot)
let opt={mira:true,aim:true},was=false,prev=false,last=performance.now();
try{Object.assign(opt,JSON.parse(localStorage.getItem('duelo-opcoes')));}catch(e){}
const help=now=>{requestAnimationFrame(help);const dt=Math.min((now-last)/1000,.05);last=now;
  const want=opt.mira&&firing&&state==='play';
  if(want&&!was){prev=ads;ads=true;was=true;}else if(!want&&was){ads=state==='play'&&prev;was=false;}
  if(window.net1?.()||window.net2?.()||!opt.aim||state!=='play'||!bot.group.visible||bot.pos.distanceTo(player.pos)>15||!canSee(eye(player),eye(bot)))return;
  const d=bot.pos.clone().add(V(0,1.2-.35*bot.low,0)).sub(camera.position).normalize();
  const dy=Math.atan2(Math.sin(Math.atan2(-d.x,-d.z)-yaw),Math.cos(Math.atan2(-d.x,-d.z)-yaw)),dp=Math.asin(d.y)-recoil-pitch;
  if(Math.hypot(dy,dp)>.5)return; // só puxa se o bot já estiver perto da mira
  const k=1-Math.exp(-(firing?5:2.5)*dt);yaw+=dy*k;pitch+=dp*k;};
requestAnimationFrame(help);
const slotCss=document.createElement('style');slotCss.textContent='#slots{z-index:5}#slots div{pointer-events:auto;touch-action:none}';document.head.append(slotCss);
$('slots').addEventListener('pointerdown',e=>{const d=e.target.closest('div[data-k]');if(!d||state!=='play'||player.hp<=0||player.down)return;e.preventDefault();e.stopPropagation();swap(d.dataset.k);});
})();
