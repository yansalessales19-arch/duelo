// LOJA (boxes), ARSENAL e COFRE. Na tela dividida cada jogador tem o seu menu.
(()=>{
save.p2=save.p2||{look:{...DEFAULT,acc:[]},weapon:'pistola',equip:{},anim:null};
save.anims=save.anims||[];
const css=document.createElement('style');css.textContent=`
#lj{position:fixed;inset:0;z-index:10;display:none;background:#08060f;font-size:14px}
#lj *{box-sizing:border-box}
.pn{position:relative;flex:1;min-width:0;height:100%;display:flex;flex-direction:column;background:radial-gradient(ellipse at 68% 55%,#4a3578,#171029 55%,#08060f)}
.pn+.pn{border-left:4px solid #ffc83d}
.pn button{font:inherit;color:#fff;background:#0007;border:2px solid #ffffff22;border-radius:4px;padding:6px 10px;margin:0;cursor:pointer;text-shadow:0 1px 2px #000;min-width:0}
.pn button:disabled{opacity:.45;cursor:default}
.pn button.foco{outline:3px solid #35e0ff;outline-offset:-1px}
.pn .topo{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#000a}
.pn .topo .quem{font-weight:700;color:#ffc83d;white-space:nowrap}.pn .topo .esp{flex:1}
.pn .topo h2{margin:0;font-size:20px;border-bottom:3px solid #ffc83d;line-height:1.1}
.pn .corpo{flex:1;min-height:0;display:flex}
.cats{display:flex;flex-direction:column;width:150px;flex:none;background:#0006;overflow:auto}
.cats button{border:0;background:none;text-align:left;padding:14px 12px;font-weight:700;text-transform:uppercase;display:flex;gap:8px;align-items:center}
.pn .cats button.on{background:linear-gradient(90deg,#ffb800,#ffd84d);color:#1a1000;text-shadow:none}
.subs{width:76px;flex:none;overflow:auto;display:flex;flex-direction:column;gap:4px;padding:4px}
.subs button{height:58px;flex:none;font-size:11px;padding:2px}
.pn button.on{border-color:#ffc83d;background:#5b4200cc}
.pn button.trava{filter:grayscale(1) brightness(.55)}
.pn svg{display:block;margin:auto;pointer-events:none}
.lst{width:128px;flex:none;overflow:auto;display:flex;flex-direction:column;gap:4px;padding:4px}
.lst button{flex:none;height:78px;font-size:12px;padding:2px}
.grade{width:36%;max-width:390px;flex:none;overflow:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:104px;gap:6px;padding:6px;align-content:start}
.grade button{font-size:12px;padding:2px;overflow:hidden}
.palco{flex:1;min-width:0;display:flex;flex-direction:column;padding:6px 10px;gap:6px}
.nome{font-size:24px;font-weight:700;text-transform:uppercase;border-bottom:2px solid #ffc83d55}.nome small{font-size:13px;margin-left:8px}
.palco canvas{flex:1;min-height:0;width:100%;display:block}
.rod{display:flex;gap:10px;align-items:flex-end;justify-content:space-between}
.pn .acao{font-size:19px;font-weight:700;padding:12px 26px;background:linear-gradient(#ffe27a,#f09a00);color:#231400;text-shadow:none;flex:none}
.fita{display:flex;gap:6px;overflow-x:auto;flex:none;padding-bottom:4px}
.fita button{flex:none;width:118px;height:66px;font-size:11px;padding:2px}
.st{display:grid;grid-template-columns:70px 110px 44px;gap:1px 6px;font-size:11px}
.st i{display:block;height:5px;margin-top:5px;background:#ffc83d}
.pn.mini{font-size:12px}.mini .corpo{flex-wrap:wrap;align-content:flex-start}
.mini .cats{flex-direction:row;width:100%;height:38px}.mini .cats button{flex:1;padding:6px;justify-content:center;font-size:11px}.mini .cats svg{display:none}
.mini .corpo>.lst,.mini .corpo>.subs,.mini .corpo>.grade,.mini .corpo>.palco{height:calc(100% - 38px)}
.mini .lst{width:104px}.mini .lst button{height:80px;font-size:11px}.mini .subs{width:68px}.mini .subs button{height:48px;font-size:10px;padding:1px}
.mini .grade{width:40%;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:88px}
.mini .nome{font-size:16px}.mini .rod{flex-direction:column;align-items:stretch;gap:4px}.mini .acao{font-size:15px;padding:8px}
.mini .st{grid-template-columns:60px 1fr 36px}.mini .fita button{width:88px;height:56px}
.boxes{display:flex;gap:6px;padding:6px 10px}.boxes button{flex:1;padding:12px 6px;border-bottom:5px solid var(--c);font-weight:700}
.boxes button.on{background:linear-gradient(#0008,var(--c))}
.loja{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 10px 10px;overflow:auto}
.itens{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px;width:100%;max-width:900px}
.itens button{height:82px;font-size:12px;border-bottom:4px solid var(--c);padding:2px}
.janela{position:relative;overflow:hidden;width:100%;max-width:640px;height:92px;flex:none;border:2px solid #ffc83d;background:#0008}
.janela:after{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:2px solid #ffc83d}
.rolo{display:flex;width:max-content}.rolo div{width:120px;height:88px;flex:none;text-align:center;font-size:12px;border-bottom:5px solid var(--c);padding-top:6px}
.loja canvas{width:220px;height:200px;flex:none}
.tabs-loja{display:flex;gap:6px;padding:6px 10px}.tabs-loja button{flex:1;font-weight:700;padding:12px 4px}`;document.head.append(css);

// ===== DESENHOS (ícones) =====
const hex=n=>'#'+n.toString(16).padStart(6,'0');
const svg=(c,w=96,h=40,vb='0 0 120 50')=>`<svg width="${w}" height="${h}" viewBox="${vb}">${c}</svg>`;
const R=(x,y,w,h,f,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#0008"/>`;
const BASE={pistola:[.3,.06,0,'punho','',0x777d8a],escopeta:[.3,.6,.26,'','bomba',0x777d8a],fuzil:[.45,.4,.26,'curva','alca',0x777d8a]};
function svgArma(k,skin,w=100,h=40){
 const a=WEAPONS[k],[len,cano,coronha,carr,extra,cor]=a.look||BASE[a.cat],s=SKINS[skin],m=hex(s?s[1]:cor),d=s?hex(s[2]):'#2b2b33';
 const L=len*75,B=cano*55,S=coronha*75,x=(120-(S+L+B))/2+S,brilho=s&&s[4]?`style="filter:drop-shadow(0 0 3px ${m})"`:'';
 let o=(S?`<path d="M${x} 17L${x-S} 20V35L${x-S*.6} 34L${x} 27Z" fill="${m}" stroke="#0008"/>`:'')+R(x+L-1,19,B+1,a.cat==='escopeta'?6:4,d)+R(x,15,L,12,m)+`<path d="M${x+5} 26h9l-4 17h-9z" fill="${d}"/>`;
 if(carr==='curva')o+=`<path d="M${x+L*.6} 27h9q1 12 9 18l-8 3q-8-8-10-21z" fill="${d}"/>`;
 if(carr==='caixa')o+=R(x+L*.55,26,11,16,d);
 if(carr==='disco')o+=`<circle cx="${x+L*.62}" cy="34" r="10" fill="${d}"/>`;
 if(carr==='tambor')o+=R(x+L*.4,17,13,14,'#aab0ba',5);
 if(extra==='alca')o+=R(x+L*.2,7,L*.6,4,d)+R(x+L*.25,10,3,6,d)+R(x+L*.7,10,3,6,d);
 if(extra==='bomba')o+=R(x+L+2,25,B*.55,7,s?d:'#7a4a24',3);
 if(extra==='alavanca')o+=`<circle cx="${x+16}" cy="31" r="6" fill="none" stroke="#aab0ba" stroke-width="3"/>`;
 return `<svg width="${w}" height="${h}" viewBox="0 0 120 50" ${brilho}>${o}</svg>`;}
const P=(d,f)=>`<path d="${d}" fill="${f}" stroke="#0009" stroke-width="1.5"/>`;
const camisa=c=>P('M14 8l10-4q6 7 12 0l10 4 8 14-9 4v32H15V32l-9-4z',c);
const calca=c=>P('M16 6h28l4 50H34l-4-32-4 32H12z',c);
const cabelo=(c,n)=>({Curto:P('M12 30q0-24 18-24t18 24q-9-12-18-10t-18 10z',c),Raspado:P('M14 26q2-18 16-18t16 18q-16-6-32 0z',c),Longo:P('M10 56V32q2-22 20-22t20 22v32H40V24q-10 2-20 0v32z',c),
 'Médio':P('M10 42V32q2-22 20-22t20 22v16H40V24q-10 2-20 0v18z',c),Cacheado:[[18,18],[28,10],[40,14],[46,26],[14,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#000a"/>`).join(''),
 Moderno:P('M12 30q-2-20 14-24 6 4 24-2-2 8-4 10 4 6 2 16-10-14-36 0z',c),Ondulado:P('M10 44q6-6 0-12 2-26 20-26t20 26q-6 6 0 12-8 4-12-2V32q-8-6-16 0v16q-4 6-12 2z',c),Liso:P('M11 50V24q4-18 19-18t19 18v32H39V22H21v32z',c)}[n]||P('M12 30q0-24 18-24t18 24z',c));
const cara=c=>`<circle cx="30" cy="32" r="17" fill="${c}" stroke="#0009"/>`;
function svgPeca(tipo,v,w=54,h=54){
 let o;
 if(tipo==='shirt'||tipo==='pants'){const k=OUTFITS[v][tipo==='shirt'?0:1];o=(tipo==='shirt'?camisa:calca)(k==null?COLORS[choice.color]:hex(k));}
 else if(tipo==='outfit'){const [c,p]=OUTFITS[v];o=`<g transform="translate(9 0) scale(.7)">${camisa(c==null?COLORS[choice.color]:hex(c))}</g><g transform="translate(9 26) scale(.7 .55)">${calca(hex(p))}</g>`;}
 else if(tipo==='hair')o=cara('#d9a074')+cabelo('#5a3a20',v);
 else if(tipo==='hairColor')o=cara('#d9a074')+cabelo(hex(HAIR[v]),'Curto');
 else if(tipo==='skin')o=cara(hex(SKIN[v]));
 else if(tipo==='hat'){const c={'Boné':'#1d3f8a',Gorro:'#7a2f8a','Tático':'#3a3d45',Capacete:'#56653a','Papai Noel':'#c4101c'}[v];o=cara('#777')+(c?P(v==='Papai Noel'?'M12 26L38 2l12 24z':'M11 28q0-22 19-22t19 22z',c)+(v==='Boné'?R(30,24,28,5,c):''):'');}
 else if(tipo==='bag')o=v==='Nenhuma'?P('M14 14l32 32M46 14L14 46','none'):R(12,10,36,44,{Militar:'#56653a','Tática':'#2a2b33',Urbana:'#2b4a73',Colorida:'#ff8a1f',Natalina:'#a01020'}[v],9)+R(18,30,24,18,'#0008',4)+R(22,4,16,8,'#555');
 else o=cara('#c99a6e')+({'Óculos':R(17,26,11,9,'#111')+R(32,26,11,9,'#111')+R(27,28,6,2,'#111'),'Máscara':R(18,34,24,13,'#222428'),'Barba branca':P('M15 34q15 8 30 0-3 24-15 26-12-2-15-26z','#fff'),'Cinto Noel':R(6,48,48,9,'#111')+R(24,47,12,11,'#ffc53d'),'Botas Noel':P('M18 44h12v10h10v6H18z','#111')}[v]||'');
 return svg(o,w,h,'0 0 60 60');}
const CARROS=[['Sedan','#d9dde3'],['Picape','#1f5fae'],['Coupé','#c8102e']];
const svgCarro=(n,w=96,h=44)=>svg(P(n==='Picape'?'M6 36V24h26l8-12h26l4 14h44v10z':n==='Sedan'?'M6 36V32l20-3 14-11h36l16 12 22 3v9z':'M6 36v-9l30-5 22-11h24l20 14 12 2v9z',CARROS.find(c=>c[0]===n)[1])+[30,92].map(x=>`<circle cx="${x}" cy="37" r="9" fill="#111" stroke="#aab" stroke-width="3"/>`).join(''),w,h);
const svgFx=(n,w=50,h=50)=>{const a=ANIMS[n],c=hex(a[1]),d=hex(a[2]);let o=`<circle cx="30" cy="30" r="12" fill="${d}" stroke="${c}" stroke-width="3"/>`;
 let s=0;for(const l of n)s+=l.charCodeAt(0);const q=5+s%5;
 for(let i=0;i<q;i++){const g=i*6.283/q,x=30+Math.cos(g)*23,y=30+Math.sin(g)*23;o+=s%3===0?`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`:s%3===1?`<path d="M${x} ${y-6}l4 6-4 6-4-6z" fill="${c}"/>`:`<path d="M${30+Math.cos(g)*15} ${30+Math.sin(g)*15}L${x} ${y}" stroke="${c}" stroke-width="3"/>`;}
 return svg(o,w,h,'0 0 60 60');};
const CATARMA={fuzil:'Fuzil',pistola:'Pistola',escopeta:'Espingarda'},ICONE={fuzil:'fuzil',pistola:'pistola',escopeta:'escopeta'};

// ===== DADOS DE CADA JOGADOR =====
const copia=l=>({...l,acc:[...l.acc]});
const J=[
 {get nome(){return save.name;},get look(){return save.look;},set look(v){save.look=v;},get arma(){return choice.weapon;},set arma(k){choice.weapon=save.weapon=k;},get equip(){return save.equip;},get anim(){return save.anim;},set anim(v){save.anim=v;}},
 {get nome(){return save.nome2||'Jogador 2';},get look(){return save.p2.look;},set look(v){save.p2.look=v;},get arma(){return save.p2.weapon;},set arma(k){save.p2.weapon=k;},get equip(){return save.p2.equip;},get anim(){return save.p2.anim;},set anim(v){save.p2.anim=v;}}];

// ===== VITRINE 3D =====
const r3=new THREE.WebGLRenderer({antialias:true,alpha:true});
function novaCena(){const c=new THREE.Scene(),l=new THREE.DirectionalLight(0xffffff,.8);l.position.set(2,4,3);c.add(new THREE.AmbientLight(0xffffff,.65),l);return c;}
function boneco(look,arma,skin){
 const antes=draft,key=player.key,eq=save.equip[arma];
 draft=look;dress(player);save.equip[arma]=skin||null;setWeapon(player,arma);if(eq===undefined)delete save.equip[arma];else save.equip[arma]=eq;
 const c=player.group.clone();c.traverse(o=>{if(o.isMesh)o.material=o.material.clone();});c.position.set(0,0,0);c.rotation.set(0,Math.PI,0);c.visible=true;
 draft=antes;if(key)setWeapon(player,key);dress(player);return c;}
function arma3d(k,skin){const g=new THREE.Group(),a=new THREE.Group(),gun=new THREE.Group();setWeapon({gun,group:player.group},k);paint(gun,skin);gun.position.z=.25;a.add(gun);a.position.y=1.05;a.scale.setScalar(1.6);a.rotation.y=Math.PI/2;g.add(a);return g;}
function mostra(pn,obj,tipo){if(pn.obj)pn.cena.remove(pn.obj);pn.obj=obj;pn.tipo=tipo;if(obj)pn.cena.add(obj);}
function efeito(pn,nome){if(pn.tipo!=='boneco'||pn.tocando)return;audio=audio||new AudioContext();const b=pn.obj;pn.tocando=true;killFx(nome,b,pn.cena);b.visible=false;setTimeout(()=>{b.visible=true;pn.tocando=false;},1700);}
function desenha3d(){
 for(const pn of paineis){const cv=pn.el.querySelector('canvas');if(!cv)continue;const w=cv.clientWidth,h=cv.clientHeight;if(w<10||h<10)continue;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  r3.setSize(w,h,false);pn.cam.aspect=w/h;const z={arma:3.6,boneco:4.1,carro:5.2}[pn.tipo]||4;
  pn.cam.position.set(0,pn.tipo==='carro'?2:1.35,z*Math.max(1,.95/(w/h)));pn.cam.lookAt(0,pn.tipo==='carro'?.6:1.05,0);pn.cam.updateProjectionMatrix();
  if(pn.tipo==='carro'&&pn.obj)pn.obj.rotation.y+=.008;
  r3.render(pn.cena,pn.cam);const g=cv.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(r3.domElement,0,0,w,h);}}

// ===== PAINÉIS =====
const raiz=document.createElement('div');raiz.id='lj';document.body.append(raiz);
let paineis=[],dual=false,girando=false;
const h=(tag,cls,html,pai)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;pai&&pai.append(d);return d;};
function bt(pn,pai,k,html,fn,cls=''){const b=h('button',cls,html,pai);b.dataset.k=k;
 // na divisão, o mouse só mexe no menu de quem usa teclado e mouse
 b.onclick=e=>{if(dual&&e.isTrusted&&pn.dev!=='kb'&&pn.dev!=='kb2'&&paineis.some(p=>p.dev==='kb'))return;pn.foco=k;fn();};return b;}
function novo(j,tela,dev){const el=h('div','pn'+(dual||innerWidth<820?' mini':''),'',raiz);
 const cam=new THREE.PerspectiveCamera(40,1,.1,30);
 return{el,j,dev,tela,cena:novaCena(),cam,obj:null,foco:null,pronto:false,aba:'moda',sub:'outfit',item:null,cat:WEAPONS[J[j].arma].cat,arma:null,skin:null,box:'armas',nivel:'iniciante',msg:''};}
function abre(tela){
 if(state!=='menu'&&tela!=='loja')return;openSec(null);
 dual=tela!=='loja'&&!!window.dupla&&!window.split;
 raiz.innerHTML='';raiz.style.display='flex';
 paineis=dual?window.dupla.map((d,n)=>novo(n,tela,d)):[novo(0,tela,'kb')];
 if(dual){window.juntando=true;const g=pads();paineis.forEach(p=>{p.antes=p.dev!=='kb'?bits(g[+p.dev.slice(1)]):[];});}
 paineis.forEach(pinta);if(!girando){girando=true;requestAnimationFrame(quadro);}}
function fecha(){if(girando&&paineis.some(p=>p.rolando))return;
 paineis.forEach(p=>mostra(p,null));paineis=[];raiz.innerHTML='';raiz.style.display='none';
 if(dual){window.juntando=false;dual=false;}
 draft=null;persist();apply();window.pintaTime?.();}
function pronto(pn){if(!dual)return fecha();pn.pronto=!pn.pronto;pinta(pn);if(paineis.every(p=>p.pronto))fecha();}
function pinta(pn){
 const rolagem=[...pn.el.querySelectorAll('.lst,.grade,.fita,.subs,.loja')].map(e=>[e.className,e.scrollTop,e.scrollLeft]);
 pn.el.innerHTML='';
 const topo=h('div','topo','',pn.el),quem=h('span','quem','',topo);
 quem.textContent=(dual?`J${pn.j+1} · `:'')+J[pn.j].nome;
 if(pn.tela!=='loja')for(const [k,t] of [['arsenal','ARSENAL'],['cofre','COFRE']])bt(pn,topo,'t-'+k,t,()=>{pn.tela=k;pn.msg='';pinta(pn);},pn.tela===k?'on':'');
 else h('h2','','LOJA',topo);
 h('span','esp','',topo);h('span','',`🪙 ${save.coins}`,topo);
 const x=bt(pn,topo,'sair',dual?(pn.pronto?'✔ Esperando o outro':'PRONTO ✔'):'✕',()=>pronto(pn),pn.pronto?'on':'');if(!dual)x.dataset.back=1;
 ({arsenal,cofre,loja})[pn.tela](pn);
 for(const [c,t,l] of rolagem){const e=pn.el.getElementsByClassName(c.split(' ')[0])[0];if(e){e.scrollTop=t;e.scrollLeft=l;}}
 marca(pn);}

function arsenal(pn){
 const eu=J[pn.j],corpo=h('div','corpo','',pn.el),cats=h('div','cats','',corpo);
 for(const k in CATARMA)bt(pn,cats,'c-'+k,svgArma(k==='fuzil'?'fuzil':k,null,46,20)+CATARMA[k],()=>{pn.cat=k;pn.arma=null;pinta(pn);},pn.cat===k?'on':'');
 const todas=Object.keys(WEAPONS).filter(k=>WEAPONS[k].cat===pn.cat).sort((a,b)=>save.guns.includes(b)-save.guns.includes(a));
 if(!todas.includes(pn.arma)){pn.arma=todas.includes(eu.arma)?eu.arma:todas[0];pn.skin=eu.equip[pn.arma]||null;}
 const lst=h('div','lst','',corpo);
 for(const k of todas){const tem=save.guns.includes(k),n=save.owned.filter(i=>i.startsWith(k+'|')).length;
  bt(pn,lst,'a-'+k,`${tem?'':'🔒 '}${WEAPONS[k].name}${svgArma(k,eu.equip[k],74,32)}<small>${eu.arma===k?'✔ equipada':n?n+' skin'+(n>1?'s':''):''}</small>`,()=>{pn.arma=k;pn.skin=eu.equip[k]||null;pinta(pn);},(k===pn.arma?'on ':'')+(tem?'':'trava'));}
 const k=pn.arma,w=WEAPONS[k],tem=save.guns.includes(k),temSkin=!pn.skin||save.owned.includes(k+'|'+pn.skin);
 const palco=h('div','palco','',corpo);
 h('div','nome',`${w.name}${pn.skin?' · '+pn.skin:''}<small>${CATARMA[w.cat]}</small>`,palco);
 h('canvas','','',palco);mostra(pn,arma3d(k,pn.skin),'arma');
 const rod=h('div','rod','',palco),linha=(n,v,max,t)=>`<span>${n}</span><span><i style="width:${Math.max(4,Math.min(100,100*v/max))}%"></i></span><span>${t}</span>`;
 h('div','st',linha('Dano',w.body*w.pellets,75,w.body*w.pellets)+linha('Cadência',1/w.rate,12,(1/w.rate).toFixed(1)+'/s')+linha('Precisão',.08-w.spread,.08,Math.round(100*(1-w.spread/.08))+'%')+linha('Munição',w.mag,35,w.mag),rod);
 const usando=eu.arma===k&&(eu.equip[k]||null)===pn.skin;
 bt(pn,rod,'eq',!tem?'🔒 BOX DE ARMAS':!temSkin?'🔒 BOX DE SKINS':usando?'EQUIPADO':'EQUIPAR',()=>{eu.arma=k;eu.equip[k]=pn.skin;persist();pinta(pn);},'acao').disabled=!tem||!temSkin||usando;
 const fita=h('div','fita','',palco);
 const skins=[null,...NIVEIS.flatMap(n=>SKINS_NIVEL[n])].sort((a,b)=>(!b||save.owned.includes(k+'|'+b))-(!a||save.owned.includes(k+'|'+a)));
 for(const s of skins){const ok=!s||save.owned.includes(k+'|'+s);bt(pn,fita,'s-'+s,svgArma(k,s,80,34)+(ok?'':'🔒 ')+(s||'Original'),()=>{pn.skin=s;pinta(pn);},(s===pn.skin?'on ':'')+(ok?'':'trava'));}}

const ABAS={moda:'Moda',colecao:'Coleção',veiculos:'Veículos',outros:'Outros'};
const MODA={outfit:'Conjunto',shirt:'Camisa',pants:'Calça',hair:'Cabelo',hairColor:'Cor',hat:'Chapéu',acc:'Acessório',skin:'Pele'};
const VAZIO={outfit:'Padrão',shirt:'Padrão',pants:'Padrão',hat:'Nenhum',bag:'Nenhuma'};
function cofre(pn){
 const eu=J[pn.j],corpo=h('div','corpo','',pn.el),cats=h('div','cats','',corpo);
 for(const k in ABAS)bt(pn,cats,'c-'+k,ABAS[k],()=>{pn.aba=k;pn.item=null;pn.sub=k==='outros'?'bag':'outfit';pinta(pn);},pn.aba===k?'on':'');
 if(pn.aba==='moda'){const subs=h('div','subs','',corpo);for(const k in MODA)bt(pn,subs,'m-'+k,svgPeca(k,{outfit:'Militar',shirt:'Urbana',pants:'Urbana',hair:'Curto',hairColor:'Loiro',hat:'Boné',acc:'Óculos',skin:'Moreno'}[k],28,28)+MODA[k],()=>{pn.sub=k;pn.item=null;pinta(pn);},pn.sub===k?'on':'');}
 const grade=h('div','grade','',corpo),palco=h('div','palco','',corpo),nome=h('div','nome','',palco);h('canvas','','',palco);
 let look=eu.look,acao=null;
 if(pn.aba==='veiculos'){
  if(!CARROS.some(c=>c[0]===pn.item))pn.item='Sedan';
  for(const [n] of CARROS)bt(pn,grade,'v-'+n,svgCarro(n,80,40)+n,()=>{pn.item=n;pinta(pn);},n===pn.item?'on':'');
  const c=window.carros.find(c=>c.name===pn.item);nome.innerHTML=`${pn.item}<small>velocidade máxima ${c.max}</small>`;
  const m=c.g.clone();m.position.set(0,0,0);m.rotation.set(0,.7,0);m.visible=true;m.scale.setScalar(.55);mostra(pn,m,'carro');
  h('div','rod','<small>Os carros aparecem no mapa da Ranqueada. Skins de carro: em breve.</small>',palco);return;}
 if(pn.aba==='colecao'){
  for(const n of NIVEIS.flatMap(v=>ANIMS_NIVEL[v])){const ok=save.anims.includes(n);
   bt(pn,grade,'f-'+n,svgFx(n)+(ok?'':'🔒 ')+n+(eu.anim===n?' ✔':''),()=>{pn.item=n;pinta(pn);efeito(pn,n);},(n===pn.item?'on ':'')+(ok?'':'trava'));}
  const n=pn.item||eu.anim;nome.innerHTML=n?`${n}<small>efeito de abate</small>`:'Efeitos de abate';
  if(n){const ok=save.anims.includes(n);acao=[!ok?'🔒 BOX DE EFEITOS':eu.anim===n?'DESEQUIPAR':'EQUIPAR',!ok,()=>{eu.anim=eu.anim===n?null:n;persist();pinta(pn);efeito(pn,n);}];}}
 else{
  const aba=pn.aba==='outros'?'bag':pn.sub,peca=aba==='shirt'||aba==='pants',grupo=peca?'outfit':aba;
  const usa=v=>aba==='acc'?eu.look.acc.includes(v):(peca?eu.look[aba]||eu.look.outfit:eu.look[aba])===v;
  const muda=(v,tirar)=>{const l=copia(eu.look);if(aba==='acc')l.acc=tirar?l.acc.filter(x=>x!==v):[...new Set([...l.acc,v])];else l[aba]=tirar?VAZIO[aba]:v;if(aba==='outfit'){delete l.shirt;delete l.pants;}return l;};
  for(const v of CATS[grupo][1]){const ok=unlocked(grupo,v);bt(pn,grade,'p-'+v,svgPeca(aba,v)+(ok?'':'🔒 ')+v+(usa(v)?' ✔':''),()=>{pn.item=v;pinta(pn);},(v===pn.item?'on ':'')+(ok?'':'trava'));}
  const v=pn.item;nome.innerHTML=v?`${v}<small>${aba==='bag'?'Mochila':MODA[aba]}</small>`:(aba==='bag'?'Mochila':MODA[aba]);
  if(v){look=muda(v);const ok=unlocked(grupo,v),tirar=usa(v)&&(aba==='acc'||VAZIO[aba]&&VAZIO[aba]!==v);
   acao=[!ok?'🔒 VEJA MISSÕES':tirar?'RETIRAR':usa(v)?'EQUIPADO':'EQUIPAR',!ok||(usa(v)&&!tirar),()=>{eu.look=muda(v,tirar);persist();pinta(pn);}];}}
 const doll=boneco(look,eu.arma,eu.equip[eu.arma]);if(pn.aba==='outros')doll.rotation.y=0;mostra(pn,doll,'boneco');
 if(acao){const b=bt(pn,h('div','rod','',palco),'eq',acao[0],acao[2],'acao');b.disabled=acao[1];}}

// ===== LOJA =====
const PRECO={iniciante:100,tatica:200,elite:350,lendaria:600};
const NIVEL={iniciante:['INICIANTE','#8fa3b8'],tatica:['TÁTICA','#2f8fff'],elite:['ELITE','#a04cff'],lendaria:['LENDÁRIA','#ffa41e']};
const BOXES={armas:'🔫 BOX DE ARMAS',skins:'🎨 BOX DE SKINS DE ARMAS',fx:'💥 BOX DE EFEITOS DE MORTE'};
function conteudo(box,nivel){
 if(box==='armas')return ARMAS_NIVEL[nivel].map(k=>({k,nome:WEAPONS[k].name,sub:CATARMA[WEAPONS[k].cat],arte:svgArma(k,null,84,34),tem:save.guns.includes(k)}));
 if(box==='fx')return ANIMS_NIVEL[nivel].map(k=>({k,nome:k,sub:'efeito',arte:svgFx(k,36,36),tem:save.anims.includes(k)}));
 const donas=save.guns.filter(k=>WEAPONS[k]);
 return SKINS_NIVEL[nivel].map((k,i)=>({k,nome:k,sub:`${donas.filter(g=>save.owned.includes(g+'|'+k)).length}/${donas.length} armas`,arte:svgArma(['fuzil','pistola','escopeta','fuzil'][i],k,84,34),tem:donas.every(g=>save.owned.includes(g+'|'+k))}));}
function sorteia(box,nivel){ // devolve o prêmio e já salva
 const um=l=>l[Math.random()*l.length|0],custo=PRECO[nivel],p=um(conteudo(box,nivel));let repetido=false,titulo=p.nome,arte=p.arte,ir;
 save.coins-=custo;
 if(box==='armas'){repetido=p.tem;if(!repetido)save.guns.push(p.k);ir=()=>({cat:WEAPONS[p.k].cat,arma:p.k,skin:null});}
 else if(box==='fx'){repetido=p.tem;if(!repetido)save.anims.push(p.k);}
 else{const donas=save.guns.filter(k=>WEAPONS[k]),faltam=donas.filter(g=>!save.owned.includes(g+'|'+p.k)),g=um(faltam.length?faltam:donas);
  repetido=!faltam.length;if(!repetido)save.owned.push(g+'|'+p.k);titulo=`${p.nome} · ${WEAPONS[g].name}`;arte=svgArma(g,p.k,84,34);ir=()=>({cat:WEAPONS[g].cat,arma:g,skin:p.k});}
 const volta=repetido?Math.round(custo*.4):0;save.coins+=volta;persist();return{titulo,arte,volta,ir,k:p.k};}
function loja(pn){
 const tabs=h('div','tabs-loja','',pn.el);
 for(const k in BOXES)bt(pn,tabs,'b-'+k,BOXES[k],()=>{if(pn.rolando)return;pn.box=k;pn.premio=null;pinta(pn);},pn.box===k?'on':'');
 const nv=h('div','boxes','',pn.el);
 for(const n of NIVEIS)bt(pn,nv,'n-'+n,`${NIVEL[n][0]}<br>🪙 ${PRECO[n]}`,()=>{if(pn.rolando)return;pn.nivel=n;pn.premio=null;pinta(pn);},pn.nivel===n?'on':'').style.setProperty('--c',NIVEL[n][1]);
 const tela=h('div','loja','',pn.el),cor=NIVEL[pn.nivel][1],itens=conteudo(pn.box,pn.nivel);
 const janela=h('div','janela','',tela),rolo=h('div','rolo','',janela),carta=i=>`<div style="--c:${cor}">${i.arte}<br>${i.nome||i.titulo}</div>`;
 const pr=pn.premio;rolo.innerHTML=pr?carta(pr):itens.map(carta).join('');if(pr)rolo.style.margin='0 auto';
 h('div','',pr?`<b>Ganhou: ${pr.titulo}</b>${pr.volta?` · repetido, voltaram ${pr.volta} moedas`:''}`:`Chance igual para cada item (${Math.round(100/itens.length)}%). Moedas só do jogo: ganhe jogando.`,tela);
 const acoes=h('div','','',tela);acoes.style.cssText='display:flex;gap:8px';
 bt(pn,acoes,'abrir',`ABRIR · 🪙 ${PRECO[pn.nivel]}`,()=>{
   if(pn.rolando||save.coins<PRECO[pn.nivel])return;audio=audio||new AudioContext();const p=sorteia(pn.box,pn.nivel);pn.rolando=true;pn.premio=null;pinta(pn);
   const r=pn.el.querySelector('.rolo'),j=r.parentElement;r.style.margin='';r.innerHTML=Array.from({length:30},(_,i)=>carta(i===25?p:itens[Math.random()*itens.length|0])).join('');
   void r.offsetWidth;const alvo=r.children[25];r.style.transition='transform 3.5s cubic-bezier(.1,.7,.15,1)';r.style.transform=`translateX(${j.clientWidth/2-alvo.offsetLeft-alvo.offsetWidth/2}px)`;
   for(let i=0,ms=0;i<16;i++)setTimeout(()=>beep(700,.04),ms+=40+i*11);
   setTimeout(()=>{pn.rolando=false;pn.premio=p;beep(1500,.5,'triangle');pinta(pn);},3700);},'acao').disabled=pn.rolando||save.coins<PRECO[pn.nivel];
 if(pr&&pr.ir)bt(pn,acoes,'ver','VER NO ARSENAL',()=>{Object.assign(pn,pr.ir(),{tela:'arsenal'});pinta(pn);});
 if(pr&&pn.box==='fx')bt(pn,acoes,'ver','VER NO COFRE',()=>{Object.assign(pn,{tela:'cofre',aba:'colecao',item:pr.k});pinta(pn);});
 const g=h('div','itens','',tela);
 for(const i of itens){const b=h('button',i.tem?'on':'',`${i.arte}${i.tem?'✔ ':''}${i.nome}<br><small>${i.sub}</small>`,g);b.disabled=true;b.style.cssText=`--c:${cor};opacity:1`;}}

// ===== CONTROLE NA TELA DIVIDIDA (um cursor por jogador) =====
const pads=()=>[...(navigator.getGamepads?.()||[])];
const bits=g=>g?g.buttons.map(b=>b.pressed||b.value>.4):[];
const botoes=pn=>[...pn.el.querySelectorAll('button')].filter(b=>!b.disabled&&b.getClientRects().length);
function marca(pn){if(!dual||pn.dev==='kb')return;const l=botoes(pn);let b=l.find(b=>b.dataset.k===pn.foco)||l.find(b=>b.classList.contains('on'))||l[0];
 l.forEach(x=>x.classList.toggle('foco',x===b));if(b)pn.foco=b.dataset.k;return b;}
function anda(pn,dx,dy){const l=botoes(pn),s=marca(pn);if(!s)return;const a=s.getBoundingClientRect(),cx=a.x+a.width/2,cy=a.y+a.height/2;let melhor,nota=1e9;
 for(const n of l){if(n===s)continue;const r=n.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(dx?(x-cx)*dx<=4:(y-cy)*dy<=4)continue;
  const eixo=dx?Math.max(0,dx>0?r.left-a.right:a.left-r.right):Math.max(0,dy>0?r.top-a.bottom:a.top-r.bottom);
  const lado=dx?Math.max(0,r.top-a.bottom,a.top-r.bottom):Math.max(0,r.left-a.right,a.left-r.right);
  const v=eixo+lado*3+(dx?Math.abs(y-cy):Math.abs(x-cx))*.3+(dx?Math.abs(x-cx):Math.abs(y-cy))*.1;if(v<nota){nota=v;melhor=n;}}
 if(melhor){pn.foco=melhor.dataset.k;marca(pn);melhor.scrollIntoView({block:'nearest',inline:'nearest'});}}
function controle(pn,agora){
 const g=pads()[+pn.dev.slice(1)];if(!g)return;const b=bits(g),a=pn.antes,solta=i=>a[i]&&!b[i];
 const ex=g.axes[0]||0,ey=g.axes[1]||0;
 const dx=b[15]||ex>.6?1:b[14]||ex<-.6?-1:0,dy=dx?0:b[13]||ey>.6?1:b[12]||ey<-.6?-1:0,dir=dx+','+dy;
 if(!dx&&!dy)pn.dir='';else if(dir!==pn.dir||agora>pn.rep){pn.rep=agora+(dir!==pn.dir?400:140);pn.dir=dir;anda(pn,dx,dy);}
 pn.antes=b;
 if(solta(0))marca(pn)?.click();else if(solta(1))pronto(pn);}
function quadro(agora){
 if(!paineis.length){girando=false;return;}requestAnimationFrame(quadro);
 if(state!=='menu'&&dual)return fecha();
 if(dual)for(const pn of [...paineis])if(pn.dev!=='kb'&&paineis.length)controle(pn,agora);
 desenha3d();}
addEventListener('keydown',e=>{if(e.code==='Escape'&&paineis.length){e.stopImmediatePropagation();fecha();}},true);

// ===== BOTÕES DO LOBBY =====
const liga=(onde,txt,fn)=>{const b=[...$(onde).children].find(b=>b.textContent.includes(txt));if(b)b.onclick=fn;};
liga('lado','LOJA',()=>abre('loja'));liga('baixo','COFRE',()=>abre('cofre'));liga('baixo','ARMAS',()=>abre('arsenal'));
$('shopBtn').onclick=()=>{audio=audio||new AudioContext();abre('loja');};

// ===== JOGADOR 2 NA PARTIDA E NO LOBBY =====
window.vesteJ2=a=>{
 if(!a._orig)a._orig={cores:a.mats.map(m=>m.color.getHex()),key:a.key};
 const antes=draft,L=save.p2.look;draft=L;dress(a);draft=antes;
 if(L.color==='Original'&&OUTFITS[L.shirt||L.outfit][0]==null)a.shirt.color.setHex(a._orig.cores[0]);
 const k=save.p2.weapon;if(mode!=='br'||state==='menu'){if(WEAPONS[k]){setWeapon(a,k);paint(a.gun,save.p2.equip[k]);}}};
window.tiraJ2=a=>{const o=a?._orig;if(!o)return;(a.deco||[]).forEach(d=>d.parent.remove(d));a.deco=[];a.tuft=null;a.hair.visible=true;a.legs.forEach(l=>l.pad.visible=true);
 if(a.shirt.map){a.shirt.map=null;a.shirt.needsUpdate=true;}a.mats.forEach((m,i)=>m.color.setHex(o.cores[i]));if(o.key&&WEAPONS[o.key])setWeapon(a,o.key);a._orig=null;};
const oArma=setWeapon;setWeapon=(f,k)=>{oArma(f,k);if(window.j2&&f===window.j2)paint(f.gun,save.p2.equip[k]);};
})();
