// BATTLE ROYALE NATALINO: 30 bots, trenó, paraquedas, 4 cidades, casas, 5 carros, loot, caixas, zona
(()=>{
const SIZE=220,BOTS=30,SEE=55,H=80;
const CITIES=[{n:'Centro',x:-110,z:-110,h:[9,13,8,11],c:[0x6d7685,0x8b95a5]},{n:'Residencial',x:110,z:-110,h:[3,3,3,3],c:[0xa8322d,0x2f6b45]},{n:'Industrial',x:-110,z:110,h:[5,5,5,5],c:[0x7a6a55,0x555a60]},{n:'Comercial',x:110,z:110,h:[4,4,4,4],c:[0x35507a,0xb0782c]}];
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
 const r=cone(7.6,2.6,x,h+1.7,z,pick([0x8c2f28,0x3d4a5c,0x5b3a29]),4);r.rotation.y=Math.PI/4;r.scale.z=.9;cone(3.6,1.1,x,h+2.6,z,0xf4f8ff,4).rotation.y=Math.PI/4;cube(world,.8,2,.8,x+2.8,h+1.8,z-2,0x7a4034);
 const hinge=new THREE.Group();hinge.position.set(x-1.3,0,z+4.5);cube(hinge,2.6,2.4,.15,1.3,1.2,0,0x5a3a20);world.add(hinge);
 doors.push(hinge);spots.push({x,z,door:V(x,0,z+6.5)});}
const snow=canvasTex(512,(g,n)=>{g.fillStyle='#e9f0f7';g.fillRect(0,0,n,n);for(let i=0;i<7000;i++){g.fillStyle=pick(['#ffffff','#d6e2ee','#cbd8e6','#f7fbff']);g.fillRect(Math.random()*n,Math.random()*n,rnd(1,5),rnd(1,5));}});
snow.wrapS=snow.wrapT=THREE.RepeatWrapping;snow.repeat.set(30,30);
const ground=new THREE.Mesh(new THREE.BoxGeometry(SIZE*2,.1,SIZE*2),new THREE.MeshLambertMaterial({map:snow}));ground.position.y=-.06;ground.receiveShadow=true;ground.userData.keep=true;world.add(ground);
for(const s of[-1,1]){solid(SIZE*2,6,1,0,s*SIZE,0x9fc4dd);solid(1,6,SIZE*2,s*SIZE,0,0x9fc4dd);}
for(const p of[-110,110]){cube(world,SIZE*2,.04,7,0,.02,p,0x4d525a);cube(world,7,.04,SIZE*2,p,.03,0,0x4d525a);cube(world,9,.2,16,p,.05,0,0x8a5a34);
 for(let i=-210;i<210;i+=8){cube(world,3,.02,.25,i,.06,p,0xf2d34a);cube(world,.25,.02,3,p,.07,i,0xf2d34a);}
 for(const s of[-4.4,4.4])cube(world,.3,1,16,p+s,.6,0,0x5b3a29);}
const wave=canvasTex(256,(g,n)=>{const gr=g.createLinearGradient(0,0,0,n);gr.addColorStop(0,'#2a86a8');gr.addColorStop(.5,'#0d4368');gr.addColorStop(1,'#2a86a8');g.fillStyle=gr;g.fillRect(0,0,n,n);
 for(let i=0;i<260;i++){g.strokeStyle=pick(['#ffffff55','#9fe3ff66','#06263f66']);g.lineWidth=rnd(1,3);const x=rnd(0,n),y=rnd(0,n),l=rnd(8,34);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-rnd(2,7),x+l,y);g.stroke();}});
wave.wrapS=wave.wrapT=THREE.RepeatWrapping;wave.repeat.set(36,1);
const water=new THREE.Mesh(new THREE.PlaneGeometry(SIZE*2,12).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:wave,normalMap:NMAP,roughness:.08,metalness:.45,transparent:true,opacity:.94}));water.position.y=.05;water.userData.keep=true;world.add(water);
for(const s of[-6.5,6.5])cube(world,SIZE*2,.25,1,0,.1,s,0x8d99a6);
for(const c of CITIES){[[-28,-28],[0,-28],[28,-28],[-28,0],[28,0],[-28,28],[0,28],[28,28]].forEach(([dx,dz],i)=>house(c.x+dx,c.z+dz,c.h[i%4],c.c[i%2]));
 for(const s of[-14,14]){cube(world,70,.03,4,c.x,.08,c.z+s,0x8a9099);cube(world,4,.03,70,c.x+s,.09,c.z,0x8a9099);}
 solid(2,5,2,c.x,c.z,0x6b4a2a);for(let i=0;i<4;i++){cone(8-i*1.6,6,c.x,6.5+i*3.3,c.z,i%2?0x25804a:0x1f6b3a,10);cube(world,.6,.6,.6,c.x+6-i*1.4,5+i*3.3,c.z,[0xd92b33,0xffd23f,0x3da5ff][i%3]);}cube(world,1.8,1.8,1.8,c.x,20,c.z,0xffd23f);
 for(const s of[-7,7]){cube(world,.2,3,.2,c.x+s,1.5,c.z+s,0x333333);cube(world,.5,.5,.5,c.x+s,3.2,c.z+s,0xffe08a);cube(world,.9,.7,.9,c.x+s,.35,c.z-s,0xd92b33);}
 if(c.n==='Industrial')for(const s of[-4,4])solid(2,14,2,c.x+s,c.z-22,0x8a4a3a);
 if(c.n==='Comercial')for(const s of[-14,14])cube(world,7,1.2,.3,c.x+s,3.6,c.z+17.8,0xd92b33);}
for(const[x,z]of[[0,-60],[0,60],[-35,-170],[35,170],[-170,35],[170,-35],[0,-150],[0,150],[-60,-30],[60,30],[-190,-60],[190,60],[-45,100],[45,-100],[-160,190],[160,-190]])house(x,z,3,pick([0x8a5a34,0x9c4a3c,0x3f6b5a]));
for(let i=0;i<14;i++){const x=-200+i*31,z=(i%2?1:-1)*rnd(205,215);cone(rnd(22,34),rnd(25,45),x,14,z,0x8fa0b5,9);cone(9,11,x,32,z,0xf4f8ff,9);cone(rnd(18,28),rnd(22,36),(i%2?1:-1)*214,13,x,0x8fa0b5,9);}
for(let i=0;i<260;i++){const x=rnd(-205,205),z=rnd(-205,205);if(Math.abs(z)<10||[110,-110].some(p=>Math.abs(x-p)<6||Math.abs(z-p)<6)||spots.some(s=>Math.hypot(x-s.x,z-s.z)<14))continue;const k=rnd(1.4,2.3);solid(.7,2,.7,x,z,0x5d4028);cone(2.2*k,3.6*k,x,2+1.4*k,z,0x1f5c38);cone(1.6*k,2.8*k,x,2+2.9*k,z,0x2a7a48);cone(.8*k,1.3*k,x,2+4.2*k,z,0xf4f8ff);}
// junta o cenário parado por cor, para o mapa grande não pesar
{const by=new Map();for(const o of[...world.children]){if(!o.isMesh||o.userData.keep)continue;o.updateMatrixWorld(true);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
  let l=by.get(o.material);if(!l)by.set(o.material,l=[[],[]]);l[0].push(...g.attributes.position.array);l[1].push(...g.attributes.normal.array);
  if(solidM.includes(o))o.visible=false;else world.remove(o);}
 for(const[m,[p,n]]of by){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));const o=new THREE.Mesh(g,m);o.receiveShadow=true;world.add(o);}}
// caminhos dos bots (A* numa grade)
const C=1.5,N=Math.ceil(SIZE*2/C),wall=new Uint8Array(N*N),cell=v=>clamp((v+SIZE)/C|0,0,N-1),mid=i=>(i+.5)*C-SIZE;
for(const b of solidB)for(let i=cell(b.min.x-.4);i<=cell(b.max.x+.4);i++)for(let j=cell(b.min.z-.4);j<=cell(b.max.z+.4);j++)if(mid(i)>b.min.x-.4&&mid(i)<b.max.x+.4&&mid(j)>b.min.z-.4&&mid(j)<b.max.z+.4)wall[j*N+i]=1;
function path(a,b){
 const start=cell(a.z)*N+cell(a.x),gx=cell(b.x),gz=cell(b.z),h=k=>Math.hypot(k%N-gx,(k/N|0)-gz),cost=new Map([[start,0]]),from=new Map(),open=[[h(start),start]];let best=start;
 const push=e=>{let i=open.push(e)-1;while(i){const p=i-1>>1;if(open[p][0]<=e[0])break;open[i]=open[p];i=p;}open[i]=e;};
 const pop=()=>{const top=open[0],e=open.pop();if(open.length){let i=0;for(;;){let c=2*i+1;if(c>=open.length)break;if(c+1<open.length&&open[c+1][0]<open[c][0])c++;if(open[c][0]>=e[0])break;open[i]=open[c];i=c;}open[i]=e;}return top;};
 for(let n=0;n<2500&&open.length;n++){const k=pop()[1];if(h(k)<h(best))best=k;if(h(k)<1)break;
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=k%N+dx,z=(k/N|0)+dz,q=z*N+x;if(x<0||z<0||x>=N||z>=N||wall[q]||(dx&&dz&&(wall[k+dx]||wall[k+dz*N])))continue;
   const c=cost.get(k)+Math.hypot(dx,dz);if(c<(cost.get(q)??1e9)){cost.set(q,c);from.set(q,k);push([c+h(q)*1.2,q]);}}}
 const out=[];for(let k=best;k!==start&&k!==undefined;k=from.get(k))out.unshift(V(mid(k%N),0,mid(k/N|0)));return out;
}
for(const[x,z]of[[-100,-103],[125,-96],[-96,120],[100,104],[8,40]]){const g=new THREE.Group();cube(g,1.8,.7,3,0,.6,0,0xc8202a);cube(g,1.6,.6,1.4,0,1.2,.3,0xbfe3ff);for(const s of[-.9,.9])for(const k of[-1,1])cube(g,.3,.6,.6,s,.3,k,0x15151a);world.add(g);cars.push({g,yaw:0,home:V(x,0,z),fuel:100,speed:0,by:null});}
// transporte aéreo: para virar avião, troque só este objeto
const sled=new THREE.Group();cube(sled,2.4,.8,3.6,0,0,0,0xb3121f);cube(sled,2.8,.2,4.2,0,-.6,0,0xffc53d);
for(const z of[-4,-6.5])for(const x of[-.8,.8]){cube(sled,.6,.7,1.4,x,0,z,0x7a4a24);cube(sled,.4,.5,.5,x,.6,z-.8,0x7a4a24);}
for(let i=0;i<10;i++)cube(sled,.25,.25,.25,i%2?1.3:-1.3,.5,-1.8+(i>>1)*.9,[0x39ff6a,0xffe03d,0x3da5ff][i%3]);
world.add(sled);const plane={mesh:sled,time:16,at:t=>V(-200+25*t,H+1,-150+18.75*t)};sled.rotation.y=Math.atan2(-25,-18.75);
const flakes=new THREE.BufferGeometry();flakes.setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:3600},(_,i)=>i%3===1?rnd(0,25):rnd(-30,30)),3));
const snowfall=new THREE.Points(flakes,new THREE.PointsMaterial({color:0xffffff,size:.09}));world.add(snowfall);
const canopy=new THREE.SphereGeometry(1.8,12,6,0,Math.PI*2,0,1.3);
const chute=a=>{let c=chutes.get(a);if(!c){c=new THREE.Mesh(canopy,M(a===player?0xd92b33:0x2e9e4f));world.add(c);chutes.set(a,c);}return c;};
const zone=new THREE.Mesh(new THREE.CylinderGeometry(1,1,60,64,1,true),new THREE.MeshBasicMaterial({color:0x8a3dff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));world.add(zone);
const el=(tag,css)=>{const e=document.createElement(tag);e.style.cssText='position:fixed;z-index:6;display:none;'+css;document.body.append(e);return e;};
const hud=el('div','left:0;right:0;top:56px;text-align:center;font-weight:700;pointer-events:none;text-shadow:0 2px 4px #000');
const use=el('button','left:50%;top:62%;transform:translateX(-50%);z-index:12;padding:12px 22px;font-size:17px');
const map=el('canvas','left:8px;top:90px;width:120px;height:120px;border:2px solid #fff8;border-radius:8px;background:#dfe8f0cc;pointer-events:none');map.width=map.height=120;
const NEW={mp5:['MP5','fuzil',9,18,30,1.6,.07,.035,1,.008,[.3,.2,.18,'curva','',0x222428,'Rara']],sniper:['Rifle de precisão','fuzil',70,140,5,2.8,1.4,0,1,.09,[.5,.9,.32,'caixa','alca',0x2f4a2f,'Épica']]};
let saved=null,items=[],T,landT,zr,stage,driving=null,ammo,vest,helm,last=0,lastF=false,warned;
function item(type,x,z,door,loot){const g=new THREE.Group();
 if(NEW[type]||WEAPONS[type]){const gun=new THREE.Group();setWeapon({gun,group:new THREE.Group()},type);gun.rotation.z=Math.PI/2;gun.position.y=.08;gun.scale.setScalar(1.3);g.add(gun);g.rotation.y=rnd(0,6.3);}
 else if(type==='kit'){cube(g,.6,.3,.45,0,.15,0,0xd92b33);cube(g,.3,.02,.09,0,.31,0,0xffffff);cube(g,.09,.02,.3,0,.32,0,0xffffff);}
 else if(type==='ammo'){cube(g,.45,.22,.3,0,.11,0,0x4f6b2f);for(const s of[-.12,0,.12])cube(g,.07,.14,.07,s,.29,0,0xd9a825);}
 else if(type==='vest'){cube(g,.6,.14,.7,0,.07,0,0x2f4a3a);cube(g,.18,.16,.3,0,.09,-.45,0x2f4a3a);}
 else if(type==='helm'){const m=new THREE.Mesh(new THREE.SphereGeometry(.3,10,6,0,6.3,0,1.6),M(0x3b5a3a));g.add(m);}
 else if(type==='nade'){const m=new THREE.Mesh(ball(.16),M(0x3d5a2a));m.position.y=.16;g.add(m);cube(g,.07,.1,.07,0,.34,0,0xc9ced6);}
 else if(type==='med'){cube(g,.2,.35,.2,0,.18,0,0xffffff);cube(g,.22,.08,.22,0,.4,0,0x2a6fdb);}
 else{cube(g,.8,.5,.8,0,.25,0,0x6b4a2a);cube(g,.85,.1,.85,0,.45,0,0xffd23f);}
 g.position.set(x,0,z);world.add(g);items.push({g,type,door,loot});}
const isGun=t=>t!=='soco'&&!!WEAPONS[t],gunType=()=>pick(Object.keys(WEAPONS).filter(isGun)); // todas as armas do jogo
const wet=p=>Math.abs(p.z)<6.6&&![110,-110].some(x=>Math.abs(p.x-x)<3.8); // rio fora das pontes
function enter(){
 if(!saved){saved={solids:solids.slice(),boxes:boxes.slice(),load:{...loadout},fog:[scene.fog.near,scene.fog.far],far:camera.far,hidden:[]};
  const keep=new Set([world,sky,clouds,...cast.flatMap(a=>[a.group,a.blob])]);
  for(const o of scene.children)if(!o.isLight&&!o.isCamera&&!keep.has(o)&&o.visible){o.visible=false;saved.hidden.push(o);}
  sky.scale.multiplyScalar(6);clouds.scale.multiplyScalar(6);}
 for(const k in NEW)add(k,...NEW[k]);
 solids.splice(0,solids.length,...solidM);boxes.splice(0,boxes.length,...solidB);
 world.visible=true;camera.far=2000;camera.updateProjectionMatrix();scene.fog.near=80;scene.fog.far=430;
 for(const k in loadout)delete loadout[k];loadout.soco='soco';setWeapon(player,'soco');player.ammo=1;player.mags={};gren=[0,0,0];player.kits=0;ammo=vest=helm=0;
 items.forEach(i=>world.remove(i.g));items=[];
 for(const s of spots){item(gunType(),s.x-2,s.z-2.5,s.door);item(pick(['kit','ammo','vest','helm']),s.x+2,s.z-2,s.door);item(pick(['nade','med','ammo',gunType()]),s.x+2,s.z+3,s.door);}
 cars.forEach(c=>{c.g.position.copy(c.home);c.g.rotation.y=c.yaw=0;c.fuel=100;c.speed=0;c.by=null;});
 foes.forEach((a,i)=>{const s=spots[(i*7+3)%spots.length];a.team=i+1;Object.assign(a,{hp:100,cool:0,reload:0,vy:0,floor:0,down:false,crouch:false,kits:0,healing:0,dashT:0,mags:{},vest:0,helm:0,car:null,
   ai:{phase:'sled',jump:rnd(1,plane.time-.5),drop:s,goal:V(),seen:0,blind:0,memory:0,last:V(),think:rnd(0,.3),route:0,path:null,foe:null,side:0,sideT:0}});
  setColor(a,i%2?'#2e9e4f':'#d92b33');setWeapon(a,'soco');a.group.visible=false;a.pos.copy(plane.at(0));a.last.copy(a.pos);});
 ally.hp=0;ally.group.visible=false;driving=null;stage='sled';T=landT=0;zr=320;warned=-1;jumpAsk=0;keys.Space=keys.KeyF=false;
 player.pos.copy(plane.at(0));plane.mesh.visible=true;hud.style.display=map.style.display='block';
}
function leave(){
 if(!saved)return;
 solids.splice(0,solids.length,...saved.solids);boxes.splice(0,boxes.length,...saved.boxes);saved.hidden.forEach(o=>o.visible=true);
 [scene.fog.near,scene.fog.far]=saved.fog;camera.far=saved.far;camera.updateProjectionMatrix();sky.scale.divideScalar(6);clouds.scale.divideScalar(6);
 for(const k in loadout)delete loadout[k];Object.assign(loadout,saved.load);setWeapon(player,choice.weapon);for(const k in NEW)delete WEAPONS[k];
 extras.forEach(a=>{a.hp=0;a.group.visible=a.blob.visible=false;});bot.team=bot2.team=1;world.visible=false;
 camBtn.style.display=hud.style.display=use.style.display=map.style.display='none';saved=null;
}
const alive=()=>brList.filter(a=>a.hp>0);
function finish(won){
 const place=alive().length+(won?0:1),s=Math.round(T);state='matchEnd';firing=ads=false;camBtn.style.display=use.style.display=hud.style.display=map.style.display='none';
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
 if(t==='caixa'){const l=i.loot;if(l.gun&&WEAPONS[l.gun])equip(a,l.gun,true);a.kits+=l.kits;if(me){vest|=l.vest;helm|=l.helm;ammo+=2;}else{a.vest|=l.vest;a.helm|=l.helm;}say('Caixa aberta');}
 else if(t==='kit'){a.kits++;say('Kit médico');}
 else if(t==='med'){a.hp=Math.min(100,a.hp+25);say('Medicamento: +25 de vida');}
 else if(t==='ammo'){if(me)ammo+=3;say('Munição: +3 pentes');}
 else if(t==='vest'){if(me)vest=1;else a.vest=1;say('Colete');}
 else if(t==='helm'){if(me)helm=1;else a.helm=1;say('Capacete');}
 else if(t==='nade'){if(me){const n=Math.random()*3|0;gren[n]++;gType=n;}say('Granada');}
 else{equip(a,t,!i.dropped);say(WEAPONS[t].name);}
 i.g.visible=false;i.used=true;if(me)beep(1200,.15,'triangle');
}
function equip(a,k,bonus){
 if(a!==player){setWeapon(a,k);return;}
 const w=WEAPONS[k],old=loadout[w.cat];if(bonus)ammo+=2;
 if(old&&old!==k){item(old,player.pos.x,player.pos.z);items[items.length-1].dropped=true;} // a da mão vai para o chão
 if(player.key===loadout[w.cat])swap('soco');loadout[w.cat]=k;delete player.mags[k];swap(k);
}
function brain(b,dt){
 const ai=b.ai;if(ai.phase!=='ground')return;
 if(ai.blind>0){ai.blind-=dt;move(b,0,0,dt);return;}
 const armed=b.weapon.cat!=='soco';ai.memory-=dt;
 if((ai.think-=dt)<=0){ai.think=rnd(.2,.35);
  const near=alive().filter(f=>f!==b&&!(f.ai&&f.ai.phase==='sled')&&!(f===player&&stage!=='ground')&&flat(b.pos,f.pos)<SEE).sort((p,q)=>flat(b.pos,p.pos)-flat(b.pos,q.pos));
  ai.foe=T>18?near.slice(0,3).find(f=>clear(eye(b),eye(f)))||null:null;
  if(ai.foe){ai.last.copy(ai.foe.pos);ai.memory=6;}
  const outside=Math.hypot(b.pos.x,b.pos.z)>zr-6;
  if(outside)ai.goal.set(b.pos.x*zr*.6/Math.hypot(b.pos.x,b.pos.z),0,b.pos.z*zr*.6/Math.hypot(b.pos.x,b.pos.z));
  else if(ai.memory>0&&armed)ai.goal.copy(ai.last); // persegue onde viu por último
  else{let best=null,d=70;for(const i of items){if(i.used||!(i.type==='caixa'||(!armed&&isGun(i.type))||(i.type==='kit'&&b.kits<2)||(i.type==='vest'&&!b.vest)||(i.type==='helm'&&!b.helm)))continue;const r=flat(b.pos,i.g.position);if(r<d){d=r;best=i;}}
   if(best)ai.goal.copy(best.g.position);else if(flat(b.pos,ai.goal)<3)ai.goal.set(clamp(b.pos.x+rnd(-50,50),-zr*.7,zr*.7),0,clamp(b.pos.z+rnd(-50,50),-zr*.7,zr*.7));}
  if(outside&&!b.car&&Math.hypot(b.pos.x,b.pos.z)>zr+15){const c=cars.find(c=>!c.by&&c.fuel>0&&flat(c.g.position,b.pos)<20);if(c){c.by=b;b.car=c;}}
  if(b.car&&!outside){b.car.by=null;b.car=null;}
  if(!ai.foe&&b.hp<75&&b.kits){b.kits--;b.hp=Math.min(100,b.hp+50);}}
 for(const i of items)if(!i.used&&flat(b.pos,i.g.position)<1.4&&(!isGun(i.type)||!armed)&&(i.type!=='med'||b.hp<100))take(b,i);
 const foe=ai.foe&&ai.foe.hp>0?ai.foe:null;
 if((ai.route-=dt)<=0||!ai.path){ai.route=rnd(.8,1.4);ai.path=path(b.pos,ai.goal);}
 while(ai.path.length&&flat(b.pos,ai.path[0])<.8)ai.path.shift();
 const to=(ai.path[0]||ai.goal).clone().sub(b.pos).setY(0);let speed=b.car?11:BOT.speed*1.15;if(to.length()<.5)speed=0;to.normalize();
 let face=to;
 if(foe){face=foe.pos.clone().sub(b.pos).setY(0);const d=face.length();face.normalize();ai.seen+=dt;
  if(ai.seen>BOT.reaction[0]&&b.cool<=0){
   if(flat(b.pos,player.pos)>70&&foe!==player){b.cool=1;if(armed&&Math.random()<.3&&(foe.hp-=15)<=0)out(foe);}
   else{const from=eye(b),dir=foe.pos.clone().add(V(0,1.15,0)).sub(from).normalize().add(V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(BOT.spread*.9)).normalize();if(b.ammo<=0)b.ammo=b.weapon.mag;shoot(b,from,dir);b.cool=Math.max(b.cool,.4);}}
  if((ai.sideT-=dt)<=0){ai.sideT=rnd(.5,1.2);ai.side=pick([-1,1]);}
  if(!armed){if(d>2.5&&b.hp<80)to.copy(face).negate();else to.copy(face);}
  else{to.set(face.z*ai.side,0,-face.x*ai.side);if(b.hp<35)to.addScaledVector(face,-1.5);else if(d>25)to.add(face);to.normalize();}
  speed=BOT.speed;
 }else ai.seen=0;
 b.group.rotation.y=Math.atan2(-face.x,-face.z);
 if(!move(b,to.x*speed*dt,to.z*speed*dt,dt)){ai.route=Math.min(ai.route,.2);ai.side*=-1;}
 if(b.car&&wet(b.pos)){b.car.by=null;b.car=null;}
 if(b.car){b.car.g.position.copy(b.pos);b.car.g.rotation.y=b.car.yaw=b.group.rotation.y;b.car.fuel-=dt*2;if(b.car.fuel<=0){b.car.by=null;b.car=null;}}
}
function fall(a,y,dt,dx,dz,speed){ // queda de um participante; devolve true ao tocar o chão
 const open=y<30,ny=y-(open?8:18)*dt,c=chute(a);
 move(a,dx*speed*dt,dz*speed*dt,0);a.pos.y=Math.max(0,ny);a.vy=0;a.cool=.5;c.visible=open&&ny>0;c.position.set(a.pos.x,a.pos.y+2.4,a.pos.z);
 return ny<=0;
}
const nearCar=()=>cars.find(c=>!c.by&&flat(c.g.position,player.pos)<3);
const nearGun=()=>items.find(i=>!i.used&&isGun(i.type)&&loadout[WEAPONS[i.type].cat]&&loadout[WEAPONS[i.type].cat]!==i.type&&flat(i.g.position,player.pos)<1.6);
const nearBox=()=>items.find(i=>!i.used&&i.loot&&flat(i.g.position,player.pos)<2);
function act(){
 if(state!=='play'||stage!=='ground')return;
 if(driving){driving.by=null;player.pos.x+=Math.cos(driving.yaw)*1.8;player.pos.z-=Math.sin(driving.yaw)*1.8;driving=null;player.group.visible=true;return;}
 const box=nearBox();if(box){take(player,box);return;}
 const gun=nearGun();if(gun){take(player,gun);return;}
 const c=nearCar();if(c){c.by=player;c.speed=0;driving=c;}
}
let lock=true;const camBtn=el('button','right:12px;top:35%;z-index:12;padding:10px 14px');
camBtn.onpointerdown=e=>{e.preventDefault();e.stopPropagation();lock=!lock;};
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&mode==='br')lock=!lock;});
use.onpointerdown=e=>{e.preventDefault();e.stopPropagation();act();};
function draw2d(){
 const g=map.getContext('2d'),p=v=>60+v*60/SIZE;g.clearRect(0,0,120,120);g.font='8px sans-serif';g.textAlign='center';
 g.fillStyle='#4aa3d8';g.fillRect(0,58,120,4);g.fillStyle='#333';for(const c of CITIES)g.fillText(c.n,p(c.x),p(c.z));
 g.strokeStyle='#8a3dff';g.lineWidth=2;g.beginPath();g.arc(60,60,zr*60/SIZE,0,7);g.stroke();
 g.fillStyle='#c8202a';for(const c of cars)g.fillRect(p(c.g.position.x)-2,p(c.g.position.z)-2,4,4);
 g.fillStyle='#000';g.beginPath();g.arc(p(player.pos.x),p(player.pos.z),3,0,7);g.fill();
}
const ZONES=[[60,200],[130,130],[200,75],[270,35],[340,8]]; // [segundo em que começa a fechar, raio final]
function tick(){
 const now=performance.now(),dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
 const jump=keys.Space||jumpAsk>0,f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);
 const at=plane.at(Math.min(T,plane.time));plane.mesh.position.copy(at);plane.mesh.visible=T<plane.time+3;if(T>plane.time)plane.mesh.position.x+=(T-plane.time)*40;
 let text='';
 if(stage==='sled'){player.pos.copy(at);player.vy=0;player.cool=1;player.group.visible=false;text='No trenó do Noel! Aperte PULAR para saltar';
  if((jump&&T>1)||T>=plane.time){stage='air';landT=player.pos.y=H;jumpAsk=0;player.group.visible=true;}}
 else if(stage==='air'){text='Saltando';if(fall(player,landT,dt,-Math.sin(yaw)*f+Math.cos(yaw)*s,-Math.cos(yaw)*f-Math.sin(yaw)*s,22)){stage='ground';chute(player).visible=false;}landT=player.pos.y;}
 for(const b of foes){if(b.hp<=0)continue;const ai=b.ai;
  if(ai.phase==='sled'){b.pos.copy(at);b.last.copy(at);b.cool=1;if(T>=ai.jump){ai.phase='air';ai.y=H;const reach=spots.filter(p=>flat(p,at)<130);if(reach.length)ai.drop=pick(reach);b.pos.x+=rnd(-4,4);b.pos.z+=rnd(-4,4);}}
  else if(ai.phase==='air'){const dir=V(ai.drop.door.x-b.pos.x,0,ai.drop.door.z-b.pos.z),n=dir.length();dir.normalize();b.group.rotation.y=Math.atan2(-dir.x,-dir.z);
   if(fall(b,ai.y,dt,dir.x,dir.z,Math.min(22,n*2))){ai.phase='ground';ai.goal.copy(b.pos);chute(b).visible=false;}ai.y=b.pos.y;}
  b.group.visible=ai.phase!=='sled'&&flat(b.pos,player.pos)<150;}
 const step=ZONES.findIndex((z,i)=>T<z[0]+20),next=ZONES[step];
 if(next){const from=step?ZONES[step-1][1]:320;zr=from+(next[1]-from)*clamp((T-next[0])/20,0,1);
  if(T>next[0]-10&&warned<step){warned=step;notice('A zona vai diminuir em 10 segundos!');beep(500,.4);}}
 else zr=6;
 zone.scale.set(zr,1,zr);zone.visible=stage==='ground';
 if(T>30)for(const a of alive())if(!(a.ai&&a.ai.phase!=='ground')&&!(a===player&&stage!=='ground')&&Math.hypot(a.pos.x,a.pos.z)>zr&&(a.hp-=3*dt)<=0){out(a);if(state!=='play')return;}
 if(stage==='ground'){
  if(driving){const c=driving,max=c.fuel>0?18:0,brake=keys.Space||jumpAsk>0;
   c.speed=f?clamp(c.speed+f*(f*c.speed<0?26:10)*dt,-7,max):c.speed*Math.exp(-1.2*dt);if(brake)c.speed*=Math.exp(-6*dt);
   c.yaw-=s*1.9*dt*clamp(c.speed/6,-1,1);
   // o carro manda na posição: anula o andar e o pulo do personagem
   player.pos.copy(c.g.position);vel.set(0,0);player.vy=jumpAsk=dash=slide=player.slide=roll=0;player.crouch=false;
   if(!move(player,-Math.sin(c.yaw)*c.speed*dt,-Math.cos(c.yaw)*c.speed*dt,0))c.speed*=.3;
   if(wet(player.pos)){player.pos.copy(c.g.position);c.speed=0;}
   player.pos.y=0;c.fuel=Math.max(0,c.fuel-Math.abs(c.speed)*dt*.2);c.g.position.copy(player.pos);c.g.rotation.y=c.yaw;if(lock)yaw=c.yaw;
   player.group.visible=false;player.cool=.2;text=`Combustível ${Math.ceil(c.fuel)}% · PULAR freia · P ${lock?'solta':'trava'} a câmera`;}
  else for(const i of items)if(!i.used&&!i.loot&&player.pos.y<1.5&&!(isGun(i.type)&&loadout[WEAPONS[i.type].cat])&&flat(i.g.position,player.pos)<1.2&&(i.type!=='med'||player.hp<100))take(player,i);
  const city=CITIES.find(c=>flat(c,player.pos)<26);
  text=text||`${city?city.n+' · ':''}${Math.hypot(player.pos.x,player.pos.z)>zr?'VOCÊ ESTÁ FORA DA ZONA!':next&&T<next[0]?'Zona fecha em '+Math.ceil(next[0]-T)+'s':'Zona fechando'}`;
  text+=` · Pentes ${ammo}${vest?' · Colete':''}${helm?' · Capacete':''}`;
 }
 const label_=stage!=='ground'?'':driving?'Sair do carro (F)':nearBox()?'Abrir caixa (F)':nearGun()?`Trocar por ${WEAPONS[nearGun().type].name} (F)`:nearCar()?'Entrar no carro (F)':'';
 use.style.display=label_?'block':'none';use.textContent=label_;
 if(keys.KeyF&&!lastF)act();lastF=keys.KeyF;
 for(const d of doors){const open=alive().some(a=>Math.abs(a.pos.x-d.position.x-1.3)<2.5&&Math.abs(a.pos.z-d.position.z)<2.5&&a.pos.y<2);d.rotation.y+=((open?1.7:0)-d.rotation.y)*.15;}
 hud.textContent=text;$('score').textContent=`Vivos: ${alive().length} · Abates: ${stats.kills}`;
 for(const i of items)i.g.visible=!i.used&&flat(i.g.position,player.pos)<70;
 {const p=flakes.attributes.position;for(let i=1;i<p.array.length;i+=3)p.array[i]=(p.array[i]-2*dt+25)%25;p.needsUpdate=true;snowfall.position.set(player.pos.x,Math.max(0,player.pos.y-10),player.pos.z);}
 camBtn.style.display=driving?'block':'none';camBtn.textContent=lock?'🔒 Câmera presa (P)':'🔓 Câmera livre (P)';
 wave.offset.x+=dt*.03;wave.offset.y=Math.sin(T*.8)*.04;
 draw2d();updateCamera(driving?1:0);
}
const oReset=resetRound,oBot=updateBot,oOut=eliminate,oDraw=draw,oReload=reload,oHurt=hurt;
resetRound=()=>{if(mode!=='br'){leave();oReset();return;}oReset();[...walls].forEach(breakIce);enter();};
updateBot=(b,dt)=>mode==='br'?brain(b,dt):oBot(b,dt);
eliminate=a=>mode==='br'?out(a):oOut(a);
reload=a=>{if(mode!=='br'||a!==player)return oReload(a);if(a.reload>0||a.ammo>=a.weapon.mag)return;if(ammo<1){if(a.cool<=0){notice('Sem munição');a.cool=.5;}return;}ammo--;oReload(a);};
hurt=(w,t,dmg,head,lethal,point,nade)=>{if(mode==='br'&&(head?(t===player?helm:t.helm):(t===player?vest:t.vest))){dmg*=.65;lethal=false;}oHurt(w,t,dmg,head,lethal,point,nade);};
draw=()=>{if(mode==='br'){if(state==='play')tick();else use.style.display='none';}oDraw();};
const oKill=window.killcam;window.killcam=(v,w)=>{if(mode!=='br')oKill?.(v,w);}; // sem killcam no Battle Royale
const back=$('back').onclick;$('back').onclick=e=>{if(mode==='br')mode='1v1';back(e);};
const btn=document.createElement('button');btn.dataset.mode='br';btn.textContent='🎄 Battle Royale';btn.onclick=()=>markMode('br');modal.querySelector('#modes').append(btn);
})();
