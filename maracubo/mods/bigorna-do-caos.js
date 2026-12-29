// Mod "Bigorna do Caos" para o Caapora. Zonolox Studios.
// O primeiro item é a base da arma; o segundo dá o poder. Todo par funciona.
(()=>{
const R=(a,b)=>rnd(a,b);
// ---------- efeitos ----------
const perto=(x,y,z,r,f,fora)=>{for(const e of G.ents)if(e.m&&!e.dead&&e!==fora&&!e.owner&&Math.hypot(e.x-x,e.y+e.h/2-y,e.z-z)<r)f(e);};
const dano=(e,n,kx=0,kz=0)=>{if(e.dead)return;e.inv=0;hitMob(e,n,kx,kz,true);};
const solta=(x,y,z,c,n=10,v=3,o={})=>{for(let i=0;i<n;i++)addPart(Object.assign({x:x+R(-.3,.3),y:y+R(-.3,.3),z:z+R(-.3,.3),s:R(.05,.13),r:c[0],g:c[1],b:c[2],l:R(.4,.9),L:.9,vx:R(-v,v),vy:R(0,v),vz:R(-v,v),gr:.4},o));};
const chefe=e=>e.t==='boi';
const FX={
  explode:(e,r=2.3)=>{G.p.inv=Math.max(G.p.inv||0,.35);const v=[G.p.vx,G.p.vy,G.p.vz];explode(e.x,e.y+.5,e.z,r,true);G.p.vx=v[0];G.p.vy=v[1];G.p.vz=v[2];},
  estalo:e=>{SND.boom(.35);solta(e.x,e.y+.6,e.z,[1,.7,.2],26,5);perto(e.x,e.y,e.z,3.2,o=>dano(o,5,(o.x-e.x)*3,(o.z-e.z)*3));},
  fogo:(e,t=5)=>{if(!e.dead)e.cFogo=t;SND.fizz();solta(e.x,e.y+.6,e.z,[1,.55,.12],14,2,{gr:0});},
  gelo:(e,t=6)=>{if(!e.dead&&!chefe(e))e.cGelo=t;SND.mat('glass',.7);solta(e.x,e.y+e.h/2,e.z,[.8,.95,1],18,2);},
  sono:(e,t=9)=>{if(!e.dead&&!chefe(e)){e.cSono=t;e.mad=0;e.flee=0;}SND.tone(420,180,.6,.15,'sine');},
  teia:(e,t=6)=>{if(!e.dead&&!chefe(e))e.cTeia=t;SND.mat('cloth');solta(e.x,e.y+.3,e.z,[.95,.95,.95],16,1.5);},
  tonto:(e,t=6)=>{if(!e.dead&&!chefe(e))e.cTonto=t;SND.tone(900,300,.4,.15,'triangle');},
  voa:(e,v=15)=>{if(chefe(e))return;e.vy=v;e.onG=false;e.cAlto=.01;SND.tone(200,900,.3,.2,'triangle');solta(e.x,e.y,e.z,[1,1,1],12,3);},
  vento:(e,f=20)=>{const a=F.fwd;e.vx+=a[0]*f;e.vz+=a[2]*f;if(!chefe(e))e.vy=6;SND.noise(700,1,.3,.5,'bandpass',200);puff(e.x,e.y+.5,e.z,14);},
  raio:(e,n=6)=>{let a=[e.x,e.y+e.h/2,e.z],k=0;SND.tone(1800,200,.18,.25,'square',4000);perto(e.x,e.y,e.z,7,o=>{if(k++>3)return;const b=[o.x,o.y+o.h/2,o.z];for(let i=0;i<=10;i++)addPart({x:lerp(a[0],b[0],i/10)+R(-.12,.12),y:lerp(a[1],b[1],i/10)+R(-.12,.12),z:lerp(a[2],b[2],i/10)+R(-.12,.12),s:.07,r:.6,g:.9,b:1,l:.3,L:.3,vx:0,vy:0,vz:0,gr:0});dano(o,n);a=b;},e);solta(...a,[.7,.95,1],12,3);},
  trovao:e=>{G.flash=1;SND.thunder();for(let i=0;i<60;i++)addPart({x:e.x+Math.sin(i*1.7)*.35,y:e.y+i*.3,z:e.z+Math.cos(i*2.3)*.35,s:R(.12,.24),r:.85,g:.95,b:1,l:R(.2,.45),L:.4,vx:0,vy:0,vz:0,gr:0});dano(e,12);perto(e.x,e.y,e.z,3,o=>dano(o,6),e);G.shake=Math.max(G.shake,.6);},
  esmaga:(e,n=4)=>{SND.land();G.shake=Math.max(G.shake,.5);puff(e.x,e.y+.2,e.z,16,[.75,.7,.65]);perto(e.x,e.y,e.z,3,o=>{dano(o,n,(o.x-e.x)*3,(o.z-e.z)*3);if(!chefe(o))o.cTonto=2;});},
  cura:(n=2,f=1)=>{const p=G.p;if(G.creative)return;p.hp=Math.min(20,p.hp+n);p.food=Math.min(20,p.food+f);UI.bars();solta(p.x,p.y+1.2,p.z,[1,.35,.45],8,1.4,{gr:0});},
  sangra:(e,t=5)=>{if(!e.dead)e.cSangra=t;},
  medo:(e,t=8)=>{if(chefe(e))return;e.flee=t;e.mad=0;if(e.m.hostile){e.cPaz=t;}SND.tone(500,90,.7,.25,'sawtooth',900);solta(e.x,e.y+e.h,e.z,[.6,.3,.9],16,2,{gr:0});},
  amor:e=>{if(chefe(e)||e.dead)return;for(let i=0;i<8;i++)heart(e);if(e.m.hostile||e.m.neutral){e.m=Object.assign({},e.m,{hostile:0,neutral:0,shoot:0,agro:0,dmg:0});e.mad=0;e.keep=true;toast(e.m.n+' virou da paz!');}SND.good();},
  filhote:(e,t)=>{if(G.ents.filter(o=>o.m).length>45)return;const m=MOBS[t];if(!m)return;const o=spawn(t,e.x+R(-1,1),e.y+.3,e.z+R(-1,1),{baby:!m.hostile&&!m.fly&&!m.sea});o.vy=6;SND.pop();puff(o.x,o.y+.5,o.z,8);},
  moeda:(e,a=1,b=2)=>{dropItem('coin',ri(a,b),e.x,e.y+.8,e.z);SND.tone(1200,1800,.12,.15,'triangle');solta(e.x,e.y+e.h,e.z,[1,.85,.25],8,2);},
  saque:e=>{const d=e.m.drops||[];if(d.length&&Math.random()<.5){const q=pick(d);dropItem(q[0],1,e.x,e.y+.6,e.z);}},
  onda:e=>{SND.splash(.7);solta(e.x,e.y+.5,e.z,[.35,.65,1],34,4.5);const a=F.fwd;perto(e.x,e.y,e.z,3.4,o=>{o.vx+=a[0]*13;o.vz+=a[2]*13;if(!chefe(o))o.vy=5;o.cFogo=0;});},
  colapso:e=>{SND.boom(.6);G.shake=1;solta(e.x,e.y+.3,e.z,[1,.2,.25],30,5);perto(e.x,e.y,e.z,6,o=>{if(chefe(o))return dano(o,8);dano(o,5,(o.x-e.x)*2,(o.z-e.z)*2);o.vy=13;o.cAlto=.01;});},
};
// ---------- poder de cada item (vale para qualquer item do jogo, até de outros mods) ----------
// [nome que entra na arma, explicação, cor, golpe(alvo), extras]
const P=(n,d,c,f,x={})=>Object.assign({n,d,c,f},x);
const tem=(k,...l)=>l.some(q=>k===q),RX=(k,r)=>r.test(k);
function poder(k){const it=ITEMS[k]||{},b=it.block!==undefined?B[it.block]:null;
  if(k==='tnt')return P('do Estouro','Explode a cada golpe.',[1,.35,.2],e=>FX.explode(e));
  if(k==='luva'||RX(k,/^nucleo_/))return P('do Colapso','Joga tudo em volta pro alto.',[1,.2,.3],FX.colapso,{b:4});
  if(tem(k,'heart_b','totem'))return P('do Boitatá','Queima e solta bolas de fogo ao usar.',[1,.5,.1],e=>FX.fogo(e,8),{b:7,tiro:'fogo'});
  if(tem(k,'gunpowder'))return P('da Pólvora','Estala e fere quem está perto.',[1,.7,.3],FX.estalo);
  if(it.egg)return P('da Ninhada','Cada golpe faz nascer: '+MOBS[it.egg].n+'.',[1,.9,.6],e=>FX.filhote(e,it.egg));
  if(tem(k,'bed')||RX(k,/^wool_/))return P('da Soneca','Quem apanha dorme na hora.',[.6,.6,1],e=>FX.sono(e));
  if(tem(k,'lava_bucket','lighter','torch','ember','coal','coal_block','furnace','lantern','jack')||RX(k,/_ember$/))return P('de Fogo','Deixa o alvo em chamas.',[1,.5,.12],e=>FX.fogo(e),{derrete:k==='lava_bucket'||k==='furnace'});
  if(tem(k,'snow','snowball','snowlayer','snowgrass')||RX(k,/ice/))return P('do Gelo','Congela por 6 segundos.',[.65,.92,1],e=>FX.gelo(e));
  if(tem(k,'feather','egg','chicken'))return P('das Penas','Manda o alvo pro alto.',[1,1,1],e=>FX.voa(e));
  if(tem(k,'string','vine','ladder'))return P('da Teia','Gruda o alvo no chão.',[.9,.9,.9],e=>FX.teia(e));
  if(RX(k,/mush/)||k==='stew')return P('do Cogumelo','Deixa o alvo tonto, rodando.',[.9,.3,.5],e=>FX.tonto(e),{});
  if(tem(k,'cactus','berrybush','bone'))return P('dos Espinhos','O alvo perde vida aos poucos.',[.4,.8,.35],e=>FX.sangra(e),{b:2});
  if(tem(k,'glider','leather','saddle'))return k==='saddle'?P('do Peão','Pode domar o bicho no susto.',[.7,.4,.2],e=>{if(e.m.tame&&Math.random()<.4){e.owner=true;e.keep=true;e.mad=0;for(let i=0;i<8;i++)heart(e);toast(e.m.n+' agora é seu companheiro!');}}):P('da Ventania','Empurra o alvo pra bem longe.',[.8,.95,.9],e=>FX.vento(e));
  if(tem(k,'copper','raw_copper','copper_block','compass','crystal','amethyst','glowstone','spawnlamp'))return P('do Raio','A faísca pula entre os bichos.',[.5,.9,1],e=>FX.raio(e),{b:1});
  if(tem(k,'coin','gold','raw_gold','gold_block','gold_ore','goldbrick')||RX(k,/_gold$/))return P('da Fortuna','Arranca moedas a cada golpe.',[1,.83,.2],e=>FX.moeda(e),{b:1});
  if(RX(k,/diamond|ruby/))return P('de Joia','Corta muito mais forte.',[.4,.95,.95],e=>solta(e.x,e.y+e.h/2,e.z,[.5,1,1],10,3),{b:8});
  if(tem(k,'bow','arrow'))return P('das Flechas','Atira flechas ao usar.',[.75,.55,.3],()=>{},{b:1,tiro:'flecha'});
  if(tem(k,'fish','water_bucket','bucket','kelp','seagrass','cane','canoe','lily')||RX(k,/coral|sponge/))return P('da Maré','Solta uma onda que arrasta tudo.',[.3,.6,1],FX.onda);
  if(tem(k,'chest','book','bookshelf','paper'))return P('do Colecionador','Faz o bicho soltar itens apanhando.',[.8,.6,.35],FX.saque);
  if(it.food||tem(k,'melon','pumpkin','coconut','hay','sugar','bowl'))return P('do Banquete','Cada golpe cura você.',[1,.4,.5],()=>FX.cura());
  if(b&&(b.flower||b.sapling)||RX(k,/_sapling$|poppy|tulip|sunflower|bluebell|lavender|hibiscus/))return P('do Amor','Transforma inimigo em amigo.',[1,.5,.75],FX.amor);
  if(RX(k,/glass|flint|shears/))return P('dos Cacos','Corta e faz sangrar.',[.85,.95,1],e=>{FX.sangra(e,4);SND.mat('glass',.6);},{b:4});
  if(it.tool||it.armor!==undefined||RX(k,/iron/))return P('com Aço Extra','Mais dano e dura muito mais.',[.85,.87,.95],e=>spark(e.x,e.y+.7,e.z,[1,.95,.7],8,3),{b:5,du:2.5});
  if(RX(k,/obsidian|_block$/))return P('Esmaga-Osso','Bate tão forte que treme o chão.',[.5,.4,.7],e=>FX.esmaga(e,7),{b:4});
  if(b&&b.mat==='stone'||RX(k,/brick/))return P('da Avalanche','Atordoa quem está em volta.',[.7,.7,.72],e=>FX.esmaga(e,3),{b:2});
  if(b&&['dirt','sand','grass','snow'].includes(b.mat)||tem(k,'clay_ball'))return P('da Poeira','Joga terra no olho: o alvo se perde.',[.75,.6,.4],e=>{FX.tonto(e,4);puff(e.x,e.y+e.h*.8,e.z,16,[.7,.55,.38]);});
  if(b&&b.leaf||b&&b.mat==='plant'||RX(k,/seeds|wheat/))return P('da Mata','Cura você e prende o alvo com raízes.',[.4,.8,.35],e=>{FX.teia(e,3);FX.cura(1,0);});
  if(k==='bigorna')return P('do Caos','Sorteia um poder diferente a cada golpe.',[.7,.3,1],e=>{const l=['explode','fogo','gelo','sono','voa','vento','raio','esmaga','colapso','tonto','moeda'];FX[pick(l)](e);},{b:3});
  return P('do Lenhador','Pancada bruta que empurra longe.',[.7,.5,.3],e=>FX.vento(e,9),{b:3});}

// ---------- combinações secretas ----------
const S=(a,b,n,d,c,f,x={})=>Object.assign({ra:a,rb:b,n,d,c,f},x);
const SECRETAS=[
  S(/^sword_/,/^(chicken|chicken_c|egg|egg_galinha)$/,'Espada Galinácea','Cada golpe solta duas galinhas.',[1,.95,.8],e=>{FX.filhote(e,'galinha');FX.filhote(e,'galinha');},{b:3}),
  S(/^bow$/,/^bed$/,'Arco dos Sonhos','Bota todo mundo em volta pra dormir.',[.6,.55,1],e=>{FX.sono(e,14);perto(e.x,e.y,e.z,5,o=>FX.sono(o,14));}),
  S(/^bow$/,/^tnt$/,'Arco Kabum','Flechas que explodem grandão.',[1,.35,.15],e=>FX.explode(e,3.6)),
  S(/^axe_/,/^copper/,'Machado do Trovão','Cai um raio do céu a cada golpe.',[.6,.9,1],FX.trovao,{b:4}),
  S(/^shovel_/,/^mush/,'Pá Catapulta','Manda o bicho pra perto das nuvens.',[.9,.4,.5],e=>FX.voa(e,27)),
  S(/^stick$/,/^diamond_block$/,'Graveto Supremo','Parece um graveto. Não é um graveto.',[.6,1,1],e=>{FX.esmaga(e,6);solta(e.x,e.y+1,e.z,[.6,1,1],30,6);},{dmg:70,du:9}),
  S(/^bread$/,/^diamond$/,'Baguete de Diamante','O pão mais duro do Brasil.',[.8,.95,.8],e=>{FX.cura(1,1);solta(e.x,e.y+1,e.z,[.95,.8,.5],12,3);},{dmg:18,du:4}),
  S(/^pick_/,/^lava_bucket$/,'Picareta Vulcânica','O minério já sai derretido. Queima os bichos.',[1,.45,.1],e=>FX.fogo(e,9),{derrete:1,b:3,sp:1.6}),
  S(/^sword_/,/^heart_b$/,'Lâmina do Boitatá','Golpe de fogo e rajada de três bolas.',[1,.5,.1],e=>{FX.fogo(e,10);FX.estalo(e);},{b:12,tiro:'fogo3',du:3}),
  S(/^fish/,/iron|^sword_/,'Peixe-Espada','Molhado, fedido e muito afiado.',[.5,.75,1],e=>{FX.onda(e);SND.mat('water');},{dmg:15,du:3}),
  S(/^(pumpkin|jack)$/,/^(stick|bone|torch)$/,'Abóbora Assombrada','Todo mundo foge gritando.',[1,.55,.15],e=>{FX.medo(e);perto(e.x,e.y,e.z,8,o=>FX.medo(o));},{b:3}),
  S(/^coin$/,/^gold/,'Moeda da Sorte','Chuva de moedas. Às vezes sai diamante.',[1,.85,.25],e=>{FX.moeda(e,2,7);if(Math.random()<.06)dropItem('diamond',1,e.x,e.y+1,e.z);},{b:3}),
  S(/^hoe_/,/^(glider|feather)$/,'Enxada Foguete','Bate no bicho e joga VOCÊ pro alto.',[.8,.95,1],()=>{const p=G.p;p.vy=19;p.onG=false;E.semQueda=6;SND.noise(500,.8,.6,.6,'bandpass',2200);},{b:3}),
  S(/^(sword_|stick$|string$)/,/^saddle$/,'Laço do Peão','Doma na hora qualquer bicho domável.',[.75,.45,.2],e=>{if(e.m.tame&&!e.owner){e.owner=true;e.keep=true;e.mad=0;e.hp=e.maxhp;if(e.dead)e.dead=0;for(let i=0;i<9;i++)heart(e);SND.good();toast(e.m.n+' agora é seu companheiro!');}else FX.teia(e,5);},{dmg:.5}),
  S(/^melon/,/^(tnt|gunpowder)$/,'Melancia Bomba','Use pra arremessar. Faz um estrago doce.',[.95,.3,.35],e=>FX.explode(e,2.6),{tiro:'bomba'}),
  S(/^snowball$/,/ice/,'Nevasca de Bolso','Congela tudo num raio enorme.',[.7,.93,1],e=>{FX.gelo(e,9);perto(e.x,e.y,e.z,9,o=>FX.gelo(o,9));},{b:2}),
  S(/^popcorn$/,/ember$|^lava_bucket$|^torch$|^lighter$|^coal$/,'Pipoca Atômica','Estoura, estoura e estoura de novo.',[1,.9,.55],e=>{for(let i=0;i<4;i++)setTimeout(()=>{if(G&&mode==='play')FX.estalo({x:e.x+R(-1.5,1.5),y:e.y,z:e.z+R(-1.5,1.5)});},i*160);},{b:2}),
  S(/^moqueca$/,/^(tnt|gunpowder|heart_b|ember)$/,'Moqueca Nuclear','Apimentada demais. Cura você e explode o resto.',[1,.6,.15],e=>{FX.cura(6,6);FX.explode(e,4.2);},{b:6}),
  S(/^(capivara|egg_capivara)$/,/./,'Capivara de Bolso','Invoca a tropa da capivara.',[.65,.45,.28],e=>{for(let i=0;i<3;i++)FX.filhote(e,'capivara');FX.sono(e,5);},{b:2}),
  S(/^bigorna$/,/^bigorna$/,'Caos Total','Três poderes sorteados por golpe.',[.75,.3,1],e=>{for(let i=0;i<3;i++)FX[pick(['explode','fogo','gelo','sono','voa','vento','raio','trovao','esmaga','colapso','moeda'])](e);},{dmg:14,du:9}),
];
const secreta=(a,b)=>SECRETAS.findIndex(s=>s.ra.test(a)&&s.rb.test(b));

// ---------- a arma que sai da mistura ----------
const SEP='~',PRE='caos'+SEP;
const chave=(a,b)=>PRE+a+SEP+b;
function pixels(k){const it=ITEMS[k],b=it&&it.block!==undefined?B[it.block]:null;
  if(!b)return {d:TEX.paint(k,true).data,bl:0};
  const nm=b.key==='door'?'door_up':b.stages?D.texNames[b.stages[3]]:D.texNames[b.front>=0?b.front:b.f[b.shape===1?0:4]];
  const tn=b.tint===4?TINT[1]:b.tint?TINT[b.tint]:null;const c=tinted(nm,tn,b.tint===4?1:0);return {d:c.getContext('2d').getImageData(0,0,16,16).data,bl:b.shape===1||b.shape===5||['ladder','torch','door'].includes(b.model)?0:1};}
function desenhoArma(a,b,cor){return ()=>{const g=new Array(256).fill(null);const A=pixels(a),Bx=pixels(b);const at=(p,x,y)=>{const i=(x+y*16)*4;return p.d[i+3]>60?[p.d[i],p.d[i+1],p.d[i+2]]:null;};
    if(A.bl){ // bloco vira martelo
      for(let i=0;i<9;i++)for(const [o,c] of [[0,[168,116,68]],[1,[110,74,42]]]){const x=1+i+o,y=14-i;if(x<16)g[x+y*16]=c;}
      for(let y=0;y<10;y++)for(let x=0;x<10;x++){const c=at(A,Math.floor(x*1.6),Math.floor(y*1.6))||[90,80,70];const m=x===0||y===0?1.2:x===9||y===9?.65:1;g[(x+6)+y*16]=c.map(v=>Math.min(255,v*m));}
    }else for(let i=0;i<256;i++)g[i]=at(A,i&15,i>>4);
    const cr=cor.map(v=>v*255);for(let i=0;i<256;i++)if(g[i]){const x=i&15,y=i>>4;const f=((x*3+y*5)%7===0)?.75:.16;g[i]=g[i].map((v,j)=>lerp(v,cr[j],f));}
    // o segundo item, pequeno, preso no canto
    for(let y=0;y<9;y++)for(let x=0;x<9;x++){const X=x+7,Y=y+7;if(x===0||y===0||x===8||y===8){const near=[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>{const u=x+i-1,v=y+j-1;return u>=0&&u<7&&v>=0&&v<7&&(Bx.bl||at(Bx,Math.floor(u*2.28+1),Math.floor(v*2.28+1)));});if(near)g[X+Y*16]=[24,16,30];continue;}const c=at(Bx,Math.floor((x-1)*2.28+1),Math.floor((y-1)*2.28+1));if(c)g[X+Y*16]=c;}
    const h=v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0');const l=[];for(let y=0;y<16;y++){let q='';for(let x=0;x<16;x++){const c=g[x+y*16];q+=c?c.map(h).join(''):'......';}l.push(q);}TEX.doTexto(l)();};}
function criar(k){const p=k.split(SEP);if(p.length!==3||p[0]!=='caos')return false;const [,a,b]=p;const A=ITEMS[a],Bi=ITEMS[b];if(!A||!Bi||A.sumido||Bi.sumido)return false;if(ITEMS[k]&&!ITEMS[k].sumido)return true;
  const si=secreta(a,b),q=si>=0?SECRETAS[si]:poder(b),bl=A.block!==undefined?B[A.block]:null,duplo=a===b&&si<0;
  let dm=A.dmg||(bl?clamp(2.5+(bl.hard>0?bl.hard:0)*.5,2.5,8):A.armor!==undefined?4:2.5);dm=q.dmg!==undefined?q.dmg:dm+(q.b||0)+(duplo?3:0);dm=Math.round(dm*10)/10;
  TEX.IT[k]=desenhoArma(a,b,q.c);delete iconCache[k];delete itemCache[k];
  const it=I_(k,q.ra?q.n:A.name+' '+q.n+(duplo?' em Dobro':''),{max:1,oculto:1,arma:1,dur:Math.round((A.dur||(bl?300:180))*(q.du||1)*1.2),dmg:dm,golpe:e=>{q.f(e);if(duplo&&!e.dead)q.f(e);},caos:{a,b,q,si,duplo}});
  if(A.tool){it.tool=A.tool;it.lv=A.lv;it.sp=A.sp*(q.sp||1);it.fire=A.fire;}
  if(q.derrete)it.drops=d=>d.map(([i,n])=>SMELT[i]&&!/_log$/.test(i)?[SMELT[i],n]:[i,n]);
  if(a==='bow'||q.tiro)it.usar=()=>atirar(k,a==='bow'?(q.tiro==='fogo'||q.tiro==='fogo3'?q.tiro:'flecha'):q.tiro);
  return true;}

// ---------- tiros ----------
function atirar(k,t){const p=G.p;if(E.cd>0)return;const f=F.fwd,o=[F.cam[0]+f[0]*.5,F.cam[1]-.12+f[1]*.5,F.cam[2]+f[2]*.5];swing();
  if(t==='flecha'){if(!G.creative){if(!count('arrow')){toast('Faltam flechas');return;}take('arrow',1);}E.cd=.45;spawn('arrow',...o,{vx:f[0]*34,vy:f[1]*34+1,vz:f[2]*34,dmg:Math.max(5,ITEMS[k].dmg),caos:k});SND.bow();}
  else if(t==='bomba'){E.cd=1;E.tiros.push({t,x:o[0],y:o[1],z:o[2],vx:f[0]*17,vy:f[1]*17+4,vz:f[2]*17,age:0,k});SND.bow();}
  else{E.cd=.7;const n=t==='fogo3'?3:1;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.16,c=Math.cos(a),s=Math.sin(a);E.tiros.push({t:'fogo',x:o[0],y:o[1],z:o[2],vx:(f[0]*c-f[2]*s)*22,vy:f[1]*22,vz:(f[2]*c+f[0]*s)*22,age:0,k});}SND.noise(420,1,.4,.5,'bandpass',160);}
  if(ITEMS[k].dur)useTool(1);UI.hot();}
const golpear=(k,e)=>{const it=ITEMS[k];if(it&&it.golpe)it.golpe(e);};
function moverTiros(dt){for(const b of E.tiros){b.age+=dt;if(b.t==='bomba')b.vy-=18*dt;const v=[b.vx,b.vy,b.vz],l=Math.hypot(...v)||1,d=v.map(q=>q/l),st=l*dt;let al=null;for(const e of G.ents)if(e.hp!==undefined&&!e.dead&&!e.owner&&Math.hypot(e.x-b.x,e.y+e.h/2-b.y,e.z-b.z)<e.w/2+.7){al=e;break;}
    const h=raycast([b.x,b.y,b.z],d,st+.1);const bate=h&&B[h.v&255].solid;
    if(al||bate||b.age>4){b.fim=true;if(b.t==='bomba')FX.explode({x:b.x,y:b.y-.4,z:b.z},3.4);else{const q=al||{x:b.x,y:b.y-.5,z:b.z,h:1};SND.boom(.25);solta(b.x,b.y,b.z,[1,.55,.12],20,4);if(al){dano(al,8,d[0]*5,d[2]*5);FX.fogo(al,6);}perto(b.x,b.y,b.z,2.4,o=>{if(o!==al){dano(o,4);FX.fogo(o,4);}});}continue;}
    b.x+=v[0]*dt;b.y+=v[1]*dt;b.z+=v[2]*dt;if(b.t==='fogo')for(let i=0;i<2;i++)addPart({x:b.x,y:b.y,z:b.z,s:R(.12,.26),r:1,g:R(.4,.8),b:.1,l:.4,L:.4,vx:R(-.5,.5),vy:R(0,1),vz:R(-.5,.5),gr:0});}
  E.tiros=E.tiros.filter(b=>!b.fim);}

// ---------- estado e relógio ----------
let E=null;const zera=()=>{E={cd:0,tiros:[],semQueda:0};};zera();
const arruma=e=>{e.w=.95;e.h=.86;e.toca=true;e.keep=true;e.yaw=e.yaw||0;};
function passo(dt){const p=G.p;if(E.cd>0)E.cd-=dt;if(E.semQueda>0){E.semQueda-=dt;p.fallY=Math.min(p.fallY,p.y+2);}moverTiros(dt);
  for(const e of G.ents){if(e.t!=='bigorna')continue;if(!e.toca)arruma(e);const c=chunkAt(Math.floor(e.x)>>4,Math.floor(e.z)>>4);if(!c||!c.ready)continue;
    e.vy-=22*dt;moveBox(e,0,e.vy*dt,0);if(e.onG){if(e.vy<-7){SND.land();puff(e.x,e.y+.1,e.z,10);}e.vy=0;}if(e.y<0)e.rm=true;
    const dx=p.x-e.x,dz=p.z-e.z,q=.72;if(!p.fly&&!p.ride&&Math.abs(dx)<q&&Math.abs(dz)<q&&p.y<e.y+.8&&p.y>e.y-1.7){if(p.y>e.y+.45){moveBox(p,0,e.y+.87-p.y,0);if(p.vy<0){p.vy=0;p.onG=true;p.fallY=p.y;}}else if(Math.abs(dx)>Math.abs(dz))moveBox(p,(Math.sign(dx)||1)*(q-Math.abs(dx)),0,0);else moveBox(p,0,0,(Math.sign(dz)||1)*(q-Math.abs(dz)));}
    if(Math.random()<dt*5&&Math.abs(dx)+Math.abs(dz)<22)addPart({x:e.x+R(-.35,.35),y:e.y+.5,z:e.z+R(-.2,.2),s:R(.05,.1),r:.62,g:.3,b:.95,a:.8,l:1.3,L:1.3,vx:R(-.1,.1),vy:R(.5,1),vz:R(-.1,.1),gr:0,grow:1});
    if(e.forja){const f=e.forja;f.t+=dt;const n=Math.floor((f.t-.1)/.5);if(n>f.n&&n<3){f.n=n;SND.noise(2600,9,.3,.8);SND.tone(880+n*160,420,.4,.25,'triangle');SND.boom(.2);G.shake=Math.max(G.shake,.25);for(let i=0;i<22;i++)addPart({x:e.x,y:e.y+.95,z:e.z,s:R(.03,.08),r:1,g:R(.6,.95),b:R(.2,.5),l:R(.3,.8),L:.8,vx:R(-4,4),vy:R(1,5),vz:R(-4,4),gr:.9});solta(e.x,e.y+1,e.z,f.c,10,3);}
      if(f.t>1.75){e.forja=null;const s=ITEMS[f.k];const o=spawn('item',e.x,e.y+1,e.z,{k:f.k,n:1,vx:(p.x-e.x)*1.1,vy:6,vz:(p.z-e.z)*1.1,pick:.7});for(let i=0;i<40;i++){const a=i/40*6.283;addPart({x:e.x,y:e.y+1.1,z:e.z,s:.09,r:f.c[0],g:f.c[1],b:f.c[2],l:.8,L:.8,vx:Math.cos(a)*4,vy:1,vz:Math.sin(a)*4,gr:0});}
        const q=s.caos.q,si=s.caos.si;if(si>=0){const novo=!((G.stats.caos_sec||0)&1<<si);G.stats.caos_sec=(G.stats.caos_sec||0)|1<<si;SND.good();G.flash=.6;UI.title(q.n,novo?'COMBINAÇÃO SECRETA! '+quantas()+' de '+SECRETAS.length:q.d);}else{SND.craft();toast(s.name+': '+q.d+(s.usar?' Toque pra atirar.':''),4200);}}}}}
const quantas=()=>{let n=0,v=G.stats.caos_sec||0;while(v){n+=v&1;v>>>=1;}return n;};
function mob(e,dt){const t=()=>{if(e.inv>0)e.inv-=dt;if(e.flash>0)e.flash-=dt;};const pt=(c,o)=>solta(e.x,e.y+e.h*.6,e.z,c,1,.6,Object.assign({gr:0},o));
  if(e.cFogo>0){e.cFogo-=dt;e.cf=(e.cf||0)+dt;if(Math.random()<dt*14)addPart({x:e.x+R(-.4,.4)*e.w,y:e.y+R(0,e.h),z:e.z+R(-.4,.4)*e.w,s:R(.08,.17),r:1,g:R(.45,.8),b:.12,l:.5,L:.5,vx:0,vy:1.6,vz:0,gr:0});if(e.cf>1){e.cf=0;dano(e,2);if(e.dead)return false;}}
  if(e.cSangra>0){e.cSangra-=dt;e.cs=(e.cs||0)+dt;if(e.cs>.8){e.cs=0;dano(e,1.5);if(e.dead)return false;}}
  if(e.cAlto){e.cAlto+=dt;if(e.cAlto>.3&&e.onG){e.cAlto=0;dano(e,5);puff(e.x,e.y+.1,e.z,12);SND.land();if(e.dead)return false;}else{t();e.vy-=20*dt;e.vx*=1-dt;e.vz*=1-dt;moveBox(e,e.vx*dt,e.vy*dt,e.vz*dt);if(e.hitY&&e.vy>0)e.vy=0;e.yaw+=dt*6;if(e.cAlto>12)e.cAlto=0;return true;}}
  if(e.cPaz>0){e.cPaz-=dt;t();const a=Math.atan2(e.x-G.p.x,e.z-G.p.z);e.yaw=a;e.vy-=22*dt;if(e.onG&&(e.hitX||e.hitZ))e.vy=8;moveBox(e,Math.sin(a)*4.6*dt,e.vy*dt,Math.cos(a)*4.6*dt);if(e.onG&&e.vy<0)e.vy=0;e.walk+=dt*12;e.gait=1;return true;}
  const cai=()=>{t();e.vx*=1-Math.min(1,dt*5);e.vz*=1-Math.min(1,dt*5);if(!e.m.sea){e.vy-=22*dt;moveBox(e,e.vx*dt,e.vy*dt,e.vz*dt);if(e.onG)e.vy=0;}};
  if(e.cGelo>0){e.cGelo-=dt;cai();if(Math.random()<dt*5)pt([.8,.95,1]);return true;}
  if(e.cSono>0){e.cSono-=dt;cai();e.gait=0;e.graze=1;if(Math.random()<dt*2.2)pt([.75,.75,1],{vy:.8,s:.11,l:1.3,L:1.3});return true;}
  if(e.cTeia>0){e.cTeia-=dt;cai();e.gait=.3;e.walk+=dt*6;if(Math.random()<dt*4)pt([.95,.95,.95]);return true;}
  if(e.cTonto>0){e.cTonto-=dt;e.yaw+=dt*9;cai();e.gait=.6;e.walk+=dt*10;if(Math.random()<dt*7){const a=F.time*8;addPart({x:e.x+Math.cos(a)*.4,y:e.y+e.h+.25,z:e.z+Math.sin(a)*.4,s:.07,r:1,g:.9,b:.3,l:.5,L:.5,vx:0,vy:0,vz:0,gr:0});}return true;}
  return false;}
function flecha(a,e){if(e){golpear(a.caos,e);return true;}const q=ITEMS[a.caos];if(!q||!q.caos)return false;const n=q.caos.b;if(['tnt','gunpowder'].includes(n)){q.golpe({x:a.x,y:a.y-.4,z:a.z,h:1,w:1,dead:0,m:{drops:[]}});return true;}return false;}

// ---------- desenho 3D da bigorna ----------
const CX=[[-6,0,-5,12,3,10,'#565064','slate'],[-5,3,-4,10,1.5,8,'#8e8ca2','stone'],[-3,4.5,-2.5,6,4,5,'#4c4656','slate'],[-7,8.5,-4,13,4.5,8,'#5c566c','slate'],[6,9.2,-2.6,4,3.4,5.2,'#6e6a80','stone'],[10,10,-1.6,2.6,2.2,3.2,'#8e8ca2','stone'],[-9,10,-3,2,3,6,'#6e6a80','stone'],[-7.2,13,-4.2,13.4,.6,8.4,'#a6a4ba','stone']];
const BR=[[-3.15,5.4,-1.1,6.3,1.6,2.2],[-1.1,5.4,-2.65,2.2,1.6,5.3],[-4.5,13.45,-.5,4.6,.3,.9],[-.3,13.45,-.5,.9,.3,3],[.2,13.45,1.7,3.4,.3,.8],[-2.6,13.45,-3,.8,.3,2.8],[-5,10,3.85,3.2,.7,.3],[-2.2,9.2,3.85,.7,1.5,.3],[1,11,3.85,2.8,.7,.3],[-4,11.2,-4.15,3.6,.7,.3],[1.5,9.6,-4.15,.7,2.2,.3]].map(b=>[...b,'#b45cff','white',1]);
let malha=null,mart=null;const M=new Float32Array(16),M2=new Float32Array(16);
function desenho(){for(const e of G.ents){if(e.t!=='bigorna')continue;const c=F.cam,x=e.x-c[0],y=e.y-c[1],z=e.z-c[2];if(x*x+z*z>1600||!boxVis(x-1,y-.2,z-1,x+1,y+2.4,z+1))continue;
    if(!malha){const a=[];let s=1;for(const b of [...CX,...BR])boxVerts(a,b,0,s++);malha=meshFrom(a);const m=[];boxVerts(m,[-.8,-13,-.8,1.6,14,1.6,'#8a5c34','cloth'],0,3);boxVerts(m,[-4.5,0,-2.6,9,5,5.2,'#6e6a80','stone'],0,4);boxVerts(m,[-4.7,1.8,-2.8,1,1.4,5.6,'#b45cff','white',1],0,5);boxVerts(m,[3.7,1.8,-2.8,1,1.4,5.6,'#b45cff','white',1],0,6);mart=meshFrom(m);}
    const l=lightAt(e.x,e.y+1,e.z);const tr=e.forja?Math.max(0,Math.sin((e.forja.t-.1)*12.56))*.012:0;M4.trs(x+tr,y,z,0,e.yaw,0,1,1,1,M);drawMesh(malha,M,1,l,null,1,GFX.q.shadow?1:0);
    if(e.forja){const f=e.forja,u=((f.t+.4)%.5)/.5;const up=f.t<1.35?Math.abs(Math.sin((f.t-.1)/.5*Math.PI)):1;const cy=y+1.02+up*.75;
      if(f.t<1.55){M4.trs(x,cy+.12,z,0,e.yaw+Math.PI/2,-.35*up,.7,.7,.7,M);drawMesh(mart,M,1,l,null,1,0);}
      const g=1-clamp(f.t/1.3,0,1);for(const [k,d] of [[f.a,-1],[f.b,1]]){if(f.t>1.3)break;const o=g*.28*d,m=itemMesh(k),s=m.cube?.2:.32;M4.trs(x+Math.cos(e.yaw)*o,y+.98,z-Math.sin(e.yaw)*o,0,e.yaw+f.t*2*d,0,s,s,s,M);drawMesh(m,M,1,[1,1],[f.c[0],f.c[1],f.c[2],(1-g)*.8],1,0);}
      if(f.t>1.3){const s=.3*clamp((f.t-1.3)*5,0,1);M4.trs(x,y+1.15+(f.t-1.3)*.5,z,0,f.t*9,0,s,s,s,M);drawMesh(itemMesh(f.k),M,1,[1,1],[1,1,1,clamp(1.6-f.t,0,.3)*3],1,0);}}}
  for(const b of E.tiros)if(b.t==='bomba'){M4.trs(b.x-F.cam[0],b.y-F.cam[1],b.z-F.cam[2],b.age*8,b.age*5,0,.5,.5,.5,M);drawMesh(itemMesh('melon'),M,1,[1,1],null,1,0);}}

// ---------- tela da bigorna ----------
let sA=null,sB=null; // {k,i} item escolhido e de onde veio na mochila
function abrir(e){if(e.forja){toast('Calma, está fundindo!');return;}freePtr();sA=sB=null;const b=panel('Bigorna do Caos',()=>UI.shut());b.style.width='min(660px,96vw)';SND.mat('metal');
  const top=el('div','row');top.style.cssText='justify-content:center;gap:12px;background:#0005;padding:10px;flex-wrap:wrap';const slot=t=>{const c=el('div','col');c.style.cssText='align-items:center;gap:3px';const s=el('div','slot');s.style.cssText='width:54px;height:54px';c.append(s,el('small','',t));c.s=s;return c;};
  const a=slot('Base'),q=slot('Poder');a.s.addEventListener('click',()=>{sA=null;SND.click();pinta();});q.s.addEventListener('click',()=>{sB=null;SND.click();pinta();});
  const mais=el('div','','+');mais.style.cssText='font-size:26px;color:var(--gold)';const tr=tap(el('button','','Trocar'),()=>{[sA,sB]=[sB,sA];pinta();});tr.style.cssText='height:44px;padding:0 12px;font-size:15px';const go=tap(el('button','go','Fundir!'),()=>{if(!sA||!sB)return;fundir(e);});go.style.cssText='height:52px;min-width:120px';const sec=tap(el('button','','Secretas '+quantas()+'/'+SECRETAS.length),()=>segredos(e));sec.style.cssText='height:44px;padding:0 10px;font-size:15px';
  top.append(a,mais,q,tr,go,sec);const nota=el('small');nota.style.cssText='text-align:center;min-height:17px';const g=el('div','sc');g.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,var(--s));gap:3px;justify-content:center;max-height:44dvh;align-content:start';b.append(top,nota,g);
  const bom=k=>ITEMS[k]&&!ITEMS[k].sumido&&!ITEMS[k].oculto;const fonte=[];
  if(G.creative){for(const k in ITEMS)if(bom(k))fonte.push({k,i:-1});}else G.inv.forEach((s,i)=>{if(s&&bom(s.k))fonte.push({k:s.k,i,n:s.n});});
  if(!fonte.length)g.append(el('small','','Sua mochila está vazia.'));
  if(G.creative){const ord=['sword_diamond','bow','stick','bread','fish','pick_iron','axe_iron','tnt','bed','lava_bucket','feather','copper','diamond'];fonte.sort((x,y)=>{const i=ord.indexOf(x.k),j=ord.indexOf(y.k);return (i<0?99:i)-(j<0?99:j);});}
  for(const f of fonte){const s=el('div','slot',`<img src="${icon(f.k)}" alt="${esc(ITEMS[f.k].name)}" loading="lazy">${f.n>1?`<b>${f.n}</b>`:''}`);s.addEventListener('click',()=>{SND.click();const usa=[sA,sB].filter(o=>o&&o.i===f.i&&f.i>=0).length;if(f.i>=0&&usa>=f.n){nota.textContent='Você só tem '+f.n+' desse.';return;}if(!sA)sA=f;else sB=f;pinta();});f.s=s;g.append(s);}
  const pinta=()=>{a.s.innerHTML=sA?`<img src="${icon(sA.k)}" alt="">`:'';q.s.innerHTML=sB?`<img src="${icon(sB.k)}" alt="">`:'';for(const f of fonte)f.s.classList.toggle('sel',f===sA||f===sB);go.style.opacity=sA&&sB?1:.45;nota.textContent=!sA?'Toque no item que vai virar a arma.':!sB?ITEMS[sA.k].name+' + ? Agora escolha o item que dá o poder.':ITEMS[sA.k].name+' + '+ITEMS[sB.k].name+' = ???';};pinta();}
function fundir(e){const a=sA.k,b=sB.k,k=chave(a,b);if(!criar(k)){toast2('Essa não deu');return;}if(!G.creative)for(const s of [sA,sB]){const o=G.inv[s.i];if(!o||o.k!==s.k)return;if(--o.n<=0)G.inv[s.i]=null;}
  e.forja={t:0,n:-1,k,a,b,c:ITEMS[k].caos.q.c};sA=sB=null;UI.shut();UI.hot();stat('caos');}
function segredos(e){const b=panel('Combinações secretas',()=>{UI.shut(true);abrir(e);});b.style.width='min(560px,96vw)';const l=el('div','col sc');l.style.cssText='max-height:66dvh;gap:5px';b.append(l);const DI=['Espada + algo que cacareja','Arco + onde você dorme','Arco + o que faz bum','Machado + o metal que dá choque','Pá + algo vermelho da floresta','A madeira mais simples + o bloco mais caro','Café da manhã + joia','Picareta + o balde mais quente','Espada + o prêmio do Boitatá','Algo do rio + metal','Algo do Halloween + um cabo','Dinheiro + mais riqueza','Enxada + o que te faz voar','Espada ou linha + algo de cavaleiro','Fruta grande e verde + pólvora','Bola gelada + mais gelo','Lanche de cinema + fogo','O prato da Bahia + perigo','O ovo do bicho mais calmo + qualquer coisa','O caos + o caos'];
  SECRETAS.forEach((s,i)=>{const ok=(G.stats.caos_sec||0)&1<<i;l.append(el('div','jl'+(ok?' c':''),`<div><div>${ok?esc(s.n):'???'}</div><small>${ok?esc(s.d):'Dica: '+DI[i]}</small></div>`));});}
function pegar(e){if(e.forja)return;e.rm=true;SND.mat('metal');if(!G.creative||!G.inv.some(s=>s&&s.k==='bigorna'))dropItem('bigorna',1,e.x,e.y+.5,e.z);}

// ---------- ligar e desligar ----------
let REC=null;
function colocar(){const t=target;if(!t){toast('Mire no chão pra colocar');return;}const X=t.x+t.n[0],Y=t.y+t.n[1],Z=t.z+t.n[2];const d=B[idAt(X,Y,Z)];if(d&&d.solid)return;if(d&&idAt(X,Y,Z)&&d.shape===1)setB(X,Y,Z,0);if(G.ents.some(e=>e.t==='bigorna'&&Math.hypot(e.x-X-.5,e.y-Y,e.z-Z-.5)<.9))return;
  const e=spawn('bigorna',X+.5,Y,Z+.5,{yaw:Math.round(G.p.yaw/(Math.PI/2))*Math.PI/2,keep:true});arruma(e);if(!G.creative)useOne();SND.land();puff(X+.5,Y+.1,Z+.5,12);swing();}
function ligar(){const L=['................','................','.aaaaaaaaaaa....','aLLLLLLLLLLLaaa.','aBBpBBBppBBBCCCa','aBBBppBBBpBBCCa.','.aBBBBBBBBBBaa..','..aaBBBBBBaa....','....aBppBa......','....aPWWPa......','....aBppBa......','...aBBBBBBa.....','..aCCCCCCCCa....','.aBBBBBBBBBBa...','.aaaaaaaaaaaa...','................'],C={a:'16131c',B:'5c566c',C:'8e8ca2',L:'b8b6ca',p:'b45cff',P:'c88aff',W:'f4e4ff'};
  TEX.IT.bigorna=TEX.doTexto(L.map(r=>[...r].map(k=>C[k]||'......').join('')));I_('bigorna','Bigorna do Caos',{max:4,usar:colocar});delete iconCache.bigorna;delete itemCache.bigorna;
  REC={out:'bigorna',n:1,pat:'ioi/.e./iii',map:{i:'iron',o:'obsidian',e:'ember'},cat:'Ferramentas',cells:[],w:3,h:3,big:true};const c={};REC.pat.split('/').forEach((l,y)=>[...l].forEach((ch,x)=>{if(ch==='.')return;const q=REC.map[ch];REC.cells[x+y*3]=q;c[q]=(c[q]||0)+1;}));REC.need=Object.entries(c);RECIPES.push(REC);zera();}
function desligar(){for(const k in ITEMS)if(k==='bigorna'||k.startsWith(PRE)){delete ITEMS[k];delete iconCache[k];delete itemCache[k];}const i=RECIPES.indexOf(REC);if(i>=0)RECIPES.splice(i,1);zera();}
function comeca(){for(const e of G.ents)if(e.t==='bigorna')arruma(e);if(G.creative&&!G.stats.caos_deu){G.stats.caos_deu=1;let i=G.inv.findIndex(s=>!s);if(i>=0){G.inv[i]={k:'bigorna',n:1};const so=!MOD.ligado('luva')||G.stats.luva_deu!==1;setTimeout(()=>toast('Você ganhou a Bigorna do Caos! Coloque no chão e toque nela.',5200),so?1200:7200);}}}

window.CAOS={SECRETAS,poder,chave,criar,secreta};
CAAPORA_MOD({id:'bigorna',ligar,desligar,ganchos:{limpa:zera,item:criar,mob,passo,desenho,comeca,flecha,tocou:e=>{if(e.t==='bigorna'){abrir(e);return true;}},bateu:e=>{if(e.t==='bigorna'){pegar(e);return true;}}}});
})();
