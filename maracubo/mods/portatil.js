// Mod "Portátil" para o Caapora: arma de portais que também pega coisas. Zonolox Studios.
(()=>{
const R=(a,b)=>a+Math.random()*(b-a);
const COR=[[.22,.66,1],[1,.56,.12]],CSS=['#38a8ff','#ff8f1f'],NOME=['azul','laranja'];
let E={prox:0,rec:0,mao:null,t:0},bt=null;const M=new Float32Array(16),N_=new Float32Array(16);
const P=()=>G.stats.portais||(G.stats.portais=[null,null]);
const naMao=()=>{const s=held();return !!s&&s.k==='portatil';};
const cheio=(x,y,z)=>{const d=B[idAt(x,y,z)];return !!d.solid&&d.shape===0;},livre=(x,y,z)=>{const d=B[idAt(x,y,z)];return !d.solid;};
const pronto=q=>{const c=chunkAt(Math.floor(q.x)>>4,Math.floor(q.z)>>4);return !!(c&&c.ready);};
const pt=(x,y,z,c,o)=>Math.hypot(x-F.cam[0],y-F.cam[1],z-F.cam[2])>1.9&&addPart(Object.assign({x,y,z,s:R(.04,.1),r:c[0],g:c[1],b:c[2],l:.7,L:.7,vx:R(-.5,.5),vy:R(-.5,.5),vz:R(-.5,.5),gr:0},o));
// ---------- atirar ----------
function usar(){if(E.rec>0)return;E.rec=.28;
  if(E.mao){arremessa();return;}
  if(tEnt&&tEnt.m&&!tEnt.dead&&tEnt.t!=='boi'&&G.p.ride!==tEnt){pega(tEnt);return;}
  const it=mirarItem();if(it){pega(it);return;}
  const i=E.prox,r=raycast(F.cam,F.fwd,70);swing();E.coice=1;
  if(!r||!chunkAt(r.x>>4,r.z>>4)){SND.tone(300,120,.16,.14,'square',900);toast('Longe demais. Mire num bloco mais perto.');return;}
  const s=[F.cam[0]+F.fwd[0]*.8-Math.cos(G.p.yaw)*.28,F.cam[1]-.3+F.fwd[1]*.8,F.cam[2]+F.fwd[2]*.8+Math.sin(G.p.yaw)*.28],n=Math.min(40,Math.ceil(r.t*2.2));for(let k=1;k<=n;k++){const f=k/n;pt(lerp(s[0],r.hit[0],f),lerp(s[1],r.hit[1],f),lerp(s[2],r.hit[2],f),COR[i],{s:.06,l:.12+f*.25,L:.4,vx:0,vy:0,vz:0});}
  const q=lugar(r);if(typeof q==='string'){SND.tone(300,120,.16,.14,'square',900);spark(...r.hit,COR[i],8,2);toast(q);return;}
  const o=P()[1-i];if(o&&Math.abs(o.x-q.x)<.9&&Math.abs(o.y-q.y)<1.6&&Math.abs(o.z-q.z)<.9&&o.n.join()===q.n.join()){toast('Já tem um portal aí');SND.tone(300,120,.16,.14,'square',900);return;}
  P()[i]=q;E.prox=1-i;SND.tone(i?420:560,i?900:1200,.22,.2,'sine');SND.tone(i?210:280,i?450:600,.3,.12,'triangle');for(let k=0;k<26;k++){const a=k/26*6.283;pt(q.x+q.n[0]*.1,q.y+q.n[1]*.1,q.z+q.n[2]*.1,COR[i],{vx:R(-2,2)+q.n[0]*2,vy:Math.sin(a)*2+q.n[1]*2,vz:R(-2,2)+q.n[2]*2});}
  if(!G.stats.port_d&&P()[0]&&P()[1]){G.stats.port_d=1;toast('Os dois portais estão ligados. Entre em um!',4200);}}
function lugar(r){const n=r.n,{x,y,z}=r;if(n[1]){const a=y+n[1];if(!cheio(x,y,z))return 'Esse bloco não segura um portal';if(!livre(x,a,z)||!livre(x,a+n[1],z))return 'Precisa de espaço livre na frente';return {x:x+.5,y:n[1]>0?y+1:y,z:z+.5,n:n.slice(),b:[[x,y,z]]};}
  const vale=b=>cheio(x,b,z)&&cheio(x,b+1,z)&&livre(x+n[0],b,z+n[2])&&livre(x+n[0],b+1,z+n[2]);const op=r.hit[1]-y>.5?[y,y-1]:[y-1,y];for(const b of [y-1,y])if(vale(b)&&!livre(x+n[0],b-1,z+n[2]))op.unshift(b);for(const b of op)if(vale(b))return {x:x+.5+n[0]*.5,y:b+1,z:z+.5+n[2]*.5,n:n.slice(),b:[[x,b,z],[x,b+1,z]]};return cheio(x,y,z)?'Na parede, precisa de 2 blocos de altura':'Esse bloco não segura um portal';}
// ---------- pegar e arremessar ----------
function mirarItem(){let m=null,bt=9;for(const e of G.ents){if(e.t!=='item'&&e.t!=='tnt')continue;const r=rayBox(F.cam,F.fwd,[e.x-.4,e.y-.15,e.z-.4,e.x+.4,e.y+.6,e.z+.4]);if(r&&r[0]<bt){bt=r[0];m=e;}}if(!m)return null;const w=raycast(F.cam,F.fwd,bt);return w?null:m;}
function pega(e){E.mao=e;e.preso=1;if(e.m){e.flee=0;e.go=false;}SND.tone(180,520,.22,.16,'triangle');swing();for(let i=0;i<14;i++)pt(e.x+R(-.5,.5),e.y+R(0,e.h||.4),e.z+R(-.5,.5),COR[i&1]);}
function solta(){const e=E.mao;E.mao=null;if(e)e.preso=0;return e;}
function arremessa(){const e=solta();if(!e||e.rm)return;const k=e.m?17:19;e.vx=F.fwd[0]*k;e.vy=F.fwd[1]*k+2.5;e.vz=F.fwd[2]*k;e.onG=false;e.voaP=e.m?1.6:0;if(e.pick!==undefined)e.pick=1.2;SND.boom(.25);SND.tone(520,140,.2,.2,'sawtooth',1500);swing();E.coice=1.4;G.shake=Math.max(G.shake,.25);}
function segura(dt){const e=E.mao;if(!e)return;if(e.rm||e.dead||!G.ents.includes(e)||!naMao()||G.p.dead){solta();return;}
  const w=(e.w||.4)/2,d=1.7+w*1.6,X=F.cam[0]+F.fwd[0]*d,Y=F.cam[1]+F.fwd[1]*d-(e.h||.3)*.55,Z=F.cam[2]+F.fwd[2]*d;const k=Math.min(1,dt*12);const s=e.step;e.step=.01;e.onG=false;moveBox(e,(X-e.x)*k,(Y-e.y)*k,(Z-e.z)*k);e.step=s;e.vx=e.vz=0;e.vy=0;e.age=Math.min(e.age,200);if(e.pick!==undefined)e.pick=.5;if(e.m){e.yaw=lerpA(e.yaw,G.p.yaw+Math.PI,dt*6);e.walk+=dt*9;e.gait=.7;}
  if(Math.hypot(e.x-X,e.y-Y,e.z-Z)>5)solta();if(Math.random()<dt*16){const f=Math.random();pt(lerp(F.cam[0],e.x,.25+f*.75),lerp(F.cam[1]-.3,e.y+(e.h||.3)/2,.25+f*.75),lerp(F.cam[2],e.z,.25+f*.75),COR[Math.random()<.5?0:1],{s:.04,l:.35,L:.35});}}
// ---------- atravessar ----------
function sai(e,o,sp,jog){const w=(e.w||.3)/2,h=e.h||.3,n=o.n;if(n[1]===0){e.x=o.x+n[0]*(w+.42);e.z=o.z+n[2]*(w+.42);e.y=o.y-1+.04;const v=Math.max(sp,3.4);e.vx=n[0]*v;e.vz=n[2]*v;e.vy=sp>9?2.4:.6;if(jog){e.voo=sp>6?1.3:.12;}else e.voaP=sp>5?1.2:.3;const y=Math.atan2(n[0],n[2]);if(jog){HAND.y=y;}e.yaw=y;if(e.ta!==undefined)e.ta=y;}
  else{e.x=o.x;e.z=o.z;if(n[1]>0){e.y=o.y+.08;e.vy=Math.max(sp*.98,7.4);}else{e.y=o.y-h-.06;e.vy=-Math.max(sp,1.2);}e.vx*=.3;e.vz*=.3;}
  e.fallY=e.y;e.onG=false;e.stuck=0;e.pcd=.22;e.pv=e.vy;}
function tenta(e,jog,dt){if(e.pcd>0){e.pcd-=dt;return;}const L=P(),w=(e.w||.3)/2,h=e.h||.3;for(let i=0;i<2;i++){const a=L[i],o=L[1-i];if(!a)continue;const dx=e.x-a.x,dz=e.z-a.z;if(dx*dx+dz*dz>9)continue;const n=a.n;let ok=false,sp=0;
    if(n[1]===0){const d=dx*n[0]+dz*n[2],l=Math.abs(dx*n[2]-dz*n[0]);if(d>-.3&&d<w+.16&&l<.62&&e.y>a.y-1.35&&e.y+h*.45<a.y+1.15){let q=-(e.vx*n[0]+e.vz*n[2]);if(jog){const s=Math.sin(e.yaw),c=Math.cos(e.yaw);q=Math.max(q,-((s*IN.mz-c*IN.mx)*n[0]+(c*IN.mz+s*IN.mx)*n[2])*4);}else if(e.hitX||e.hitZ)q=Math.max(q,1.5);ok=q>.8;sp=Math.max(q,e.ph||0);}}
    else{const c=Math.abs(dx)<.6&&Math.abs(dz)<.6;if(n[1]>0){if(c&&e.y>a.y-.2)e.fallY=e.y;ok=c&&e.y-a.y<.16&&e.y-a.y>-.3&&(e.vy<=.1);sp=Math.max(0,-(e.pv||0),-e.vy);}else{ok=c&&a.y-(e.y+h)<.14&&a.y-(e.y+h)>-.3;sp=Math.max(0,e.pv||0);}}
    if(!ok)continue;if(!o){if(jog&&E.t>E.av){E.av=E.t+3;toast('Falta abrir o portal '+NOME[1-i]);}return;}if(!pronto(o)){if(jog&&E.t>E.av){E.av=E.t+3;toast('O outro portal ficou longe demais');}return;}
    const fx=[e.x,e.y+h/2,e.z];if(E.mao===e)solta();sai(e,o,Math.min(sp,52),jog);const vol=volAt(e.x,e.y,e.z);if(jog){G.flash=Math.max(G.flash||0,.22);E.cor=1-i;E.f=1;stat('portal');sendView();}SND.tone(1-i?320:480,1-i?760:1100,.16,.16*(jog?1:vol),'sine');for(let k=0;k<12;k++){pt(fx[0]+R(-.3,.3),fx[1]+R(-.6,.6),fx[2]+R(-.3,.3),COR[i]);pt(e.x+R(-.3,.3),e.y+h/2+R(-.6,.6),e.z+R(-.3,.3),COR[1-i],{vx:o.n[0]*2+R(-1,1),vy:o.n[1]*2+R(-1,1),vz:o.n[2]*2+R(-1,1)});}return;}}
function passo(dt){E.t+=dt;E.av=E.av||0;if(E.rec>0)E.rec-=dt;const L=P(),p=G.p;segura(dt);E.ck=(E.ck||0)-dt;if(E.ck<0){E.ck=.4;for(let i=0;i<2;i++)if(L[i]&&pronto(L[i])&&!L[i].b.every(b=>cheio(...b))){const q=L[i];for(let k=0;k<20;k++)pt(q.x+R(-.4,.4),q.y+R(-.6,.6),q.z+R(-.4,.4),COR[i],{vy:R(0,2)});L[i]=null;SND.tone(600,150,.25,.12,'sine');}}
  if(L[0]||L[1]){if(!p.ride&&!p.dead)tenta(p,true,dt);for(const e of G.ents)if(!e.rm&&!e.dead&&(e.m||e.t==='item'||e.t==='arrow'||e.t==='tnt'||e.t==='ball')&&p.ride!==e)tenta(e,false,dt);
    for(let i=0;i<2;i++){const q=L[i];if(!q||Math.hypot(q.x-p.x,q.z-p.z)>26||Math.random()>dt*(GFX.q.shadow?16:8))continue;const a=R(0,6.283),r=R(.3,.5),u=Math.cos(a)*r,v=Math.sin(a)*r*2,n=q.n;pt(q.x+(n[1]?u*1.5:n[2]*u)+n[0]*.1,q.y+(n[1]?.1*n[1]:v),q.z+(n[1]?v*.75:-n[0]*u)+n[2]*.1,COR[i],{s:.05,vx:n[0]*.7,vy:n[1]*.9+.1,vz:n[2]*.7,l:.9,L:.9});}}
  p.pv=p.vy;for(const e of G.ents){e.pv=e.vy;e.ph=Math.hypot(e.vx,e.vz);}p.ph=Math.hypot(p.vx,p.vz);}
function mob(e,dt){if(e.preso)return true;if(e.voaP>0){e.voaP-=dt;if(e.inv>0)e.inv-=dt;if(e.flash>0)e.flash-=dt;e.vy-=20*dt*REGRA.g;const a=Math.hypot(e.vx,e.vz);moveBox(e,e.vx*dt,e.vy*dt,e.vz*dt);e.walk+=dt*12;e.gait=.8;if(e.onG){e.vy=0;e.vx*=1-Math.min(1,dt*5);e.vz*=1-Math.min(1,dt*5);if(a<2)e.voaP=0;}if((e.hitX||e.hitZ)&&a>11&&!P().some(q=>q&&Math.hypot(q.x-e.x,q.z-e.z)<1.6)){hitMob(e,3,0,0,true);e.vx=e.vz=0;}else if(e.hitX||e.hitZ){if(!P().some(q=>q&&Math.hypot(q.x-e.x,q.z-e.z)<1.6)){e.vx=e.vz=0;}}return true;}}
// ---------- desenho ----------
let ms=null;
function malhas(){const mk=i=>{const a=[],b=[],d=[];let s=1;const c=CSS[i],cl=i?'#ffe2a8':'#c8ecff',es=i?'#6a2608':'#0a2a5e',me=i?'#c8540c':'#1c62c8';
    for(let y=-8;y<8;y++)for(let x=-8;x<8;x++){const r=Math.hypot(x+.5,y+.5);if(r>8.1)continue;const k=r>7.1?c:r>6.2?cl:r>4.4?me:es;boxVerts(a,[x,y,r>6.2?0:-.25,1.02,1.02,r>6.2?.55:.3,k,'white',r>6.2?1:.85],0,s++);}
    for(let br=0;br<3;br++)for(let t=0;t<11;t++){const r=1+t*.5,g=br*2.094+t*.34;boxVerts(b,[Math.cos(g)*r-.45,Math.sin(g)*r-.45,.1,.9,.9,.12,t<4?'#ffffff':cl,'white',1],0,s++);}
    for(let k=0;k<20;k++){const g=k/20*6.283;boxVerts(d,[Math.cos(g)*8.4-.5,Math.sin(g)*8.4-.5,.2,1,1,.5,k%3?c:'#ffffff','white',1],0,s++);}
    return [meshFrom(a),meshFrom(b),meshFrom(d)];};ms=[mk(0),mk(1)];}
function desenho(){const L=G.stats.portais;if(L)for(let i=0;i<2;i++){const q=L[i];if(!q)continue;const c=F.cam,x=q.x-c[0]+q.n[0]*.03,y=q.y-c[1]+q.n[1]*.03,z=q.z-c[2]+q.n[2]*.03;if(!boxVis(x-1,y-1.2,z-1,x+1,y+1.2,z+1))continue;if(!ms)malhas();const v=q.n[1],ab=!!L[1-i],pu=1+Math.sin(F.time*3+i*2)*.02,sx=(v?1.12:.92)*pu,sy=(v?1.12:1.9)*pu;const Bm=M4.trs(x,y,z,v?-Math.PI/2*v:0,v?0:Math.atan2(q.n[0],q.n[2]),0,sx,sy,1);
      drawMesh(ms[i][0],Bm,1,[1,1],null,1,0);if(ab){M4.mul(Bm,M4.trs(0,0,0,0,0,F.time*(i?-2.6:2.6),1,1,1),M);drawMesh(ms[i][1],M,1,[1,1],null,1,0);}M4.mul(Bm,M4.trs(0,0,0,0,0,F.time*(i?1.2:-1.2),1,1,1),M);drawMesh(ms[i][2],M,1,[1,1],null,1,0);}}
// modelo da arma na mão
let arma=null;
function fazArma(){const mk=i=>{const a=[];let s=1;const b=q=>boxVerts(a,q,0,s++);
    b([-3,-2.4,-6,6,5.6,11,'#f2ece2','white']);b([-3.4,-1.4,-5,6.8,3.4,8,'#e2d8ca','white']);b([-2.4,3,-5.4,4.8,1.2,8,'#fffaf2','white']);b([-1.6,-6.6,2,3.2,5,3,'#4a5468','white']);b([-1.2,-3.4,-1,2.4,1.2,3,'#4a5468','white']);
    b([-2.6,-2,-9,5.2,4.8,3.2,'#4a5468','white']);b([-2,-1.4,-10.6,4,3.6,2,'#6a768e','white']);b([-1.3,-.7,-11.2,2.6,2.2,.8,CSS[i],'white',1]);for(const [x,y] of [[-3.6,-1],[2.6,-1],[-.5,3]])b([x,y,-13,1,1.8,5,'#5a667e','white']);for(const [x,y] of [[-3.6,-1],[2.6,-1],[-.5,3]])b([x-.1,y-.1,-13.6,1.2,2,1,CSS[i],'white',1]);
    for(const k of [0,1]){const x=k?.5:-2.9;b([x,4.2,-4.2,2.4,2.8,2.4,k?'#ffb35c':'#6cc4ff','white',k===i?1:.25]);b([x+.4,6.8,-3.8,1.6,.8,1.6,'#4a5468','white']);}
    b([-3.5,.2,-3.6,.3,1.2,5,CSS[i],'white',1]);b([3.2,.2,-3.6,.3,1.2,5,CSS[i],'white',1]);return meshFrom(a);};arma=[mk(0),mk(1)];}
function mao(X,Y,Z,sn,sq,l,one){if(!arma)fazArma();E.coice=Math.max(0,(E.coice||0)-.09);const k=E.coice,as=Math.min(1,cv.clientWidth/cv.clientHeight*.75);M4.trs(X-.04+.06*(1-as)+(E.mao?R(-.004,.004):0),Y+.13+k*.03,Z+.02+k*.1,.10+k*.28,.16,0,.44,.44,.44,one);drawMesh(arma[E.prox],one,1,[Math.max(l[0],.3),Math.max(l[1],.3)],null,1,0,0);}
// ---------- botão, item e receita ----------
function hud(h){bt=el('div','tb');bt.innerHTML='<i></i>';bt.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();SND.start();});bt.addEventListener('pointerup',e=>{e.stopPropagation();if(E.mao){const m=solta();if(m){m.vx=m.vz=0;m.vy=0;}SND.click();}else{E.prox=1-E.prox;SND.tone(E.prox?500:800,E.prox?700:1100,.07,.12);}tela();});h.append(bt);tela();}
function tela(){if(!bt||!bt.isConnected)return;const esc=!naMao()||!!UI.p;if(bt.hidden!==esc)bt.hidden=esc;if(esc)return;const k=E.prox+(E.mao?'s':'')+OPT.bs;if(bt.k===k)return;bt.k=k;const s=(TOUCH?62:54)*(TOUCH?OPT.bs:1),g=10*OPT.bs;bt.style.cssText=TOUCH?`width:${s}px;height:${s}px;right:${14+(s+g)*1.6}px;bottom:${70+s+g}px;`:'width:54px;height:54px;right:14px;bottom:14px;';bt.style.boxShadow='inset 0 0 0 3px '+CSS[E.prox];bt.innerHTML=E.mao?'<b style="font-size:13px">Soltar</b>':`<i style="width:44%;height:70%;border-radius:50%;background:${CSS[E.prox]};box-shadow:0 0 0 3px #fff8,0 0 14px ${CSS[E.prox]}"></i>`;}
let RC=null;
function ligar(){const C={a:'16131c',w:'f2ece2',W:'fffaf2',s:'4a5468',S:'6a768e',b:'38a8ff',B:'b8e4ff',o:'ff8f1f',O:'ffd8a0'};TEX.IT.portatil=TEX.doTexto(['................','.....aa.aa......','....aBbaoOa.....','....abbaooa.....','.....aa.aa...aa.','...aaaaaaaaaabba','..aWWWWWWWasSaba','..awwwwwwwassSaa','..aBbbbwwwassaba','..awwwwwwwasSaaa','...aaaaaaaaaabba','.....assa....aa.','.....assa.......','....assa........','....aaaa........','................'].map(r=>[...r].map(q=>C[q]||'......').join('')));delete iconCache.portatil;delete itemCache.portatil;
  I_('portatil','Portátil',{max:1,usar,mao});const q={out:'portatil',n:1,pat:'gcr/did/.i.',map:{g:'glass',c:'copper',r:'ruby',d:'diamond',i:'iron'},cat:'Ferramentas',cells:[],w:3,h:3,big:true},c={};q.pat.split('/').forEach((l,y)=>[...l].forEach((ch,x)=>{if(ch==='.')return;const v=q.map[ch];q.cells[x+y*3]=v;c[v]=(c[v]||0)+1;}));q.need=Object.entries(c);RECIPES.push(q);RC=q;}
function desligar(){delete ITEMS.portatil;delete iconCache.portatil;delete itemCache.portatil;const i=RECIPES.indexOf(RC);if(i>=0)RECIPES.splice(i,1);limpa();}
function limpa(){E={prox:0,rec:0,mao:null,t:0,av:0};bt=null;}
function comeca(){if(G.creative&&!G.stats.port_deu){G.stats.port_deu=1;const i=G.inv.findIndex(s=>!s);if(i>=0)G.inv[i]={k:'portatil',n:1};let o=1;for(const m of ['luva','bigorna','fusao'])if(MOD.ligado(m))o++;setTimeout(()=>{if(G&&mode==='play')toast('Você ganhou a Portátil! Atire em duas paredes e atravesse.',5200);},o*6000);}}
window.PORTATIL={E:()=>E,usar,P,lugar};
CAAPORA_MOD({id:'portal',ligar,desligar,ganchos:{limpa,comeca,passo,desenho,mob,hud,tela}});
})();
