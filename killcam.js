// KILLCAM: repete os últimos segundos da visão de quem eliminou. Só aparece para o matador.
(()=>{
const SECONDS=5, KEEP=4.5;
let buf=[],shots=[],clock=0,lastReal=performance.now(),lastSnap=0,kc=null;
const pipCam=camera.clone();
const css=document.createElement('style');
css.textContent=`body.kcfull>*:not(canvas):not(#kc):not(style):not(script){visibility:hidden!important}
#kc{display:none;position:fixed;z-index:13;box-sizing:border-box;text-align:center;font-weight:700}
#kc.full{inset:0;border-top:7vh solid #000;border-bottom:7vh solid #000}
#kc.pip{border:2px solid #ff3b30;border-radius:6px;pointer-events:none}
#kc b{display:block;color:#ff3b30;letter-spacing:4px;font-size:28px}#kc span{display:inline-block;background:#000b;padding:3px 10px;border-radius:6px;font-size:16px}
#kc.pip b{font-size:15px}#kc.pip span{font-size:11px}`;
document.head.append(css);
const el=document.createElement('div');el.id='kc';el.innerHTML='<b>KILLCAM</b><span></span>';document.body.append(el);

// gravação: pose de cada participante + câmera do jogador
function snap(){
 const nodes=[];
 for(const a of mode==='br'&&active().filter(x=>x.hp>0).length>3?[]:active()){for(const root of [a.group,a.blob])root.traverse(o=>nodes.push([o,o.position.clone(),o.rotation.clone(),o.visible]));}
 buf.push({t:clock,nodes,pos:camera.position.clone(),quat:camera.quaternion.clone(),fov:camera.fov});
 while(buf.length&&clock-buf[0].t>KEEP)buf.shift();
 while(shots.length&&clock-shots[0].t>KEEP)shots.shift();}
const oTracer=tracer;
tracer=(from,to)=>{oTracer(from,to);if(state==='play')shots.push({t:clock,from:from.clone(),to:to.clone()});};

const stop=()=>{kc=null;el.style.display='none';document.body.classList.remove('kcfull');};
window.killcam=(victim,weapon)=>{
 snap();
 if(buf.length<2)return;
 kc={frames:buf.slice(),shots:shots.slice(),end:clock,start:performance.now()};
 el.querySelector('span').textContent=`Você eliminou ${victim} · ${weapon}`;};

// 2,5 s em velocidade normal e o instante final em câmera lenta
const timeAt=s=>s<2.5?kc.end-3+s:kc.end-0.5+(s-2.5)*0.2;

function replay(cam,t){ // posa a cena, desenha e devolve tudo como estava
 let f=kc.frames[0];for(const x of kc.frames){if(x.t>t)break;f=x;}
 const undo=f.nodes.map(([o])=>[o,o.position.clone(),o.rotation.clone(),o.visible]);
 const put=list=>{for(const [o,p,q,v] of list){o.position.copy(p);o.rotation.copy(q);o.visible=v;}};
 put(f.nodes);
 cam.position.copy(f.pos);cam.quaternion.copy(f.quat);cam.fov=f.fov;cam.updateProjectionMatrix();
 const lines=kc.shots.filter(s=>t>=s.t&&t-s.t<0.09).map(s=>{const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([s.from,s.to]),new THREE.LineBasicMaterial({color:0xffe27a}));scene.add(l);return l;});
 renderer.render(scene,cam);
 for(const l of lines){scene.remove(l);l.geometry.dispose();l.material.dispose();}
 put(undo);}

const oDraw=draw;
draw=()=>{
 const now=performance.now(),dt=Math.min((now-lastReal)/1000,.1);lastReal=now;
 if(state==='play'&&mode!=='br'){clock+=dt;if(now-lastSnap>30){lastSnap=now;snap();}}
 if(kc&&(state==='menu'||(now-kc.start)/1000>=SECONDS||(state==='play'&&player.hp<=0)))stop();
 if(!kc)return oDraw();
 const t=timeAt((now-kc.start)/1000);
 // rodada acabou: tela cheia. Combate continua: janela pequena, sem tirar o controle do jogador
 const full=state!=='play';
 el.style.display='block';el.className=full?'full':'pip';document.body.classList.toggle('kcfull',full);
 if(full){el.style.cssText='display:block';
  const keep=[camera.position.clone(),camera.quaternion.clone(),camera.fov];
  replay(camera,t);
  camera.position.copy(keep[0]);camera.quaternion.copy(keep[1]);camera.fov=keep[2];camera.updateProjectionMatrix();return;}
 oDraw();
 const w=Math.round(Math.min(360,innerWidth*.28)),h=Math.round(w*innerHeight/innerWidth),x=12,y=innerHeight<500?48:92;
 el.style.cssText=`display:block;left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
 pipCam.aspect=camera.aspect;
 renderer.setScissorTest(true);renderer.setScissor(x,innerHeight-y-h,w,h);renderer.setViewport(x,innerHeight-y-h,w,h);
 replay(pipCam,t);
 renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);};

// rodada nova limpa a gravação; uma killcam em andamento continua na janela pequena
const oReset=resetRound;
resetRound=()=>{oReset();buf=[];shots=[];};
})();
