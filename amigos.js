// NOME DO JOGADOR E LISTA DE AMIGOS (guardados neste aparelho; o servidor só diz quem está online)
(()=>{
const mkd=(tag,txt,css,pai)=>{const d=document.createElement(tag);d.textContent=txt;d.style.cssText=css;pai&&pai.append(d);return d;};
const painel=()=>{const f=mkd('div','','position:fixed;inset:0;z-index:100;background:#05060cf2;display:none;overflow:auto;text-align:center;padding:8vh 12px;color:#fff',document.body);
 for(const t of['keydown','keyup','mousedown'])f.addEventListener(t,e=>e.stopPropagation());return f;};
const B='font:inherit;padding:10px 16px;margin:4px;border-radius:8px';
save.amigos=save.amigos||[];let ws,online=[],ligado=false;
function conecta(){if(!location.protocol.startsWith('http'))return;
 try{ws=new WebSocket(location.origin.replace(/^http/,'ws'));}catch(e){return;}
 ws.onopen=()=>{ligado=true;ola();};
 ws.onclose=()=>{ligado=false;setTimeout(conecta,4000);lista();};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}
  if(m.t==='nomeOcupado'){save.nick='';persist();pede('Esse nome está em uso agora. Escolha outro.');}
  if(m.t==='online'){online=m.on;lista();}};}
const envia=m=>ws&&ws.readyState===1&&ws.send(JSON.stringify(m));
const ola=()=>{if(save.nick){envia({t:'oi',name:save.nick});pergunta();}};
const pergunta=()=>envia({t:'amigos',nomes:save.amigos});
const nome=painel();
function pede(aviso=''){nome.innerHTML='';nome.style.display='block';mkd('h2','ESCOLHA SEU NOME','',nome);mkd('p',aviso||'É por ele que os amigos te adicionam.','',nome);
 const i=mkd('input','',B,nome);i.maxLength=14;i.placeholder='Seu nome';
 const ok=()=>{const n=i.value.trim();if(n.length<3)return pede('Use pelo menos 3 letras.');save.nick=save.name=n;persist();nome.style.display='none';ola();};
 i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok();};mkd('button','OK',B,nome).onclick=ok;}
const am=painel();let caixa;
function lista(){if(am.style.display==='none')return;caixa.innerHTML='';
 if(!save.amigos.length)mkd('p','Nenhum amigo ainda.','',caixa);
 for(const n of save.amigos){const l=mkd('div',`${ligado?(online.includes(n.toLowerCase())?'🟢':'⚪'):'❔'} ${n} `,'margin:6px',caixa);
  mkd('button','Remover',B,l).onclick=()=>{save.amigos=save.amigos.filter(x=>x!==n);persist();lista();};}
 if(!ligado)mkd('p','Sem servidor: não dá pra ver quem está online.','opacity:.7',caixa);}
function abre(){am.innerHTML='';am.style.display='block';mkd('h2','AMIGOS','',am);mkd('p',`Seu nome: ${save.nick||save.name}`,'',am);
 const i=mkd('input','',B,am);i.maxLength=14;i.placeholder='Nome do amigo';
 const add=()=>{const n=i.value.trim();if(n&&n!==save.nick&&!save.amigos.includes(n)){save.amigos.push(n);persist();pergunta();}i.value='';lista();};
 i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')add();};mkd('button','Adicionar',B,am).onclick=add;
 caixa=mkd('div','','',am);mkd('button','FECHAR',B,am).onclick=()=>am.style.display='none';lista();pergunta();}
const lado=$('lado'),miss=[...lado.children].find(b=>b.textContent.includes('MISS')),bt2=document.createElement('button');
bt2.textContent='👥 AMIGOS';bt2.onclick=abre;miss.after(bt2);
setInterval(()=>{if(am.style.display!=='none')pergunta();},5000);
conecta();if(!save.nick)pede();
})();
