// BATTLE ROYALE NATALINO: 30 bots, trenó, paraquedas, 4 cidades, casas, 5 carros, loot, caixas, zona
(()=>{
const SIZE=340,BOTS=30,SEE=55,H=80;
const CITIES=[{n:'Centro',x:-110,z:-110,h:[9,13,8,11],c:[0x6d7685,0x8b95a5]},{n:'Residencial',x:110,z:-110,h:[3,3,3,3],c:[0xa8322d,0x2f6b45]},{n:'Industrial',x:-110,z:110,h:[5,5,5,5],c:[0x7a6a55,0x555a60]},{n:'Comercial',x:110,z:110,h:[4,4,4,4],c:[0x35507a,0xb0782c]}];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=l=>l[Math.random()*l.length|0],clamp=THREE.MathUtils.clamp,flat=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const extras=[];for(let i=2;i<BOTS;i++){const a=fighter(0x222222);a.hp=0;a.group.visible=false;a.group.traverse(o=>o.castShadow=false);a.blob=new THREE.Mesh(bot.blob.geometry,BLOB);a.blob.visible=false;scene.add(a.blob);cast.push(a);extras.push(a);}
const foes=[bot,bot2,...extras];brList=[player,...foes];
const world=new THREE.Group(),solidM=[],solidB=[],mats={},spots=[],doors=[],cars=[],chutes=new Map();world.visible=false;scene.add(world);window.carros=cars;
const M=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c}));
function cube(p,w,h,d,x,y,z,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);p.add(m);return m;}
function cone(r,h,x,y,z,c,n=7){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,n),M(c));m.position.set(x,y,z);world.add(m);return m;}
function solid(w,h,d,x,z,c,y=0){const m=cube(world,w,h,d,x,y+h/2,z,c);m.updateMatrixWorld(true);solidM.push(m);solidB.push(new THREE.Box3().setFromObject(m));}
const roads=[];
function road(x1,z1,x2,z2,w){const L=Math.hypot(x2-x1,z2-z1);cube(world,w,.03,L+w*.5,(x1+x2)/2,.02+w/400,(z1+z2)/2,0x9a6b3f).rotation.y=Math.atan2(x2-x1,z2-z1);roads.push([x1,z1,x2,z2,w]);}
const free=(x,z,r)=>!spots.some(p=>Math.hypot(x-p.x,z-p.z)<8+r)&&!roads.some(([a,b,c,d,w])=>{const u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1);return Math.hypot(x-a-u*t,z-b-v*t)<w/2+r;});
function house(x,z,h,c,two){
 if(two){h=Math.max(h,6.2);
  for(let i=0;i<10;i++)solid(1.6,(i+1)*.3,.6,x+4,z+2.7-i*.6,0x8a5a34);
  solid(8,.15,8.8,x-.8,z,0xb08a60,2.85);solid(1.6,.15,1.5,x+4,z-3.75,0xb08a60,2.85);
  solid(2.6,h-2.85,.4,x,z+4.5,c,2.85);cube(world,3.4,.15,1.2,x,2.9,z+5.2,0x6b4a2a);}
 solid(10,h,.4,x,z-4.5,c);solid(.4,h,9,x-5,z,c);solid(.4,h,9,x+5,z,c);for(const s of[-1,1])solid(3.7,h,.4,x+s*3.15,z+4.5,c);
 solid(5,2.6,.3,x-2.5,z-.5,0xd8cbb0); // parede que separa quarto e sala
 const roof=cube(world,10.8,.4,9.8,x,h+.2,z,0x9a9a92);roof.updateMatrixWorld(true);solidM.push(roof);
 cube(world,1.8,.5,2.8,x-3.6,.25,z-2.8,0xc0392b);cube(world,1.2,2,.6,x+(two?.5:4.3),1,z-3.8,0x6b4a2a); // cama e armário
 if(!two)cube(world,1.6,.8,1,x+3,.4,z+1.5,0x8a5a34);cube(world,.8,.9,2,x-4.4,.45,z+2,0xdfe4ea); // mesa e cozinha
 for(let y=2;y<h-1;y+=3)for(const wx of[-3,0,3])cube(world,1.2,1,.1,x+wx,y+1,z+4.75,0xffe08a);
 const r=cone(7.6,2.6,x,h+1.7,z,pick([0x8c2f28,0x3d4a5c,0x5b3a29]),4);r.rotation.y=Math.PI/4;r.scale.z=.9;cone(3.6,1.1,x,h+2.6,z,0x3c8a4a,4).rotation.y=Math.PI/4;cube(world,.8,2,.8,x+2.8,h+1.8,z-2,0x7a4034);
 const hinge=new THREE.Group();hinge.position.set(x-1.3,0,z+4.5);cube(hinge,2.6,2.4,.15,1.3,1.2,0,0x5a3a20);world.add(hinge);
 doors.push(hinge);spots.push({x,z,two,door:V(x,0,z+6.5)});}
const coast=a=>226+14*Math.sin(3*a)+8*Math.sin(7*a),river=p=>Math.abs(p.z)<6.6&&![124,-124].some(x=>Math.abs(p.x-x)<3.8),sea=p=>Math.hypot(p.x,p.z)>coast(Math.atan2(p.z,p.x))+9,wet=p=>sea(p)||river(p);
const tex=(a,b,rep)=>{const t=canvasTex(256,(g,n)=>{g.fillStyle=a;g.fillRect(0,0,n,n);for(let i=0;i<2500;i++){g.fillStyle=pick(b);g.fillRect(Math.random()*n,Math.random()*n,rnd(1,5),rnd(1,5));}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t;};
function land(extra,y,map){const sh=new THREE.Shape();for(let i=0;i<=96;i++){const a=i/96*Math.PI*2,r=coast(a)+extra;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r);}
 const m=new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map}));m.position.y=y;m.receiveShadow=true;m.userData.keep=true;world.add(m);}
land(10,-.06,tex('#dcc78f',['#e8d6a4','#cdb67c','#f0e2b6'],.08));land(0,-.02,tex('#5d8a3c',['#6c9a45','#4f7a33','#7fa84e','#8a8f4a'],.07));
for(const p of[-124,124]){const w=t=>{const a=Math.abs(t);return p+(a>15&&a<65?Math.sign(p)*6*Math.sin((a-15)/50*Math.PI):0);};
 for(let t=-195;t<195;t+=10){road(t,w(t),t+10,w(t+10),7);road(w(t),t,w(t+10),t+10,7);}
 cube(world,9,.2,16,p,.05,0,0x8a5a34);for(const s of[-4.4,4.4])cube(world,.3,1,16,p+s,.6,0,0x5b3a29);}
const wave=canvasTex(256,(g,n)=>{const gr=g.createLinearGradient(0,0,0,n);gr.addColorStop(0,'#2a86a8');gr.addColorStop(.5,'#0d4368');gr.addColorStop(1,'#2a86a8');g.fillStyle=gr;g.fillRect(0,0,n,n);
 for(let i=0;i<260;i++){g.strokeStyle=pick(['#ffffff55','#9fe3ff66','#06263f66']);g.lineWidth=rnd(1,3);const x=rnd(0,n),y=rnd(0,n),l=rnd(8,34);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-rnd(2,7),x+l,y);g.stroke();}});
wave.wrapS=wave.wrapT=THREE.RepeatWrapping;wave.repeat.set(36,1);
const water=new THREE.Mesh(new THREE.PlaneGeometry(468,12).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:wave,normalMap:NMAP,roughness:.08,metalness:.45,transparent:true,opacity:.94}));water.position.y=.05;water.userData.keep=true;world.add(water);
const sw=wave.clone();sw.needsUpdate=true;sw.repeat.set(70,110);
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:sw,normalMap:NMAP,color:0x9fe6e0,roughness:.12,metalness:.4,transparent:true,opacity:.9}));ocean.position.y=-.15;ocean.userData.keep=true;world.add(ocean);
const bed=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800).rotateX(-Math.PI/2),M(0x0b4a5c));bed.position.y=-3;bed.userData.keep=true;world.add(bed);
for(let i=0;i<90;i++){const a=i/90*6.283+rnd(-.02,.02),r=coast(a)+rnd(0,5),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(z)<9)continue;solid(.5,6,.5,x,z,0x8a6a45);for(let k=0;k<5;k++){const f=cube(world,3,.1,.8,x+Math.cos(k*1.26)*1.4,6,z+Math.sin(k*1.26)*1.4,0x2f8a3a);f.rotation.set(0,-k*1.26,-.3);}}
for(const s of[-6.5,6.5])cube(world,460,.25,1,0,.1,s,0x8d99a6);
for(const c of CITIES){[[-28,-28],[0,-28],[28,-28],[-28,0],[28,0],[-28,28],[0,28],[28,28]].forEach(([dx,dz],i)=>{const h=c.h[i%4],x=c.x+dx,z=c.z+dz;house(x,z,h,c.c[i%2],h>=4||i%2===0);
  if(dz<=0)road(x,z+5.5,x,c.z+(dz?-14:14),1.8);else{const sx=c.x+(dx<0?-14:14);road(x,z+5.5,x,z+7,1.8);road(x,z+7,sx,z+7,1.8);road(sx,z+7,sx,c.z+14,1.8);}});
 for(const s of[-14,14]){road(c.x-35,c.z+s,c.x+35,c.z+s,4);road(c.x+s,c.z-35,c.x+s,c.z+35,4);}
 solid(2,5,2,c.x,c.z,0x6b4a2a);for(let i=0;i<4;i++){cone(8-i*1.6,6,c.x,6.5+i*3.3,c.z,i%2?0x25804a:0x1f6b3a,10);cube(world,.6,.6,.6,c.x+6-i*1.4,5+i*3.3,c.z,[0xd92b33,0xffd23f,0x3da5ff][i%3]);}cube(world,1.8,1.8,1.8,c.x,20,c.z,0xffd23f);
 for(const s of[-7,7]){cube(world,.2,3,.2,c.x+s,1.5,c.z+s,0x333333);cube(world,.5,.5,.5,c.x+s,3.2,c.z+s,0xffe08a);cube(world,.9,.7,.9,c.x+s,.35,c.z-s,0xd92b33);}
 if(c.n==='Industrial')for(const s of[-4,4])solid(2,14,2,c.x+s,c.z-22,0x8a4a3a);
 if(c.n==='Comercial')for(const s of[-14,14])cube(world,7,1.2,.3,c.x+s,3.6,c.z+17.8,0xd92b33);}
for(const[x,z]of[[0,-60],[0,60],[-35,-170],[35,170],[-170,35],[170,-35],[0,-150],[0,150],[-60,-30],[60,30],[-190,-60],[190,60],[-45,100],[45,-100],[-70,180],[70,-180]])house(x,z,3,pick([0x8a5a34,0x9c4a3c,0x3f6b5a]));
for(const[x,z]of[[-60,-165],[60,165],[60,-165],[-60,165],[-175,55],[175,-55]]){solid(20,4,20,x,z,0x6f7d5a);cone(20,30,x,15,z,0x6f8250,9);cone(8,11,x,27,z,0x8d8f86,9);}
for(let i=0;i<260;i++){const x=rnd(-205,205),z=rnd(-205,205);if(Math.hypot(x,z)>coast(Math.atan2(z,x))-6||Math.abs(z)<10||!free(x,z,2.5)||spots.some(s=>Math.hypot(x-s.x,z-s.z)<14))continue;const k=rnd(1.4,2.3);solid(.7,2,.7,x,z,0x5d4028);cone(2.2*k,3.6*k,x,2+1.4*k,z,0x1f5c38);cone(1.6*k,2.8*k,x,2+2.9*k,z,0x2a7a48);cone(.8*k,1.3*k,x,2+4.2*k,z,0x3c8a4a);}
// moitas e tufos (sem colisão), fora de casas, ruas e rio
for(let i=0,n=0;i<6000&&n<1100;i++){const near=i%2,c=pick(CITIES),x=near?c.x+rnd(-45,45):rnd(-200,200),z=near?c.z+rnd(-45,45):rnd(-200,200);
 if(Math.abs(z)<9||Math.hypot(x,z)>210||!free(x,z,1.2))continue;n++;const col=pick([0x2f6b32,0x3f7d38,0x5a8f3c]);
 if(n%3){const r=rnd(.35,.9),m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),M(col));m.position.set(x,r*.5,z);m.scale.y=.75;world.add(m);}
 else for(let k=0;k<3;k++)cone(.12,rnd(.4,.7),x+rnd(-.4,.4),.25,z+rnd(-.4,.4),col,4);}
// junta o cenário parado por cor, para o mapa grande não pesar
{const by=new Map();for(const o of[...world.children]){if(!o.isMesh||o.userData.keep)continue;o.updateMatrixWorld(true);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
  let l=by.get(o.material);if(!l)by.set(o.material,l=[[],[]]);l[0].push(...g.attributes.position.array);l[1].push(...g.attributes.normal.array);
  if(solidM.includes(o))o.visible=false;else world.remove(o);}
 for(const[m,[p,n]]of by){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));const o=new THREE.Mesh(g,m);o.receiveShadow=true;world.add(o);}}
// caminhos dos bots (A* numa grade)
const C=1.5,N=Math.ceil(SIZE*2/C),wall=new Uint8Array(N*N),cell=v=>clamp((v+SIZE)/C|0,0,N-1),mid=i=>(i+.5)*C-SIZE;
for(const b of solidB)if(b.min.y<1.8)for(let i=cell(b.min.x-.4);i<=cell(b.max.x+.4);i++)for(let j=cell(b.min.z-.4);j<=cell(b.max.z+.4);j++)if(mid(i)>b.min.x-.4&&mid(i)<b.max.x+.4&&mid(j)>b.min.z-.4&&mid(j)<b.max.z+.4)wall[j*N+i]=1;
for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(wet({x:mid(i),z:mid(j)}))wall[j*N+i]=1;
function path(a,b){
 const start=cell(a.z)*N+cell(a.x),gx=cell(b.x),gz=cell(b.z),h=k=>Math.hypot(k%N-gx,(k/N|0)-gz),cost=new Map([[start,0]]),from=new Map(),open=[[h(start),start]];let best=start;
 const push=e=>{let i=open.push(e)-1;while(i){const p=i-1>>1;if(open[p][0]<=e[0])break;open[i]=open[p];i=p;}open[i]=e;};
 const pop=()=>{const top=open[0],e=open.pop();if(open.length){let i=0;for(;;){let c=2*i+1;if(c>=open.length)break;if(c+1<open.length&&open[c+1][0]<open[c][0])c++;if(open[c][0]>=e[0])break;open[i]=open[c];i=c;}open[i]=e;}return top;};
 for(let n=0;n<2500&&open.length;n++){const k=pop()[1];if(h(k)<h(best))best=k;if(h(k)<1)break;
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=k%N+dx,z=(k/N|0)+dz,q=z*N+x;if(x<0||z<0||x>=N||z>=N||wall[q]||(dx&&dz&&(wall[k+dx]||wall[k+dz*N])))continue;
   const c=cost.get(k)+Math.hypot(dx,dz);if(c<(cost.get(q)??1e9)){cost.set(q,c);from.set(q,k);push([c+h(q)*1.2,q]);}}}
 const out=[];for(let k=best;k!==start&&k!==undefined;k=from.get(k))out.unshift(V(mid(k%N),0,mid(k/N|0)));return out;
}
for(const[x,z,type]of[[-96,-100,0],[125,-96,1],[-96,120,2],[100,104,0],[8,40,1],[-8,-40,2]]){const g=new THREE.Group(),[name,max,col]=[['Picape',17,0x1f5fae],['Sedan',21,0xd9dde3],['Coupé',28,0xc8102e]][type],low=type===2?.15:0;
 cube(g,1.9,.55,type===0?4.2:3.6,0,.7-low,0,col);cube(g,1.7,.25,.9,0,1.05-low,-1.3,col);
 const cab=(d,z2)=>{cube(g,1.7,.55,d,0,1.25-low,z2,0x26313d);cube(g,1.75,.12,d*.9,0,1.57-low,z2,col);cube(g,.08,.55,.12,.86,1.25-low,z2,col);cube(g,.08,.55,.12,-.86,1.25-low,z2,col);};
 if(type===0){cab(1.3,-.35);for(const s of[-.9,.9])cube(g,.12,.45,1.7,s,1.15,1.2,col);cube(g,1.9,.45,.12,0,1.15,2.05,col);}else{cab(type===1?1.9:1.3,.15);if(type===2)cube(g,1.9,.1,.4,0,1.2,1.75,0x111111);}
 cube(g,1.5,.15,.35,0,1.05-low,-.75,0x111111);
 for(const s of[-.95,.95])for(const k of[-1.3,1.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,14).rotateZ(Math.PI/2),M(0x111111));w.position.set(s,.42,k);g.add(w);cube(g,.32,.3,.3,s,.42,k,0xaab0b8);}
 for(const s of[-.65,.65]){cube(g,.35,.18,.05,s,.8-low,type?-1.82:-2.12,0xfff2a8);cube(g,.35,.18,.05,s,.8-low,type?1.82:2.12,0xff2222);}
 world.add(g);cars.push({g,name,max,yaw:0,home:V(x,0,z),fuel:100,speed:0,by:null});}
// transporte aéreo: avião
const sled=new THREE.Group(),props=[],tube=(r1,r2,len,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,16).rotateX(Math.PI/2),M(c));m.position.set(x,y,z);sled.add(m);return m;};
tube(1.5,1.5,11,0,0,0,0xe8ecf1);tube(.35,1.5,2.4,0,0,-6.7,0xe8ecf1);tube(1.5,.4,4,0,0,7.5,0xe8ecf1);
cube(sled,19,.2,2.4,0,.3,-.5,0xc4ccd6);cube(sled,7,.15,1.3,0,.5,8.6,0xc4ccd6);cube(sled,.2,2.8,1.7,0,1.9,8.6,0x1f5fae);cube(sled,1.8,.5,.8,0,.75,-5.4,0x16222e);
for(let z=-4;z<=4;z+=1)for(const x of[-1.5,1.5])cube(sled,.06,.45,.45,x,.35,z,0x2a4a6a);
for(const x of[-6,-3.3,3.3,6]){tube(.45,.55,2,x,-.15,-1.3,0x555f6b);const p=new THREE.Group();p.position.set(x,-.15,-2.4);cube(p,2,.16,.05,0,0,0,0x222222);cube(p,.16,2,.05,0,0,0,0x222222);sled.add(p);props.push(p);}
const lamps=[[-9.5,0xff2222],[9.5,0x22ff55]].map(([x,c])=>cube(sled,.3,.3,.3,x,.45,-.5,c));
let engine=null;const motor=v=>{if(!audio)return;if(v&&!engine){const o=audio.createOscillator(),g=audio.createGain();o.type='sawtooth';o.frequency.value=72;o.connect(g).connect(audio.destination);o.start();engine={o,g};}
 if(engine){if(v)engine.g.gain.value=v;else{engine.o.stop();engine=null;}}};
world.add(sled);const plane={mesh:sled,time:16,at:t=>V(-200+25*t,H+1,-150+18.75*t)};sled.rotation.y=Math.atan2(-25,-18.75);
const flakes=new THREE.BufferGeometry();flakes.setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:3600},(_,i)=>i%3===1?rnd(0,25):rnd(-30,30)),3));
const snowfall=new THREE.Points(flakes,new THREE.PointsMaterial({color:0xffffff,size:.09}));
const canopy=new THREE.SphereGeometry(1.8,12,6,0,Math.PI*2,0,1.3);
const chute=a=>{let c=chutes.get(a);if(!c){c=new THREE.Mesh(canopy,M(a===player?0xd92b33:0x2e9e4f));world.add(c);chutes.set(a,c);}return c;};
const zone=new THREE.Mesh(new THREE.CylinderGeometry(1,1,60,64,1,true),new THREE.MeshBasicMaterial({color:0x8a3dff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));world.add(zone);
const el=(tag,css)=>{const e=document.createElement(tag);e.style.cssText='position:fixed;z-index:6;display:none;'+css;document.body.append(e);return e;};
const hud=el('div','left:0;right:0;top:56px;text-align:center;font-weight:700;pointer-events:none;text-shadow:0 2px 4px #000');
const use=el('button','left:50%;top:62%;transform:translateX(-50%);z-index:12;padding:12px 22px;font-size:17px');
const map=el('canvas','left:8px;top:90px;width:120px;height:120px;border:2px solid #fff8;border-radius:8px;background:#dfe8f0cc;pointer-events:none');map.width=map.height=120;
// câmera do carro: presa (acompanha a direção) ou livre; alterna com P ou pelo botão
let lock=false;
const camBtn=el('button','left:50%;top:72%;transform:translateX(-50%);z-index:12;padding:8px 14px;font-size:14px');
camBtn.onpointerdown=e=>{e.preventDefault();e.stopPropagation();lock=!lock;};
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&mode==='br'&&state==='play'&&driving)lock=!lock;});
const NEW={mp5:['MP5','fuzil',9,18,30,1.6,.07,.035,1,.008,[.3,.2,.18,'curva','',0x222428,'Rara']],sniper:['Rifle de precisão','fuzil',70,140,5,2.8,1.4,0,1,.09,[.5,.9,.32,'caixa','alca',0x2f4a2f,'Épica']]};
let saved=null,items=[],T,landT,zr,stage,driving=null,bag,res,ice,pend,open=false,last=0,lastF=false,warned;
const AT={fuzil:'ar',pistola:'ap',escopeta:'ae'},AMMO={ar:['Munição de rifle','#35d05a',30],ap:['Munição de pistola','#3d8bff',24],ae:['Cartuchos','#ff4545',8]},BAGS=['Nenhuma','Militar','Tática','Natalina'];
const bagCache=[];
function wear(lv){draft={...save.look,bag:BAGS[lv]};dress(player);draft=null;}
function bagModel(lv){if(!bagCache[lv]){const old=draft;draft={...DEFAULT,bag:BAGS[lv]};dress(player);const g=new THREE.Group();player.deco.forEach(o=>g.add(o.clone()));draft=old;dress(player);bagCache[lv]=g;}return bagCache[lv].clone();}
const DR=[0,.2,.32,.45],DUR=[0,50,90,140],GC=[0,0x6f8f4a,0x2f6fc0,0x222226];
function gearModel(k,lv){const g=new THREE.Group();if(k==='vest'){cube(g,.54+lv*.03,.4+lv*.07,.36+lv*.04,0,0,0,GC[lv]);if(lv>2)cube(g,.3,.1,.44+lv*.04,0,.12,0,0xffc83d);}
 else{g.add(new THREE.Mesh(new THREE.SphereGeometry(.24+lv*.015,10,6,0,6.3,0,1.6),M(GC[lv])));if(lv>1)cube(g,.4,.08,.12,0,0,-.24,GC[lv]);if(lv>2)cube(g,.08,.12,.46,0,.24,0,0xffc83d);}return g;}
function gear(a){for(const k of['vest','helm']){if(a[k+'M'])a.group.remove(a[k+'M']);a[k+'M']=null;if(a[k]){const m=gearModel(k,a[k]);m.position.y=k==='vest'?1.2:1.8;a.group.add(a[k+'M']=m);}}}
function item(type,x,z,n=1,loot){const g=new THREE.Group();
 if(WEAPONS[type]){const gun=new THREE.Group();setWeapon({gun,group:new THREE.Group()},type);gun.rotation.z=Math.PI/2;gun.position.y=.08;gun.scale.setScalar(1.3);g.add(gun);g.rotation.y=rnd(0,6.3);}
 else if(type==='ar')for(const s of[-.18,0,.18]){cube(g,.11,.11,.6,s,.07,0,0x35d05a);cube(g,.07,.07,.14,s,.07,-.36,0xd9a825);}
 else if(type==='ap')for(const s of[-.09,.09]){cube(g,.09,.09,.16,s,.05,0,0x3d8bff);cube(g,.06,.06,.06,s,.05,-.11,0xd9a825);}
 else if(type==='ae')for(const s of[-.17,0,.17]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.26,10),M(0xd92b2b));c.position.set(s,.13,0);g.add(c);cube(g,.15,.07,.15,s,.02,0,0xd9a825);}
 else if(type==='bag'){const m=bagModel(n);m.position.y=.1;g.add(m);}
 else if(type==='kit'){cube(g,.6,.3,.45,0,.15,0,0xd92b33);cube(g,.3,.02,.09,0,.31,0,0xffffff);cube(g,.09,.02,.3,0,.32,0,0xffffff);}
 else if(type==='ice')cube(g,.45,.45,.45,0,.23,0,0xaee6ff);
 else if(type==='vest'||type==='helm'){const m=gearModel(type,n);m.position.y=type==='vest'?.35:.12;g.add(m);}
 else if(type==='nade'){const m=new THREE.Mesh(ball(.16),M(0x3d5a2a));m.position.y=.16;g.add(m);}
 else if(type==='med'){cube(g,.2,.35,.2,0,.18,0,0xffffff);cube(g,.22,.08,.22,0,.4,0,0x2a6fdb);}
 else{cube(g,.8,.5,.8,0,.25,0,0x6b4a2a);cube(g,.85,.1,.85,0,.45,0,0xffd23f);}
 g.position.set(x,0,z);world.add(g);const it={g,type,n,loot};items.push(it);return it;}
const isGun=t=>t!=='soco'&&!!WEAPONS[t],gunType=()=>pick(Object.keys(WEAPONS).filter(isGun)); // todas as armas do jogo
function enter(){
 if(!saved){saved={solids:solids.slice(),boxes:boxes.slice(),load:{...loadout},fog:[scene.fog.near,scene.fog.far],far:camera.far,hidden:[]};
  const keep=new Set([world,sky,clouds,...cast.flatMap(a=>[a.group,a.blob])]);
  for(const o of scene.children)if(!o.isLight&&!o.isCamera&&!keep.has(o)&&o.visible){o.visible=false;saved.hidden.push(o);}
  sky.scale.multiplyScalar(6);clouds.scale.multiplyScalar(6);}
 for(const k in NEW)add(k,...NEW[k]);
 solids.splice(0,solids.length,...solidM);boxes.splice(0,boxes.length,...solidB);
 world.visible=true;camera.far=2000;camera.updateProjectionMatrix();scene.fog.near=80;scene.fog.far=430;
 for(const k in loadout)delete loadout[k];loadout.soco='soco';setWeapon(player,'soco');player.ammo=1;player.mags={};gren=[0,0,0];player.kits=0;player.vest=player.helm=bag=0;gear(player);res={ar:0,ap:0,ae:0};ice=2;pend=null;close();wear(0);
 items.forEach(i=>world.remove(i.g));items=[];
 for(const p of spots){const a=gunType(),b=gunType();item(a,p.x-2,p.z-2.5);item(AT[WEAPONS[a].cat],p.x-1,p.z-2.5,AMMO[AT[WEAPONS[a].cat]][2]);const t=pick(['kit','vest','helm','ice','nade','med','bag']);const lv=()=>pick([1,1,1,2,2,3]);item(t,p.x+2,p.z-2,t==='bag'||t==='vest'||t==='helm'?lv():t==='nade'?Math.random()*3|0:1);item(b,p.x+2,p.z+3);const e=AT[WEAPONS[b].cat];item(e,p.x+3,p.z+3,AMMO[e][2]);
  if(p.two)[pick(['vest','helm']),'bag',pick(['vest','helm','kit'])].forEach((u,k)=>item(u,p.x-3+k*1.8,p.z-2,u==='kit'?1:lv()).g.position.y=3);}
 cars.forEach(c=>{c.g.position.copy(c.home);c.g.rotation.y=c.yaw=0;c.fuel=100;c.speed=0;c.by=null;});
 foes.forEach((a,i)=>{const s=spots[(i*7+3)%spots.length];a.team=i<(window.squad||1)-1?0:i+1;Object.assign(a,{hp:100,cool:0,reload:0,vy:0,floor:0,down:false,crouch:false,kits:0,healing:0,dashT:0,mags:{},vest:0,helm:0,bag:0,inv:[],car:null,
   ai:{phase:'sled',jump:rnd(1,plane.time-.5),drop:s,goal:V(),seen:0,blind:0,memory:0,last:V(),think:rnd(0,.3),chk:0,prev:V(),route:0,path:null,foe:null,side:0,sideT:0}});
  gear(a);setColor(a,a.team===0?'#2f6fe0':i%2?'#2e9e4f':'#d92b33');setWeapon(a,'soco');a.group.visible=false;a.pos.copy(plane.at(0));a.last.copy(a.pos);});
 ally.hp=0;ally.group.visible=false;driving=null;stage='sled';T=landT=0;zr=320;warned=-1;jumpAsk=0;keys.Space=keys.KeyF=false;
 player.pos.copy(plane.at(0));plane.mesh.visible=true;yaw=Math.atan2(-.8,-.6);pitch=0;hud.style.display=map.style.display='block';
}
function leave(){
 if(!saved)return;
 close();motor(0);dress(player);brList.forEach(a=>{a.vest=a.helm=0;gear(a);});
 solids.splice(0,solids.length,...saved.solids);boxes.splice(0,boxes.length,...saved.boxes);saved.hidden.forEach(o=>o.visible=true);
 [scene.fog.near,scene.fog.far]=saved.fog;camera.far=saved.far;camera.updateProjectionMatrix();sky.scale.divideScalar(6);clouds.scale.divideScalar(6);
 for(const k in loadout)delete loadout[k];Object.assign(loadout,saved.load);setWeapon(player,choice.weapon);for(const k in NEW)delete WEAPONS[k];
 extras.forEach(a=>{a.hp=0;a.group.visible=a.blob.visible=false;});bot.team=bot2.team=1;world.visible=false;
 camBtn.style.display=hud.style.display=use.style.display=map.style.display='none';saved=null;
}
const alive=()=>brList.filter(a=>a.hp>0);
function finish(won){
 close();motor(0);player.vest=player.helm=0;gear(player);dress(player);const place=won?1:alive().length+1,s=Math.round(T);window.fimBR?.(won,place);state='matchEnd';firing=ads=false;camBtn.style.display=use.style.display=hud.style.display=map.style.display='none';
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
 if(a!==player){const all=[...a.inv.filter(e=>e.type!=='kit'),...Array.from({length:a.kits},()=>({type:'kit',n:1}))];if(all.length)item('caixa',a.pos.x,a.pos.z,1,all);}
 if(a===player)finish(false);else if(player.hp>0&&alive().every(x=>x.team===player.team))finish(true);
}
window.brPega=b=>{const i=items.find(i=>!i.used&&i.g.position.y<1&&flat(b.pos,i.g.position)<1.8);if(i)botTake(b,i);};
function botTake(b,i){
 for(const e of i.type==='caixa'?i.loot:[{type:i.type,n:i.n}]){const t=e.type;
  if(WEAPONS[t]){if(b.weapon.cat==='soco'){setWeapon(b,t);b.inv.push({type:AT[WEAPONS[t].cat],n:30});}b.inv.push(e);}
  else{b.inv.push(e);if(t==='kit')b.kits++;if((t==='vest'||t==='helm')&&e.n>(b[t]|0)){b[t]=e.n;b[t+'D']=DUR[e.n];gear(b);}}}
 i.used=true;i.g.visible=false;
}
function give(e){
 const t=e.type,no=m=>{notice(m);return false;};
 if(WEAPONS[t]){const k=WEAPONS[t].cat,old=loadout[k];if(old===t)return no('Você já tem essa arma');
  if(old){const n=player.key===old?player.ammo:player.mags[old];if(player.key===old)swap('soco');item(old,player.pos.x,player.pos.z,n).g.position.y=player.pos.y;}
  loadout[k]=t;delete player.mags[t];swap(t);if(old&&e.n>1)player.ammo=e.n;return true;}
 if(AMMO[t]){if(!Object.values(loadout).some(k=>AT[WEAPONS[k].cat]===t))return no('Você não tem arma para essa munição');
  const q=Math.min(e.n,100+bag*50-res[t]);if(q<=0)return no('Munição no limite');res[t]+=q;e.n-=q;return e.n<=0;}
 if(t==='kit'){if(player.kits>=5+bag*2)return no('Kits no limite');player.kits++;}
 else if(t==='med'){if(player.hp>=100)return no('Vida cheia');player.hp=Math.min(100,player.hp+25);}
 else if(t==='nade'){gren[e.n]++;gType=e.n;}
 else if(t==='ice')ice+=e.n;
 else if(t==='vest'||t==='helm'){const old=player[t];if(e.n<=old&&player[t+'D']>=DUR[e.n])return no('O seu já é igual ou melhor');
  if(old&&e.n!==old)item(t,player.pos.x,player.pos.z,old).g.position.y=player.pos.y;player[t]=e.n;player[t+'D']=DUR[e.n];gear(player);}
 else if(t==='bag'){if(e.n<=bag)return no('Sua mochila já é igual ou melhor');bag=e.n;wear(bag);}
 return true;
}
const nameOf=e=>WEAPONS[e.type]?WEAPONS[e.type].name:AMMO[e.type]?`${AMMO[e.type][0]} x${e.n}`:e.type==='bag'?`Mochila ${BAGS[e.n]} (nível ${e.n})`:e.type==='nade'?`Granada ${NADES[e.n]}`:{kit:'✚ Kit médico',med:'💊 Remédio',ice:'🧊 Gelo',vest:`🦺 Colete nível ${e.n}`,helm:`⛑ Capacete nível ${e.n}`}[e.type];
const nearby=()=>items.filter(i=>!i.used&&flat(i.g.position,player.pos)<2.2&&Math.abs(i.g.position.y-player.pos.y)<1.5).flatMap(i=>i.type==='caixa'?i.loot.map(e=>({e,i})):[{e:i,i}]);
function brain(b,dt){
 const ai=b.ai;if(ai.phase!=='ground')return;
 if(ai.blind>0){ai.blind-=dt;move(b,0,0,dt);return;}
 const armed=b.weapon.cat!=='soco';ai.memory-=dt;
 if(wet(b.pos)){const to=sea(b.pos)?V(-b.pos.x,0,-b.pos.z).normalize():V(0,0,Math.sign(b.pos.z)||1);b.group.rotation.y=Math.atan2(-to.x,-to.z);move(b,to.x*3*dt,to.z*3*dt,0);ai.path=null;return;}
 if((ai.chk+=dt)>8){ai.chk=0;if(!ai.foe&&flat(b.pos,ai.prev)<1.5){ai.detour=1.5;ai.side=pick([-1,1]);ai.path=null;}ai.prev.copy(b.pos);}
 if((ai.think-=dt)<=0){ai.think=rnd(.2,.35);
  const near=alive().filter(f=>f!==b&&f.team!==b.team&&!(f.ai&&f.ai.phase==='sled')&&!(f===player&&stage!=='ground')&&flat(b.pos,f.pos)<SEE).sort((p,q)=>flat(b.pos,p.pos)-flat(b.pos,q.pos));
  ai.foe=T>18?near.slice(0,3).find(f=>clear(eye(b),eye(f)))||null:null;
  if(ai.foe){ai.last.copy(ai.foe.pos);ai.memory=6;}
  const outside=Math.hypot(b.pos.x,b.pos.z)>zr-6;
  if(outside)ai.goal.set(b.pos.x*zr*.6/Math.hypot(b.pos.x,b.pos.z),0,b.pos.z*zr*.6/Math.hypot(b.pos.x,b.pos.z));
  else if(ai.memory>0&&armed)ai.goal.copy(ai.last); // persegue onde viu por último
  else{let best=null,d=70;for(const i of items){if(i.used||i.g.position.y>1||!(i.type==='caixa'||(!armed&&!!WEAPONS[i.type])||(i.type==='kit'&&b.kits<2)||(i.type==='vest'&&!b.vest)||(i.type==='helm'&&!b.helm)))continue;const r=flat(b.pos,i.g.position);if(r<d){d=r;best=i;}}
   if(best)ai.goal.copy(best.g.position);else if(flat(b.pos,ai.goal)<3)ai.goal.set(clamp(b.pos.x+rnd(-50,50),-zr*.7,zr*.7),0,clamp(b.pos.z+rnd(-50,50),-zr*.7,zr*.7));}
  if(!outside&&alive().length<=4){const o=alive().filter(f=>f!==b&&f.team!==b.team).sort((p,q)=>flat(b.pos,p.pos)-flat(b.pos,q.pos))[0];if(o)ai.goal.copy(o.pos);}
  if(b.team===0&&!ai.foe&&!outside&&player.hp>0&&stage==='ground'&&flat(b.pos,player.pos)>6)ai.goal.copy(player.pos);
  if(outside&&!b.car&&Math.hypot(b.pos.x,b.pos.z)>zr+15){const c=cars.find(c=>!c.by&&c.fuel>0&&flat(c.g.position,b.pos)<20);if(c){c.by=b;b.car=c;}}
  if(b.car&&!outside){b.car.by=null;b.car=null;}
  if(!ai.foe&&b.hp<75&&b.kits){b.kits--;b.hp=Math.min(100,b.hp+50);}}
 for(const i of items)if(!i.used&&i.g.position.y<1&&flat(b.pos,i.g.position)<1.4&&(!WEAPONS[i.type]||!armed))botTake(b,i);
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
 if(ai.detour>0){ai.detour-=dt;to.applyAxisAngle(V(0,1,0),ai.side*1.7);}
 if(!move(b,to.x*speed*dt,to.z*speed*dt,dt)){ai.route=Math.min(ai.route,.2);ai.side*=-1;}
 if(b.car&&wet(b.pos)){b.car.by=null;b.car=null;}
 if(b.car){b.car.g.position.copy(b.pos);b.car.g.rotation.y=b.car.yaw=b.group.rotation.y;b.car.fuel-=dt*2;if(b.car.fuel<=0){b.car.by=null;b.car=null;}}
}
function fall(a,y,dt,dx,dz,speed){ // queda de um participante; devolve true ao tocar o chão
 const open=y<30,ny=y-(open?8:18)*dt,c=chute(a);
 move(a,dx*speed*dt,dz*speed*dt,0);a.pos.y=Math.max(0,ny);a.vy=0;a.cool=.5;c.visible=open&&ny>0;c.position.set(a.pos.x,a.pos.y+2.4,a.pos.z);
 return ny<=0;
}
const nearCar=()=>cars.find(c=>!c.by&&flat(c.g.position,player.pos)<3.2);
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
use.onpointerdown=e=>{e.preventDefault();e.stopPropagation();act();};
function draw2d(){
 const g=map.getContext('2d'),p=v=>60+v*60/SIZE;g.clearRect(0,0,120,120);g.font='8px sans-serif';g.textAlign='center';
 g.fillStyle='#4aa3d8';g.fillRect(0,58,120,4);g.fillStyle='#333';for(const c of CITIES)g.fillText(c.n,p(c.x),p(c.z));
 g.strokeStyle='#8a3dff';g.lineWidth=2;g.beginPath();g.arc(60,60,zr*60/SIZE,0,7);g.stroke();
 g.fillStyle='#c8202a';for(const c of cars)g.fillRect(p(c.g.position.x)-2,p(c.g.position.z)-2,4,4);
 if(alive().length<=3){g.fillStyle='#f00';for(const a of alive())g.fillRect(p(a.pos.x)-3,p(a.pos.z)-3,6,6);}
 g.fillStyle='#000';g.beginPath();g.arc(p(player.pos.x),p(player.pos.z),3,0,7);g.fill();
}
const ZONES=[[60,200],[130,130],[200,75],[270,35],[340,30]]; // [segundo em que começa a fechar, raio final]
function swim(a){a.pos.y=a===player&&a.crouch?-1.9:-1.3;a.vy=0;a.upper.rotation.x=-1.1;
 a.limbs.forEach((l,i)=>l.up.rotation.set(1.7+Math.sin(T*6+i*3.14)*1.2,0,0));a.legs.forEach((l,i)=>l.hip.rotation.x=-.5+Math.sin(T*9+i*3.14)*.5);
 if(Math.random()<.08)burst(V(a.pos.x,0,a.pos.z),0xdff8ff,2);}
function tick(){
 const now=performance.now(),dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
 const jump=keys.Space||jumpAsk>0,f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);
 const at=plane.at(Math.min(T,plane.time));plane.mesh.position.copy(at);plane.mesh.visible=T<plane.time+3;if(T>plane.time)plane.mesh.position.x+=(T-plane.time)*40;
 let text='';
 if(stage==='sled'){player.pos.copy(at);player.vy=0;player.cool=1;player.group.visible=false;text='No avião! Aperte PULAR para saltar';
  if((jump&&T>1)||T>=plane.time){stage='air';landT=player.pos.y=H;jumpAsk=0;player.group.visible=true;}}
 else if(stage==='air'){text='Saltando';if(fall(player,landT,dt,-Math.sin(yaw)*f+Math.cos(yaw)*s,-Math.cos(yaw)*f-Math.sin(yaw)*s,22)){stage='ground';chute(player).visible=false;}landT=player.pos.y;}
 for(const b of foes){if(b.hp<=0)continue;const ai=b.ai;
  if(ai.phase==='sled'){b.pos.copy(at);b.last.copy(at);b.cool=1;if(T>=ai.jump){ai.phase='air';ai.y=H;const reach=spots.filter(p=>flat(p,at)<130);if(reach.length)ai.drop=pick(reach);b.pos.x+=rnd(-4,4);b.pos.z+=rnd(-4,4);}}
  else if(ai.phase==='air'){const dir=V(ai.drop.door.x-b.pos.x,0,ai.drop.door.z-b.pos.z),n=dir.length();dir.normalize();b.group.rotation.y=Math.atan2(-dir.x,-dir.z);
   if(fall(b,ai.y,dt,dir.x,dir.z,Math.min(22,n*2))){ai.phase='ground';ai.goal.copy(b.pos);chute(b).visible=false;}ai.y=b.pos.y;}
  b.group.visible=ai.phase!=='sled'&&(flat(b.pos,player.pos)<170||alive().length<=5);}
 const step=ZONES.findIndex((z,i)=>T<z[0]+20),next=ZONES[step];
 if(next){const from=step?ZONES[step-1][1]:320;zr=from+(next[1]-from)*clamp((T-next[0])/20,0,1);
  if(T>next[0]-10&&warned<step){warned=step;notice('A zona vai diminuir em 10 segundos!');beep(500,.4);}}
 else zr=6;
 zone.scale.set(zr,1,zr);zone.visible=stage==='ground';
 if(T>30)for(const a of alive())if(!(a.ai&&a.ai.phase!=='ground')&&!(a===player&&stage!=='ground')&&Math.hypot(a.pos.x,a.pos.z)>zr&&(a.hp-=3*dt)<=0){out(a);if(state!=='play')return;}
 if(stage==='ground'){
  if(driving){const c=driving,max=c.fuel>0?c.max:0,brake=keys.Space||jumpAsk>0;
   c.speed=f?clamp(c.speed+f*(f*c.speed<0?26:10)*dt,-7,max):c.speed*Math.exp(-1.2*dt);if(brake)c.speed*=Math.exp(-6*dt);
   c.yaw-=s*1.9*dt*clamp(c.speed/6,-1,1);
   // o carro manda na posição: anula o andar e o pulo do personagem
   player.pos.copy(c.g.position);vel.set(0,0);player.vy=jumpAsk=dash=slide=player.slide=roll=0;player.crouch=false;
   if(!move(player,-Math.sin(c.yaw)*c.speed*dt,-Math.cos(c.yaw)*c.speed*dt,0))c.speed*=.3;
   if(wet(player.pos)){player.pos.copy(c.g.position);c.speed=0;}
   player.pos.y=0;c.fuel=Math.max(0,c.fuel-Math.abs(c.speed)*dt*.2);c.g.position.copy(player.pos);c.g.rotation.y=c.yaw;if(lock)yaw=c.yaw;
   player.group.visible=false;player.cool=.2;text=`Combustível ${Math.ceil(c.fuel)}% · PULAR freia · P ${lock?'solta':'trava'} a câmera`;}
  if(!driving){const r=Math.hypot(player.pos.x,player.pos.z);if(r>330){player.pos.x*=330/r;player.pos.z*=330/r;}
   if(wet(player.pos)){move(player,-vel.x*dt*.45,-vel.y*dt*.45,0);jumpAsk=dash=slide=0;swim(player);text=player.crouch?'Mergulhando':'Nadando (agachar mergulha)';}}
  const city=CITIES.find(c=>flat(c,player.pos)<26);
  text=text||`${city?city.n+' · ':''}${Math.hypot(player.pos.x,player.pos.z)>zr?'VOCÊ ESTÁ FORA DA ZONA!':next&&T<next[0]?'Zona fecha em '+Math.ceil(next[0]-T)+'s':'Zona fechando'}`;
}
 if(pend&&player.reload<=0){if(player.key===pend.key&&player.ammo===player.weapon.mag){player.ammo=pend.total;res[pend.t]-=pend.q;}pend=null;}
 if(open){firing=ads=false;player.cool=.2;if(!nearby().length)close();}
 const label_=stage!=='ground'||open?'':driving?`Sair: ${driving.name} (F)`:nearby().length?'ABRIR LOOT (F)':nearCar()?`Dirigir ${nearCar().name} (F)`:'';
 use.style.display=label_?'block':'none';use.textContent=label_;
 if(keys.KeyF&&!lastF)act();lastF=keys.KeyF;
 for(const d of doors){const open=alive().some(a=>Math.abs(a.pos.x-d.position.x-1.3)<2.5&&Math.abs(a.pos.z-d.position.z)<2.5&&a.pos.y<2);d.rotation.y+=((open?1.7:0)-d.rotation.y)*.15;}
 const cap=100+(bag||0)*50;hud.innerHTML=text+(stage==='ground'?`<br>${Object.entries(AMMO).map(([k,a])=>`<span style="color:${a[1]}">● ${res[k]}/${cap}</span>`).join(' ')} · ✚ ${player.kits}/${5+bag*2} · 🧊 ${ice} · 🦺 ${player.vest?'N'+player.vest+' ('+Math.ceil(player.vestD)+')':'—'} · ⛑ ${player.helm?'N'+player.helm+' ('+Math.ceil(player.helmD)+')':'—'} · 🎒 ${bag}`:'');
 for(const b of foes)if(b.hp>0&&b.ai.phase==='ground'&&!b.car&&wet(b.pos))swim(b);
 const flying=stage==='sled'||T<plane.time+3;props.forEach(p=>p.rotation.z+=dt*40);lamps.forEach(l=>l.visible=T%1<.5);sled.rotation.z=Math.sin(T*1.3)*.03;motor(flying?(stage==='sled'?.07:.025):0);
 sw.offset.x+=dt*.012;sw.offset.y+=dt*.02;ocean.position.y=-.15+Math.sin(T*1.1)*.05;$('score').textContent=`Vivos: ${alive().length} · Abates: ${stats.kills}`;
 for(const i of items)i.g.visible=!i.used&&flat(i.g.position,player.pos)<70;
 {const p=flakes.attributes.position;for(let i=1;i<p.array.length;i+=3)p.array[i]=(p.array[i]-2*dt+25)%25;p.needsUpdate=true;snowfall.position.set(player.pos.x,Math.max(0,player.pos.y-10),player.pos.z);}
 camBtn.style.display=driving?'block':'none';camBtn.textContent=lock?'🔒 Câmera presa (P)':'🔓 Câmera livre (P)';
 wave.offset.x+=dt*.03;wave.offset.y=Math.sin(T*.8)*.04;
 draw2d();updateCamera(driving||wet(player.pos)?1:0);
 if(stage==='sled'){camera.position.set(at.x+Math.sin(yaw)*55,at.y+26,at.z+Math.cos(yaw)*55);camera.lookAt(at.x,at.y-3,at.z);}
}
const oReset=resetRound,oBot=updateBot,oOut=eliminate,oDraw=draw,oReload=reload,oHurt=hurt;
resetRound=()=>{if(mode!=='br'){leave();oReset();return;}oReset();[...walls].forEach(breakIce);enter();};
updateBot=(b,dt)=>mode==='br'?brain(b,dt):oBot(b,dt);
eliminate=a=>mode==='br'?out(a):oOut(a);
reload=a=>{if(mode!=='br'||a!==player)return oReload(a);const t=AT[a.weapon.cat];if(!t||a.reload>0||a.ammo>=a.weapon.mag)return;if(!res[t]){if(a.cool<=0){notice('Sem munição');a.cool=.5;}return;}
 const q=Math.min(res[t],a.weapon.mag-a.ammo);pend={key:a.key,t,q,total:a.ammo+q};oReload(a);};
hurt=(w,t,dmg,head,lethal,point,nade)=>{const k=head?'helm':'vest',lv=mode==='br'?t[k]|0:0;
 if(lv){const c=dmg*DR[lv];dmg-=c;lethal=false;if((t[k+'D']-=c)<=0){t[k]=0;gear(t);}}oHurt(w,t,dmg,head,lethal,point,nade);};
window.brTick=()=>{if(state==='play')tick();};
draw=()=>{if(mode==='br'){if(state==='play')tick();else use.style.display='none';}oDraw();};
const oPlace=placeIce;placeIce=(who=player)=>{if(mode!=='br'||who!==player)return oPlace(who);if(ice<1){notice('Sem gelo');return;}const ready=iceCool<=0&&player.hp>0;oPlace(who);if(ready)ice--;};
const oKill=window.killcam;window.killcam=(v,w)=>{if(mode!=='br')oKill?.(v,w);}; // sem killcam no Battle Royale
const back=$('back').onclick;$('back').onclick=e=>{if(mode==='br'){leave();mode='1v1';}back(e);};
const btn=document.createElement('button');btn.dataset.mode='br';btn.textContent='🎄 Battle Royale';btn.onclick=()=>markMode('br');modal.querySelector('#modes').append(btn);
})();
