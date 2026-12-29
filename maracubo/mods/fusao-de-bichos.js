// Mod "Fusão de Bichos" para o Caapora. Zonolox Studios.
// Junta dois bichos: o corpo vem do primeiro; a cabeça, os extras e os poderes vêm dos dois.
(()=>{
const R=(a,b)=>rnd(a,b),PRE='fx~';
// ---------- quem é quem: [começo do nome, fim do nome, dons] ----------
const BI={vaca:['Vaca','vaca',['leite']],porco:['Porco','porco',['farejo']],ovelha:['Ove','velha',['la']],galinha:['Gali','galinha',['ovo']],capivara:['Capi','vara',['calma']],onca:['Onça','onça',['garra','veloz']],lobo:['Lobo','lobo',['veloz','garra']],jacare:['Jaca','caré',['garra','nado']],tartaruga:['Tarta','ruga',['casco','nado']],cavalo:['Cava','valo',['galope']],pinguim:['Pin','guim',['gelo','nado']],tucano:['Tuca','cano',['asas']],arara:['Ara','rara',['asas']],borboleta:['Borbo','leta',['asas','brilho']],peixe:['Peixe','peixe',['nado']],peixeb:['Azul','azul',['nado']],boto:['Boto','boto',['nado','calma']],vila:['Zé','gente',['moeda']],seco:['Seco','seco',['sugar']],caveira:['Cave','veira',['arco']],aranha:['Aranha','ranha',['teia','escalar']],mula:['Mula','mula',['fogo','galope']]};
const DOM={leite:['Dá leite','Use um balde nela.'],farejo:['Fareja tesouro','De vez em quando acha um item no chão.'],la:['Dá lã','Use a tesoura.'],ovo:['Bota ovo','Um ovo a cada minuto.'],calma:['Aura de cura','Você recupera vida perto dela.'],garra:['Garra forte','Morde bem mais forte.'],veloz:['Veloz','Corre muito.'],casco:['Casco duro','Aguenta o dobro de pancada.'],nado:['Nada rápido','Anda na água sem problema.'],galope:['Galope','Montada, corre como cavalo.'],gelo:['Mordida gelada','Congela o inimigo.'],asas:['Voa','Montada, segure o pulo pra voar.'],brilho:['Pó brilhante','Deixa um rastro de luz.'],moeda:['Mão de ouro','Traz moedas pra você.'],sugar:['Sanguessuga','Cura você quando morde.'],arco:['Atira flechas','Acerta inimigos de longe.'],teia:['Teia','Prende o inimigo no chão.'],escalar:['Escala paredes','Sobe quase tudo.'],fogo:['Fogo','Queima quem ela morde.']};
const SEG=[ // combinações secretas (vale nas duas ordens)
  ['onca',['arara','tucano'],'Onça Alada','A fera mais temida do céu.','A pintada + quem voa colorido'],
  ['cavalo',['arara','tucano'],'Pégaso do Sertão','Galopa nas nuvens.','Quem galopa + quem voa'],
  ['porco',['borboleta'],'Porco Quando Voar','Agora pode cobrar as promessas.','O dia em que o porco...'],
  ['mula',['pinguim'],'Fogo e Gelo','Queima e congela ao mesmo tempo.','A mais quente + o mais frio'],
  ['tartaruga',['mula'],'Vulcão Ambulante','Devagar, mas ninguém chega perto.','A casa nas costas + fogo'],
  ['capivara',['capivara'],'Capivara Suprema','Duas cabeças, zero estresse.','A mais calma, duas vezes'],
  ['aranha',['vila'],'Dona Aranha','Subiu pela parede e trouxe moedas.','Oito patas + gente'],
  ['boto',['cavalo'],'Cavalo-Marinho Real','Agora sim, em tamanho de verdade.','O rosa do rio + quem galopa'],
  ['peixe',['seco'],'Peixe-Zumbi','Cheira pior do que parece.','Um peixinho + um morto'],
  ['lobo',['vila'],'Lobisomem','Hoje nem é lua cheia.','O guará + gente'],
  ['ovelha',['lobo'],'Lobo em Pele de Cordeiro','Você nem desconfiou.','A história da pele emprestada'],
  ['galinha',['jacare'],'Dinossauro de Quintal','Bota ovo e morde a visita.','Quem bota ovo + a boca maior'],
];
const secreta=(a,b)=>SEG.findIndex(s=>(s[0]===a&&s[1].includes(b))||(s[0]===b&&s[1].includes(a)));
const chave=(a,b)=>PRE+a+'~'+b,ler=t=>{const p=String(t).split('~');return p.length===3&&p[0]==='fx'&&BI[p[1]]&&BI[p[2]]?[p[1],p[2]]:null;};
const nome=(a,b)=>{const i=secreta(a,b);return (a==='seco'&&b==='tartaruga')||(a==='tartaruga'&&b==='seco')?'Corporuga':i>=0?SEG[i][2]:a===b?BI[a][0].replace(/^(Ove|Gali|Capi|Jaca|Tarta|Cava|Pin|Tuca|Ara|Borbo|Cave|Zé|Azul|Seco)$/,()=>MOBS[a].n.split('-')[0].split(' ')[0])+' de Duas Cabeças':BI[a][0]+BI[b][1];};

// ---------- cirurgia dos modelos ----------
const copia=p=>({n:p.n,p:p.p,at:p.at.slice(),r:p.r?p.r.slice():undefined,b:p.b.map(q=>q.slice())});
const mdl=k=>MODELS[k==='vila'?'vila0':k];
const escala=(ps,s)=>{for(const p of ps){p.at=p.at.map(v=>v*s);for(const q of p.b)for(let i=0;i<6;i++)q[i]*=s;}return ps;};
const caixa=bs=>{const l=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(const q of bs)for(let i=0;i<3;i++){l[i]=Math.min(l[i],q[i]);h[i]=Math.max(h[i],q[i]+q[i+3]);}return {l,h};};
const filhos=(ps,raiz)=>{const s=new Set([raiz]);for(const p of ps)if(p.p&&s.has(p.p))s.add(p.n);return ps.filter(p=>s.has(p.n));};
const raizCab=ps=>ps.some(p=>p.n==='neck')?'neck':ps.some(p=>p.n==='head')?'head':null;
// junta peças que não mexem no pai, pra caber no limite de 24 ossos
const colar=(ps,nomes)=>{for(const n of nomes){const i=ps.findIndex(p=>p.n===n);if(i<0)continue;const p=ps[i],pai=ps.find(q=>q.n===p.p);if(!pai||p.r||ps.some(q=>q.p===n))continue;for(const q of p.b){q[0]+=p.at[0];q[1]+=p.at[1];q[2]+=p.at[2];pai.b.push(q);}ps.splice(i,1);}return ps;};
const cor=(h,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(lerp(parseInt(h.slice(i,i+2),16),f>0?255:0,Math.abs(f))))).toString(16).padStart(2,'0')).join('');
function corpo(a){const md=mdl(a);let ps=md.parts.map(copia),kind=md.kind,w=md.w,h=md.h;
  if(kind==='butter'||kind==='swim'){ // sem pernas? ganha pernas de galinha
    const s=kind==='butter'?3.4:md.big?1:2.1;escala(ps,s);const L=kind==='butter'?5:5.5,bx=caixa(ps[0].b);ps[0].at=[0,L-bx.l[1],0];const y=bx.l[1];
    for(const [n,x] of [['legl',1.7],['legr',-1.7]])ps.push({n,p:'body',at:[x,y+.6,0],b:[[-.5,-L-.6,-.5,1,L+1,1,'#f0a030','white'],[-1.3,-L-.6,-.8,2.6,.7,3.2,'#f0a030','white']]});
    w=clamp((bx.h[0]-bx.l[0])/16,.5,.8);h=(L+bx.h[1]-bx.l[1])/16+.1;return {ps,kind:'bird',w,h,md,novo:kind};}
  return {ps,kind,w,h,md,novo:null};}
function cabeca(b){const md=mdl(b);const ps=md.parts.map(copia);
  if(b==='borboleta')return {ps:[{n:'head',at:[0,0,0],b:[[-2,-2,-1,4,4,4,'#3a2c38','fur'],[-1.6,1.6,.6,.6,3.4,.6,'#2a2028','white'],[1,1.6,.6,.6,3.4,.6,'#2a2028','white'],[-2,4.6,.3,1.3,1.3,1.3,'#ffd24a','white',.6],[.7,4.6,.3,1.3,1.3,1.3,'#ffd24a','white',.6]]},{n:'eyes',p:'head',at:[0,.4,3],b:[[-1.7,-.6,-.1,1.3,1.4,.3,'#ffffff','white'],[.4,-.6,-.1,1.3,1.4,.3,'#ffffff','white'],[-1.3,-.4,.1,.6,.9,.3,'#101010','white'],[.7,-.4,.1,.6,.9,.3,'#101010','white']]}],frente:true};
  if(b==='peixe'||b==='peixeb'){const q=ps[0],c=caixa(q.b);const m=[0,-(c.l[1]+c.h[1])/2,-c.l[2]];for(const z of q.b){z[1]+=m[1];z[2]+=m[2];}return {ps:escala([{n:'head',at:[0,0,0],b:q.b}],1.7),frente:true};}
  const r=raizCab(ps);const f=filhos(ps,r);if(b==='vaca'||b==='ovelha')colar(f,['horns','woolh']);f[0].p=undefined;f[0].at=[0,0,0];if(r==='neck'&&b==='cavalo')f[0].r=[.45,0,0];return {ps:f,frente:!['bird','fly','human'].includes(md.kind)};}
function montar(a,b){const A=corpo(a),B=mdl(b),pa=A.ps,si=secreta(a,b),dupla=a===b;const body=pa[0],bx=caixa(body.b),W=bx.h[0]-bx.l[0],topo=bx.h[1];
  const lw=pa.find(p=>p.n==='wool');const rc=raizCab(pa);let anc=[0,topo*.6,bx.h[2]-1];const frenteA=!['bird','fly','human'].includes(mdl(a).kind);
  let velha=[];if(rc){const q=pa.find(p=>p.n===rc);anc=q.at.slice();velha=filhos(pa,rc);}
  if(a==='vaca'||a==='ovelha')colar(pa,['horns','woolh']);
  let ps=pa.filter(p=>!velha.includes(p)&&p.n!=='saddle');const bird=A.kind==='bird'||A.kind==='fly';
  // ---- pelagem do segundo pinta o corpo do primeiro ----
  const pinta={vaca:'cowspots',onca:'jaguar',jacare:'scales',ovelha:null}[b];
  if(pinta&&!dupla)for(const p of ps)for(const q of p.b)if(['fur','skin','feather','cloth','leather','scales'].includes(q[7])&&p.n!=='tail'){q[7]=pinta;q[6]=cor(q[6],b==='jacare'?0:.45);}
  if(b==='mula'&&!dupla)for(const p of ps)if(/l$|^leg|^f|^b[lr]/.test(p.n)&&p.n!=='body'&&p.b.length){const q=p.b[p.b.length-1];q[6]='#ff9a30';q[7]='ember';q[8]=1;}
  // ---- cabeça ----
  const sB=clamp(Math.pow(A.w/Math.max(.35,b==='peixe'||b==='peixeb'?.5:B.w),.75),.55,1.9);
  const poe=(f,dx,pre,ry)=>{const c=escala(f.ps,dupla?1:sB);const r=c[0];r.p='body';r.at=[anc[0]+dx,anc[1]+(f.frente&&!frenteA?3*sB:0),anc[2]+(f.frente&&!frenteA?-2.4*sB:0)];if(!f.frente&&frenteA)r.at[1]=Math.min(anc[1],topo-1);if(ry)r.r=[r.r?r.r[0]:0,ry,r.r?r.r[2]:0];if(pre)for(const p of c){if(p!==r)p.p=pre+p.p;p.n=pre+p.n;}return c;};
  let cab=[];const cb=b==='borboleta'&&a!==b&&velha.length?null:cabeca(b);
  if(dupla){const lg=Math.min(4.6,W*.34);cab=[...poe(cabeca(a)||{ps:velha.map(copia),frente:frenteA},lg,'',.28)];const c2=cabeca(a);if(c2)cab.push(...poe(c2,-lg,'h2_',-.28));if(!cb)cab=[];}
  else if(cb)cab=poe(cb,0,'',0);
  else{ // borboleta: fica a cabeça do primeiro, com antenas
    cab=velha.length?velha.map(copia):[{n:'head',p:'body',at:anc,b:[[-2,-1,-1,4,4,4,'#2a2028','fur']]}];const hd=cab.find(p=>p.n==='head');const c=caixa(hd.b);for(const s of [-1,1]){hd.b.push([s*1.4-.3,c.h[1]-.4,(c.l[2]+c.h[2])/2,.6,4.4,.6,'#2a2028','white'],[s*2-.7,c.h[1]+3.6,(c.l[2]+c.h[2])/2-.4,1.4,1.4,1.4,'#ffd24a','white',.6]);}}
  // ---- extras do segundo ----
  let ex=[];const bp=B.parts,pega=n=>{const p=bp.find(q=>q.n===n);return p?copia(p):null;};const zm=(bx.l[2]+bx.h[2])/2;
  const cauda=filhos(bp,'tail').map(copia);const minha=ps.find(p=>p.n==='tail');
  if(cauda.length&&!dupla&&cauda[0].n==='tail'){const t=escala(cauda,sB);t[0].p='body';t[0].at=minha?minha.at.slice():[0,topo*.55,bx.l[2]+.4];const s=new Set(filhos(ps,'tail'));ps=ps.filter(p=>!s.has(p));ex.push(...t);}
  if(!dupla){
    const asa=pega('wingl'),as2=pega('wingr');
    if(asa){const s=b==='borboleta'?clamp(A.w*4.6,3,4.6):b==='pinguim'?sB*1.1:clamp(A.w*2.5,1.2,2.3)*(b==='galinha'?1.5:1);ps=ps.filter(p=>p.n!=='wingl'&&p.n!=='wingr');for(const [w,sg] of [[asa,1],[as2,-1]]){escala([w],s);w.p='body';w.at=[sg*(sg>0?bx.h[0]:-bx.l[0])*.92,topo*(b==='pinguim'?.8:.86),zm+(b==='borboleta'?0:1.5)];if(b==='borboleta')for(const q of w.b)if(q[6]==='#ffffff')q[6]='#ff8a3a';ex.push(w);}}
    if(b==='ovelha'){const g=1.3;const m=[bx.l[0]-g,Math.max(bx.l[1],topo*.12),bx.l[2]-g*.6,W+g*2,topo-Math.max(bx.l[1],topo*.12)+g,bx.h[2]-bx.l[2]+g*1.2];body.b.push([...m,'#ffffff','wool'],[m[0]+1.2,m[1]+1,m[2]+1.2,m[3]-2.4,m[4]+.6,m[5]-2.4,'#ffffff','wool'],[m[0]-.7,m[1]+1.4,m[2]+1.8,m[3]+1.4,m[4]-3,m[5]-3.6,'#ffffff','wool']);}
    if(b==='tartaruga'){const l=bx.h[2]-bx.l[2];body.b.push([bx.l[0]-1,topo-2.4,bx.l[2]-.6,W+2,3.4,l+1.2,'#6b8a4a','shell'],[bx.l[0]+.6,topo+.9,bx.l[2]+1,W-1.2,2,l-2,'#7a9c54','shell'],[bx.l[0]+W*.24,topo+2.8,bx.l[2]+l*.25,W*.52,1.3,l*.5,'#88ac60','shell']);}
    if(b==='jacare')for(let z=bx.l[2]+1;z<bx.h[2]-1.5;z+=3)body.b.push([-.8,topo-.2,z,1.6,1.9,2,'#3f5a2c','scales'],[-W*.32,topo-.2,z+1,1.3,1.3,1.8,'#3f5a2c','scales'],[W*.32-1.3,topo-.2,z+1,1.3,1.3,1.8,'#3f5a2c','scales']);
    if(b==='mula')for(let z=bx.l[2]+1;z<bx.h[2]-1;z+=2.6)body.b.push([-.9,topo-.2,z,1.8,2.4+((z*7)%2),1.8,'#ffb030','ember',1]);
    if(b==='boto')body.b.push([-.9,topo-.3,zm-2,1.8,2.8,4.6,'#e88aa0','skin']);if(b==='peixe'||b==='peixeb')body.b.push([-.5,topo-.3,zm-3,1,2.4,5.5,b==='peixe'?'#e0641c':'#1c3c90','white']);
    if(['vila','seco','caveira'].includes(b)&&A.kind!=='human')for(const n of ['arml','arml2','armr','armr2']){const p=escala([pega(n)],clamp(sB,.6,1.2))[0];p.n='x'+p.n;if(n.endsWith('2'))p.p='x'+p.p;else{const s=n==='arml'?1:-1;p.p='body';p.at=[s*(W/2+.8),topo*.72,bx.h[2]-2.4];}ex.push(p);}
    if(b==='aranha'&&A.kind!=='spider')for(const [n,s,z] of [['l1',1,.8],['r1',-1,.8],['l2',1,.25],['r2',-1,.25]]){const u=pega(n),v=pega(n+'b');escala([u,v],clamp(sB*.9,.5,1));u.n='x'+n;u.at=[s*W*.4,topo*.7,bx.l[2]+(bx.h[2]-bx.l[2])*z];v.n='x'+n+'b';v.p='x'+n;ex.push(u,v);}
  }
  const dons=[...new Set([...BI[a][2],...BI[b][2]])];const monta=A.w>=.72&&A.kind!=='human'&&A.kind!=='bird';
  if(monta&&b!=='tartaruga'&&a!=='tartaruga'&&a!=='jacare'){const y=topo+(b==='ovelha'||a==='ovelha'?1.8:0)+(lw?3:0);body.b.push([bx.l[0]-.5,y-.4,zm-3.6,W+1,1.1,7.2,'#8a3a24','leather'],[-W*.32,y+.5,zm-4,W*.64,1.3,1.8,'#6a2a1a','leather']);}
  let todos=[...ps,...cab,...ex];colar(todos,['horns','woolh','abd'].filter(n=>n!=='abd'||a!=='aranha'));
  // ordem: pai sempre antes do filho; no máximo 24 ossos
  const ok=[],tem=new Set();let mudou=true;while(mudou){mudou=false;for(const p of todos){if(tem.has(p.n)||(p.p&&!tem.has(p.p)))continue;if(ok.length>=24)break;ok.push(p);tem.add(p.n);mudou=true;}}
  if(si>=0)escala(ok,1.25);const g=si>=0?1.25:1;const top=(body.at[1]+(caixa(body.b).h[1]))/16;
  const md={h:Math.max(A.h,top)*(si>=0&&A.h>top?1.25:1),w:A.w*(si>=0?1.2:1),kind:A.kind,gallop:mdl(a).gallop,cat:mdl(a).cat,zombie:mdl(a).zombie,parts:ok,fx:{a,b,dons,monta,topo:top,frente:(body.at[1]+anc[1]*g)/16},
    extra:(e,t,P)=>{const s=e.walk||0,k=Math.min(1,e.gait||0),ar=e.fly?1:0;const set=(n,...v)=>{P[n]=v.length<4?[...v,0]:v;};
      if(asaTem){const f=b==='borboleta'||a==='borboleta'?1.5:1;const w=ar?Math.sin(t*15+e.seed)*.8:Math.sin(t*2.2*f+e.seed)*.12+(b==='pinguim'?0:.55);if(b==='pinguim'||a==='pinguim'){const q=Math.max(0,Math.sin(t*3+e.seed))*.6*k;set('wingl',0,0,.2+q);set('wingr',0,0,-.2-q);}else if(b==='galinha'||a==='galinha'){const q=ar?.9+Math.sin(t*26)*.6:Math.max(0,Math.sin(t*.9+e.seed)-.9)*5;set('wingl',0,0,q);set('wingr',0,0,-q);}else{set('wingl',0,ar?0:.25,w);set('wingr',0,ar?0:-.25,-w);}}
      if(tem.has('jaw')&&A.kind!=='crawl')set('jaw',e.bite>0?Math.sin(Math.min(1,e.bite*2.5)*Math.PI)*.7:Math.max(0,Math.sin(t*.35+e.seed)-.9)*3,0,0);
      if(tem.has('tail')&&!P.tail)set('tail',.1,Math.sin(t*2.3+e.seed)*.25,0);if(tem.has('tail2')&&!P.tail2)set('tail2',0,Math.sin(t*2.3+e.seed-1)*.4,0);if(tem.has('tail3')&&!P.tail3)set('tail3',0,Math.sin(t*2.3+e.seed-2)*.4,0);
      if(tem.has('xarml')){const q=Math.sin(s)*.8*k,ab=e.bite>0?-1.2:0,ac=e.wave>0?-2.4+Math.sin(t*9)*.3:0;set('xarml',-.7+q+ab,0,.12);set('xarmr',(ac||-.7-q+ab),0,-.12);set('xarml2',-.7,0,0);set('xarmr2',ac?-.2:-.7,0,0);}
      for(const [n,sg,y] of [['xl1',1,-.4],['xr1',-1,.4],['xl2',1,.4],['xr2',-1,-.4]])if(tem.has(n)){const l=Math.max(0,Math.cos(s*1.6+sg))*.35*k;set(n,0,y+Math.sin(s*1.6+sg)*.25*k,sg*(.75+l));set(n+'b',0,0,-sg*(1.35+l*.3));}
      if(tem.has('h2_head')){for(const n of ['neck','head','earl','earr','jaw']){if(P[n])P['h2_'+n]=[P[n][0]*.8+Math.sin(t*1.3+e.seed)*.08,P[n][1]*.4-Math.sin(t*.9+e.seed)*.25,P[n][2],P[n][3]];}P.h2_eyes=[0,0,0,0,((t*.27+e.seed*.31)%1)<.035?.12:1];}}};
  const asaTem=tem.has('wingl');return md;}

// ---------- registro: cria o bicho novo no jogo ----------
function registrar(t){const p=ler(t);if(!p)return false;if(MOBS[t])return true;const [a,b]=p,A=MOBS[a],Bm=MOBS[b],si=secreta(a,b);const md=montar(a,b);MODELS[t]=md;const D=md.fx.dons,tem=d=>D.includes(d);
  const forte=si>=0?1.8:a===b?1.4:1;const dmg=Math.round((Math.max(A.dmg||0,Bm.dmg||0,2)+(tem('garra')?3:0)+1)*(si>=0?1.6:1));
  MOBS[t]={n:nome(a,b),hp:Math.round(((A.hp+Bm.hp)*.7+10)*forte*(tem('casco')?2:1)),sp:clamp((A.sp+Bm.sp)/2,1.1,2.4),run:tem('veloz')||tem('galope')?6.4:4.4,dmg,drops:[...A.drops,...Bm.drops],swim:1,climb:tem('escalar')?1:0,snd:[(A.snd||[500])[0],(Bm.snd||[0,700])[1],((A.snd||[0,0,.3])[2]+(Bm.snd||[0,0,.3])[2])/2,(Bm.snd||[0,0,0,'triangle'])[3],(A.snd||[0,0,0,0,1500])[4]],fx:md.fx,seg:si};
  return true;}
const criatura=(a,b,x,y,z,o={})=>{const t=chave(a,b);registrar(t);const e=spawn(t,x,y,z,Object.assign({owner:true,keep:true},o));e.seat=Math.max(.05,e.m.fx.topo-.56);return e;};
const sabe=(e,d)=>e.m&&e.m.fx&&e.m.fx.dons.includes(d);

// ---------- vida da criatura ----------
let E=null;const zera=()=>{E={cap:0};};zera();
const pt=(x,y,z,c,o)=>addPart(Object.assign({x,y,z,s:R(.05,.11),r:c[0],g:c[1],b:c[2],l:.8,L:.8,vx:R(-.4,.4),vy:R(.1,.8),vz:R(-.4,.4),gr:0},o));
function mob(e,dt){const p=G.p;
  // inimigo com efeito da mordida
  if(e.fFogo>0){e.fFogo-=dt;e.ff=(e.ff||0)+dt;if(Math.random()<dt*14)pt(e.x+R(-.4,.4)*e.w,e.y+R(0,e.h),e.z+R(-.4,.4)*e.w,[1,R(.45,.8),.12],{vy:1.6,l:.5,L:.5,s:R(.08,.16)});if(e.ff>1){e.ff=0;e.inv=0;hitMob(e,2,0,0,true);if(e.dead)return false;}}
  if(e.fPara>0){e.fPara-=dt;if(e.inv>0)e.inv-=dt;if(e.flash>0)e.flash-=dt;e.vx=e.vz=0;e.vy-=22*dt;moveBox(e,0,e.vy*dt,0);if(e.onG)e.vy=0;if(Math.random()<dt*5)pt(e.x+R(-.5,.5)*e.w,e.y+R(0,e.h),e.z+R(-.5,.5)*e.w,[.85,.95,1]);return true;}
  if(!e.m.fx)return false;const m=e.m,rid=p.ride===e;e.seat=Math.max(.05,m.fx.topo*(e.esc||1)-.56);if(e.nasce>0)e.nasce-=dt;
  const d=Math.hypot(p.x-e.x,p.z-e.z);
  // não gruda na câmera
  if(e.chega>0)e.chega-=dt;if(!rid&&!e.sit&&e.owner){const q=1.25+e.w*.75;if(d<q&&Math.abs(p.y-e.y)<2.4){const l=d||1,s=Math.min(q-d,dt*5);moveBox(e,(e.x-p.x)/l*s,0,(e.z-p.z)/l*s);}}
  // defende você
  if(e.owner&&!e.sit&&!rid){if(!G.pt||G.pt.dead||G.pt.rm||G.pt===e||(G.pt.m&&G.pt.m.fx&&G.pt.owner)){G.pt=null;let q=13,al=null;for(const o of G.ents)if(o.m&&!o.dead&&!o.owner&&(o.m.hostile||o.mad>0)){const l=Math.hypot(o.x-p.x,o.z-p.z);if(l<q&&Math.abs(o.y-p.y)<6){q=l;al=o;}}if(al)G.pt=al;}
    if(sabe(e,'arco')&&G.pt&&!G.pt.dead){e.tiro=(e.tiro||0)-dt;const o=G.pt,dx=o.x-e.x,dy=o.y+o.h*.5-e.y-1,dz=o.z-e.z,l=Math.hypot(dx,dy,dz);if(e.tiro<0&&l<15&&l>2.5){e.tiro=1.5;spawn('arrow',e.x+dx/l*.9,e.y+1.1,e.z+dz/l*.9,{vx:dx/l*24,vy:dy/l*24+l*.32,vz:dz/l*24,dmg:5});SND.bow();}}}
  // voo
  if(sabe(e,'asas')){if(rid&&p.rideJump){e.vy=Math.min(8.5,Math.max(e.vy,1)+dt*42);e.fly=1;e.arT=.35;}else if(!e.onG){e.vy=Math.max(e.vy,rid?-3.4:-2.6);e.fly=e.arT>0||!rid||e.vy<-1?1:0;}else e.fly=0;if(e.arT>0)e.arT-=dt;if(e.owner&&!rid&&!e.sit&&d>7&&p.y>e.y+2.2){e.vy=Math.max(e.vy,4.5);e.fly=1;}}
  // dons que trabalham sozinhos
  e.dT=(e.dT===undefined?R(15,40):e.dT)-dt;if(e.dT<0&&d<30){e.dT=60;if(sabe(e,'ovo'))dropItem('egg',1,e.x,e.y+.2,e.z);if(sabe(e,'moeda'))dropItem('coin',ri(1,3),e.x,e.y+.5,e.z);if(sabe(e,'farejo')){const q=[['carrot_item',2],['bone',1],['coin',2],['raw_iron',1],['raw_gold',1],['mush_r',1],['seeds',2]];if(Math.random()<.06)q.push(['diamond',1],['ruby',1]);const k=pick(q);dropItem(k[0],k[1],e.x,e.y+.3,e.z);puff(e.x,e.y+.1,e.z,10,[.5,.36,.24]);}}
  if(sabe(e,'calma')&&d<6&&!G.creative&&p.hp<20){E.cap+=dt;if(E.cap>3){E.cap=0;p.hp=Math.min(20,p.hp+1);UI.bars();for(let i=0;i<4;i++)pt(p.x+R(-.4,.4),p.y+R(.6,1.6),p.z+R(-.4,.4),[1,.4,.55]);}}
  if(e.hp<e.maxhp){e.cu=(e.cu||0)+dt;if(e.cu>4){e.cu=0;e.hp=Math.min(e.maxhp,e.hp+1);}}
  if(d<34){const f=m.fx;if(sabe(e,'fogo')&&Math.random()<dt*(GFX.q.shadow?18:9))pt(e.x+Math.sin(e.yaw)*.3+R(-.3,.3),e.y+f.topo+.1,e.z+Math.cos(e.yaw)*.3+R(-.3,.3),[1,R(.45,.8),.12],{vy:1.5,s:R(.06,.14),l:.6,L:.6});if(sabe(e,'brilho')&&Math.random()<dt*8)pt(e.x+R(-.6,.6),e.y+R(.3,f.topo+.4),e.z+R(-.6,.6),pick([[1,.8,.3],[1,.5,.8],[.5,.9,1]]),{l:1.4,L:1.4,vy:.3});if(sabe(e,'gelo')&&Math.random()<dt*4)pt(e.x+R(-.5,.5),e.y+R(.2,f.topo),e.z+R(-.5,.5),[.85,.96,1],{l:1,L:1,vy:-.2});}
  return false;}
function mordeu(e,o){if(!e.m||!e.m.fx||o===G.p)return;if(sabe(e,'fogo'))o.fFogo=5;if(sabe(e,'gelo')||sabe(e,'teia'))if(o.t!=='boi')o.fPara=sabe(e,'gelo')?2.4:1.8;if(sabe(e,'sugar')&&!G.creative){G.p.hp=Math.min(20,G.p.hp+1);UI.bars();}spark(o.x,o.y+o.h*.6,o.z,[1,.9,.6],8,3);}
function usou(e,s){if(!e.m||!e.m.fx)return false;const k=s&&s.k,it=k&&ITEMS[k];
  if(k==='bucket'&&sabe(e,'leite')){useOne();give('milk_bucket',1);SND.splash(.3);swing();return true;}
  if(k==='shears'&&sabe(e,'la')){if(e.sheared){toast('A lã ainda está crescendo');return true;}e.sheared=90;dropItem('wool_w',ri(2,4),e.x,e.y+.7,e.z);SND.mat('cloth');SND.tone(2400,1800,.06,.12,'square');useTool(1);swing();puff(e.x,e.y+.7,e.z,8,[1,1,1]);return true;}
  if(it&&it.food&&e.hp<e.maxhp){useOne();e.hp=Math.min(e.maxhp,e.hp+it.food*2);for(let i=0;i<5;i++)heart(e);SND.eat();swing();return true;}
  if(!e.owner){e.owner=true;e.keep=true;for(let i=0;i<9;i++)heart(e);SND.good();toast(e.m.n+' agora é seu companheiro!');return true;}
  if(e.m.fx.monta&&!e.sit&&!G.p.ride){const q=Math.floor(e.y+e.seat+.8);for(let i=0;i<2;i++)if(boxesAt(Math.floor(e.x),q+i,Math.floor(e.z))){toast('Aqui é baixo demais pra montar');return true;}G.p.ride=e;G.p.rideYaw=e.yaw;toast(sabe(e,'asas')?(TOUCH?'Segure o botão de pular pra VOAR! Toque em Descer pra sair.':'Segure espaço pra VOAR! Shift desce.'):(TOUCH?'Toque em Descer pra desmontar':'Shift pra descer'),3400);return true;}
  return false;}

// ---------- a máquina ----------
const arruma=e=>{e.w=1.7;e.h=1.75;e.toca=true;e.keep=true;e.yaw=e.yaw||0;};
const MQ=[[-14,0,-7,28,3,14,'#4a5568','stone'],[-13,3,-6,26,1.2,12,'#6b7a90','stone'],...[-1,1].flatMap(s=>[[s*8-5,4,-5,10,2,10,'#3a4456','slate'],[s*8-5,22,-5,10,2.4,10,'#3a4456','slate'],[s*8-3,24.2,-3,6,1.2,6,'#8fa2bc','stone'],[s*8-4.6,6,-4.6,1,16,1,'#8fa2bc','white'],[s*8+3.6,6,-4.6,1,16,1,'#8fa2bc','white'],[s*8-4.6,6,3.6,1,16,1,'#8fa2bc','white'],[s*8+3.6,6,3.6,1,16,1,'#8fa2bc','white'],[s*8-3.6,5.9,-3.6,7.2,.4,7.2,s<0?'#5affc0':'#ff7ad0','white',1],[s*8-3.6,21.6,-3.6,7.2,.4,7.2,s<0?'#5affc0':'#ff7ad0','white',1]]),
  [-3,4,-4,6,13,8,'#55647c','stone'],[-2.2,8,3.9,4.4,3.4,.5,'#10202c','white'],[-1.7,8.5,4.3,3.4,.5,.3,'#5affc0','white',1],[-1.7,9.6,4.3,2,.5,.3,'#ff7ad0','white',1],[-1.6,5.4,3.9,1.2,1.2,.6,'#ff5a5a','white',.8],[.4,5.4,3.9,1.2,1.2,.6,'#ffd24a','white',.8],[-1.2,17,-1.2,2.4,8,2.4,'#8fa2bc','stone'],[-2,25,-2,4,4,4,'#ffe27a','white',1],[-4,20.6,-.8,8,1.4,1.6,'#b87a4a','stone']];
let malha=null;const M=new Float32Array(16),rt=new Float32Array(16);
const DUR=3;
function desenho(){for(const e of G.ents){if(e.t!=='fusora')continue;const c=F.cam,x=e.x-c[0],y=e.y-c[1],z=e.z-c[2];if(x*x+z*z>1600||!boxVis(x-1.2,y-.2,z-1.2,x+1.2,y+2.2,z+1.2))continue;if(!malha){const a=[];let s=1;for(const b of MQ)boxVerts(a,b,0,s++);malha=meshFrom(a);}
    const l=lightAt(e.x,e.y+1.8,e.z),f=e.funde,tr=f?Math.sin(f.t*70)*.012*Math.min(1,f.t):0;M4.trs(x+tr,y,z,0,e.yaw,0,1,1,1,M);drawMesh(malha,M,1,l,f&&f.t>DUR-.25?[1,1,1,.7]:null,1,GFX.q.shadow?1:0);
    if(f){const co=Math.cos(e.yaw),si=Math.sin(e.yaw);for(const [k,s] of [[f.a,-1],[f.b,1]]){const md=mdl(k),m=modelMesh(k==='vila'?'vila0':k),g=clamp(1-Math.max(0,f.t-DUR+.8)/.7,0,1),sc=Math.min(.8/Math.max(md.h,1),.42/Math.max(md.w,.35))*g*.9;if(sc<=0.01)continue;M4.trs(x+co*s*.5,y+.42+Math.sin(f.t*3+s)*.03,z-si*s*.5,0,f.t*(2+f.t*2)*s,0,sc,sc,sc,rt);const n=poseModel(m,rt,{seed:1,walk:f.t*8,gait:1,fly:1},F.time);drawMesh(m,boneBuf,n,[1,1],[s<0?.35:1,s<0?1:.48,s<0?.75:.82,clamp(f.t/DUR,0,1)*.7],1,0);}}}}
function passo(dt){const p=G.p;for(const e of G.ents){if(e.t!=='fusora')continue;if(!e.toca)arruma(e);const c=chunkAt(Math.floor(e.x)>>4,Math.floor(e.z)>>4);if(!c||!c.ready)continue;e.vy-=22*dt;moveBox(e,0,e.vy*dt,0);if(e.onG){if(e.vy<-7){SND.land();puff(e.x,e.y+.1,e.z,10);}e.vy=0;}if(e.y<0)e.rm=true;
    const dx=p.x-e.x,dz=p.z-e.z,q=1.05;if(!p.fly&&!p.ride&&Math.abs(dx)<q&&Math.abs(dz)<q&&p.y<e.y+1.7&&p.y>e.y-1.7){if(p.y>e.y+1.3){moveBox(p,0,e.y+1.76-p.y,0);if(p.vy<0){p.vy=0;p.onG=true;p.fallY=p.y;}}else if(Math.abs(dx)>Math.abs(dz))moveBox(p,(Math.sign(dx)||1)*(q-Math.abs(dx)),0,0);else moveBox(p,0,0,(Math.sign(dz)||1)*(q-Math.abs(dz)));}
    const f=e.funde;if(!f)continue;f.t+=dt;G.shake=Math.max(G.shake,.12+f.t*.07);
    if(Math.random()<dt*34){const s=Math.random()<.5?-1:1,a=R(0,6.28);pt(e.x+Math.cos(e.yaw)*s*.5+Math.cos(a)*.3,e.y+R(.4,1.3),e.z-Math.sin(e.yaw)*s*.5+Math.sin(a)*.3,s<0?[.35,1,.75]:[1,.48,.82],{vy:R(.5,1.6),l:.6,L:.6,s:R(.03,.07)});}
    f.z=(f.z||0)-dt;if(f.z<0){f.z=.28-f.t*.05;SND.tone(120+f.t*160,300+f.t*300,.2,.16,'sawtooth',1400);const s=Math.random()<.5?-1:1;let a=[e.x,e.y+1.7,e.z];const b=[e.x+Math.cos(e.yaw)*s*.5,e.y+1.5,e.z-Math.sin(e.yaw)*s*.5];for(let i=0;i<=8;i++)pt(lerp(a[0],b[0],i/8)+R(-.08,.08),lerp(a[1],b[1],i/8)+R(-.05,.15),lerp(a[2],b[2],i/8)+R(-.08,.08),[1,1,.7],{s:.05,l:.2,L:.2,vx:0,vy:0,vz:0});}
    if(f.t>DUR){e.funde=null;nascer(e,f);}}}
const lista=()=>Object.keys(G.stats).filter(k=>k.startsWith(PRE)&&ler(k));
function nascer(e,f){const p=G.p;let a=Math.atan2(p.x-e.x,p.z-e.z);const t=chave(f.a,f.b);registrar(t);const ra=1.5+MODELS[t].w/2;const o=criatura(f.a,f.b,e.x+Math.sin(a)*ra*.6,e.y+1.1,e.z+Math.cos(a)*ra*.6,{yaw:a});o.vy=6;o.chega=4;
  G.flash=.9;G.shake=1;SND.boom(.6);SND.good();for(let i=0;i<46;i++){const q=i/46*6.283;pt(e.x,e.y+1,e.z,i&1?[.35,1,.75]:[1,.48,.82],{vx:Math.cos(q)*5,vz:Math.sin(q)*5,vy:R(0,3),s:R(.06,.14),l:1,L:1});}setTimeout(()=>{if(o.m&&!o.rm)SND.mob(o.m.snd,1);},350);
  const novo=!G.stats[t];G.stats[t]=1;const si=secreta(f.a,f.b);UI.title(o.m.n,si>=0?(novo?'FUSÃO SECRETA! ':'')+SEG[si][3]:MOBS[f.a].n+' + '+MOBS[f.b].n);setTimeout(()=>{if(G&&mode==='play')toast(o.m.fx.dons.map(d=>DOM[d][0]).join(', ')+(o.m.fx.monta?'. Toque pra montar!':'.'),5200);},1500);}

// ---------- tela ----------
let sA=null,sB=null;const ovo=k=>k&&k.startsWith('egg_')&&BI[k.slice(4)]?k.slice(4):null;
function abrir(e){if(e.funde){toast('Calma, está fundindo!');return;}freePtr();sA=sB=null;const b=panel('Fusão de Bichos',()=>UI.shut());b.style.width='min(660px,96vw)';SND.mat('metal');
  const top=el('div','row');top.style.cssText='justify-content:center;gap:12px;background:#0005;padding:10px;flex-wrap:wrap';const slot=t=>{const c=el('div','col');c.style.cssText='align-items:center;gap:3px';const s=el('div','slot');s.style.cssText='width:54px;height:54px';c.append(s,el('small','',t));c.s=s;return c;};const a=slot('Corpo'),q=slot('Cabeça');a.s.addEventListener('click',()=>{sA=null;SND.click();pinta();});q.s.addEventListener('click',()=>{sB=null;SND.click();pinta();});
  const mais=el('div','','+');mais.style.cssText='font-size:26px;color:var(--gold)';const tr=tap(el('button','','Trocar'),()=>{[sA,sB]=[sB,sA];pinta();});tr.style.cssText='height:44px;padding:0 12px;font-size:15px';const go=tap(el('button','go','Fundir!'),()=>{if(sA&&sB)fundir(e);});go.style.cssText='height:52px;min-width:120px';const al=tap(el('button','','Álbum '+lista().length),()=>album(e));al.style.cssText='height:44px;padding:0 12px;font-size:15px';top.append(a,mais,q,tr,go,al);
  const nota=el('small');nota.style.cssText='text-align:center;min-height:17px';const g=el('div','sc');g.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,var(--s));gap:3px;justify-content:center;max-height:44dvh;align-content:start';b.append(top,nota,g);const fonte=[];
  if(G.creative){for(const k in BI)if(ITEMS['egg_'+k])fonte.push({k:'egg_'+k,i:-1});}else G.inv.forEach((s,i)=>{if(s&&ovo(s.k))fonte.push({k:s.k,i,n:s.n});});
  if(!fonte.length){g.style.display='block';g.append(el('small','','Você ainda não tem ovos de bicho. Crie a Cápsula na bancada, use ela num animal e ele vira um ovo.'));}
  for(const f of fonte){const s=el('div','slot',`<img src="${icon(f.k)}" alt="${esc(ITEMS[f.k].name)}">${f.n>1?`<b>${f.n}</b>`:''}`);s.addEventListener('click',()=>{SND.click();const usa=[sA,sB].filter(o=>o&&o.i===f.i&&f.i>=0).length;if(f.i>=0&&usa>=f.n){nota.textContent='Você só tem '+f.n+' desse ovo.';return;}if(!sA)sA=f;else sB=f;pinta();});f.s=s;g.append(s);}
  const N=o=>MOBS[ovo(o.k)].n;const pinta=()=>{a.s.innerHTML=sA?`<img src="${icon(sA.k)}" alt="">`:'';q.s.innerHTML=sB?`<img src="${icon(sB.k)}" alt="">`:'';for(const f of fonte)f.s.classList.toggle('sel',f===sA||f===sB);go.style.opacity=sA&&sB?1:.45;nota.textContent=!sA?(fonte.length?'Escolha quem vai dar o corpo.':''):!sB?'Corpo de '+N(sA)+'. E a cabeça?':'Corpo de '+N(sA)+' + cabeça de '+N(sB)+' = ???';};pinta();}
function fundir(e){const n=G.ents.filter(o=>o.m&&o.m.fx).length;if(n>=14){toast2('Já tem 14 criaturas por perto. Solte alguma antes.');return;}if(!G.creative)for(const s of [sA,sB]){const o=G.inv[s.i];if(!o||o.k!==s.k)return;if(--o.n<=0)G.inv[s.i]=null;}e.funde={t:0,a:ovo(sA.k),b:ovo(sB.k)};sA=sB=null;UI.shut();UI.hot();stat('fusao');SND.click();}
function album(e){const b=panel('Álbum de criaturas',()=>{UI.shut(true);abrir(e);});b.style.width='min(620px,96vw)';const l=el('div','col sc');l.style.cssText='max-height:66dvh;gap:5px';b.append(l);const feitas=lista();
  l.append(el('small','',feitas.length+' de '+Object.keys(BI).length**2+' criaturas. Secretas: '+SEG.filter((s,i)=>feitas.some(k=>secreta(...ler(k))===i)).length+' de '+SEG.length));
  SEG.forEach((s,i)=>{if(feitas.some(k=>secreta(...ler(k))===i))return;l.append(el('div','jl',`<div><div>???</div><small>Dica: ${esc(s[4])}</small></div>`));});
  for(const k of feitas.reverse()){registrar(k);const [a,c]=ler(k),m=MOBS[k];const r=el('div','jl c',`<img src="${icon('egg_'+a)}" alt="" style="width:30px"><img src="${icon('egg_'+c)}" alt="" style="width:30px"><div style="flex:1"><div>${esc(m.n)}${m.seg>=0?' ★':''}</div><small>${esc(m.fx.dons.map(d=>DOM[d][0]).join(', '))}</small></div>`);if(G.creative){const z=tap(el('button','','Chamar'),()=>{UI.shut();const p=G.p;const o=criatura(a,c,p.x+Math.sin(p.yaw)*2.4,p.y+.4,p.z+Math.cos(p.yaw)*2.4);puff(o.x,o.y+.6,o.z,20);SND.pop();});z.style.cssText='height:40px;padding:0 10px;font-size:14px';r.append(z);}l.prepend(r);}}

// ---------- itens ----------
function colocar(){const t=target;if(!t){toast('Mire no chão pra colocar');return;}const X=t.x+t.n[0],Y=t.y+t.n[1],Z=t.z+t.n[2];const d=B[idAt(X,Y,Z)];if(d&&d.solid)return;if(G.ents.some(e=>e.t==='fusora'&&Math.hypot(e.x-X-.5,e.z-Z-.5)<1.8))return;const e=spawn('fusora',X+.5,Y,Z+.5,{yaw:Math.round(G.p.yaw/(Math.PI/2))*Math.PI/2+Math.PI,keep:true});arruma(e);if(!G.creative)useOne();SND.land();puff(X+.5,Y+.1,Z+.5,16);swing();const p=G.p;if(Math.abs(p.x-e.x)<1.05&&Math.abs(p.z-e.z)<1.05)moveBox(p,-Math.sin(p.yaw)*.8,0,-Math.cos(p.yaw)*.8);}
function capsula(){const e=tEnt;if(!e||!e.m||e.dead){toast('Use em um bicho');return;}if(e.m.fx){toast('Criatura fundida não cabe na cápsula');return;}if(!ITEMS['egg_'+e.t]||!BI[e.t]||e.t==='vila'){toast('Esse não dá pra guardar');return;}if(e.m.hostile&&e.hp>e.maxhp*.5){toast('Está forte demais! Bata nele até a metade da vida.');SND.tone(200,140,.1,.15,'square',900);return;}
  if(G.p.ride===e)G.p.ride=null;const k='egg_'+e.t;e.rm=true;for(let i=0;i<24;i++)pt(e.x+R(-.5,.5),e.y+R(0,e.h),e.z+R(-.5,.5),[.4,1,.85],{vy:R(1,3)});SND.pop();SND.tone(300,1200,.25,.2);useOne();dropItem(k,1,e.x,e.y+.4,e.z);swing();toast(MOBS[e.t].n+' virou um ovo!');}
let RC=[],postos=[];const NOVOS=[['borboleta','#ff8a3a','#2a2028'],['boto','#f29cb0','#ffd0d8'],['vila','#c08660','#3f8a5a'],['peixeb','#3c78f0','#fcd030']];
function rec(out,n,pat,map){const q={out,n,pat,map,cat:'Ferramentas',cells:[],w:3,h:3,big:true},c={};pat.split('/').forEach((l,y)=>[...l].forEach((ch,x)=>{if(ch==='.')return;const v=map[ch];q.cells[x+y*3]=v;c[v]=(c[v]||0)+1;}));q.need=Object.entries(c);RECIPES.push(q);RC.push(q);}
function ligar(){const C={a:'16131c',s:'55647c',S:'8fa2bc',d:'3a4456',g:'5affc0',G:'b8ffe4',r:'ff7ad0',R:'ffc4ec',y:'ffe27a',w:'f4faff',c:'9adcf0',t:'c8f4ff'};const art=(k,L)=>{TEX.IT[k]=TEX.doTexto(L.map(r=>[...r].map(q=>C[q]||'......').join('')));delete iconCache[k];delete itemCache[k];};
  art('fusora',['......ayya......','.aaaa.assa.aaaa.','aSSSSaassaaSSSSa','addddaassaadddda','agGgga.ss.arRrra','agGgga.ss.arRrra','aggggaassaarrrra','aggggaSssSarrrra','agGggassssarRrra','aggggasaaaarrrra','aggggasaggarrrra','addddasaaaadddda','aSSSSassssaSSSSa','assssssssssssssa','addddddddddddddа'.replace('а','a'),'aaaaaaaaaaaaaaaa']);
  art('capsula',['................','.....aaaaaa.....','...aaccccccaa...','..acttccccccca..','..actcccccccca..','.actcccccccccca.','.accccccccccсca.'.replace('с','c'),'.aaaaaayyaaaaaa.','.aSSSSayyaSSSSa.','.aSwSSSaaSSSSsa.','.aSSSSSSSSSSSsa.','..aSSSSSSSSSsa..','..assSSSSSSssa..','...aassssssaa...','.....aaaaaa.....','................']);
  for(const [k,x,y] of NOVOS)if(!ITEMS['egg_'+k]){const id='egg_'+k,c=x.slice(1),d=y.slice(1),L=[];for(let j=0;j<16;j++){let q='';for(let i=0;i<16;i++){const u=(i-7.5)/4.6,v=(j-8.2)/5.6,z=u*u+v*v;q+=z>1.25?'......':z>.86?'16131c':((i*3+j*5)%11<2?d:c);}L.push(q);}TEX.IT[id]=TEX.doTexto(L);I_(id,'Ovo de '+MOBS[k].n,{egg:k});postos.push(id);}
  I_('fusora','Máquina de Fusão',{max:1,usar:colocar});I_('capsula','Cápsula de Bicho',{max:16,usar:capsula});
  rec('fusora',1,'gdg/crc/iii',{g:'glass',d:'diamond',c:'copper',r:'ruby',i:'iron'});rec('capsula',2,'.g./gcg/.i.',{g:'glass',c:'copper',i:'iron'});zera();}
function desligar(){for(const k of ['fusora','capsula',...postos]){delete ITEMS[k];delete iconCache[k];delete itemCache[k];}for(const r of RC){const i=RECIPES.indexOf(r);if(i>=0)RECIPES.splice(i,1);}RC=[];postos=[];for(const k in MOBS)if(k.startsWith(PRE)){delete MOBS[k];delete MODELS[k];if(modelCache[k]){freeMesh(modelCache[k]);delete modelCache[k];}}zera();}
function comeca(){for(const e of G.ents)if(e.t==='fusora')arruma(e);if(G.creative&&!G.stats.fus_deu){G.stats.fus_deu=1;const i=G.inv.findIndex(s=>!s);if(i>=0)G.inv[i]={k:'fusora',n:1};setTimeout(()=>{if(G&&mode==='play')toast('Você ganhou a Máquina de Fusão! Coloque no chão e toque nela.',5200);},MOD.ligado('luva')||MOD.ligado('bigorna')?13000:1200);}}

window.FUSAO={BI,SEG,chave,registrar,criatura,nome,secreta};
CAAPORA_MOD({id:'fusao',ligar,desligar,ganchos:{limpa:zera,bicho:registrar,mob,passo,desenho,comeca,mordeu,usou,tocou:e=>{if(e.t==='fusora'){abrir(e);return true;}},bateu:e=>{if(e.t==='fusora'&&!e.funde){e.rm=true;SND.mat('metal');if(!G.creative||!G.inv.some(s=>s&&s.k==='fusora'))dropItem('fusora',1,e.x,e.y+.5,e.z);return true;}}}});
})();
