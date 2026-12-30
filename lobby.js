(()=>{
const css=document.createElement('style');css.textContent=`
.inlobby #nav,.inlobby #title,.inlobby #menu>div:first-child{display:none!important}
.lb{position:fixed;z-index:6;display:none}.inlobby .lb{display:flex}
.lb button,#tela button{font-size:15px;padding:9px 14px;margin:2px}
#perfil{left:10px;top:8px;gap:8px;align-items:center;background:#000b;padding:6px 12px;border-radius:10px;cursor:pointer}
#lado{right:10px;top:60px;flex-direction:column}#topo{right:10px;top:6px}#baixo{left:10px;bottom:10px}
.inlobby #btn{right:12px;bottom:12px;top:auto;width:200px}
.inlobby #drawer{z-index:9}
#tela{display:none;position:fixed;inset:0;z-index:7;background:radial-gradient(circle at 75% 40%,#3b2a66,#0a0d18 70%);grid-template-columns:130px 1fr 38%;grid-template-rows:44px 1fr}
#tela h2{grid-column:1/-1;margin:6px 12px;display:flex;justify-content:space-between;font-size:22px}
#cat,#lista{overflow:auto;padding:4px}#cat button{display:block;width:95%}
#lista{display:flex;flex-wrap:wrap;align-content:flex-start}
#lista button{width:104px;min-height:70px}
#tela button.on{border-color:#ffc83d;background:#5b4200}
#tela button.trava{filter:grayscale(1) brightness(.45)}
#ver{overflow:auto;text-align:center}#ver #preview{width:auto;height:52vh;max-width:100%}
.st{display:grid;grid-template-columns:80px 1fr 60px;gap:6px;font-size:13px;text-align:left;padding:0 8px}
.st i{display:block;height:5px;margin-top:6px;background:#ffc83d}`;document.head.append(css);
const mk=(id,cls,html='')=>{const d=document.createElement('div');d.id=id;d.className=cls;d.innerHTML=html;document.body.append(d);return d;};
const bt=(p,t,f,cls='')=>{const b=document.createElement('button');b.innerHTML=t;b.className=cls;b.onclick=f;p.append(b);return b;};
const nav=i=>$('nav').children[i].click();
save.name=save.name||'Player';
if(save.weapon&&save.guns.includes(save.weapon)){choice.weapon=save.weapon;apply();}
const perfil=mk('perfil','lb');
perfil.onclick=()=>{const n=prompt('Seu apelido',save.name);if(n&&n.trim()){save.name=n.trim().slice(0,14);persist();paintP();}};
function paintP(){const p=level(),n=document.createElement('b');n.textContent=save.name;
 perfil.innerHTML=`<img src="${document.querySelector('#carga img')?.src||''}" width="40" height="40" style="border-radius:8px"><div>${n.outerHTML} · Nv ${p.l}<div style="width:120px;height:6px;background:#333"><div style="height:6px;width:${100*p.x/p.need}%;background:#ffc83d"></div></div>🪙 ${save.coins}</div>`;}
paintP();setInterval(()=>state==='menu'&&paintP(),1000);
const lado=mk('lado','lb'),baixo=mk('baixo','lb'),topo=mk('topo','lb');
bt(lado,'🛒 LOJA',()=>nav(2));bt(lado,'📋 MISSÕES',()=>nav(4));
bt(topo,'⚙️',()=>nav(7));
bt(baixo,'🧰 COFRE',()=>abrir('cofre'));bt(baixo,'🔫 ARMAS',()=>abrir('armas'));bt(baixo,'🎯 TREINO',()=>nav(6));

const tela=mk('tela','','<h2><span></span></h2><div id="cat"></div><div id="lista"></div><div id="ver"></div>');
bt(tela.querySelector('h2'),'✕',fechar);
const ver=tela.querySelector('#ver'),cat=tela.querySelector('#cat'),lista=tela.querySelector('#lista'),info=document.createElement('div');
let modo,aba,item,skin;
const veste=()=>{const t=model.rotation.y;apply();model.rotation.y=t;};
const copia=l=>({...l,acc:[...l.acc]});
function abrir(m){modo=m;openSec(null);tela.style.display='grid';ver.append($('preview'),info);
 tela.querySelector('span').textContent=m==='cofre'?'COFRE':'ARSENAL';
 aba=m==='cofre'?'outfit':WEAPONS[choice.weapon].cat;item=null;if(m==='cofre'){apply();model.rotation.y=Math.PI;}desenha();}
function limpaArma(){if(preview){pScene.remove(preview);preview=null;}if(model)model.visible=true;}
function fechar(){tela.style.display='none';draft=null;limpaArma();$('lobby').prepend($('preview'));apply();}
function desenha(){cat.innerHTML=lista.innerHTML=info.innerHTML='';modo==='cofre'?cofre():armas();}
const NOMES={outfit:'Conjunto',shirt:'Camisa',pants:'Calça',hair:'Cabelo',hat:'Chapéus',bag:'Mochilas',acc:'Acessórios',skin:'Pele'};
const VAZIO={outfit:'Padrão',shirt:'Padrão',pants:'Padrão',hat:'Nenhum',bag:'Nenhuma'};
function cofre(){
 for(const k in NOMES)bt(cat,NOMES[k],()=>{aba=k;item=null;draft=null;veste();desenha();},k===aba?'on':'');
 const peca=aba==='shirt'||aba==='pants',grupo=peca?'outfit':aba;
 const usa=v=>aba==='acc'?save.look.acc.includes(v):(peca?save.look[aba]||save.look.outfit:save.look[aba])===v;
 for(const v of CATS[grupo][1])bt(lista,(unlocked(grupo,v)?'':'🔒 ')+v+(usa(v)?'<br>✔ equipado':''),()=>{item=v;draft=copia(save.look);
   if(aba==='acc'){if(!draft.acc.includes(v))draft.acc.push(v);}else draft[aba]=v;if(aba==='outfit'){delete draft.shirt;delete draft.pants;}
   const t=model.rotation.y;apply();model.rotation.y=t;desenha();},(v===item?'on ':'')+(unlocked(grupo,v)?'':'trava'));
 if(!item)return;
 const tirar=usa(item)&&(aba==='acc'||VAZIO[aba]),livre=unlocked(grupo,item);
 bt(info,!livre?'BLOQUEADO · veja Missões':tirar?'RETIRAR':usa(item)?'EQUIPADO':'EQUIPAR',()=>{
   const l=copia(save.look);if(aba==='acc')l.acc=tirar?l.acc.filter(x=>x!==item):[...l.acc,item];else l[aba]=tirar?VAZIO[aba]:item;if(aba==='outfit'){delete l.shirt;delete l.pants;}
   save.look=l;draft=null;persist();veste();desenha();}).disabled=!livre;
}
const TIPOS={fuzil:'Fuzis',escopeta:'Espingardas',pistola:'Pistolas'};
function armas(){
 for(const k in TIPOS)bt(cat,TIPOS[k],()=>{aba=k;item=null;desenha();},k===aba?'on':'');
 const todas=Object.keys(WEAPONS).filter(k=>WEAPONS[k].cat===aba);
 if(!item){item=todas.includes(choice.weapon)?choice.weapon:todas[0];skin=save.equip[item]||null;}
 const tem=save.guns.includes(item),temSkin=!skin||save.owned.includes(item+'|'+skin),w=WEAPONS[item];
 for(const k of todas){const ok=save.guns.includes(k);bt(lista,(ok?'':'🔒 ')+WEAPONS[k].name,()=>{item=k;skin=save.equip[k]||null;desenha();},(k===item?'on ':'')+(ok?'':'trava'));}
 lista.insertAdjacentHTML('beforeend','<div style="width:100%">Skins</div>');
 for(const n of[null,...Object.keys(SKINS)]){const ok=!n||save.owned.includes(item+'|'+n);bt(lista,(ok?'':'🔒 ')+(n||'Original'),()=>{skin=n;desenha();},(n===skin?'on ':'')+(ok?'':'trava'));}
 limpaArma();view(item,skin);preview.rotation.y=Math.PI/2;
 const linha=(n,v,max,t)=>`<span>${n}</span><span><i style="width:${Math.min(100,100*v/max)}%"></i></span><span>${t}</span>`;
 info.innerHTML=`<div class="st">${linha('Dano',w.body*w.pellets,75,w.body*w.pellets)}${linha('Cadência',1/w.rate,10,(1/w.rate).toFixed(1)+'/s')}${linha('Precisão',.08-w.spread,.08,Math.round(100*(1-w.spread/.08))+'%')}${linha('Recarga',3.5-w.reload,3.5,w.reload+'s')}${linha('Munição',w.mag,30,w.mag)}</div>`;
 const usando=choice.weapon===item&&(save.equip[item]||null)===skin;
 bt(info,!tem?'BLOQUEADA · Caixa de armas':!temSkin?'SKIN BLOQUEADA · Caixa de skins':usando?'EQUIPADO':'EQUIPAR',()=>{
   choice.weapon=save.weapon=item;save.equip[item]=skin;persist();limpaArma();apply();desenha();}).disabled=!tem||!temSkin||usando;
}
})();
(()=>{
const css=document.createElement('style');css.textContent=`#mpOpen,#sala2v2{display:none!important}
#lado{left:10px;right:auto;top:80px}
#sq{right:12px;bottom:166px}#modo{right:12px;bottom:102px;width:200px}#modo button{width:100%;background:linear-gradient(90deg,#12307a,#6a1f6e);border-color:#ffc83d}
#sq button.on,#esc button.on{background:#ffc83d;color:#201000}
#esc,#conta{position:fixed;inset:0;z-index:13;display:none;text-align:center;background:#000b}
#esc{flex-direction:column;align-items:center;justify-content:center;gap:8px}#esc button,#esc select{width:240px;font-size:18px;padding:10px}
#conta div{margin:0 auto;width:260px;background:#ffc83d;color:#201000;text-shadow:none;padding:8px;border-radius:0 0 14px 14px;font-size:30px}`;document.head.append(css);
const mk=(id,cls='')=>{const d=document.createElement('div');d.id=id;d.className=cls;document.body.append(d);return d;};
const bt=(p,t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;p.append(b);return b;};
const MODOS={rank:'🏆 RANQUEADA',v1:'⚔️ 1 v 1',v2:'👥 2 v 2'};
save.rp=save.rp||0;let modo=save.sel||'rank';window.squad=save.squad||1;
const sq=mk('sq','lb'),card=mk('modo','lb'),esc=mk('esc'),conta=mk('conta');
let duplas=[];
function time(){duplas.forEach(c=>scene.remove(c));duplas=[];const j2=window.juntos&&window.vesteJ2;if(j2)window.vesteJ2(bot);
 for(let i=0;i<(window.juntos?1:modo==='rank'?window.squad-1:0);i++){const c=bot.group.clone();c.position.set(player.pos.x+[1.2,-1.2,2.2][i],0,player.pos.z+.5);c.rotation.set(0,0,0);c.visible=true;scene.add(c);duplas.push(c);}
 if(j2){duplas.forEach(c=>c.traverse(o=>{if(o.isMesh)o.material=o.material.clone();}));window.tiraJ2(bot);}}
const antes=lobbyFrame;lobbyFrame=()=>{antes();duplas.forEach(c=>c.visible=state==='menu');};
function pinta(){sq.innerHTML=card.innerHTML='';
 if(modo==='rank')[[1,'SOLO'],[2,'DUO'],[4,'SQUAD']].forEach(([n,t])=>{bt(sq,t,()=>{window.squad=save.squad=n;persist();pinta();}).className=n===window.squad?'on':'';});
 bt(card,`${MODOS[modo]} · ${save.rp} pts ▾`,()=>{esc.style.display='flex';});time();}
for(const k in MODOS)bt(esc,MODOS[k],()=>{modo=save.sel=k;persist();esc.style.display='none';pinta();});
const sel=document.createElement('select');sel.innerHTML=Object.entries(MAPS).map(([k,m])=>`<option value="${k}">Mapa (bots): ${m.name}</option>`).join('');sel.value=mapId;sel.onchange=()=>pickMap(sel.value);esc.append(sel);
bt(esc,'VOLTAR',()=>esc.style.display='none');
let timer=0;
function contar(m){let s=10;openSec(null);conta.style.display='block';
 const fim=()=>{clearInterval(timer);conta.style.display='none';};
 const mostra=()=>{conta.innerHTML=`<div>PARTIDA EM 00:${String(s).padStart(2,'0')} </div>`;bt(conta.firstChild,'✕',fim);};mostra();
 clearInterval(timer);timer=setInterval(()=>{if(--s>0){beep(600,.08);return mostra();}fim();if(state!=='menu')return;
  audio=audio||new AudioContext();training=false;mode=m;mine=theirs=0;clearStats();pickMap(mapId);resetRound();state='pause';menu('Partida pronta','Entrar na partida');
  if(matchMedia('(pointer:coarse)').matches)$('btn').onclick();},1000);}
window.contar=contar;window.pintaTime=pinta;
const jogar=$('btn').onclick;
$('btn').onclick=()=>{if(state!=='menu')return jogar();audio=audio||new AudioContext();
 if(modo==='rank')return contar('br');
 (modo==='v1'?window.abrirMP:window.abrir2v2)();};
document.addEventListener('click',e=>{if(e.target.id==='mpBot')contar('1v1');});
window.fimBR=(won,place)=>{save.rp=Math.max(0,save.rp+(won?50:Math.max(-10,20-place)));persist();pinta();};
pinta();
})();
(()=>{
$('preview').style.touchAction='none';
const css=document.createElement('style');css.textContent=`#esc{flex-direction:row;flex-wrap:wrap;align-content:center;background:#05060cf2;gap:8px}
#esc button.c{width:31vw;height:62vh;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:12px;text-align:left;font-size:clamp(15px,3vw,28px);border:2px solid #fff3}
#esc button.c i{align-self:center;margin:auto;font-style:normal;font-size:clamp(50px,13vw,120px);filter:drop-shadow(0 6px 10px #000)}
#esc button.c small{font-size:13px;opacity:.85;border-top:3px solid #ffc83d}
#esc>button:not(.c),#esc select{width:220px;font-size:14px}`;document.head.append(css);
const esc=$('esc');
[['🪂','BR RANQUEADA','Solo, Duo ou Squad','#e08a00,#3a1c05'],['⚔️','1 v 1','Online','#1d6fd8,#2a0b45'],['👥','2 v 2','Online · times de 2','#c5283d,#101a45']].forEach(([i,t,s,c],n)=>{
 const b=esc.children[n];b.className='c';b.style.background=`linear-gradient(160deg,${c})`;b.innerHTML=`<i>${i}</i><b>${t}</b><small>${s}</small>`;});
const tr=document.createElement('button');tr.textContent='🎯 TREINAMENTO';tr.onclick=()=>{esc.style.display='none';$('nav').children[6].click();};esc.append(tr);
})();
(()=>{
const css=document.createElement('style');css.textContent=`#faixa{display:flex;gap:10px;width:100%;box-sizing:border-box;padding:0 12px;overflow-x:auto;scroll-snap-type:x proximity;touch-action:pan-x}
#faixa button.c{flex:0 0 42vw;width:42vw;scroll-snap-align:start;user-select:none}#dica{width:100%;color:#ffc83d}`;document.head.append(css);
const esc=$('esc'),faixa=document.createElement('div'),dica=document.createElement('div');faixa.id='faixa';dica.id='dica';dica.textContent='⬅ arraste para o lado ➡';
faixa.append(...esc.querySelectorAll('button.c'));esc.prepend(faixa,dica);
let x=null,ini=0,andou=false;
faixa.onpointerdown=e=>{x=e.clientX;ini=faixa.scrollLeft;andou=false;};
faixa.onpointermove=e=>{if(x===null)return;if(Math.abs(e.clientX-x)>8)andou=true;if(e.pointerType==='mouse'&&andou){faixa.style.scrollSnapType='none';faixa.scrollLeft=ini-(e.clientX-x);}};
addEventListener('pointerup',()=>x=null);
faixa.onwheel=e=>{faixa.scrollLeft+=e.deltaY;e.preventDefault();};
[...faixa.children].forEach((b,n)=>{const escolhe=b.onclick;
 if(n)b.querySelector('small').textContent=n===1?'Contra bots ou com players':'Times com bots ou com players';
 b.onclick=()=>{if(andou){andou=false;return;}
  escolhe();if(n)$('btn').onclick();};});
})();
(()=>{
const tela=document.createElement('div');tela.id='quem';tela.style.cssText='display:none;position:fixed;inset:0;z-index:13;background:#05060cf2;flex-direction:column;align-items:center;justify-content:center;gap:12px';document.body.append(tela);
const antes=$('btn').onclick;
function bt(t,f){const b=document.createElement('button');b.textContent=t;b.style.width='min(360px,90vw)';b.onclick=f;tela.append(b);}
$('btn').onclick=()=>{const m=save.sel;if(state!=='menu'||!m||m==='rank')return antes();
 audio=audio||new AudioContext();tela.innerHTML=`<h2>${m==='v1'?'1 v 1':'2 v 2'}</h2>`;tela.style.display='flex';
 const fecha=()=>tela.style.display='none';
 bt('🤖 CONTRA BOTS',()=>{fecha();window.contar(m==='v1'?'1v1':'2v2');});
 bt('🧑 COM PLAYERS · sala com código',()=>{fecha();antes();});
 bt('VOLTAR',fecha);};
})();
