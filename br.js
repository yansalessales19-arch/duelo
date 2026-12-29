// BATTLE ROYALE NATALINO: 30 bots, trenó, paraquedas, 4 cidades, casas, 5 carros, loot, caixas, zona
(()=>{
const SIZE=110,BOTS=30,SEE=38;
const CITIES=[{n:'Centro',x:-55,z:-55,h:[9,13,8,11],c:[0x6d7685,0x8b95a5]},{n:'Residencial',x:55,z:-55,h:[3,3,3,3],c:[0xa8322d,0x2f6b45]},{n:'Industrial',x:-55,z:55,h:[5,5,5,5],c:[0x7a6a55,0x555a60]},{n:'Comercial',x:55,z:55,h:[4,4,4,4],c:[0x35507a,0xb0782c]}];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.random()*l.length|0],clamp=THREE.MathUtils.clamp,flat=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const extras=[];for(let i=2;i<BOTS;i++){const a=fighter(0x222222);a.hp=0;a.group.visible=false;a.group.traverse(o=>o.castShadow=false);a.blob=new THREE.Mesh(bot.blob.geometry,BLOB);a.blob.visible=false;scene.add(a.blob);cast.push(a);extras.push(a);}
const foes=[bot,bot2,...extras];brList=[player,...foes];
const world=new THREE.Group(),solidM=[],solidB=[],mats={},spots=[],doors=[],cars=[],chutes=new Map();world.visible=false;scene.add(world);
const M=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c}));
function cube(p,w,h,d,x,y,z,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);p.add(m);return m;}
function cone(r,h,x,y,z,c,n=7){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,n),M(c));m.position.set(x,y,z);world.add(m);return m;}
function solid(w,h,d,x,z,c){const m=cube(world,w,h,d,x,h/2,z,c);m.updateMatrixWorld(true);solidM.push(m);solidB.push(new THREE.Box3().setFromObject(m));}
function house(x,z,h,c){
 solid(10,h,.4,x,z-4.5,c);solid(.4,h,9,x-5,z,c);solid(.4,h,9,x+5,z,c);for(const s of[-1,1])solid(3.7,h,.4,x+s*3.15,z+4.5,c);
 solid(5,2.6,.3,x-2.5,z-.5,0xd8cbb0); // parede que separa quarto e sala
 const roof=cube(world,10.8,.4,9.8,x,h+.2,z,0xf4f8ff);roof.updateMatrixWorld(true);solidM.push(roof);
 cube(world,1.8,.5,2.8,x-3.6,.25,z-2.8,0xc0392b);cube(world,1.2,2,.6,x+4.3,1,z-3.8,0x6b4a2a); // cama e armário
 cube(world,1.6,.8,1,x+3,.4,z+1.5,0x8a5a34);cube(world,.8,.9,2,x-4.4,.45,z+2,0xdfe4ea); // mesa e cozinha
 for(let y=2;y<h-1;y+=3)for(const wx of[-3,0,3])cube(world,1.2,1,.1,x+wx,y+1,z+4.75,0xffe08a);
 const hinge=new THREE.Group();hinge.position.set(x-1.3,0,z+4.5);cube(hinge,2.6,2.4,.15,1.3,1.2,0,0x5a3a20);world.add(hinge);
 doors.push(hinge);spots.push({x,z,door:V(x,0,z+6.5)});}
cube(world,SIZE*2,.1,SIZE*2,0,-.06,0,0xe8f0f8);
for(const s of[-1,1]){solid(SIZE*2,6,1,0,s*SIZE,0x9fc4dd);solid(1,6,SIZE*2,s*SIZE,0,0x9fc4dd);}
for(const p of[-55,55]){cube(world,160,.04,5,0,.02,p,0x555a60);cube(world,5,.04,160,p,.03,0,0x555a60);cube(world,7,.2,13,p,.05,0,0x8a5a34);}
cube(world,SIZE*2,.04,9,0,.04,0,0x4aa3d8); // rio, com pontes nas estradas
for(const c of CITIES){[[-14,-13],[14,-13],[-14,13],[14,13]].forEach(([dx,dz],i)=>house(c.x+dx,c.z+dz,c.h[i],c.c[i%2]));
 solid(1,2,1,c.x,c.z,0x6b4a2a);for(let i=0;i<3;i++)cone(3-i*.7,2.4,c.x,2.6+i*1.4,c.z,0x1f6b3a,8);cube(world,.8,.8,.8,c.x,7.4,c.z,0xffd23f);
 for(const s of[-7,7]){cube(world,.2,3,.2,c.x+s,1.5,c.z+s,0x333333);cube(world,.5,.5,.5,c.x+s,3.2,c.z+s,0xffe08a);cube(world,.9,.7,.9,c.x+s,.35,c.z-s,0xd92b33);}
 if(c.n==='Industrial')for(const s of[-4,4])solid(2,14,2,c.x+s,c.z-22,0x8a4a3a);
 if(c.n==='Comercial')for(const s of[-14,14])cube(world,7,1.2,.3,c.x+s,3.6,c.z+17.8,0xd92b33);}
for(const[x,z]of[[0,-35],[0,35],[-85,15],[85,-15]])house(x,z,3,0x8a5a34);
for(const[x,z]of[[-95,-20],[95,25],[-20,-95],[25,95]])cone(14,22,x,11,z,0x9aa8b8,9);
for(let i=0;i<60;i++){const x=rnd(-100,100),z=rnd(-100,100);if(Math.abs(z)<8||spots.some(s=>Math.hypot(x-s.x,z-s.z)<13))continue;solid(.7,2,.7,x,z,0x6b4a2a);cone(2,4,x,3.6,z,0x2a7a48);}
for(const[x,z]of[[-45,-50],[65,-45],[-45,58],[45,50],[8,20]]){const g=new THREE.Group();cube(g,1.8,.7,3,0,.6,0,0xc8202a);cube(g,1.6,.6,1.4,0,1.2,.3,0xbfe3ff);for(const s of[-.9,.9])for(const k of[-1,1])cube(g,.3,.6,.6,s,.3,k,0x15151a);world.add(g);cars.push({g,home:V(x,0,z),fuel:100,speed:0,by:null});}
// transporte aéreo: para virar avião, troque só este objeto
const sled=new THREE.Group();cube(sled,2.4,.8,3.6,0,0,0,0xb3121f);cube(sled,2.8,.2,4.2,0,-.6,0,0xffc53d);
for(const z of[-4,-6.5])for(const x of[-.8,.8]){cube(sled,.6,.7,1.4,x,0,z,0x7a4a24);cube(sled,.4,.5,.5,x,.6,z-.8,0x7a4a24);}
for(let i=0;i<10;i++)cube(sled,.25,.25,.25,i%2?1.3:-1.3,.5,-1.8+(i>>1)*.9,[0x39ff6a,0xffe03d,0x3da5ff][i%3]);
world.add(sled);const plane={mesh:sled,time:11,at:t=>V(-100+18*t,50,-80+14.5*t)};sled.rotation.y=Math.atan2(-18,-14.5);
const canopy=new THREE.SphereGeometry(1.8,12,6,0,Math.PI*2,0,1.3);
const chute=a=>{let c=chutes.get(a);if(!c){c=new THREE.Mesh(canopy,M(a===player?0xd92b33:0x2e9e4f));world.add(c);chutes.set(a,c);}return c;};
const zone=new THREE.Mesh(new THREE.CylinderGeometry(1,1,60,64,1,true),new THREE.MeshBasicMaterial({color:0x8a3dff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));world.add(zone);
const el=(tag,css)=>{const e=document.createElement(tag);e.style.cssText='position:fixed;z-index:6;display:none;'+css;document.body.append(e);return e;};
const hud=el('div','left:0;right:0;top:56px;text-align:center;font-weight:700;pointer-events:none;text-shadow:0 2px 4px #000');
const use=el('button','left:50%;top:62%;transform:translateX(-50%);z-index:12;padding:12px 22px;font-size:17px');
const map=el('canvas','left:8px;top:90px;width:120px;height:120px;border:2px solid #fff8;border-radius:8px;background:#dfe8f0cc;pointer-events:none');map.width=map.height=120;
const NEW={mp5:['MP5','fuzil',9,18,30,1.6,.07,.035,1,.008,[.3,.2,.18,'curva','',0x222428,'Rara']],sniper:['Rifle de precisão','fuzil',70,140,5,2.8,1.4,0,1,.09,[.5,.9,.32,'caixa','alca',0x2f4a2f,'Épica']]};
let saved=null,items=[],T,landT,zr,stage,driving=null,ammo,vest,helm,last=0,lastF=false,warned;
function item(type,x,z,door,loot){const g=new THREE.Group();const c=loot?0x6b4a2a:pick([0xd92b33,0x2e9e4f,0x2a6fdb]);cube(g,.8,.6,.8,0,.3,0,c);cube(g,.85,.62,.15,0,.3,0,0xffd23f);g.position.set(x,0,z);world.add(g);items.push({g,type,door,loot});}
const gunType=()=>pick(['pistola','escopeta','fuzil','ak74','g36','mp5','sniper']);
function enter(){
 if(!saved){saved={solids:solids.slice(),boxes:boxes.slice(),load:{...loadout},fog:[scene.fog.near,scene.fog.far],far:camera.far,hidden:[]};
  const keep=new Set([world,sky,clouds,...cast.flatMap(a=>[a.group,a.blob])]);
  for(const o of scene.children)if(!o.isLight&&!o.isCamera&&!keep.has(o)&&o.visible){o.visible=false;saved.hidden.push(o);}
  sky.scale.multiplyScalar(3);clouds.scale.multiplyScalar(3);}
 for(const k in NEW)add(k,...NEW[k]);
 solids.splice(0,solids.length,...solidM);boxes.splice(0,boxes.length,...solidB);
 world.visible=true;camera.far=800;camera.updateProjectionMatrix();scene.fog.near=70;scene.fog.far=320;
 for(const k in loadout)delete loadout[k];loadout.soco='soco';setWeapon(player,'soco');player.ammo=1;player.mags={};gren=[0,0,0];player.kits=0;ammo=vest=helm=0;
 items.forEach(i=>world.remove(i.g));items=[];
 for(const s of spots){item(gunType(),s.x-2,s.z-2.5,s.door);item(pick(['kit','ammo','vest','helm']),s.x+2,s.z-2,s.door);item(pick(['nade','med','ammo',gunType()]),s.x+2,s.z+3,s.door);}
 cars.forEach(c=>{c.g.position.copy(c.home);c.fuel=100;c.speed=0;c.by=null;});
 foes.forEach((a,i)=>{const s=spots[(i*7+3)%spots.length];a.team=i+1;Object.assign(a,{hp:100,cool:0,reload:0,vy:0,floor:0,down:false,crouch:false,kits:0,healing:0,dashT:0,mags:{},vest:0,helm:0,car:null,
   ai:{phase:'sled',jump:rnd(1,plane.time-.5),drop:s,goal:V(),seen:0,blind:0,memory:0,last:V(),think:rnd(0,.3),foe:null,side:0,sideT:0}});
  setColor(a,i%2?'#2e9e4f':'#d92b33');setWeapon(a,'soco');a.group.visible=false;a.pos.copy(plane.at(0));a.last.copy(a.pos);});
 ally.hp=0;ally.group.visible=false;driving=null;stage='sled';T=landT=0;zr=160;warned=-1;jumpAsk=0;keys.Space=keys.KeyF=false;
 player.pos.copy(plane.at(0));plane.mesh.visible=true;hud.style.display=map.style.display='block';
}
function leave(){
 if(!saved)return;
 solids.splice(0,solids.length,...saved.solids);boxes.splice(0,boxes.length,...saved.boxes);saved.hidden.forEach(o=>o.visible=true);
 [scene.fog.near,scene.fog.far]=saved.fog;camera.far=saved.far;camera.updateProjectionMatrix();sky.scale.divideScalar(3);clouds.scale.divideScalar(3);
 for(const k in loadout)delete loadout[k];Object.assign(loadout,saved.load);setWeapon(player,choice.weapon);for(const k in NEW)delete WEAPONS[k];
 extras.forEach(a=>{a.hp=0;a.group.visible=a.blob.visible=false;});bot.team=bot2.team=1;world.visible=false;
 hud.style.display=use.style.display=map.style.display='none';saved=null;
}
const alive=()=>brList.filter(a=>a.hp>0);
function finish(won){
 const place=alive().length+(won?0:1),s=Math.round(T);state='matchEnd';firing=ads=false;use.style.display=hud.style.display=map.style.display='none';
 save.coins+=won?200:20;gainXP(won?400:50);persist();
 menu(won?'VICTORY ROYALE!':'Eliminado','Jogar novamente',won?'win':'lose');
 $('final').textContent=`${won?'Vencedor: VOCÊ. ':''}Posição #${place} de ${brList.length} · ${stats.kills} eliminações · sobreviveu ${s/60|0}:${String(s%60).padStart(2,'0')}`;
 if(won){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f*2,.35,'triangle'),i*160));
  $('confetti').innerHTML=Array.from({length:60},(_,i)=>`<i style="left:${Math.random()*100}%;background:hsl(${i*47},90%,60%);animation-delay:${Math.random()*3}s"></i>`).join('');}
 document.exitPointerLock();
}
function out(a){
 a.hp=0;a.group.visible=false;if(a.car){a.car.by=null;a.car=null;}chute(a).visible=false;
 if(state!=='play')return;
 item('caixa',a.pos.x,a.pos.z,null,{gun:a.weapon.cat==='soco'?null:a.key,kits:a.kits||0,vest:a===player?vest:a.vest,helm:a===player?helm:a.helm});
 if(a===player)finish(false);else if(alive().length===1&&player.hp>0)finish(true);
}
function take(a,i){
 const me=a===player,t=i.type,say=s=>{if(me)notice(s);};
 if(t==='caixa'){const l=i.loot;if(l.gun&&WEAPONS[l.gun])equip(a,l.gun);a.kits+=l.kits;if(me){vest|=l.vest;helm|=l.helm;ammo+=2;}else{a.vest|=l.vest;a.helm|=l.helm;}say('Caixa aberta');}
 else if(t==='kit'){a.kits++;say('Kit médico');}
 else if(t==='med'){a.hp=Math.min(100,a.hp+25);say('Medicamento: +25 de vida');}
 else if(t==='ammo'){if(me)ammo+=3;say('Munição: +3 pentes');}
 else if(t==='vest'){if(me)vest=1;else a.vest=1;say('Colete');}
 else if(t==='helm'){if(me)helm=1;else a.helm=1;say('Capacete');}
 else if(t==='nade'){if(me){const n=Math.random()*3|0;gren[n]++;gType=n;}say('Granada');}
 else{equip(a,t);say(WEAPONS[t].name);}
 i.g.visible=false;i.used=true;if(me)beep(1200,.15,'triangle');
}
function equip(a,k){
 if(a!==player){setWeapon(a,k);return;}
 const w=WEAPONS[k];ammo+=2;if(player.key===loadout[w.cat])swap('soco');loadout[w.cat]=k;delete player.mags[k];swap(k);
}
function brain(b,dt){
 const ai=b.ai;
 if(ai.phase!=='ground')return; // queda é controlada em tick()
 if(ai.blind>0){ai.blind-=dt;move(b,0,0,dt);return;}
 if((ai.think-=dt)<=0){ai.think=.3;const near=alive().filter(f=>f!==b&&!(f.ai&&f.ai.phase==='sled')&&!(f===player&&stage!=='ground')&&flat(b.pos,f.pos)<SEE).sort((p,q)=>flat(b.pos,p.pos)-flat(b.pos,q.pos));
  ai.foe=T>14?near.slice(0,2).find(f=>clear(eye(b),eye(f)))||null:null;
  const armed=b.weapon.cat!=='soco',outside=Math.hypot(b.pos.x,b.pos.z)>zr-5;
  let best=null,d=45;for(const i of items){if(i.used||(armed&&!(i.type==='caixa'||(i.type==='kit'&&!b.kits)||(i.type==='vest'&&!b.vest))))continue;const r=flat(b.pos,i.g.position);if(r<d){d=r;best=i;}}
  if(outside)ai.goal.set(rnd(-.3,.3)*zr,0,rnd(-.3,.3)*zr);
  else if(best){const p=best.g.position,inside=best.door&&Math.abs(b.pos.x-best.door.x)<5&&Math.abs(b.pos.z-(best.door.z-6.5))<4.5;ai.goal.copy(best.door&&!inside&&flat(b.pos,best.door)>1.5?best.door:p);}
  else if(flat(b.pos,ai.goal)<3)ai.goal.set(clamp(b.pos.x+rnd(-30,30),-zr*.7,zr*.7),0,clamp(b.pos.z+rnd(-30,30),-zr*.7,zr*.7));
  if(outside&&!b.car&&Math.hypot(b.pos.x,b.pos.z)>zr+10){const c=cars.find(c=>!c.by&&c.fuel>0&&flat(c.g.position,b.pos)<18);if(c){c.by=b;b.car=c;}}
  if(b.car&&!outside){b.car.by=null;b.car=null;}
  if(!ai.foe&&b.hp<60&&b.kits){b.kits--;b.hp=Math.min(100,b.hp+50);}}
 for(const i of items)if(!i.used&&flat(b.pos,i.g.position)<1.3&&(i.type!=='med'||b.hp<100)){if(!['pistola','escopeta','fuzil','ak74','g36','mp5','sniper'].includes(i.type)||b.weapon.cat==='soco')take(b,i);}
 const foe=ai.foe&&ai.foe.hp>0?ai.foe:null,armed=b.weapon.cat!=='soco';
 const to=(foe?foe.pos:ai.goal).clone().sub(b.pos).setY(0),d=to.length();to.normalize();
 b.group.rotation.y=Math.atan2(-to.x,-to.z);let speed=BOT.speed;
 if(foe){ai.seen+=dt;
  if(ai.seen>BOT.reaction[1]&&b.cool<=0){
   if(flat(b.pos,player.pos)>55&&foe!==player){b.cool=1;if(armed&&Math.random()<.3&&(foe.hp-=15)<=0)out(foe);}
   else{const from=eye(b),dir=foe.pos.clone().add(V(0,1.1,0)).sub(from).normalize().add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(BOT.spread*1.4)).normalize();if(b.ammo<=0)b.ammo=b.weapon.mag;shoot(b,from,dir);b.cool=Math.max(b.cool,.5);}}
  if(b.hp<40)to.negate(); // recua para se proteger
  else if(armed&&d<12)to.set(to.z,0,-to.x);
 }else ai.seen=0;
 if(b.car)speed=11;
 if((ai.sideT-=dt)>0)to.set(to.z*ai.side,0,-to.x*ai.side);
 if(!move(b,to.x*speed*dt,to.z*speed*dt,dt)&&ai.sideT<=0){ai.sideT=.8;ai.side=pick([-1,1]);}
 if(b.car){b.car.g.position.copy(b.pos);b.car.g.rotation.y=b.group.rotation.y;b.car.fuel-=dt*2;if(b.car.fuel<=0){b.car.by=null;b.car=null;}}
}
function fall(a,y,dt,dx,dz,speed){ // queda de um participante; devolve true ao tocar o chão
 const open=y<30,ny=y-(open?8:18)*dt,c=chute(a);
 move(a,dx*speed*dt,dz*speed*dt,0);a.pos.y=Math.max(0,ny);a.vy=0;a.cool=.5;c.visible=open&&ny>0;c.position.set(a.pos.x,a.pos.y+2.4,a.pos.z);
 return ny<=0;
}
const nearCar=()=>cars.find(c=>!c.by&&flat(c.g.position,player.pos)<3);
const nearBox=()=>items.find(i=>!i.used&&i.loot&&flat(i.g.position,player.pos)<2);
function act(){
 if(state!=='play'||stage!=='ground')return;
 if(driving){driving.by=null;driving=null;player.group.visible=true;return;}
 const box=nearBox();if(box){take(player,box);return;}
 const c=nearCar();if(c){c.by=player;c.speed=0;driving=c;}
}
use.onpointerdown=e=>{e.preventDefault();e.stopPropagation();act();};
function draw2d(){
 const g=map.getContext('2d'),p=v=>60+v*60/SIZE;g.clearRect(0,0,120,120);g.font='8px sans-serif';g.textAlign='center';
 g.fillStyle='#4aa3d8';g.fillRect(0,57,120,5);g.fillStyle='#333';for(const c of CITIES)g.fillText(c.n,p(c.x),p(c.z));
 g.strokeStyle='#8a3dff';g.lineWidth=2;g.beginPath();g.arc(60,60,zr*60/SIZE,0,7);g.stroke();
 g.fillStyle='#c8202a';for(const c of cars)g.fillRect(p(c.g.position.x)-2,p(c.g.position.z)-2,4,4);
 g.fillStyle='#000';g.beginPath();g.arc(p(player.pos.x),p(player.pos.z),3,0,7);g.fill();
}
const ZONES=[[45,100],[95,65],[145,40],[195,20],[245,6]]; // [segundo em que começa a fechar, raio final]
function tick(){
 const now=performance.now(),dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
 const jump=keys.Space||jumpAsk>0,f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);
 const at=plane.at(Math.min(T,plane.time));plane.mesh.position.copy(at);plane.mesh.visible=T<plane.time+3;if(T>plane.time)plane.mesh.position.x+=(T-plane.time)*40;
 let text='';
 if(stage==='sled'){player.pos.copy(at);player.vy=0;player.cool=1;player.group.visible=false;text='No trenó do Noel! Aperte PULAR para saltar';
  if((jump&&T>1)||T>=plane.time){stage='air';landT=player.pos.y=49;jumpAsk=0;player.group.visible=true;}}
 else if(stage==='air'){text='Saltando';if(fall(player,landT,dt,-Math.sin(yaw)*f+Math.cos(yaw)*s,-Math.cos(yaw)*f-Math.sin(yaw)*s,13)){stage='ground';chute(player).visible=false;}landT=player.pos.y;}
 for(const b of foes){if(b.hp<=0)continue;const ai=b.ai;
  if(ai.phase==='sled'){b.pos.copy(at);b.last.copy(at);b.cool=1;if(T>=ai.jump){ai.phase='air';ai.y=49;b.pos.x+=rnd(-4,4);b.pos.z+=rnd(-4,4);}}
  else if(ai.phase==='air'){const dir=V(ai.drop.door.x-b.pos.x,0,ai.drop.door.z-b.pos.z),n=dir.length();dir.normalize();b.group.rotation.y=Math.atan2(-dir.x,-dir.z);
   if(fall(b,ai.y,dt,dir.x,dir.z,Math.min(14,n*2))){ai.phase='ground';ai.goal.copy(b.pos);chute(b).visible=false;}ai.y=b.pos.y;}
  b.group.visible=ai.phase!=='sled'&&flat(b.pos,player.pos)<120;}
 const step=ZONES.findIndex((z,i)=>T<z[0]+20),next=ZONES[step];
 if(next){const from=step?ZONES[step-1][1]:160;zr=from+(next[1]-from)*clamp((T-next[0])/20,0,1);
  if(T>next[0]-10&&warned<step){warned=step;notice('A zona vai diminuir em 10 segundos!');beep(500,.4);}}
 else zr=6;
 zone.scale.set(zr,1,zr);zone.visible=stage==='ground';
 if(T>30)for(const a of alive())if(!(a.ai&&a.ai.phase!=='ground')&&!(a===player&&stage!=='ground')&&Math.hypot(a.pos.x,a.pos.z)>zr&&(a.hp-=3*dt)<=0){out(a);if(state!=='play')return;}
 if(stage==='ground'){
  if(driving){const c=driving,max=c.fuel>0?16:0;c.speed=f?clamp(c.speed+f*(f*c.speed<0?24:9)*dt,-6,max):c.speed*Math.exp(-1.5*dt);
   if(jump)c.speed*=Math.exp(-6*dt);
   if(!move(player,-Math.sin(yaw)*c.speed*dt,-Math.cos(yaw)*c.speed*dt,0))c.speed=0;
   c.fuel=Math.max(0,c.fuel-Math.abs(c.speed)*dt*.3);c.g.position.copy(player.pos);c.g.rotation.y=yaw;player.group.visible=false;player.cool=.2;text=`Combustível ${Math.ceil(c.fuel)}% · PULAR freia`;}
  else for(const i of items)if(!i.used&&!i.loot&&player.pos.y<1.5&&flat(i.g.position,player.pos)<1.2&&(i.type!=='med'||player.hp<100))take(player,i);
  const city=CITIES.find(c=>flat(c,player.pos)<26);
  text=text||`${city?city.n+' · ':''}${Math.hypot(player.pos.x,player.pos.z)>zr?'VOCÊ ESTÁ FORA DA ZONA!':next&&T<next[0]?'Zona fecha em '+Math.ceil(next[0]-T)+'s':'Zona fechando'}`;
  text+=` · Pentes ${ammo}${vest?' · Colete':''}${helm?' · Capacete':''}`;
 }
 const label_=stage!=='ground'?'':driving?'Sair do carro (F)':nearBox()?'Abrir caixa (F)':nearCar()?'Entrar no carro (F)':'';
 use.style.display=label_?'block':'none';use.textContent=label_;
 if(keys.KeyF&&!lastF)act();lastF=keys.KeyF;
 for(const d of doors){const open=alive().some(a=>Math.abs(a.pos.x-d.position.x-1.3)<2.5&&Math.abs(a.pos.z-d.position.z)<2.5&&a.pos.y<2);d.rotation.y+=((open?1.7:0)-d.rotation.y)*.15;}
 hud.textContent=text;$('score').textContent=`Vivos: ${alive().length} · Abates: ${stats.kills}`;
 draw2d();updateCamera();
}
const oReset=resetRound,oBot=updateBot,oOut=eliminate,oDraw=draw,oReload=reload,oHurt=hurt;
resetRound=()=>{if(mode!=='br'){leave();oReset();return;}oReset();[...walls].forEach(breakIce);enter();};
updateBot=(b,dt)=>mode==='br'?brain(b,dt):oBot(b,dt);
eliminate=a=>mode==='br'?out(a):oOut(a);
reload=a=>{if(mode!=='br'||a!==player)return oReload(a);if(a.reload>0||a.ammo>=a.weapon.mag)return;if(ammo<1){if(a.cool<=0){notice('Sem munição');a.cool=.5;}return;}ammo--;oReload(a);};
hurt=(w,t,dmg,head,lethal,point,nade)=>{if(mode==='br'&&(head?(t===player?helm:t.helm):(t===player?vest:t.vest))){dmg*=.65;lethal=false;}oHurt(w,t,dmg,head,lethal,point,nade);};
draw=()=>{if(mode==='br'){if(state==='play')tick();else use.style.display='none';}oDraw();};
const back=$('back').onclick;$('back').onclick=e=>{if(mode==='br')mode='1v1';back(e);};
const btn=document.createElement('button');btn.dataset.mode='br';btn.textContent='🎄 Battle Royale';btn.onclick=()=>markMode('br');modal.querySelector('#modes').append(btn);
})();
