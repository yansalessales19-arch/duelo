(()=>{
const foe1=bot;
const myWeapon={},kills=[];
let ws,me=0,host=false,on=false,room,L=[],T=[],rem=false,last=[];
window.net2=()=>on;
let fila;
const send=m=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(m));else if(/create|join/.test(m.t))fila=m;};
const add=(tag,css)=>{const d=document.createElement(tag);d.style.cssText=css;document.body.append(d);return d;};
const open=add('button','position:fixed;top:140px;left:14px;z-index:9');open.textContent='SALA 2v2';
open.id='sala2v2';window.abrir2v2=()=>open.onclick();
const panel=add('div','display:none;position:fixed;inset:0;z-index:11;overflow:auto;background:#0b1020f5;color:#fff;text-align:center;padding:20px');
const show=h=>{panel.innerHTML=h;panel.style.display='block';};
const click=(id,f)=>$(id).onclick=()=>{audio=audio||new AudioContext();f();};
const isBot=s=>!room.names[s], owns=s=>s===me||(host&&isBot(s));
const name=s=>room.names[s]||'🤖 Bot '+(s+1);
function home(msg=''){show(`<h2>Sala 2v2</h2><p id="qm"></p><input id="qn" maxlength="14" placeholder="Seu nome"><br><br><button id="qc">CRIAR</button><br><br><input id="qk" maxlength="4" inputmode="numeric" placeholder="Código"> <button id="qj">ENTRAR</button><br><br><button id="qx">VOLTAR</button>`);
  $('qm').textContent=msg;click('qc',()=>send({t:'qcreate',name:$('qn').value}));click('qj',()=>send({t:'qjoin',code:$('qk').value,name:$('qn').value}));click('qx',()=>panel.style.display='none');}
function lobby(){show(`<h2>Sala ${room.code}</h2>`+['AZUL','VERMELHO'].map((n,t)=>`<h3 style="color:${t?'#ff6b6b':'#5aa9ff'}">TIME ${n}</h3>`+[t*2,t*2+1].map(s=>`<button id="q${s}" style="margin:4px;min-width:200px"></button>`).join('<br>')).join('')+
  `<p>Toque numa vaga de bot pra trocar de lugar</p>${host?`<select id="qmap">${Object.entries(MAPS).map(([k,m])=>`<option value="${k}">${m.name}</option>`).join('')}</select> <button id="qgo">INICIAR</button>`:'Esperando o dono'}<br><br><button id="qout">SAIR</button>`);
  for(let s=0;s<4;s++){const b=$('q'+s);b.textContent=isBot(s)?name(s)+' (vaga livre)':name(s)+(s===me?' (você)':'');b.disabled=!isBot(s);b.onclick=()=>send({t:'qslot',s});}
  if(host)click('qgo',()=>send({t:'qstart',map:$('qmap').value}));
  click('qout',()=>{send({t:'qleave'});stop();home();});}
function stop(){if(!on)return;on=false;document.exitPointerLock&&document.exitPointerLock();$('back').onclick();}
function map(){const foes=[foe1,bot2];let i=0;L=[0,1,2,3].map(s=>s===me?player:(s<2)===(me<2)?ally:foes[i++]);}
open.onclick=()=>{if(ws&&ws.readyState===1)return room?lobby():home();
  const semServidor=location.protocol==='file:';
  home(semServidor?'Neste arquivo a sala não conecta. Abra pelo link do Render.':'Conectando ao servidor...');
  if(semServidor||(ws&&ws.readyState===0))return;
  ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host);
  ws.onopen=()=>{if(fila){ws.send(JSON.stringify(fila));fila=null;}else if($('qm'))$('qm').textContent='';};ws.onclose=()=>{stop();room=null;home('Conexão perdida');};ws.onmessage=e=>handle(JSON.parse(e.data));};
function handle(m){
  if(m.t==='qerr')return home(m.msg);
  if(m.t==='qlobby'){room=m;me=m.me;host=m.host;if(!on)lobby();return;}
  if(m.t==='qstart'){on=true;mode='2v2';training=false;panel.style.display='none';map();T=[];mine=theirs=0;clearStats();apply();pickMap(m.map);state='pause';menu('Partida 2v2','Entrar na partida');if(matchMedia('(pointer:coarse)').matches)$('btn').onclick();return;}
  if(!on)return;const a=L[m.who];
  if(m.t==='qround'){mine=m.score[me<2?0:1];theirs=m.score[me<2?1:0];T=[];resetRound();}
  if(m.t==='qs'){T[m.who]=m;if(a.key!==m.key&&WEAPONS[m.key])setWeapon(a,m.key);a.crouch=m.crouch;a.reload=m.reload;}
  if(m.t==='qfire'){a.cool=a.reload=a.healing=0;a.ammo=99;oShoot(a,V(...m.o),V(...m.d));}
  if(m.t==='qice'){a.pos.set(...m.p);a.floor=m.p[1];a.group.rotation.y=m.yaw;oIce(a);}
  if(m.t==='qnade'){const n=mesh(scene,ball(.13),mat(0x3f5a2a));n.position.set(...m.p);n.position.remote=true;nades.push({m:n,vel:V(...m.v),type:m.type,t:1.8});}
  if(m.t==='qhp'){const vivos=L.filter(x=>x.hp>0).length;m.a.forEach(([hp,down,rev],s)=>{const x=L[s],was=x.down,hpAntes=x.hp,h0=m.hit&&m.hit.v===s?m.hit:null;
      if(down&&!was&&h0){x.downBy=L[h0.who];x.downWith=myWeapon[h0.who]||L[h0.who].weapon.name;}
      if(hpAntes>0&&hp<=0){const killer=h0?L[h0.who]:x.downBy;
        if(killer===player&&x!==player)kills.push([x,h0?myWeapon[h0.who]||player.weapon.name:x.downWith,room.names[s]||'Bot '+(s+1)]);}Object.assign(x,{hp,down,rev,need:1});if(down){x.crouch=true;x.healing=0;}else if(was)x.crouch=false;
      x.group.visible=hp>0;if(x===player&&(hp<=0||(down&&!was)))stopPlayer();last[s]=hp;});
    for(const [x,arma,nome] of kills.splice(0))if(vivos<=3&&x.team!==player.team&&player.hp>0)window.killcam?.(nome,arma);
    const h=m.hit;if(h){L[h.v].flash=.1;beep(900,.08);if(L[h.who]===player&&h.v!==h.who)damageNumber(L[h.v].pos.clone().add(V(0,1.6,0)),h.dmg,h.head);
      if(L[h.v]===player){$('hurt').style.opacity=1;setTimeout(()=>$('hurt').style.opacity=0,120);}}}
  if(m.t==='qend'){state='matchEnd';firing=false;document.exitPointerLock&&document.exitPointerLock();
    show(`<h1>${m.winner===(me<2?0:1)?'VITÓRIA':'DERROTA'}</h1><p>Azul ${m.score[0]} x ${m.score[1]} Vermelho</p><button id="qb">VOLTAR À SALA</button>`);click('qb',()=>{stop();lobby();});}
}
const oShoot=shoot,oHurt=hurt,oBot=updateBot,oReset=resetRound,oIce=placeIce,oNade=throwNade,oBoom=explode,oDown=updateDown,oLobby=lobbyFrame,oBotNade=botNade;
const slot=a=>L.indexOf(a);
shoot=(a,o,d)=>{const n=a.ammo;oShoot(a,o,d);if(on&&owns(slot(a))&&a.ammo<n)send({t:'qfire',who:slot(a),o:o.toArray(),d:d.toArray()});};
hurt=(who,t,dmg,head,lethal,pt,nade)=>{if(!on)return oHurt(who,t,dmg,head,lethal,pt,nade);
  if(nade?rem:!owns(slot(who)))return;
  myWeapon[slot(who)]=nade?'Granada':who.weapon.name;
  send({t:'qhit',who:slot(who),v:slot(t),dmg:lethal?100:dmg*(who===player?1:BOT.damage),head});};
explode=(p,type)=>{rem=!!p.remote;oBoom(p,type);rem=false;};
throwNade=()=>{const n=nades.length;oNade();if(on&&nades.length>n){const x=nades[n];send({t:'qnade',p:x.m.position.toArray(),v:x.vel.toArray(),type:x.type});}};
botNade=(a,spot)=>{const ok=oBotNade(a,spot);if(on&&ok){const x=nades[nades.length-1];send({t:'qnade',who:slot(a),p:x.m.position.toArray(),v:x.vel.toArray(),type:x.type});}return ok;};
placeIce=(a=player)=>{const n=walls.length;oIce(a);if(on&&walls.length>n&&owns(slot(a)))send({t:'qice',who:slot(a),yaw:a===player?yaw:a.group.rotation.y,p:a.pos.toArray()});};
updateDown=dt=>{if(!on)oDown(dt);};
updateBot=(a,dt)=>{if(!on||(host&&isBot(slot(a))))return oBot(a,dt);const t=T[slot(a)];if(!t)return;const k=1-Math.exp(-18*dt),g=a.group.rotation;
  a.pos.lerp(V(...t.p),k);a.floor=t.floor;g.y+=Math.atan2(Math.sin(t.yaw-g.y),Math.cos(t.yaw-g.y))*k;};
resetRound=()=>{oReset();if(!on)return;L.forEach((a,s)=>{a.pos.set(s%2?3:-3,0,s<2?16:-16);a.last.copy(a.pos);a.group.rotation.y=s<2?0:Math.PI;last[s]=100;});yaw=player.group.rotation.y;};
lobbyFrame=()=>{oLobby();open.style.display=state==='menu'?'block':'none';if(on)$('score').textContent=`Seu time ${mine} x ${theirs} Inimigos`;};
setInterval(()=>{if(!on||state==='matchEnd')return;L.forEach((a,s)=>{if(!owns(s))return;
  if(a.hp>last[s]&&!a.down)send({t:'qheal',who:s,hp:a.hp});last[s]=a.hp;
  send({t:'qs',who:s,p:a.pos.toArray(),floor:a.floor,yaw:a===player?yaw:a.group.rotation.y,key:a.key,crouch:a.crouch,reload:a.reload,f:a===player&&!!keys.KeyF});});},50);
$('back').addEventListener('click',()=>{if(on){on=false;room=null;send({t:'qleave'});}});
})();
