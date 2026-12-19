const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3460;
const WORLD=4000;
let players={},clients=new Set(),buildings=[],chat=[];
try{buildings=JSON.parse(fs.readFileSync(path.join(__dirname,'world.json')))}catch(e){}
function save(){fs.writeFileSync(path.join(__dirname,'world.json'),JSON.stringify(buildings))}
let seed=42;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}
let resources=[];
for(let i=0;i<260;i++)resources.push({id:'t'+i,type:'arbol',x:100+rnd()*(WORLD-200),y:100+rnd()*(WORLD-200),hp:3});
for(let i=0;i<140;i++)resources.push({id:'r'+i,type:'roca',x:100+rnd()*(WORLD-200),y:100+rnd()*(WORLD-200),hp:3});
for(let i=0;i<90;i++)resources.push({id:'b'+i,type:'arbusto',x:100+rnd()*(WORLD-200),y:100+rnd()*(WORLD-200),hp:2});
let animals=[];
const kinds=['conejo','ciervo','oveja','gallina'];
for(let i=0;i<60;i++)animals.push({id:'a'+i,kind:kinds[i%4],x:200+rnd()*(WORLD-400),y:200+rnd()*(WORLD-400),dx:0,dy:0,t:0});
setInterval(()=>{for(const a of animals){a.t--;if(a.t<=0){a.t=40+Math.random()*80;const ang=Math.random()*6.28,sp=a.kind==='conejo'?2.2:1.1;a.dx=Math.cos(ang)*sp;a.dy=Math.sin(ang)*sp} a.x=Math.max(50,Math.min(WORLD-50,a.x+a.dx));a.y=Math.max(50,Math.min(WORLD-50,a.y+a.dy))}},100);
function send(res,obj){res.write('data: '+JSON.stringify(obj)+'\n\n')}
function broadcast(obj){for(const c of clients)send(c,obj)}
setInterval(()=>{const now=Date.now();for(const id in players)if(now-players[id].ts>15000)delete players[id];
broadcast({type:'state',players:Object.values(players),animals,buildings})},200);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
http.createServer((req,res)=>{
 if(req.url==='/events'){res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});
  clients.add(res);send(res,{type:'init',resources,buildings,chat});req.on('close',()=>clients.delete(res));return}
 if(req.method==='POST'){let body='';req.on('data',c=>body+=c);req.on('end',()=>{
  let d={};try{d=JSON.parse(body)}catch(e){}
  if(req.url==='/update'&&d.id){players[d.id]={...d,ts:Date.now()}}
  if(req.url==='/gather'){const r=resources.find(r=>r.id===d.id);if(r&&r.hp>0){r.hp--;broadcast({type:'resource',id:r.id,hp:r.hp});
    if(r.hp<=0)setTimeout(()=>{r.hp=3;broadcast({type:'resource',id:r.id,hp:3})},30000)}}
  if(req.url==='/build'&&d.building){buildings.push(d.building);save();broadcast({type:'buildings',buildings})}
  if(req.url==='/chat'&&d.text){const m={name:String(d.name||'Jugador').slice(0,20),text:String(d.text).slice(0,140)};chat.push(m);chat=chat.slice(-30);broadcast({type:'chat',msg:m})}
  res.writeHead(200,{'Content-Type':'application/json'});res.end('{"ok":true}')});return}
 let file=req.url==='/'?'index.html':req.url.slice(1);
 const fp=path.join(__dirname,'public',file);
 if(fs.existsSync(fp)&&fs.statSync(fp).isFile()){res.writeHead(200,{'Content-Type':types[path.extname(fp)]||'text/plain'});res.end(fs.readFileSync(fp))}
 else{res.writeHead(404);res.end('No encontrado')}
}).listen(PORT,()=>console.log('Juego civilización en puerto '+PORT));
