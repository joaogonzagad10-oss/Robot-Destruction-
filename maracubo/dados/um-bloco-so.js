// Data pack "Um Bloco Só" para o Maracubo. Zonolox Studios.
(()=>{
const X=0,Y=50,Z=0,R=(a,b)=>a+Math.random()*(b-a),FL=Math.floor;let ui=null,ne=0;
const rep=(...l)=>l.flatMap(([k,n])=>new Array(n).fill(k));
const FA=[
 {n:'Campo',q:40,b:rep(['grass',5],['dirt',4],['oak_log',7],['pequi_log',2],['sand',1],['clay',1]),m:['vaca','porco','ovelha','galinha'],c:[['oak_sapling',3],['bread',4],['seeds',5],['water_bucket',1],['apple',4]]},
 {n:'Pedreira',q:60,b:rep(['stone',9],['cobble',3],['coal_ore',4],['gravel',2],['copper_ore',2],['iron_ore',3],['oak_log',2],['dirt',1]),m:['porco','galinha','lobo','seco'],c:[['torch',12],['coal',8],['iron',3],['lava_bucket',1],['bread',3]]},
 {n:'Mata',q:60,b:rep(['ipe_log',4],['mogno_log',4],['moss',3],['mud',2],['clay',2],['melon',2],['pumpkin',2],['grass',3],['podzol',2],['stone',3],['iron_ore',2]),m:['capivara','tucano','onca','capivara'],c:[['ipe_sapling',2],['mogno_sapling',2],['cane',4],['berry',8],['corn_item',4]]},
 {n:'Gelo',q:60,b:rep(['snow',6],['packedice',4],['marble',4],['stone',4],['arau_log',3],['coal_ore',3],['iron_ore',3],['icebrick',1]),m:['pinguim','ovelha','lobo','caveira'],c:[['wool_w',6],['arrow',24],['bow',1],['bread',5],['iron',4]]},
 {n:'Chapada',q:60,b:rep(['redsand',4],['sandstone',4],['terra_o',3],['terra_r',3],['terra_y',3],['terra_w',2],['terra_b',2],['gold_ore',3],['copper_ore',2],['sand',2]),m:['cavalo','onca','aranha','cavalo'],c:[['saddle',1],['gold',4],['cactus',3],['apple',5],['glass',12]]},
 {n:'Fundo do Mar',q:70,b:rep(['sand',4],['gravel',2],['coralrock_o',4],['coralrock_p',4],['clay',3],['glass',2],['stone',3],['iron_ore',3],['gold_ore',2],['ruby_ore',1]),m:['tartaruga','jacare','capivara','pinguim'],c:[['water_bucket',2],['canoe',1],['glowstone',6],['ruby',2],['bread',6]]},
 {n:'Caverna Rica',q:70,b:rep(['slate',4],['stone',4],['coal_ore',3],['iron_ore',4],['gold_ore',4],['ruby_ore',3],['diamond_ore',2],['amethyst',3],['glowstone',2]),m:['seco','caveira','aranha','lobo'],c:[['diamond',2],['iron',8],['torch',24],['heart_b',1],['tnt',4]]},
 {n:'Fogo',q:80,b:rep(['obsidian',4],['coal_block',3],['iron_block',2],['gold_block',2],['diamond_ore',3],['ruby_ore',3],['glowstone',3],['redsand',2],['slate',3]),m:['mula','caveira','seco','aranha'],c:[['diamond',5],['obsidian',6],['gold',8],['ember',4],['tnt',8]]},
 {n:'Infinito',q:1e9,m:[],c:[['diamond_block',3],['coin',50],['glider',1],['heart_b',2]]}];
FA[8].b=FA.slice(0,8).flatMap(f=>f.b);FA[8].m=FA.slice(0,8).flatMap(f=>f.m);
const INI=['grass','dirt','oak_log','oak_log','dirt','oak_log','oak_log','grass','oak_log','oak_log','chest','oak_log','dirt','dirt'];
const S=()=>G.stats.umb||(G.stats.umb={n:0}),aqui=()=>G&&G.mapa==='umbloco';
const fase=n=>{let a=0;for(let i=0;i<FA.length;i++){if(n<a+FA[i].q)return {i,f:FA[i],d:n-a};a+=FA[i].q;}};
const val=k=>ID[k]===undefined?ID.stone:/_log$/.test(k)?ID[k]|256:ID[k];
function bau(f,ini){const l=new Array(27).fill(null);let j=4;const it=f.c.filter(c=>ITEMS[c[0]]),q=ini?it:it.filter(()=>Math.random()<.5).map(([k,n])=>[k,Math.max(1,Math.ceil(n*.5))]);for(const [k,n] of q.length?q:[['coin',5]]){l[j]={k,n:Math.min(n,ITEMS[k].max||64)};j+=2;}G.chests[X+','+Y+','+Z]=l;return ID.chest;}
function chao(){const L=[];for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){if(!a&&!b)continue;for(let y=Y+3;y>=Y-3;y--)if(B[idAt(X+a,y,Z+b)].solid&&idAt(X+a,y,Z+b)!==ID.barreira){if(!B[idAt(X+a,y+1,Z+b)].solid&&!B[idAt(X+a,y+2,Z+b)].solid)L.push([X+a+.5,y+1.05,Z+b+.5]);break;}}return L;}
function proximo(){const s=S();s.n++;const a=fase(s.n-1),c=fase(s.n);let v;if(c.i!==a.i){v=bau(c.f,true);UI.title('Fase '+(c.i+1)+': '+c.f.n,c.i===8?'Você zerou! Agora vem de tudo, pra sempre.':'Abriu um baú de presente!');SND.good();for(let i=0;i<40;i++)addPart({x:X+.5,y:Y+1.2,z:Z+.5,s:R(.06,.16),r:R(.4,1),g:R(.4,1),b:R(.4,1),l:1.4,L:1.4,vx:R(-5,5),vy:R(3,9),vz:R(-5,5),gr:1});save();}
  else{const k=s.n<INI.length?INI[s.n]:Math.random()<.035?'chest':c.f.b[FL(Math.random()*c.f.b.length)];v=k==='chest'?bau(c.f,s.n<INI.length):val(k);}
  setRaw(X,Y,Z,v);for(let i=0;i<5;i++)addPart({x:X+R(0,1),y:Y+1.05,z:Z+R(0,1),s:.07,r:1,g:.9,b:.5,l:.5,L:.5,vx:0,vy:R(.6,1.8),vz:0,gr:0});SND.pop&&SND.pop();
  if(s.n>=24&&s.n%11===0&&c.f.m.length){const L=chao();if(L.length>7&&G.ents.filter(e=>e.m&&!e.owner).length<14){const t=c.f.m[FL(Math.random()*c.f.m.length)];if(MOBS[t]&&!(MOBS[t].hostile&&(G.diff===0||G.creative))){const q=L[FL(Math.random()*L.length)];spawn(t,q[0],q[1],q[2],MOBS[t].hostile?{}:{keep:true});puff(q[0],q[1]+.5,q[2],10);}}}
  if(s.n===30&&window.CARAMELO)CARAMELO.chega();tela();}
function passo(){if(!aqui())return;{const p=G.p;if(p.y<Y-24&&!p.dead&&!G.creative&&!p.ride)damage(99,'Vazio',true);for(const e of G.ents)if(e.y<Y-34&&e.t!=='caramelo')e.rm=true;}const c=chunkAt(0,0);if(!c||!c.ready)return;const v=idAt(X,Y,Z);
  // o que o bloco solta pula pra cima dele, pra não cair no vazio
  for(const e of G.ents)if(e.t==='item'&&!e.umb&&e.age<.4&&Math.abs(e.x-X-.5)<1.1&&Math.abs(e.z-Z-.5)<1.1&&Math.abs(e.y-Y-.5)<1.3){e.umb=1;e.x=X+.5;e.z=Z+.5;e.y=Y+1.15;e.vx=e.vz=0;e.vy=1.6;e.pick=.05;}
  if(!v||v===ID.water||v===ID.lava)proximo();}
function comeca(){if(!aqui())return;G.keepInv=true;if(window.CARAMELO)CARAMELO.casa(()=>[X+.5,Y+1.1,Z+.5]);if(!S().ini){S().ini=1;setTimeout(()=>{if(aqui())toast('Quebre o bloco embaixo de você. Sempre nasce outro no lugar!',5200);},2600);}}
function hud(h){ui=null;if(!aqui())return;ui=el('div');ui.style.cssText='position:absolute;left:50%;top:38px;transform:translateX(-50%);width:min(250px,46vw);text-align:center;color:#fff;font-size:14px;font-weight:600;text-shadow:0 1px 3px #000;background:#120c08a8;padding:4px 9px 6px;pointer-events:none';h.append(ui);tela();}
function tela(){if(!ui||!ui.isConnected)return;ui.hidden=!!UI.p;const T=$('#title');ui.style.opacity=T&&T.classList.contains('v')?0:1;const s=S(),a=fase(s.n),w=a.i===8?100:a.d/a.f.q*100,t=`Fase ${a.i+1} · ${a.f.n} <small style="opacity:.85">${a.i===8?s.n+' blocos':a.d+'/'+a.f.q}</small><i style="display:block;height:6px;margin-top:3px;background:#0009;box-shadow:0 0 0 1px #000"><i style="display:block;height:6px;width:${w}%;background:#ffc42c"></i></i>`;if(ui.t!==t){ui.t=t;ui.innerHTML=t;}}
function gerar(){const m=new Map([[X&15|(Z&15)<<4|Y<<8,ID.grass],[X&15|(Z&15)<<4|(Y-1)<<8,ID.barreira]]);return new Map([[ck(0,0),m]]);}
window.UMBLOCO={S,FA,fase,proximo,chao};
CAAPORA_MOD({id:'umbloco',ligar(){},desligar(){},ganchos:{limpa(){ui=null;},comeca,passo,hud,tela},mapa:{gerar,mundo:()=>({flat:'vazio',diff:1,time:.06,spawn:[X,Y+1,Z],p:{x:X+.5,y:Y+1.05,z:Z+.5,yaw:0,pitch:.9},inv:[]})}});
})();
