// TELA DIVIDIDA (PC): 1v1 local, J1 em cima e J2 embaixo
(()=>{
if(matchMedia('(pointer:coarse)').matches)return;
window.split=null;
const ARMAS=['pistola','fuzil','escopeta','soco'],cam2=camera.clone(),look2=V(),kb={k:{},b:{},dx:0,dy:0},antes={};
let semAuto=false,segura={},devs=[],yaw2=Math.PI,pitch2=0,i2={},ice2=0,joining=false,p2=bot,contra=false,dupla=null,squadAntes=1,dashT=0,slideT=0,slideCd=0,pulo=0,last=performance.now();
const css=document.createElement('style');css.textContent=`body.split #vitals,body.split #ammo,body.split #slots,body.split #bar,body.split #aim{display:none!important}
#dv{position:fixed;inset:0;pointer-events:none;display:none;z-index:4}body.split.jogando #dv{display:block}
#dv i{position:absolute;left:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 3px #000}
#dv b{position:absolute;left:12px;background:#000a;padding:4px 10px;border-radius:6px}#dv em{position:absolute;left:0;right:0;top:8px;text-align:center;text-shadow:0 0 4px #000}#dv hr{position:absolute;top:50%;width:100%;margin:-2px 0;border:2px solid #ffc83d}
#junta{display:none;position:fixed;inset:0;z-index:14;background:#05060cf5;text-align:center;padding-top:15vh}`;document.head.append(css);
const el=(id,h)=>{const d=document.createElement('div');d.id=id;d.innerHTML=h;document.body.append(d);return d;};
const dv=el('dv','<hr><em></em><i style="top:25%"></i><i style="top:75%"></i><b style="bottom:calc(50% + 10px)"></b><b style="bottom:10px"></b>'),junta=el('junta','');
function cancela(){joining=window.juntando=false;junta.style.display='none';}
function tela(aviso=''){junta.innerHTML=`<h2>TELA DIVIDIDA</h2><p>Jogador 2, escolha como vai jogar:</p>
<h3>🎮 No controle: aperte qualquer botão (B/Círculo volta)</h3><h3>⌨️ No teclado e mouse: aperte ALT</h3><p><em></em></p><p style="color:#ffc83d">${aviso}</p><button>VOLTAR (Esc)</button> <button class="tk">⌨️ OS DOIS NO TECLADO</button><p>J2: setas andam · I J K L olham · Enter atira · Shift direito mira · P pula · O recarrega · U troca de arma</p>`;
 junta.querySelector('button').onclick=cancela;
 junta.querySelector('.tk').onclick=()=>{if(!joining)return;dupla=['kb','kb2'];cancela();lider=0;pronto=true;mostraLobby(true);comecar();continuar();};}
// J1 fica em cima e J2 embaixo; quem aperta Options/Alt é o J2
function entra(d){if(!joining)return;
 const outro=[...navigator.getGamepads()].find(g=>g&&'p'+g.index!==d);
 if(d==='kb'&&!outro)return tela('Para o J2 usar o teclado, o J1 precisa de um controle. Conecte um e aperte um botão nele.');
 dupla=[outro?'p'+outro.index:'kb',d];cancela();lider=0;pronto=true;optAntes=true;mostraLobby(true);}
const barra=el('dvl','');barra.style.cssText='display:none;position:fixed;inset:0;pointer-events:none;z-index:5';
let lider=0,pronto=false;
function mostraLobby(sim){window.juntos=sim;window.dupla=sim?dupla:null;barra.style.display=sim?'block':'none';window.pintaTime?.();if(!sim){dupla=null;return;}
 const o=1-lider,tecla=dupla[o]==='kb'?'ALT':'OPTIONS',nomes=[save.name,save.nome2||'Jogador 2'];
 barra.innerHTML=`<div style="position:absolute;left:66%;top:12%;bottom:18%;border-left:3px solid #ffc83d"></div>
 <div style="position:absolute;left:42%;top:18%;text-align:center">👑 LÍDER<br><b class="n${lider}"></b></div><div style="position:absolute;right:4%;top:24%;text-align:center;pointer-events:auto"><b class="n${o}"></b><br><button class="pr">${pronto?'✔ PRONTO':'PRONTO ('+tecla+')'}</button></div>
 <div class="topo" style="position:absolute;left:150px;right:230px;bottom:64px;text-align:center;pointer-events:auto;background:#000a;border-radius:8px;padding:4px">Nome do J2: <input maxlength="14" style="width:130px"> <button class="m">2v2: ${contra?'um contra o outro':'juntos'}</button> <button class="x">Sair da divisão</button><br><small>O líder escolhe o modo e aperta JOGAR depois do PRONTO</small></div>`;
 nomes.forEach((n,k)=>barra.querySelector('.n'+k).textContent=`J${k+1} ${n}`);
 barra.querySelectorAll('button').forEach(b=>b.style.cssText='font-size:13px;padding:5px 8px;margin:2px;min-width:0;width:auto');
 const i=barra.querySelector('input');i.value=save.nome2||'';i.placeholder='Jogador 2';for(const t of['keydown','keyup'])i.addEventListener(t,e=>e.stopPropagation());
 i.onchange=()=>{save.nome2=i.value.trim();persist();mostraLobby(true);};
 barra.querySelector('.pr').onclick=()=>{if(dupla[o]==='kb')darPronto();};
 barra.querySelector('.m').onclick=()=>{contra=!contra;mostraLobby(true);};barra.querySelector('.x').onclick=()=>{semAuto=true;mostraLobby(false);};}
function aviso(t){const s=barra.querySelector('small');if(s){s.textContent=t;s.style.color='#ffc83d';}}
function darPronto(){pronto=!pronto;mostraLobby(true);}
addEventListener('keydown',e=>{if(dupla&&!split&&state==='menu'&&!e.repeat&&e.code.startsWith('Alt')&&dupla[1-lider]==='kb'){e.preventDefault();darPronto();}},true);
let optAntes=true;
setInterval(()=>{if(!dupla)return;barra.style.display=state==='menu'?'block':'none';const d=dupla[1-lider];if(d==='kb')return;
 const on=!!navigator.getGamepads()[+d.slice(1)]?.buttons[9]?.pressed;if(on&&!optAntes&&!split&&state==='menu')darPronto();optAntes=on;},80);
const jogarLobby=$('btn').onclick;$('btn').onclick=e=>{if(!dupla||state!=='menu')return jogarLobby();
 // clique de mouse/teclado é "confiável"; o do controle é simulado pelo jogo
 if((dupla[lider]==='kb')!==!!e?.isTrusted)return aviso('Só o líder começa a partida');
 if(!pronto)return aviso(`Falta o J${2-lider} apertar PRONTO`);audio=audio||new AudioContext();openSec(null);comecar();continuar();};
const abre=document.createElement('button');abre.textContent='🖥️ Iniciar divisão';abre.onclick=()=>{openSec(null);segura={};semAuto=false;joining=window.juntando=true;junta.style.display='block';tela();};$('sec-ajustes').append(abre);
const atalho=document.createElement('button');atalho.textContent='🖥️ TELA DIVIDIDA';atalho.onclick=abre.onclick;$('lado')?.append(atalho);
function comecar(){devs=dupla;window.split=devs;barra.style.display='none';window.juntos=false;antes[0]={ok:true,pause:true};antes[1]={ok:true,pause:true};kb.k={};kb.b={};document.body.classList.add('split');training=false;const m=save.sel||'rank';mode=m==='rank'?'br':m==='v2'?'2v2':'1v1';
 squadAntes=window.squad;if(mode==='br')window.squad=Math.max(3,window.squad);p2=mode==='2v2'&&!contra?ally:bot;window.j2=p2;mine=theirs=0;clearStats();pickMap(mapId);resetRound();state='pause';menu('Tela dividida','Começar');}
function continuar(){audio=audio||new AudioContext();
 if(state==='matchEnd'){mine=theirs=0;clearStats();resetRound();}else if(state!=='pause')resetRound();state='play';$('menu').style.display='none';}
function fim(){if(!split)return;window.squad=squadAntes;pronto=false;window.tiraJ2?.(p2);window.j2=null;setTimeout(()=>mostraLobby(true),0);window.split=null;document.body.classList.remove('split','jogando');for(const k in keys)keys[k]=false;firing=ads=false;bot.foe=null;renderer.setScissorTest(false);resize();}
const volta=$('back').onclick;$('back').onclick=e=>{fim();volta(e);};
// eventos do teclado e mouse
for(const t of ['keydown','keyup','mousedown','mouseup','mousemove'])addEventListener(t,e=>{
 if(!e.isTrusted)return;
 if((joining||split)&&e.key&&(e.code==='AltLeft'||e.code==='AltRight'))e.preventDefault();
 if(joining&&t==='keydown'){e.stopImmediatePropagation();if(e.code==='Escape')cancela();else if(e.code.startsWith('Alt')&&!e.repeat)entra('kb');return;}
 if(t==='keydown')kb.k[e.code]=true;if(t==='keyup')kb.k[e.code]=false;
 if(t==='mousedown')kb.b[e.button]=true;if(t==='mouseup')kb.b[e.button]=false;
 if(t==='mousemove'&&document.pointerLockElement){kb.dx+=e.movementX;kb.dy+=e.movementY;}
 if(split&&state==='play'){if(t==='mousedown'&&split.includes('kb')&&!document.pointerLockElement)renderer.domElement.requestPointerLock();e.stopImmediatePropagation();}},true);
function ler(d,dt){
 if(d==='kb2'){const k=kb.k,n=c=>k[c]?1:0;return{x:n('ArrowRight')-n('ArrowLeft'),y:n('ArrowUp')-n('ArrowDown'),lx:(n('KeyL')-n('KeyJ'))*2.6*dt,ly:(n('KeyK')-n('KeyI'))*1.6*dt,fire:!!k.Enter,ads:!!k.ShiftRight,jump:!!k.KeyP,reload:!!k.KeyO,swap:!!k.KeyU,ice:false,run:false,crouch:false,slide:false,dash:false,nade:false,kit:false,revive:false,pause:false,ok:false};}
 if(d==='kb'){const k=kb.k,r={x:(k.KeyD?1:0)-(k.KeyA?1:0),y:(k.KeyW?1:0)-(k.KeyS?1:0),lx:kb.dx*.0025,ly:kb.dy*.0025,fire:!!kb.b[0],ads:!!kb.b[2],jump:!!k.Space,reload:!!k.KeyT,swap:!!k.KeyQ,ice:!!k.KeyE,run:!!(k.ShiftLeft||k.ShiftRight),crouch:!!(k.ControlLeft||k.KeyZ),slide:!!k.KeyC,dash:false,nade:!!k.KeyG,kit:!!k.KeyR,revive:!!k.KeyF,pause:false,ok:false};kb.dx=kb.dy=0;return r;}
 const g=navigator.getGamepads()[+d.slice(1)];if(!g)return{x:0,y:0,lx:0,ly:0};
 const b=i=>!!g.buttons[i]&&g.buttons[i].value>.3,a=i=>Math.abs(g.axes[i]||0)<.18?0:g.axes[i];
 return{x:a(0),y:-a(1),lx:a(2)*3*dt,ly:a(3)*2*dt,fire:b(7),ads:b(6),jump:b(0),reload:b(2),swap:b(3),ice:b(4),run:b(5)||b(10),crouch:b(1),slide:b(13),dash:b(14),nade:b(15),kit:b(12),revive:b(2),pause:b(9),ok:b(0)||b(9)};}
function bordas(n,r){const a=antes[n]||{};antes[n]=r;return{...r,crouch:r.crouch&&!a.crouch,slide:r.slide&&!a.slide,dash:r.dash&&!a.dash,nade:r.nade&&!a.nade,kit:r.kit&&!a.kit,jump:r.jump&&!a.jump,reload:r.reload&&!a.reload,swap:r.swap&&!a.swap,ice:r.ice&&!a.ice,pause:r.pause&&!a.pause,ok:r.ok&&!a.ok};}
const prox=k=>ARMAS[(ARMAS.indexOf(k)+1)%4];
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 if(!dupla&&!split&&!joining&&!semAuto&&state==='menu'){const g=[...navigator.getGamepads()].find(g=>g&&g.buttons.some(b=>b.pressed));
  if(g){dupla=['kb','p'+g.index];lider=0;pronto=true;optAntes=true;mostraLobby(true);}}
 if(joining){const gs=[...navigator.getGamepads()].filter(Boolean),em=junta.querySelector('em');
  if(em)em.textContent=gs.length?'✔ Controles detectados: '+gs.length:window.padBloqueado?'Esta janela BLOQUEIA o controle. Baixe o arquivo e abra no Chrome, ou use o teclado.':'Nenhum controle detectado. Ligue um e aperte um botão nele.';
  for(const g of gs){const on=g.buttons.map(b=>b.pressed),era=segura[g.index]||on;segura[g.index]=on;const i=on.findIndex((v,k)=>v&&!era[k]);
   if(i===1)cancela();else if(i>=0&&i<12)entra('p'+g.index);}}
 if(!split)return;
 document.body.classList.toggle('jogando',state==='play');
 const a=bordas(0,ler(split[0],dt)),b=bordas(1,ler(split[1],dt));
 if(state!=='play'){i2={};if((a.ok||b.ok)&&state!=='menu')continuar();return;}
 if(a.pause||b.pause){state='pause';firing=ads=false;for(const k in keys)keys[k]=false;document.exitPointerLock();return menu('Pausado','Continuar');}
 Object.assign(keys,{KeyW:a.y>.3,KeyS:a.y<-.3,KeyA:a.x<-.3,KeyD:a.x>.3,ShiftLeft:a.run||a.slide,KeyF:a.revive});
 const s1=a.ads?.55:1;yaw-=a.lx*s1;pitch=Math.max(-1,Math.min(.8,pitch-a.ly*s1));
 if(player.hp>0&&!player.down){if(a.jump)tryDash();if(a.dash&&dashCool<=0){const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0),q=f||(r?0:1);
  dashDir.set(-Math.sin(yaw)*q+Math.cos(yaw)*r,0,-Math.cos(yaw)*q-Math.sin(yaw)*r).normalize();dash=.18;dashCool=1.2;}
  if(a.slide)trySlide();if(a.crouch&&!slide)player.crouch=!player.crouch;if(a.nade)throwNade();if(a.kit)useKit(player);}firing=a.fire;ads=a.ads;
 if(a.jump)jumpAsk=.12;if(a.reload)reload(player);if(a.swap)swap(loadout[WEAPONS[prox(player.weapon.cat)].cat]);if(a.ice)placeIce();
 i2={...b,jump:b.jump||i2.jump,crouch:b.crouch||i2.crouch,slide:b.slide||i2.slide,dash:b.dash||i2.dash,kit:b.kit||i2.kit,reload:b.reload||i2.reload,swap:b.swap||i2.swap,ice:b.ice||i2.ice};
 dv.querySelector('em').textContent=split.includes('kb')&&!document.pointerLockElement?'Teclado: clique na tela pra ativar o mouse':'';
 const vida=dv.querySelectorAll('b');[player,p2].forEach((p,n)=>vida[n].textContent=`J${n+1} · ❤ ${Math.ceil(Math.max(0,p.hp))} · ${p.weapon.name} ${p.weapon.cat==='soco'?'∞':p.ammo}`);}
requestAnimationFrame(frame);
// jogador 2 controla o adversário ou o aliado
function camera2(){look2.set(-Math.sin(yaw2)*Math.cos(pitch2),Math.sin(pitch2),-Math.cos(yaw2)*Math.cos(pitch2));
 const p=p2.pos.clone().add(V(Math.cos(yaw2)*.8,p2.crouch||p2.slide>0?1.4:2,-Math.sin(yaw2)*.8));ray.set(p,look2.clone().negate());
 const max=i2.ads?2.2:4,h=ray.intersectObjects(solids)[0],d=h?Math.min(max,h.distance-.3):max;
 cam2.fov=i2.ads?({pistola:52,escopeta:55,fuzil:42}[p2.weapon.cat]||60):70;
 cam2.position.copy(p).addScaledVector(look2,-d);cam2.position.y=Math.max(.3,cam2.position.y);cam2.lookAt(cam2.position.clone().add(look2));return d;}
const oBot=updateBot;updateBot=(m,dt)=>{if(!split||m!==p2)return oBot(m,dt);
 if(mode==='br'){if(m.ai.phase!=='ground')return;if(i2.revive)window.brPega(m);if(m.weapon.cat==='soco')m.ammo=1;}
 const i=i2,s=i.ads?.55:1;yaw2-=(i.lx||0)*s;pitch2=Math.max(-1,Math.min(.8,pitch2-(i.ly||0)*s));
 const x=i.x||0,y=i.y||0,len=Math.max(1,Math.hypot(x,y)),chao=m.pos.y<=(m.floor||0)+.05,livre=!m.down;
 const fx=-Math.sin(yaw2)*y+Math.cos(yaw2)*x,fz=-Math.cos(yaw2)*y-Math.sin(yaw2)*x,andando=Math.hypot(x,y)>.3;
 const corre=i.run&&!i.ads&&!m.crouch,v=SPEED*(m.down?.3:m.crouch?.55:corre?1.4:i.ads?.7:1)/len;
 let dash2=livre&&i.dash;
 if(livre&&i.jump){const t=performance.now();if(t-pulo<300)dash2=true;pulo=t;if(chao){m.vy=JUMP;m.crouch=false;}}
 if(dash2&&ice2<9&&dashT<=-1){dashT=.18;beep(250,.2,'sine');}
 slideCd-=dt;if(livre&&i.slide&&andando&&chao&&slideCd<=0){slideT=.7;slideCd=1.5;m.crouch=false;}
 if(livre&&i.crouch&&slideT<=0)m.crouch=!m.crouch;
 let mx=fx*v,mz=fz*v;const n=Math.hypot(fx,fz)||1;
 if(slideT>0){slideT-=dt;mx=fx/n*SPEED*2;mz=fz/n*SPEED*2;}
 dashT-=dt;m.dashT=dashT;m.slide=Math.max(0,slideT);
 if(dashT>0){mx=fx/n*22;mz=(andando?fz:-Math.cos(yaw2))/n*22;if(!andando)mx=-Math.sin(yaw2)*22;}
 for(let k=0;k<3;k++)move(m,mx*dt/3,mz*dt/3,k?0:dt);m.group.rotation.y=yaw2;
 if(livre&&i.kit)useKit(m);
 if(livre&&i.swap){m.mags[m.key]=m.ammo;const c=prox(m.weapon.cat),meu=save.p2?.weapon,k=mode!=='br'&&WEAPONS[meu]?.cat===c?meu:c;setWeapon(m,k);m.ammo=m.mags[k]??m.weapon.mag;m.cool=.35;}
 if(livre&&i.reload)reload(m);
 ice2-=dt;if(livre&&i.ice&&ice2<=0){placeIce(m);ice2=2;}
 Object.assign(i,{jump:false,crouch:false,slide:false,dash:false,kit:false,swap:false,reload:false,ice:false});
 const d=camera2();m.foe={pos:m.pos.clone().addScaledVector(look2,10).add(V(0,.3,0))};
 if(livre&&i.fire){if(!m.ammo)reload(m);else shoot(m,cam2.position.clone().addScaledVector(look2,d),look2.clone());}};
function numero(point,v,head,cam,topo){const p=point.clone().project(cam);if(p.z>1)return;const e=document.createElement('div');e.className=head?'dmg head':'dmg';e.textContent=Math.round(v);
 e.style.left=(p.x+1)/2*innerWidth+'px';e.style.top=topo+(1-p.y)/4*innerHeight+'px';document.body.append(e);setTimeout(()=>e.remove(),800);}
const oNum=damageNumber;damageNumber=(p,v,h)=>split?numero(p,v,h,camera,0):oNum(p,v,h);
const oHurt=hurt;hurt=(w,t,dmg,head,...r)=>{if(!split||w!==p2)return oHurt(w,t,dmg,head,...r);const antes2=t.hp,x=oHurt(w,t,dmg/BOT.damage,head,...r);
 if(t.hp<antes2)numero(t.pos.clone().add(V(0,1.6,0)),antes2-t.hp,head,cam2,innerHeight/2);return x;};
const oReset=resetRound;resetRound=()=>{oReset();if(split&&mode==='br'){p2.ai.jump=1e9;}yaw2=p2===ally?0:Math.PI;if(split){player.group.visible=true;window.vesteJ2?.(p2);}pitch2=0;ice2=dashT=slideT=slideCd=0;i2={};};
const oKc=window.killcam;window.killcam=(...a)=>{if(!split)oKc?.(...a);};
const oMenu=menu;menu=(t,l,c)=>oMenu(split&&mode==='1v1'?t.replace('Round do bot','Round do J2').replace('Round seu','Round do J1').replace('Derrota','J2 venceu!').replace('VITÓRIA!','J1 venceu!'):t,l,c);
const oLobby=lobbyFrame;lobbyFrame=()=>{oLobby();if(split&&mode==='1v1')$('score').textContent=`J1 ${mine} x ${theirs} J2`;};
const oDraw=draw;draw=()=>{if(!split||state==='menu')return oDraw();
 if(mode==='br'){window.brTick();const a=p2.ai;if(a.phase==='sled'&&player.group.visible){a.jump=0;yaw2=yaw;}if(a.phase==='air')a.drop={door:player.pos};}
 const w=innerWidth,h=innerHeight/2;camera2();renderer.setScissorTest(true);
 for(const [c,y] of [[camera,h],[cam2,0]]){c.aspect=w/h;c.updateProjectionMatrix();renderer.setViewport(0,y,w,h);renderer.setScissor(0,y,w,h);renderer.render(scene,c);}
 renderer.setScissorTest(false);renderer.setViewport(0,0,w,innerHeight);};
})();
