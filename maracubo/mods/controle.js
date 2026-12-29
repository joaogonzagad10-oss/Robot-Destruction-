// Mod "Controle Remoto de Bicho" para o Caapora. Zonolox Studios.
(()=>{
const R=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.floor(Math.random()*a.length)];
let C=null,E={rec:0},bs=null,pil=null,RC=null;
const naMao=()=>{const s=held();return !!s&&s.k==='controle';};
const pt=(x,y,z,c,o)=>(!C||Math.hypot(x-F.cam[0],y-F.cam[1],z-F.cam[2])>1.5)&&addPart(Object.assign({x,y,z,s:R(.05,.13),r:c[0],g:c[1],b:c[2],l:.8,L:.8,vx:R(-1.5,1.5),vy:R(0,2),vz:R(-1.5,1.5),gr:.2},o));
const solo=k=>k.startsWith('fx~')?k.split('~').slice(1):[k];
const perto=(r,f)=>{for(const o of G.ents)if(o.m&&!o.dead&&o!==C.e&&o.t!=='eu'&&o.t!=='boi'&&Math.hypot(o.x-G.p.x,o.z-G.p.z)<r&&Math.abs(o.y-G.p.y)<4)f(o);};
const morde=(d,al,for_=6,cone=.25)=>{let m=null,md=al+C.e.w/2;const s=Math.sin(G.p.yaw),c=Math.cos(G.p.yaw);perto(md+1,o=>{const dx=o.x-G.p.x,dz=o.z-G.p.z,l=Math.hypot(dx,dz)-o.w/2;if(l<md&&(dx*s+dz*c)/(Math.hypot(dx,dz)+.01)>cone){md=l;m=o;}});C.e.bite=.4;if(m){hitMob(m,d,s*for_,c*for_,true);return m;}};
const pula=(f,v)=>{const p=G.p;p.vx=Math.sin(p.yaw)*f;p.vz=Math.cos(p.yaw)*f;p.vy=v;p.onG=false;p.voo=.7;p.fallY=p.y;};
const larga=(L,n=1)=>{const k=pk(L.filter(k=>ITEMS[k]));if(k)dropItem(k,n,G.p.x-Math.sin(G.p.yaw)*.7,G.p.y+.4,G.p.z-Math.cos(G.p.yaw)*.7);};
const fala=t=>{toast('“'+t+'”',2600);};
// poder de cada bicho: [nome, espera, o que faz]
const POD={
 vaca:['Chifrada',1.4,()=>{pula(13,3);C.inv=.7;C.hit=[.6,4,9];}],
 porco:['Fuçar o chão',3,()=>{larga(['carrot_item','manioc_item','corn_item','mushroom_r','mushroom_b','seeds','coin']);SND.mat('dirt');for(let i=0;i<16;i++)pt(G.p.x+Math.sin(G.p.yaw)*.8,G.p.y+.2,G.p.z+Math.cos(G.p.yaw)*.8,[.45,.3,.18]);}],
 ovelha:['Soltar lã',4,()=>{larga(['wool_w']);SND.mat('cloth');}],
 galinha:['Botar ovo',2,()=>{larga(['egg']);SND.pop();}],
 capivara:['Paz total',5,()=>{let n=0;perto(16,o=>{o.mad=0;o.flee=0;o.paz=8;n++;});for(let i=0;i<40;i++){const a=i/40*6.283;pt(G.p.x+Math.sin(a)*2,G.p.y+.4,G.p.z+Math.cos(a)*2,[.6,1,.7],{vx:Math.sin(a)*4,vz:Math.cos(a)*4,vy:.5,gr:0});}SND.good();toast(n?'Todo mundo ficou calmo':'Não tem ninguém por perto');}],
 onca:['Bote',1.3,()=>{pula(14,6.5);C.hit=[.8,8,8];}],
 lobo:['Uivar',4,()=>{SND.tone(260,620,1.1,.22,'sawtooth',900);let n=0;perto(20,o=>{if(o.m.hostile){o.fg=5;n++;}});toast(n?'Os monstros saíram correndo!':'Auuuuuu!');}],
 jacare:['Mordida gigante',1.1,()=>{if(morde(12,2.2,3))SND.hit(1);else SND.mat('wood');}],
 tartaruga:['Entrar no casco',5,()=>{C.inv=3;C.casco=3;SND.mat('stone');}],
 cavalo:['Coice',1.2,()=>{const p=G.p;p.yaw+=Math.PI;const m=morde(6,2.4,17);p.yaw-=Math.PI;if(m){m.vy=9;SND.hit(1);}for(let i=0;i<8;i++)pt(p.x-Math.sin(p.yaw)*1.2,p.y+.2,p.z-Math.cos(p.yaw)*1.2,[.7,.6,.45]);}],
 pinguim:['Escorregar',1.6,()=>{pula(17,1.5);C.desl=.9;SND.mat('snow');}],
 tucano:['Bicada',.7,()=>{morde(3,1.6);SND.tone(900,500,.07,.2,'square',2000);}],
 arara:['Falar',1.5,()=>{SND.mob(MOBS.arara.snd,1);fala(pk(['Louro quer pão de queijo!','Olha a chuvaaa!','Quem mexeu no meu baú?','Curupaco!','Tem monstro atrás de você… brincadeira!','Bom diaaaa!','Maracubo! Maracubo!']));}],
 borboleta:['Plantar flor',.8,()=>{const x=Math.floor(G.p.x),z=Math.floor(G.p.z),y=solidTop(x,z,Math.floor(G.p.y)+1);if(y>1&&!idAt(x,y,z)&&['grass','dirt','podzol','moss'].includes(B[idAt(x,y-1,z)].key)){setB(x,y,z,ID[pk(['daisy','poppy','tulip','orchid','hibiscus','bluebell'].filter(k=>ID[k]))]);SND.mat('plant');for(let i=0;i<10;i++)pt(x+.5,y+.5,z+.5,[1,.8,.4],{gr:0});}else toast('Voe em cima da grama');}],
 peixe:['Bolhas',.8,()=>{for(let i=0;i<20;i++)pt(G.p.x,G.p.y+.2,G.p.z,[.85,.95,1],{vy:R(1,2.6),l:1.6,L:1.6,gr:0,a:.7});SND.splash(.3);}],
 boto:['Salto',1.2,()=>{pula(11,13);SND.splash(.8);}],
 vila:['Conversar',1.4,()=>{C.e.wave=1.2;SND.mob(MOBS.vila.snd,.9);fala(pk(['Oi! Eu sou um morador normal.','Você viu um controle remoto por aí?','Que dia lindo pra ficar parado!','Troco 3 moedas por um abraço.','Eu nunca pulei antes. Que legal!']));}],
 seco:['Agarrar',.9,()=>{morde(5,1.9);SND.mob(MOBS.seco.snd,1);}],
 caveira:['Atirar flecha',.8,()=>{const f=F.fwd;C.e.aim=1;C.mira=.5;spawn('arrow',G.p.x+f[0]*.8,G.p.y+1.5,G.p.z+f[2]*.8,{vx:f[0]*30,vy:f[1]*30+1,vz:f[2]*30,dmg:7,cl:1});SND.bow();}],
 aranha:['Bote venenoso',1,()=>{pula(10,6);C.hit=[.7,6,3];}],
 mula:['Sopro de fogo',1.6,()=>{const s=Math.sin(G.p.yaw),c=Math.cos(G.p.yaw);SND.fizz();for(let i=0;i<46;i++)pt(G.p.x+s,G.p.y+1.7,G.p.z+c,[1,R(.4,.85),.12],{s:R(.12,.3),vx:s*R(6,12)+R(-2,2),vy:R(-2,1),vz:c*R(6,12)+R(-2,2),gr:0});perto(7,o=>{const dx=o.x-G.p.x,dz=o.z-G.p.z,l=Math.hypot(dx,dz);if((dx*s+dz*c)/l>.6){hitMob(o,7,s*5,c*5,true);o.burn=.5;}});}],
};POD.peixeb=POD.peixe;
const poder=e=>{for(const k of solo(e.t).reverse())if(POD[k]&&!['Conversar','Bolhas'].includes(POD[k][0]))return POD[k];return POD[solo(e.t)[0]]||['Empurrão',1,()=>morde(3,1.8)];};
const voa=e=>solo(e.t).some(k=>MOBS[k]&&MOBS[k].fly),mar=e=>solo(e.t)[0]!=='boto'?!!e.m.sea:true,nada=e=>mar(e)||!!e.m.swim||solo(e.t).some(k=>MOBS[k]&&MOBS[k].swim),caca=e=>solo(e.t).some(k=>['onca','lobo','jacare','seco','caveira','aranha','mula'].includes(k));
function alvo(){let m=null,b=45;for(const e of G.ents){if(!e.m||e.dead||e.t==='boi'||e.t==='eu'||e===G.p.ride)continue;const r=rayBox(F.cam,F.fwd,[e.x-e.w/2-.25,e.y-.15,e.z-e.w/2-.25,e.x+e.w/2+.25,e.y+e.h+.25,e.z+e.w/2+.25]);if(r&&r[0]<b){b=r[0];m=e;}}if(!m)return null;const w=raycast(F.cam,F.fwd,b);return w&&!B[w.v&255].leaf&&B[w.v&255].solid?null:m;}
function usar(){if(C){hab();return;}if(E.rec>0||E.volta)return;E.rec=.4;swing();const e=alvo();const f=F.fwd,c=F.cam;for(let i=1;i<18;i++)pt(c[0]+f[0]*i*.6,c[1]-.2+f[1]*i*.6,c[2]+f[2]*i*.6,[.5,1,.4],{s:.05,vx:0,vy:0,vz:0,l:.3,L:.3,gr:0});if(!e){SND.tone(300,140,.16,.14,'square',900);toast('Mire num bicho');return;}entra(e);}
function boneco(){const f=G.p.fora||E.volta;if(!f)return;if(!E.corpo||E.corpo.rm||!G.ents.includes(E.corpo)){E.corpo=spawn('eu',f.x,f.y,f.z,{preso:1,corpo:1,yaw:f.yaw});}return E.corpo;}
function entra(e){const p=G.p;p.ride=null;p.fora={x:p.x,y:p.y,z:p.z,yaw:p.yaw,hp:p.hp,food:p.food,sat:p.sat,fly:p.fly};C={e,sel:G.sel,rec:0,inv:1,yaw:e.yaw,cam:3.2,esc:e.esc||1,keep:e.keep,pod:poder(e)};e.preso=1;e.sit=false;boneco();
  p.x=e.x;p.y=e.y+.02;p.z=e.z;p.vx=p.vy=p.vz=0;p.w=clamp(e.w,.3,1.1);p.h=clamp(e.h,.3,1.9);p.step=1.02;p.yaw=e.yaw;p.pitch=.22;p.fallY=p.y;p.hp=20;p.food=20;p.fire=0;p.eat=null;p.draw=0;HAND.y=p.yaw;G.flash=.25;brk=null;
  SND.tone(200,1200,.4,.2,'sine');SND.tone(1200,300,.4,.1,'triangle');for(let i=0;i<26;i++)pt(e.x+R(-.6,.6),e.y+R(0,e.h),e.z+R(-.6,.6),[.5,1,.4],{gr:0});UI.title(e.m.n,C.pod[0]+': toque na tela');UI.bars();sendView(true);stat('corpo');}
function restaura(){const p=G.p;p.w=.6;p.h=1.8;p.step=.56;p.vk=p.jk=1;}
function sai(morto){if(!C)return;const p=G.p,e=C.e,f=p.fora;e.preso=0;e.vx=e.vz=0;e.aim=0;if(e.esc===.001)e.esc=1;e.wt=2;e.go=false;if(morto&&!e.rm){e.inv=0;hitMob(e,9999,0,0,false);}restaura();Object.assign(p,{x:f.x,y:f.y+.03,z:f.z,yaw:f.yaw,pitch:0,hp:f.hp,food:f.food,sat:f.sat,fly:f.fly,vx:0,vy:0,vz:0,fallY:f.y,fire:0,air:10,inv:1.2,voo:0});HAND.y=p.yaw;p.fora=null;E.volta={...f,t:0};if(E.corpo)E.corpo.rm=true;E.corpo=null;C=null;G.flash=.25;SND.tone(1200,200,.35,.2,'sine');toast(morto?'O bicho não aguentou! Você voltou pro seu corpo.':'Você voltou pro seu corpo');UI.bars();sendView(true);}
function hab(){if(!C||C.rec>0||G.p.dead)return;C.rec=C.pod[1];if(!['Falar','Conversar'].includes(C.pod[0])&&C.e.m.snd)SND.mob(C.e.m.snd,.7);C.pod[2]();}
function antes(dt){const p=G.p;if(E.volta){const v=E.volta,c=chunkAt(Math.floor(v.x)>>4,Math.floor(v.z)>>4);v.t+=dt;if(c&&c.ready&&v.t>.15||v.t>12)E.volta=null;else{p.x=v.x;p.y=v.y+.03;p.z=v.z;p.vx=p.vy=p.vz=0;p.fallY=p.y;IN.jump=false;}}
  if(!C)return;const e=C.e;if(p.dead){p.fora=null;restaura();e.preso=0;C=null;return;}if(e.rm||e.dead||!G.ents.includes(e)){sai(false);return;}
  G.sel=C.sel;if(IN.atkNew||IN.atk)hab();IN.atk=IN.atkNew=false;target=null;tEnt=null;brk=null;p.ride=null;
  const V=voa(e),M=mar(e),w=p.inW,m=e.m;p.fly=V||M&&w;if(nada(e)||m.sea)p.air=10;
  p.vk=V?(m.fly===2?.45:.8):M?(w?(m.fly?.7:.75):.3):w?(nada(e)?1.7:1):clamp((m.run||m.sp*2.4)/6*1.25,.55,1.65);p.jk=V||M?1:solo(e.t).includes('cavalo')||solo(e.t).includes('onca')?1.25:solo(e.t).includes('tartaruga')?.8:1.08;
  if(M&&!w&&p.onG&&!V&&Math.hypot(IN.mx,IN.mz)>.2&&e.t!=='boto'){p.vy=4.5;p.onG=false;}
  if(e.t==='boto'&&w&&IN.jump&&!p.eyeW&&p.vy>1){p.vy=11;p.fly=false;}
  if(solo(e.t).includes('galinha')&&p.vy<-2.4)p.vy=-2.4;if(['galinha','onca','aranha','borboleta'].some(k=>solo(e.t).includes(k)))p.fallY=p.y;
  if(solo(e.t).includes('aranha')&&(p.hitX||p.hitZ)&&Math.hypot(IN.mx,IN.mz)>.3){p.vy=4.2;p.fallY=p.y;}
  if(C.casco>0){C.casco-=dt;p.vk=.25;}if(C.desl>0){C.desl-=dt;p.voo=.3;}}
function passo(dt){if(E.rec>0)E.rec-=dt;if(!C){if(E.corpo){E.corpo.rm=true;E.corpo=null;}return;}const p=G.p,e=C.e;if(p.dead)return;if(C.rec>0)C.rec-=dt;if(C.inv>0){C.inv-=dt;p.inv=Math.max(p.inv||0,.1);}
  e.x=p.x;e.y=p.y;e.z=p.z;e.vx=p.vx;e.vy=p.vy;e.vz=p.vz;e.onG=p.onG;e.hp=e.maxhp||e.hp;p.food=Math.max(p.food,18);
  const v=Math.hypot(p.vx,p.vz);if(v>.6)C.yaw=Math.atan2(p.vx,p.vz);if(C.hit||C.mira>0||C.e.bite>.1)C.yaw=p.yaw;e.yaw=lerpA(e.yaw,C.yaw,Math.min(1,dt*10));e.walk+=Math.max(v,p.fly&&e.m.fly?2.5:0)*dt*(e.h<.8?3.4:1.9);e.gait=lerp(e.gait||0,Math.min(1,v/2.6),Math.min(1,dt*9));e.run=v>5;e.fly=e.m.fly?(p.onG?0:1):e.fly;e.lean=C.desl>0?1.1:C.casco>0?0:e.m.sea||e.t==='boto'?clamp(-p.vy*.09,-.7,.7):0;e.hy=0;e.graze=0;
  for(const k of ['bite','wave','flash'])if(e[k]>0)e[k]-=dt;if(C.mira>0){C.mira-=dt;if(C.mira<=0)e.aim=0;}
  if(C.hit){C.hit[0]-=dt;const m=morde(C.hit[1],1.1,C.hit[2],0);if(m){m.vy=6;C.hit=null;p.vx*=.3;p.vz*=.3;}else if(C.hit[0]<=0)C.hit=null;}
  if(C.casco>0)perto(1.6,o=>{if(o.m.hostile)hitMob(o,2,(o.x-p.x)*6,(o.z-p.z)*6,true);});
  C.t=(C.t||0)-dt;if(C.t<0){C.t=.35;const cc=caca(e);perto(9,o=>{if(cc&&!o.m.hostile&&!o.owner&&o.t!==e.t&&!o.m.sea&&!o.m.fly){if(!(o.flee>0)){for(let i=0;i<4;i++)pt(o.x,o.y+o.h+.2,o.z,[1,.9,.3],{vy:2});if(o.m.vill){SND.mob([420,700,.2,'triangle',1400],volAt(o.x,o.y,o.z));if(Math.random()<.4)fala(pk(['Socorrooo!','Uma fera!','Corre!','Minha nossa senhora!']));}}o.flee=2.5;}
      else if(!cc&&o.t===e.t&&!o.owner&&!o.sit&&!o.m.sea&&!o.m.fly){const d=Math.hypot(o.x-p.x,o.z-p.z);o.go=d>2.4;o.ta=Math.atan2(p.x-o.x,p.z-o.z);o.wt=1;}});}
  const b=boneco();if(b){const f=p.fora;b.x=f.x;b.y=f.y;b.z=f.z;b.yaw=f.yaw;b.gait=0;b.hp=20;b.pose={head:[.5,0,0,0],armr:[-.9,.35,0,0],arml:[-.9,-.35,0,0]};if(Math.random()<dt*2)pt(b.x,b.y+2.1,b.z,[.5,1,.4],{s:.06,vx:0,vy:.7,vz:0,gr:0});}}
function mob(e,dt){if(e.corpo)return true;if(C&&e===C.e)return true;if(e.fg>0){e.fg-=dt;e.flee=1;e.mem=-1;e.seeT=1;}if(e.paz>0){e.paz-=dt;e.mem=-1;e.seeT=1;e.mad=0;}if(C&&e.m.hostile&&C.e.m.hostile){e.mem=-1;e.seeT=1;}}
// até onde a câmera pode ir pra trás (capim e flor não atrapalham)
const livre=(o,b,m)=>{for(let t=.2;t<m;t+=.15){const d=B[idAt(Math.floor(o[0]+b[0]*t),Math.floor(o[1]+b[1]*t),Math.floor(o[2]+b[2]*t))];if(d.solid&&d.key!=='barreira')return Math.max(.25,t-.35);}return m;};
function cam(){if(!C)return;const p=G.p,e=C.e,h=p.y+Math.max(.35,e.h*.85)+(e.h<.8?.25:0),y=F.yaw,q=F.pitch,f=[Math.sin(y)*Math.cos(q),-Math.sin(q),Math.cos(y)*Math.cos(q)],o=[p.x,h,p.z],b=f.map(v=>-v),D=2.1+e.h*1.35+e.w*.8;const d=livre(o,b,D);C.cam=d<C.cam?d:lerp(C.cam,d,.2);F.cam=o.map((v,i)=>v+b[i]*C.cam);F.under=p.inW&&seaBlock(getB(...F.cam.map(Math.floor)))?1:0;}
function hud(h){bs=el('div','tb');bs.innerHTML='<b style="font-size:13px">Sair</b>';bs.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();SND.start();});bs.addEventListener('pointerup',e=>{e.stopPropagation();sai(false);});h.append(bs);pil=el('div','','');pil.id='corpo';pil.style.cssText='position:absolute;left:50%;bottom:92px;transform:translateX(-50%);background:#1c4a2cd8;box-shadow:inset 0 0 0 2px #7dff6a;padding:5px 12px;font-size:14px;white-space:nowrap;pointer-events:none';h.append(pil);tela();}
function tela(){if(!bs||!bs.isConnected)return;const esc=!C||!!UI.p;if(bs.hidden!==esc)bs.hidden=esc;if(pil.hidden!==esc)pil.hidden=esc;if(esc)return;const t=C.e.m.n+' · '+C.pod[0]+(C.rec>.15?' '+Math.ceil(C.rec)+'s':'');if(pil.t!==t){pil.t=t;pil.textContent=t;}const k=''+OPT.bs;if(bs.k===k)return;bs.k=k;const s=(TOUCH?62:54)*(TOUCH?OPT.bs:1),g=10*OPT.bs;bs.style.cssText=TOUCH?`width:${s}px;height:${s}px;right:${14+(s+g)*1.6}px;bottom:${70+s+g}px;box-shadow:inset 0 0 0 3px #7dff6a`:'width:54px;height:54px;right:14px;bottom:14px;box-shadow:inset 0 0 0 3px #7dff6a';}
function ligar(){const c={a:'16131c',m:'3c4454',n:'5c6880',g:'7dff6a',G:'d4ffc8',r:'ff5c4c',y:'ffd84c',b:'52b8ff'};TEX.IT.controle=TEX.doTexto(['..........aa....','..........aga...','..........aa....','..........a.....','...aaaaaaaaaa...','..annnnnnnnnma..','.annaannnnrnmma.','.anagganngnynma.','.annaannnnbnmma.','.annnaaaaannmma.','.annnagGganmmma.','.ammmaaaaammmma.','.ammma....ammma.','.ammma....ammma.','..aaa......aaa..','................'].map(r=>[...r].map(q=>c[q]||'......').join('')));delete iconCache.controle;delete itemCache.controle;
  I_('controle','Controle Remoto de Bicho',{max:1,usar});const q={out:'controle',n:1,pat:'.c./iri/ici',map:{c:'copper',i:'iron',r:'ruby'},cat:'Ferramentas',cells:[],w:3,h:3,big:true},n={};q.pat.split('/').forEach((l,y)=>[...l].forEach((ch,x)=>{if(ch==='.')return;const v=q.map[ch];q.cells[x+y*3]=v;n[v]=(n[v]||0)+1;}));q.need=Object.entries(n);RECIPES.push(q);RC=q;}
function desligar(){delete ITEMS.controle;delete iconCache.controle;delete itemCache.controle;const i=RECIPES.indexOf(RC);if(i>=0)RECIPES.splice(i,1);limpa();}
function limpa(){C=null;E={rec:0};bs=pil=null;}
function comeca(){restaura();G.p.fora=null;if(G.creative&&!G.stats.ctrl_deu){G.stats.ctrl_deu=1;const i=G.inv.findIndex(s=>!s);if(i>=0)G.inv[i]={k:'controle',n:1};}}
window.CONTROLE={C:()=>C,entra,sai,hab,POD,E:()=>E};
CAAPORA_MOD({id:'controle',ligar,desligar,ganchos:{limpa,comeca,antes,passo,mob,cam,hud,tela,expulsa(){sai(true);}}});
})();
