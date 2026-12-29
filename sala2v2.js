const rooms={},WINS=3;
const out=(w,m)=>w&&w.readyState===1&&w.send(JSON.stringify(m));
const all=(R,m,skip)=>R.p.forEach(w=>w!==skip&&out(w,m));
const team=s=>s<2?0:1;
const info=R=>R.p.forEach((w,i)=>out(w,{t:'qlobby',code:R.code,me:i,host:w===R.host,live:R.live,names:R.p.map(x=>x&&x.qname)}));
function round(R){R.a=[0,1,2,3].map(()=>({hp:100,down:false,rev:0,pos:null,f:false}));R.pause=false;all(R,{t:'qround',score:R.score});state(R);}
function state(R,hit){all(R,{t:'qhp',a:R.a.map(x=>[x.hp,x.down,x.rev]),hit});}
function check(R){for(const t of [0,1]){
  if(R.a.some((x,i)=>team(i)===t&&x.hp>0&&!x.down))continue;
  R.pause=true;R.score[1-t]++;
  if(R.score[1-t]>=WINS){R.live=false;all(R,{t:'qend',winner:1-t,score:R.score});info(R);}
  else setTimeout(()=>R.live&&round(R),3000);
  return;}}
function damage(R,v,d){const x=R.a[v];if(x.hp<=0)return;x.hp-=Math.min(x.hp,d);
  if(x.hp>0)return;
  if(!x.down&&R.a.some((y,i)=>i!==v&&team(i)===team(v)&&y.hp>0&&!y.down))Object.assign(x,{down:true,hp:100,rev:0});
  else x.down=false;}
setInterval(()=>{for(const R of Object.values(rooms)){if(!R.live||R.pause)continue;let ch=false;
  R.a.forEach((x,i)=>{if(!x.down)return;ch=true;
    const h=R.a.findIndex((y,j)=>j!==i&&team(j)===team(i)&&y.hp>0&&!y.down&&(!R.p[j]||y.f)&&x.pos&&y.pos&&Math.hypot(x.pos[0]-y.pos[0],x.pos[2]-y.pos[2])<1.8&&Math.abs(x.pos[1]-y.pos[1])<1.2);
    if(h>=0){x.rev+=.1/7; /* mesmo tempo para jogadores e bots */if(x.rev>=1)Object.assign(x,{down:false,hp:40,rev:0});}
    else{x.rev=0;x.hp-=.3;if(x.hp<=0){x.hp=0;x.down=false;}}});
  if(ch){state(R);check(R);}}},100);
function leave(ws){const R=ws.qroom;if(!R)return;ws.qroom=null;R.p[R.p.indexOf(ws)]=null;
  const rest=R.p.find(x=>x);if(!rest){R.live=false;delete rooms[R.code];return;}
  if(R.host===ws)R.host=rest;info(R);}
module.exports=(ws,m)=>{
  if(m.t==='qleave')return leave(ws);
  if(m.t==='qcreate'||m.t==='qjoin'){leave(ws);ws.qname=String(m.name||'Jogador').slice(0,14);let R=rooms[m.code];
    if(m.t==='qcreate'){let c;do c=String(1000+Math.random()*9000|0);while(rooms[c]);R=rooms[c]={code:c,p:[null,null,null,null],host:ws,live:false};}
    if(!R||R.live||!R.p.includes(null))return out(ws,{t:'qerr',msg:'Sala inexistente, cheia ou em partida'});
    R.p[R.p.indexOf(null)]=ws;ws.qroom=R;return info(R);}
  const R=ws.qroom;if(!R)return;const me=R.p.indexOf(ws);
  if(m.t==='qslot'&&!R.live&&R.p[m.s]===null){R.p[me]=null;R.p[m.s]=ws;return info(R);}
  if(m.t==='qstart'&&ws===R.host&&!R.live){R.live=true;R.score=[0,0];all(R,{t:'qstart',map:String(m.map)});return round(R);}
  if(!R.live)return;
  const who=ws===R.host&&[0,1,2,3].includes(m.who)&&!R.p[m.who]?m.who:me;m.who=who;
  if(m.t==='qs'){R.a[who].pos=m.p;R.a[who].f=!!m.f;}
  if(m.t==='qheal'&&!R.a[who].down&&R.a[who].hp>0){R.a[who].hp=Math.min(100,Math.max(R.a[who].hp,+m.hp||0));return state(R);}
  if(m.t==='qhit'&&!R.pause&&R.a[m.v]&&(m.v===who||team(m.v)!==team(who))){const d=Math.max(0,Math.min(100,+m.dmg||0));
    damage(R,m.v,d);state(R,{who,v:m.v,dmg:d,head:!!m.head});return check(R);}
  if(['qs','qfire','qice','qnade'].includes(m.t))all(R,m,ws);
};
