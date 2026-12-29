import re
s=open('br.js').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b) if n==0 else s.replace(a,b,n)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
sub("SIZE=220,","SIZE=340,")
# ilha, praia, mar
cut("const snow=canvasTex(","for(const s of[-1,1]){solid(SIZE*2,6","""const coast=a=>226+14*Math.sin(3*a)+8*Math.sin(7*a),river=p=>Math.abs(p.z)<6.6&&![110,-110].some(x=>Math.abs(p.x-x)<3.8),sea=p=>Math.hypot(p.x,p.z)>coast(Math.atan2(p.z,p.x))+9,wet=p=>sea(p)||river(p);
const tex=(a,b,rep)=>{const t=canvasTex(256,(g,n)=>{g.fillStyle=a;g.fillRect(0,0,n,n);for(let i=0;i<2500;i++){g.fillStyle=pick(b);g.fillRect(Math.random()*n,Math.random()*n,rnd(1,5),rnd(1,5));}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;};
function land(extra,y,map){const sh=new THREE.Shape();for(let i=0;i<=96;i++){const a=i/96*Math.PI*2,r=coast(a)+extra;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r);}
 const m=new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map}));m.position.y=y;m.receiveShadow=true;m.userData.keep=true;world.add(m);}
land(10,-.06,tex('#dcc78f',['#e8d6a4','#cdb67c','#f0e2b6'],.08));land(0,-.02,tex('#5d8a3c',['#6c9a45','#4f7a33','#7fa84e','#8a8f4a'],.07));
""")
cut("for(const s of[-1,1]){solid(SIZE*2,6","for(const p of[-110,110])","")
sub("cube(world,SIZE*2,.04,7,0,.02,p","cube(world,400,.04,7,0,.02,p"); sub("cube(world,7,.04,SIZE*2,p","cube(world,7,.04,400,p")
sub("i=-210;i<210","i=-195;i<195")
sub("PlaneGeometry(SIZE*2,12)","PlaneGeometry(468,12)"); sub("cube(world,SIZE*2,.25,1,0,.1,s","cube(world,460,.25,1,0,.1,s")
sub("world.add(water);","""world.add(water);
const sw=wave.clone();sw.needsUpdate=true;sw.repeat.set(70,110);
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:sw,normalMap:NMAP,color:0x9fe6e0,roughness:.12,metalness:.4,transparent:true,opacity:.9}));ocean.position.y=-.15;ocean.userData.keep=true;world.add(ocean);
const bed=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),M(0x0b4a5c));bed.position.y=-3;bed.userData.keep=true;world.add(bed);
for(let i=0;i<90;i++){const a=i/90*6.283+rnd(-.02,.02),r=coast(a)+rnd(0,5),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z)<9)continue;solid(.5,6,.5,x,z,0x8a6a45);for(let k=0;k<5;k++){const f=cube(world,3,.1,.8,x+Math.cos(k*1.26)*1.4,6,z+Math.sin(k*1.26)*1.4,0x2f8a3a);f.rotation.set(0,-k*1.26,-.3);}}""")
cut("for(let i=0;i<14;i++){const x=-200+i*31","for(let i=0;i<260;i++)","""for(const[x,z]of[[-60,-165],[60,165],[60,-165],[-60,165],[-175,55],[175,-55]]){solid(20,4,20,x,z,0x6f7d5a);cone(20,30,x,15,z,0x6f8250,9);cone(8,11,x,27,z,0x8d8f86,9);}
""")
sub("if(Math.abs(z)<10||","if(Math.hypot(x,z)>coast(Math.atan2(z,x))-6||Math.abs(z)<10||")
sub("[-160,190],[160,-190]","[-70,180],[70,-180]")
sub("cube(world,10.8,.4,9.8,x,h+.2,z,0xf4f8ff)","cube(world,10.8,.4,9.8,x,h+.2,z,0x9a9a92)")
sub("0xf4f8ff","0x3c8a4a",0)
sub("world.add(snowfall);","")
sub("wall[j*N+i]=1;","wall[j*N+i]=1;\nfor(let i=0;i<N;i++)for(let j=0;j<N;j++)if(wet({x:mid(i),z:mid(j)}))wall[j*N+i]=1;\nfunction unstick(b){for(let r=3;r<60;r+=3)for(let k=0;k<8;k++){const a=Math.atan2(-b.pos.z,-b.pos.x)+k*.785,x=b.pos.x+Math.cos(a)*r,z=b.pos.z+Math.sin(a)*r;if(!wall[cell(z)*N+cell(x)]){b.pos.set(x,0,z);b.ai.path=null;return;}}}")
# veículos
cut("for(const[x,z]of[[-100,-103]","// transporte aéreo","""for(const[x,z,type]of[[-96,-100,0],[125,-96,1],[-96,120,2],[100,104,0],[8,40,1],[-8,-40,2]]){const g=new THREE.Group(),[name,max,col]=[['Picape',17,0x1f5fae],['Sedan',21,0xd9dde3],['Coupé',28,0xc8102e]][type],low=type===2?.15:0;
 cube(g,1.9,.55,type===0?4.2:3.6,0,.7-low,0,col);cube(g,1.7,.25,.9,0,1.05-low,-1.3,col);
 const cab=(d,z2)=>{cube(g,1.7,.55,d,0,1.25-low,z2,0x26313d);cube(g,1.75,.12,d*.9,0,1.57-low,z2,col);cube(g,.08,.55,.12,.86,1.25-low,z2,col);cube(g,.08,.55,.12,-.86,1.25-low,z2,col);};
 if(type===0){cab(1.3,-.35);for(const s of[-.9,.9])cube(g,.12,.45,1.7,s,1.15,1.2,col);cube(g,1.9,.45,.12,0,1.15,2.05,col);}else{cab(type===1?1.9:1.3,.15);if(type===2)cube(g,1.9,.1,.4,0,1.2,1.75,0x111111);}
 cube(g,1.5,.15,.35,0,1.05-low,-.75,0x111111);
 for(const s of[-.95,.95])for(const k of[-1.3,1.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,14).rotateZ(Math.PI/2),M(0x111111));w.position.set(s,.42,k);g.add(w);cube(g,.32,.3,.3,s,.42,k,0xaab0b8);}
 for(const s of[-.65,.65]){cube(g,.35,.18,.05,s,.8-low,type?-1.82:-2.12,0xfff2a8);cube(g,.35,.18,.05,s,.8-low,type?1.82:2.12,0xff2222);}
 world.add(g);cars.push({g,name,max,yaw:0,home:V(x,0,z),fuel:100,speed:0,by:null});}
""")
sub("max=c.fuel>0?18:0","max=c.fuel>0?c.max:0")
# avião
cut("// transporte aéreo","world.add(sled);","""// transporte aéreo: avião
const sled=new THREE.Group(),props=[],tube=(r1,r2,len,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,16).rotateX(Math.PI/2),M(c));m.position.set(x,y,z);sled.add(m);return m;};
tube(1.5,1.5,11,0,0,0,0xe8ecf1);tube(.35,1.5,2.4,0,0,-6.7,0xe8ecf1);tube(1.5,.4,4,0,0,7.5,0xe8ecf1);
cube(sled,19,.2,2.4,0,.3,-.5,0xc4ccd6);cube(sled,7,.15,1.3,0,.5,8.6,0xc4ccd6);cube(sled,.2,2.8,1.7,0,1.9,8.6,0x1f5fae);cube(sled,1.8,.5,.8,0,.75,-5.4,0x16222e);
for(let z=-4;z<=4;z+=1)for(const x of[-1.5,1.5])cube(sled,.06,.45,.45,x,.35,z,0x2a4a6a);
for(const x of[-6,-3.3,3.3,6]){tube(.45,.55,2,x,-.15,-1.3,0x555f6b);const p=new THREE.Group();p.position.set(x,-.15,-2.4);cube(p,2,.16,.05,0,0,0,0x222222);cube(p,.16,2,.05,0,0,0,0x222222);sled.add(p);props.push(p);}
const lamps=[[-9.5,0xff2222],[9.5,0x22ff55]].map(([x,c])=>cube(sled,.3,.3,.3,x,.45,-.5,c));
let engine=null;const motor=v=>{if(!audio)return;if(v&&!engine){const o=audio.createOscillator(),g=audio.createGain();o.type='sawtooth';o.frequency.value=72;o.connect(g).connect(audio.destination);o.start();engine={o,g};}
 if(engine){if(v)engine.g.gain.value=v;else{engine.o.stop();engine=null;}}};
""")
sub("No trenó do Noel! Aperte PULAR para saltar","No avião! Aperte PULAR para saltar")
# itens
cut("function item(type,x,z,door,loot){","const isGun=","""const AT={fuzil:'ar',pistola:'ap',escopeta:'ae'},AMMO={ar:['Munição de rifle','#35d05a',30],ap:['Munição de pistola','#3d8bff',24],ae:['Cartuchos','#ff4545',8]},BAGS=['Nenhuma','Militar','Tática','Natalina'];
const bagCache=[];
function wear(lv){draft={...save.look,bag:BAGS[lv]};dress(player);draft=null;}
function bagModel(lv){if(!bagCache[lv]){const old=draft;draft={...DEFAULT,bag:BAGS[lv]};dress(player);const g=new THREE.Group();player.deco.forEach(o=>g.add(o.clone()));draft=old;dress(player);bagCache[lv]=g;}return bagCache[lv].clone();}
function item(type,x,z,n=1,loot){const g=new THREE.Group();
 if(WEAPONS[type]){const gun=new THREE.Group();setWeapon({gun,group:new THREE.Group()},type);gun.rotation.z=Math.PI/2;gun.position.y=.08;gun.scale.setScalar(1.3);g.add(gun);g.rotation.y=rnd(0,6.3);}
 else if(type==='ar')for(const s of[-.18,0,.18]){cube(g,.11,.11,.6,s,.07,0,0x35d05a);cube(g,.07,.07,.14,s,.07,-.36,0xd9a825);}
 else if(type==='ap')for(const s of[-.09,.09]){cube(g,.09,.09,.16,s,.05,0,0x3d8bff);cube(g,.06,.06,.06,s,.05,-.11,0xd9a825);}
 else if(type==='ae')for(const s of[-.17,0,.17]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.26,10),M(0xd92b2b));c.position.set(s,.13,0);g.add(c);cube(g,.15,.07,.15,s,.02,0,0xd9a825);}
 else if(type==='bag'){const m=bagModel(n);m.position.y=.1;g.add(m);}
 else if(type==='kit'){cube(g,.6,.3,.45,0,.15,0,0xd92b33);cube(g,.3,.02,.09,0,.31,0,0xffffff);cube(g,.09,.02,.3,0,.32,0,0xffffff);}
 else if(type==='ice')cube(g,.45,.45,.45,0,.23,0,0xaee6ff);
 else if(type==='vest'){cube(g,.6,.14,.7,0,.07,0,0x2f4a3a);cube(g,.18,.16,.3,0,.09,-.45,0x2f4a3a);}
 else if(type==='helm'){g.add(new THREE.Mesh(new THREE.SphereGeometry(.3,10,6,0,6.3,0,1.6),M(0x3b5a3a)));}
 else if(type==='nade'){const m=new THREE.Mesh(ball(.16),M(0x3d5a2a));m.position.y=.16;g.add(m);}
 else if(type==='med'){cube(g,.2,.35,.2,0,.18,0,0xffffff);cube(g,.22,.08,.22,0,.4,0,0x2a6fdb);}
 else{cube(g,.8,.5,.8,0,.25,0,0x6b4a2a);cube(g,.85,.1,.85,0,.45,0,0xffd23f);}
 g.position.set(x,0,z);world.add(g);const it={g,type,n,loot};items.push(it);return it;}
""")
s=re.sub(r"const wet=p=>Math\.abs\(p\.z\).*\n","",s)
cut(" for(const s of spots){item(gunType()"," cars.forEach(c=>{c.g.position"," for(const p of spots){const a=gunType(),b=gunType();item(a,p.x-2,p.z-2.5);item(AT[WEAPONS[a].cat],p.x-1,p.z-2.5,AMMO[AT[WEAPONS[a].cat]][2]);const t=pick(['kit','vest','helm','ice','nade','med','bag']);item(t,p.x+2,p.z-2,t==='bag'?1+(Math.random()*3|0):t==='nade'?Math.random()*3|0:1);item(b,p.x+2,p.z+3);const e=AT[WEAPONS[b].cat];item(e,p.x+3,p.z+3,AMMO[e][2]);}\n")
sub("player.kits=0;ammo=vest=helm=0;","player.kits=0;vest=helm=bag=0;res={ar:0,ap:0,ae:0};ice=2;pend=null;close();wear(0);")
sub("vest:0,helm:0,car:null,","vest:0,helm:0,bag:0,inv:[],car:null,")
sub("think:rnd(0,.3),","think:rnd(0,.3),chk:0,prev:V(),")
sub("driving=null,ammo,vest,helm,","driving=null,vest,helm,bag,res,ice,pend,open=false,")
# caixas, inventário e painel
cut("function out(a){","function brain(b,dt){","""function out(a){
 a.hp=0;a.group.visible=false;if(a.car){a.car.by=null;a.car=null;}chute(a).visible=false;
 if(state!=='play')return;
 if(a!==player){const all=[...a.inv.filter(e=>e.type!=='kit'),...Array.from({length:a.kits},()=>({type:'kit',n:1}))];if(all.length)item('caixa',a.pos.x,a.pos.z,1,all);}
 if(a===player)finish(false);else if(alive().length===1&&player.hp>0)finish(true);
}
function botTake(b,i){
 for(const e of i.type==='caixa'?i.loot:[{type:i.type,n:i.n}]){const t=e.type;
  if(WEAPONS[t]){if(b.weapon.cat==='soco'){setWeapon(b,t);b.inv.push({type:AT[WEAPONS[t].cat],n:30});}b.inv.push(e);}
  else{b.inv.push(e);if(t==='kit')b.kits++;if(t==='vest')b.vest=1;if(t==='helm')b.helm=1;}}
 i.used=true;i.g.visible=false;
}
function give(e){
 const t=e.type,no=m=>{notice(m);return false;};
 if(WEAPONS[t]){const k=WEAPONS[t].cat,old=loadout[k];if(old===t)return no('Você já tem essa arma');
  if(old){const n=player.key===old?player.ammo:player.mags[old];if(player.key===old)swap('soco');item(old,player.pos.x,player.pos.z,n);}
  loadout[k]=t;delete player.mags[t];swap(t);if(old&&e.n>1)player.ammo=e.n;return true;}
 if(AMMO[t]){if(!Object.values(loadout).some(k=>AT[WEAPONS[k].cat]===t))return no('Você não tem arma para essa munição');
  const q=Math.min(e.n,100+bag*50-res[t]);if(q<=0)return no('Munição no limite');res[t]+=q;e.n-=q;return e.n<=0;}
 if(t==='kit'){if(player.kits>=5+bag*2)return no('Kits no limite');player.kits++;}
 else if(t==='med'){if(player.hp>=100)return no('Vida cheia');player.hp=Math.min(100,player.hp+25);}
 else if(t==='nade'){gren[e.n]++;gType=e.n;}
 else if(t==='ice')ice+=e.n;
 else if(t==='vest'){if(vest)return no('Você já usa colete');vest=1;}
 else if(t==='helm'){if(helm)return no('Você já usa capacete');helm=1;}
 else if(t==='bag'){if(e.n<=bag)return no('Sua mochila já é igual ou melhor');bag=e.n;wear(bag);}
 return true;
}
const nameOf=e=>WEAPONS[e.type]?WEAPONS[e.type].name:AMMO[e.type]?`${AMMO[e.type][0]} x${e.n}`:e.type==='bag'?`Mochila ${BAGS[e.n]} (nível ${e.n})`:e.type==='nade'?`Granada ${NADES[e.n]}`:{kit:'✚ Kit médico',med:'💊 Remédio',ice:'🧊 Gelo',vest:'🦺 Colete',helm:'⛑ Capacete'}[e.type];
const nearby=()=>items.filter(i=>!i.used&&flat(i.g.position,player.pos)<2.2).flatMap(i=>i.type==='caixa'?i.loot.map(e=>({e,i})):[{e:i,i}]);
""")
cut("const nearCar=","use.onpointerdown=","""const nearCar=()=>cars.find(c=>!c.by&&flat(c.g.position,player.pos)<3.2);
const panel=el('div','left:50%;top:50%;transform:translate(-50%,-50%);z-index:14;width:min(460px,92vw);max-height:70vh;overflow:auto;background:#101722ee;border:1px solid #ffffff40;border-right:5px solid #ffc83d;border-radius:10px;padding:10px');
let shown=[];
function render(){shown=nearby();if(!shown.length)return close();
 panel.innerHTML='<div style="display:flex;justify-content:space-between"><b>LOOT</b><button data-x>✕ Fechar</button></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px">'+shown.map(({e},k)=>`<button data-k="${k}" style="min-height:62px;font-size:13px;margin:0;border-bottom:4px solid ${AMMO[e.type]?.[1]||'#ffffff30'}">${nameOf(e)}<br><small>PEGAR</small></button>`).join('')+'</div>';}
function pickUp(k){const o=shown[k];if(!o||!give(o.e))return render();beep(1200,.12,'triangle');
 if(o.i.type==='caixa'){o.i.loot.splice(o.i.loot.indexOf(o.e),1);if(!o.i.loot.length){o.i.used=true;o.i.g.visible=false;}}else{o.i.used=true;o.i.g.visible=false;}render();}
function close(){if(!open)return;open=false;panel.style.display='none';if(state==='play')renderer.domElement.requestPointerLock?.();}
panel.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const b=e.target.closest('button');if(b)b.dataset.k?pickUp(+b.dataset.k):close();};
document.addEventListener('pointerlockchange',()=>{if(open&&!document.pointerLockElement&&state==='pause'){state='play';$('menu').style.display='none';}});
function act(){
 if(state!=='play'||stage!=='ground')return;
 if(driving){driving.by=null;player.pos.x+=Math.cos(driving.yaw)*1.8;player.pos.z-=Math.sin(driving.yaw)*1.8;driving=null;player.group.visible=true;return;}
 if(open){pickUp(0);return;}
 if(nearby().length){open=true;panel.style.display='block';for(const k in keys)if(k!=='KeyF')keys[k]=false;render();document.exitPointerLock();return;}
 const c=nearCar();if(c){c.by=player;c.speed=0;driving=c;}
}
""")
sub("g.fillStyle='#000';g.beginPath();","if(alive().length<=3){g.fillStyle='#f00';for(const a of alive())g.fillRect(p(a.pos.x)-3,p(a.pos.z)-3,6,6);}\n g.fillStyle='#000';g.beginPath();")
# bots: água, travados e caçada final
sub(" const armed=b.weapon.cat!=='soco';ai.memory-=dt;"," const armed=b.weapon.cat!=='soco';ai.memory-=dt;\n if(wet(b.pos)){const to=sea(b.pos)?V(-b.pos.x,0,-b.pos.z).normalize():V(0,0,Math.sign(b.pos.z)||1);b.group.rotation.y=Math.atan2(-to.x,-to.z);move(b,to.x*3*dt,to.z*3*dt,0);ai.path=null;return;}\n if((ai.chk+=dt)>8){ai.chk=0;if(!ai.foe&&flat(b.pos,ai.prev)<1.5)unstick(b);ai.prev.copy(b.pos);}")
sub("  if(outside&&!b.car&&","  if(!outside&&alive().length<=4){const o=alive().filter(f=>f!==b).sort((p,q)=>flat(b.pos,p.pos)-flat(b.pos,q.pos))[0];if(o)ai.goal.copy(o.pos);}\n  if(outside&&!b.car&&")
s=re.sub(r" for\(const i of items\)if\(!i\.used&&flat\(b\.pos,i\.g\.position\)<1\.4.*\n"," for(const i of items)if(!i.used&&flat(b.pos,i.g.position)<1.4&&(!WEAPONS[i.type]||!armed))botTake(b,i);\n",s)
sub("(!armed&&isGun(i.type))","(!armed&&!!WEAPONS[i.type])")
sub("wet(b.pos)){b.car.by","wet(b.pos)){b.car.by")
sub("&&flat(b.pos,player.pos)<150;}","&&(flat(b.pos,player.pos)<170||alive().length<=5);}")
sub("[340,8]","[340,30]")
# partida
s=re.sub(r"  else for\(const i of items\)if\(!i\.used&&!i\.loot.*\n","",s)
sub("const city=CITIES","if(!driving){const r=Math.hypot(player.pos.x,player.pos.z);if(r>330){player.pos.x*=330/r;player.pos.z*=330/r;}\n   if(wet(player.pos)){move(player,-vel.x*dt*.45,-vel.y*dt*.45,0);jumpAsk=dash=slide=0;swim(player);text=player.crouch?'Mergulhando':'Nadando (agachar mergulha)';}}\n  const city=CITIES")
cut("  text+=` · Pentes","}\n const label_","")
cut(" const label_=stage","if(keys.KeyF&&!lastF)act();"," if(pend&&player.reload<=0){if(player.key===pend.key&&player.ammo===player.weapon.mag){player.ammo=pend.total;res[pend.t]-=pend.q;}pend=null;}\n if(open){firing=ads=false;player.cool=.2;if(!nearby().length)close();}\n const label_=stage!=='ground'||open?'':driving?`Sair: ${driving.name} (F)`:nearby().length?'ABRIR LOOT (F)':nearCar()?`Dirigir ${nearCar().name} (F)`:'';\n use.style.display=label_?'block':'none';use.textContent=label_;\n ")
sub("hud.textContent=text;","const cap=100+(bag||0)*50;hud.innerHTML=text+(stage==='ground'?`<br>${Object.entries(AMMO).map(([k,a])=>`<span style=\"color:${a[1]}\">● ${res[k]}/${cap}</span>`).join(' ')} · ✚ ${player.kits}/${5+bag*2} · 🧊 ${ice} · 🦺 ${vest?'✔':'—'} · ⛑ ${helm?'✔':'—'} · 🎒 ${bag}`:'');\n for(const b of foes)if(b.hp>0&&b.ai.phase==='ground'&&!b.car&&wet(b.pos))swim(b);\n const flying=stage==='sled'||T<plane.time+3;props.forEach(p=>p.rotation.z+=dt*40);lamps.forEach(l=>l.visible=T%1<.5);sled.rotation.z=Math.sin(T*1.3)*.03;motor(flying?(stage==='sled'?.07:.025):0);\n sw.offset.x+=dt*.012;sw.offset.y+=dt*.02;ocean.position.y=-.15+Math.sin(T*1.1)*.05;")
sub("updateCamera(driving?1:0);","updateCamera(driving||wet(player.pos)?1:0);")
sub("function tick(){","""function swim(a){a.pos.y=a===player&&a.crouch?-1.9:-1.3;a.vy=0;a.upper.rotation.x=-1.1;
 a.limbs.forEach((l,i)=>l.up.rotation.set(1.7+Math.sin(T*6+i*3.14)*1.2,0,0));a.legs.forEach((l,i)=>l.hip.rotation.x=-.5+Math.sin(T*9+i*3.14)*.5);
 if(Math.random()<.08)burst(V(a.pos.x,0,a.pos.z),0xdff8ff,2);}
function tick(){""")
# regras
sub("if(mode!=='br'||a!==player)return oReload(a);if(a.reload>0||a.ammo>=a.weapon.mag)return;if(ammo<1){if(a.cool<=0){notice('Sem munição');a.cool=.5;}return;}ammo--;oReload(a);",
 "if(mode!=='br'||a!==player)return oReload(a);const t=AT[a.weapon.cat];if(!t||a.reload>0||a.ammo>=a.weapon.mag)return;if(!res[t]){if(a.cool<=0){notice('Sem munição');a.cool=.5;}return;}\n const q=Math.min(res[t],a.weapon.mag-a.ammo);pend={key:a.key,t,q,total:a.ammo+q};oReload(a);")
sub("function leave(){\n if(!saved)return;","function leave(){\n if(!saved)return;\n close();motor(0);dress(player);")
sub("const place=alive().length","close();motor(0);const place=alive().length")
sub("const oKill=","const oPlace=placeIce;placeIce=(who=player)=>{if(mode!=='br'||who!==player)return oPlace(who);if(ice<1){notice('Sem gelo');return;}const ready=iceCool<=0&&player.hp>0;oPlace(who);if(ready)ice--;};\nconst oKill=")
open('br.js','w').write(s)
def edit(f,a,b):
    t=open(f).read(); assert a in t,(f,a); open(f,'w').write(t.replace(a,b))
edit('jogo-v16.html',"iceCool = 8;","iceCool = 2;")
edit('controls.js',"VERSAO='v17'","VERSAO='v18'")
