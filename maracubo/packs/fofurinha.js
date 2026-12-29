// Resource pack "Fofurinha" para o Caapora. Zonolox Studios.
(()=>{
const {R,px,gp,hex,shade,sprite}=TEX.T,dados=TEX.T.D;
const LIM=(v,a,b)=>Math.max(a,Math.min(b,v)),cl=v=>LIM(v,0,255);
// deixa uma cor suave: mais clara, sem ficar cinza
const suave=(c,f=1)=>{const m=(c[0]+c[1]+c[2])/3,mx=Math.max(...c),mn=Math.min(...c),s=mx?(mx-mn)/mx:0;const L=m/255,L2=.50+.47*L,k=.98+s*.30;return c.map(v=>{const d=(v-m)*k*.86;return cl(lerp(v,L2*255+d,f));});};
const txt=c=>'#'+c.map(v=>Math.round(cl(v)).toString(16).padStart(2,'0')).join('');
// ---------- texturas: passa um "amaciante" em tudo ----------
const MACIA=/^(stone|granite|marble|slate|dirt|mud|clay|sand|redsand|gravel|podzol|snow|ice|packedice|obsidian|terra_|moss|wool|coralrock|hay|farmland|bedrock|fur|feather|scales|leather|skin|cloth|bone|shell|cowspots|jaguar)/;
function amacia(k){const D=dados();let op=true;for(let i=3;i<1024;i+=4)if(D[i]<250){op=false;break;}const mc=MACIA.test(k);
  if(op){const o=D.slice(),mix=mc?.8:.22,t=i=>(i+16)%16;let M=[0,0,0];for(let i=0;i<1024;i+=4)for(let j=0;j<3;j++)M[j]+=o[i+j]/256;const ct=mc?.62:.88;
    for(let y=0;y<16;y++)for(let x=0;x<16;x++)for(let j=0;j<3;j++){let s=0,w=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const q=(2-Math.abs(a))*(2-Math.abs(b));s+=o[(t(x+a)+t(y+b)*16)*4+j]*q;w+=q;}const v=lerp(o[(x+y*16)*4+j],s/w,mix);D[(x+y*16)*4+j]=M[j]+(v-M[j])*ct;}}
  for(let i=0;i<1024;i+=4){if(!D[i+3])continue;const c=suave([D[i],D[i+1],D[i+2]]);D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2];}
  if(op&&/^(fur|feather|scales|leather|skin|cloth|bone|wool)$/.test(k)){let mx=0;for(let i=0;i<1024;i+=4)mx+=(D[i]+D[i+1]+D[i+2])/3;const f=246/(mx/256);for(let i=0;i<1024;i+=4)for(let j=0;j<3;j++)D[i+j]=cl(D[i+j]*f);}
  if(op&&mc&&!/^(fur|feather|scales|leather|skin|cloth|bone|shell|cowspots|jaguar)/.test(k))fofo();}
// almofadinha: beirada um pouco mais escura e luz em cima
const fofo=()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=Math.min(x,15-x,y,15-y),c=Math.min(x,15-x)+Math.min(y,15-y);let k=c<2?.86:e===0?.92:e===1?.97:1;if(y===2&&x>2&&x<13)k=1.05;if(k!==1)px(x,y,shade(gp(x,y),k));}};
const base=(c,v=.05)=>{const a=hex(c),n=TEX.T.noise(4);for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,shade(a,1+(n(x,y)-.5)*v*2));};
const florz=(x,y,c)=>{const p=hex(c);for(const [a,b] of [[0,-1],[1,0],[0,1],[-1,0]])px(x+a,y+b,p);px(x,y,hex('#ffe08a'));};
const pompom=(a,b,c)=>()=>{const A=hex(a),Bq=hex(b),C=hex(c);for(let i=0;i<256;i++)px(i&15,i>>4,shade(A,.9));for(const [cx,cy,r] of [[3,3,4.6],[11,2,4.4],[7,8,5],[14,10,4.4],[2,12,4.6],[9,14,4.4]])for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const d=Math.hypot(x,y);if(d>r)continue;const l=(-x*.5-y)/r;px(cx+x,cy+y,l>.55?C:l>-.15?Bq:d>r-1.1?shade(A,.95):A);}};
const gomas=(bs,cs)=>()=>{base(bs,.04);fofo();const a=hex(cs[0]),b=hex(cs[1]);for(const [cx,cy,r] of [[4,4,2.3],[11.5,5,2],[7,11,2.4],[13,12,1.7]])for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const d=Math.hypot(x,y);if(d>r+.2)continue;px(Math.round(cx+x),Math.round(cy+y),d>r-.7?shade(a,.88):x+y<-1?b:a);}};
const tronco=c=>()=>{const a=hex(c);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const q=[.9,1.02,1.05,1,.95,1.03,1.06,.99,.94,1.02,1.05,1,.95,1.03,1.02,.9][x];px(x,y,shade(a,q));}for(const [x,y] of [[3,4],[11,9],[6,13]]){px(x,y,shade(a,.86));px(x+1,y,shade(a,.86));}};
const topo=(c,b)=>()=>{const a=hex(c),e=hex(b);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5))*.45+Math.hypot(x-7.5,y-7.5)*.55;px(x,y,d>7?e:shade(a,Math.floor(d/2)%2?1.05:.95));}};
const tabua=c=>()=>{const a=hex(c);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const r=y>>2,q=y%4;let k=q===0?1.06:q===3?.88:1;if(x===[11,4,13,6][r])k*=.9;px(x,y,shade(a,k));}};
const cobre=(c,h0)=>{const H=[3,4,5,5,4,3,3,4,5,6,5,4,3,3,4,4];for(let x=0;x<16;x++){const h=h0+H[x]-3;for(let y=0;y<h;y++)px(x,y,shade(hex(c),y===0?1.06:y===h-1?.93:1));}};
const terra=()=>{base('#e3bfa6',.06);for(const [x,y] of [[4,9],[11,6],[8,13],[13,12]]){px(x,y,hex('#f1d6c2'));px(x+1,y,hex('#f1d6c2'));}fofo();};
const P2={dirt:terra,grass_top(){base('#a6e69c',.05);for(const [x,y] of [[3,4],[4,3],[11,7],[12,6],[6,12],[7,11],[13,13]])px(x,y,hex('#bdf0b2'));for(const [x,y] of [[8,3],[2,9],[14,2]])px(x,y,hex('#94d98c'));},grass_side(){terra();cobre('#a6e69c',4);},
 snow(){base('#ffffff',.02);for(const [x,y] of [[4,5],[11,10]])px(x,y,hex('#e6f0ff'));},snow_side(){terra();cobre('#ffffff',4);},podzol_top(){base('#e8c49a',.05);florz(5,5,'#ffd2b0');},podzol_side(){terra();cobre('#e8c49a',3);},
 stone(){base('#d9d4ea',.05);for(const [x,y,l] of [[3,5,3],[10,9,3],[5,12,2]])for(let i=0;i<l;i++)px(x+i,y,hex('#c8c2de'));fofo();},slate(){base('#b3aed8',.05);fofo();},granite(){base('#f0c8c0',.05);fofo();},marble(){base('#fbf6f2',.03);fofo();},
 sand(){base('#fff1d2',.03);for(const [x,y] of [[4,4],[11,7],[7,12]])px(x,y,hex('#ffe2b4'));},redsand(){base('#ffd0b0',.03);},sandstone(){base('#ffeccb',.03);for(let x=0;x<16;x++)for(const y of [5,10])px(x,y,hex('#fbdcae'));},
 coal_ore:gomas('#d9d4ea',['#7c7694','#b4aece']),copper_ore:gomas('#d9d4ea',['#ffb488','#ffe0c8']),iron_ore:gomas('#d9d4ea',['#ffe6d2','#ffffff']),gold_ore:gomas('#d9d4ea',['#ffd86a','#fff4c4']),ruby_ore:gomas('#b3aed8',['#ff8aa8','#ffd2de']),diamond_ore:gomas('#b3aed8',['#86dcff','#e0f8ff']),
 oak_leaves:pompom('#a6e0a8','#bdeebb','#dcfad6'),mogno_leaves:pompom('#98dccc','#b2ecde','#d6faf0'),pequi_leaves:pompom('#c9e29a','#daf0b2','#f0fbd6'),arau_leaves:pompom('#a4cff0','#bde0fa','#def2ff'),snow_leaves:pompom('#e4ecf8','#f4f8ff','#ffffff'),palm_leaves:pompom('#b2e49a','#caf2b4','#e4fcd4'),ipe_y:pompom('#ffdc7c','#ffe99e','#fff6cc'),ipe_p:pompom('#ffb0cf','#ffc8de','#ffe4ef'),ipe_v:pompom('#cdb4f4','#deccfb','#f0e6ff'),
 water(){base('#ffffff',.03);for(const [x,y] of [[3,4],[4,4],[11,9],[12,9],[7,13]])px(x,y,[255,255,255]);for(const [x,y] of [[8,2],[2,10],[14,14]])px(x,y,hex('#e2e6ee'));},
 lava(){base('#ffb978',.05);for(const [cx,cy,r] of [[4,5,2.6],[11,10,3],[12,2,1.7]])for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)if(Math.hypot(x,y)<r)px(cx+x,cy+y,hex('#ffd6a0'));},glowstone(){base('#fff2b8',.04);for(const [x,y] of [[4,4],[5,4],[4,5],[10,10],[11,10],[10,11]])px(x,y,[255,255,255]);fofo();},
 tallgrass(){sprite(T=>{for(const [x,h,b] of [[3,6,-1],[6,9,-1],[8,11,0],[10,8,1],[13,6,1]])T.l(8+(x-8)*.7,15,x+b*.4,15-h,'#8fd98a',2);},{flat:1});}};
for(const [k,c,t] of [['oak','#e8cdb0','#f6e4cc'],['ipe','#e6d2dc','#f8e8f0'],['mogno','#deb6a6','#f2d4c6'],['arau','#d8c4b4','#ecdccc'],['pequi','#f2c8a4','#fce0c4'],['palm','#f2dcb4','#fcefd2']]){P2[k+'_log']=tronco(c);P2[k+'_top']=topo(t,c);P2[k+'_planks']=tabua(t);}

// ---------- bichos: cabeção, corpinho, olhão e bochecha ----------
const caixa=bs=>{const l=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(const q of bs)for(let i=0;i<3;i++){l[i]=Math.min(l[i],q[i]);h[i]=Math.max(h[i],q[i]+q[i+3]);}return {l,h};};
const CAB={human:1.5,quad:1.38,bird:1.5,fly:1.38,spider:1.3,crawl:1.12,swim:1.12},CABK={cavalo:1.2,mula:1,tartaruga:1.6,ovelha:1.42,capivara:1.32,onca:1.45,lobo:1.45,pinguim:1.25};
const PERNA={cavalo:1,mula:1};
function fofura(k,md){const ps=md.parts,by=n=>ps.find(p=>p.n===n),body=by('body'),head=by('head');
  for(const p of ps)for(const q of p.b)if(!q[8]||k==='caveira'||k==='aranha'){q[6]=txt(suave(hex(q[6])));}
  if(!body)return md;const ehPerna=p=>/^(leg[lr]2?|[fb][lr][ul])$/.test(p.n),filhos=new Set(['head']);for(const p of ps)if(filhos.has(p.p))filhos.add(p.n);
  // perninhas
  const kp=PERNA[k]||(['quad','human'].includes(md.kind)?.7:md.kind==='bird'?.8:1);if(kp<1){const cima=ps.find(p=>ehPerna(p)&&p.p==='body');if(cima){const quadril=body.at[1]+cima.at[1];for(const p of ps)if(ehPerna(p)){for(const q of p.b){q[1]*=kp;q[4]*=kp;const g=1.12;q[0]=q[0]*g;q[3]*=g;}if(p.p!=='body')p.at[1]*=kp;}body.at[1]-=quadril*(1-kp);}}
  // corpinho
  if(md.kind==='quad'&&k!=='cavalo'&&k!=='mula'){const f=.84;for(const p of ps){if(p.n==='body'||p.n==='wool'||p.n==='saddle')for(const q of p.b){q[2]*=f;q[5]*=f;q[0]*=1.05;q[3]*=1.05;}if(p.p==='body')p.at[2]*=f;}}
  if(md.kind==='human'){const f=.8;for(const q of body.b){q[1]*=f;q[4]*=f;}for(const p of ps){if(p.p==='body'&&!ehPerna(p))p.at[1]*=f;if(/^arm/.test(p.n)){for(const q of p.b){q[1]*=f;q[4]*=f;}if(p.p!=='body')p.at[1]*=f;}}}
  if(head){const hs=CABK[k]||CAB[md.kind]||1;for(const p of ps)if(filhos.has(p.n)){for(const q of p.b)for(let i=0;i<6;i++)q[i]*=hs;if(p!==head)p.at=p.at.map(v=>v*hs);}if(md.kind==='quad'||md.kind==='spider')head.at[1]+=(hs-1)*3;
    const ey=by('eyes');if(ey&&ey.b.length){const cb=caixa(head.b.slice(0,1)),novo=[],mau=k==='aranha'||k==='caveira'||k==='seco'||k==='onca'||k==='jacare';
      for(const s of [-1,1]){const L=ey.b.filter(q=>(q[0]+q[3]/2)*s>0).sort((a,b)=>b[4]*b[5]*b[3]-a[4]*a[5]*a[3]);if(!L.length)continue;const c=caixa([L[0]]),lado=(c.h[0]-c.l[0])<(c.h[2]-c.l[2])*.7;let S=(c.h[1]-c.l[1])*(md.kind==='human'?(k==='seco'?1.5:1.9):k==='aranha'?1.9:1.5);S=LIM(S,1.8*hs,(cb.h[1]-cb.l[1])*.5);const cy=(c.h[1]+c.l[1])/2-(md.kind==='human'?S*.12:0),es=mau?'#5c2440':'#3c2c4c';
        if(lado){const x=s>0?c.h[0]-.1:c.l[0]-.25,z=(c.h[2]+c.l[2])/2;novo.push([x,cy-S*.5,z-S*.44,.35,S,S*.88,es,'white'],[x+s*.12,cy+S*.02,z-S*.02,.35,S*.36,S*.36,'#ffffff','white',.4],[x+s*.12,cy-S*.36,z-S*.3,.35,S*.18,S*.18,'#ffffff','white',.4]);head.b.push([ey.at[0]+x-s*.15,ey.at[1]+cy-S*.95,ey.at[2]+z-S*.5,.35,S*.36,S*.75,'#ffa6bc','white',.15]);}
        else{let cx=(c.h[0]+c.l[0])/2;const z=c.h[2]-.1,mx=Math.max(Math.abs(cb.l[0]),cb.h[0])-S*.42;cx=s*LIM(Math.abs(cx),S*.5,Math.max(S*.5,mx));novo.push([cx-S*.42,cy-S*.5,z,S*.84,S,.35,es,'white'],[cx-S*.26,cy+S*.04,z+.12,S*.34,S*.36,.35,'#ffffff','white',.4],[cx+S*.08,cy-S*.36,z+.12,S*.18,S*.18,.35,'#ffffff','white',.4]);
          const bx=s*LIM(Math.abs(cx)+S*.34,0,Math.max(S*.4,Math.max(Math.abs(cb.l[0]),cb.h[0])-S*.32));head.b.push([ey.at[0]+bx-S*.3,ey.at[1]+cy-S*.9,ey.at[2]+z-.3,S*.6,S*.32,.35,'#ffa6bc','white',.15]);}}
      ey.b=novo;}
    const t=caixa(head.b).h[1];
    if(k==='capivara'){const y=caixa(head.b.slice(0,1)).h[1];head.b.push([-1.9,y,-.6,3.8,3.2,3.8,'#ffb45c','white'],[-1.4,y+3.2,-.1,2.8,.4,2.8,'#ffc67c','white'],[-.3,y+3.4,1,.6,1,.6,'#8a6a4a','white'],[.2,y+3.7,1.1,1.8,.4,1,'#8ed88a','white']);}
    if(k==='caveira'){const y=caixa(head.b.slice(0,1)).h[1]-.4;for(const s of [-1,1])head.b.push([3+(s>0?.8:-3.2),y,1,2.4,2.4,1.2,'#ff9cc0','white']);head.b.push([3-.8,y+.4,.8,1.8,1.6,1.6,'#ff7eae','white']);}
    if(k==='seco'){head.b.push([-.3,t-.2,0,.7,2.4,.7,'#8ed08a','white'],[.3,t+1.6,-.3,2.4,.6,1.3,'#a6e49c','white'],[-2.4,t+1.2,-.3,2.2,.6,1.3,'#a6e49c','white']);}}
  return md;}
const B1=[255,255,255];
CAAPORA_MOD({id:'fofura',ligar(){let fundo=0;const P={},IT={};const NAO=/^(white|crack|noise|air)/;for(const k in TEX.P){if(NAO.test(k))continue;const o=TEX.P[k];P[k]=P2[k]?P2[k]:function(...a){fundo++;try{o.apply(this,a);}finally{fundo--;}if(!fundo)amacia(k);};}
  for(const k in TEX.IT){const o=TEX.IT[k];IT[k]=function(...a){fundo++;try{o.apply(this,a);}finally{fundo--;}if(!fundo)amacia('item');};}
  trocaTexturas({P,IT,cor:[255,255,255,255,255,255,166,220,250],tint:{1:B1,2:B1,3:[166,220,250],4:B1},modelo:fofura,
   ceu(E,{day}){const m=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);E.zen=m(E.zen,[.52,.74,1],.5*day);E.hor=m(E.hor,[1,.90,.95],.45*day);E.amb=m(E.amb,[.97,.91,.97],.85*day);E.sun=E.sun.map((v,i)=>v*(1-day*[.52,.56,.50][i]));E.amb=E.amb.map((v,i)=>v+(1-day)*[.07,.05,.10][i]);E.cl=m(E.cl,[1,.93,.97],.6*day);}});},
 desligar(){trocaTexturas(null);},ganchos:{}});
})();
