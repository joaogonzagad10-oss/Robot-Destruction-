// Resource pack "Espaço" para o Caapora. Zonolox Studios.
(()=>{
const {R,px,gp,hex,pal,shade,nz,dots,cells,bricks,leaves,ore,sprite,clear}=TEX.T;const P={},W1=[255,255,255];
const cratera=(cx,cy,r,b)=>{for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,y);if(d>r+.7)continue;const X=(cx+x+16)&15,Y=(cy+y+16)&15;px(X,Y,shade(hex(b),d>r-.35?(x+y<0?.78:1.28):x+y<0?.72:.88));}};
const po=(...c)=>()=>{nz(pal(...c),.5,[4,8]);};
const lua=(a,b,c)=>()=>{nz(pal(a,b,c),.45,[4,8]);cratera(4,5,2.6,b);cratera(11,11,1.9,b);cratera(12,3,1.2,b);dots(5,pal('#ffffff'));};
const estrelado=(a,b,c,n=7)=>()=>{nz(pal(a,b,c),.6,[4,8]);for(let i=0;i<n;i++)px(R()*16|0,R()*16|0,hex(['#ffffff','#bfe4ff','#ffd9f4'][i%3]));};
const capa=(c,h0,f)=>{f();const H=[4,5,6,5,4,4,5,6,7,6,5,4,4,5,6,5];for(let x=0;x<16;x++){const h=h0+H[x]-4;for(let y=0;y<h;y++)px(x,y,shade(hex(c),y===0?1.12:y===h-1?.84:1+(R()-.5)*.07));px(x,h,shade(gp(x,h),.68));}};
// chapa de nave: painel com rebite e luzinha
const chapa=(c,l)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const a=x%8,b=y%8;let k=1+(R()-.5)*.04;if(a===0||b===0)k=.62;else if(a===1||b===1)k=1.16;else if(a===7||b===7)k=.86;px(x,y,shade(hex(c),k));}for(const [x,y] of [[2,2],[6,2],[10,2],[14,2],[2,10],[14,10],[6,14],[10,14]])px(x,y,shade(hex(c),.72));if(l){for(let i=0;i<3;i++){px(3+i,5,hex(l));px(11+i,13,hex(l));}px(3,5,W1);px(11,13,W1);}};
const tabua=(c,l)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const r=y>>2,b=y%4;let k=1+(R()-.5)*.05;if(b===0)k=1.18;else if(b===3)k=.66;if(x===[3,11,6,14][r])k*=.7;px(x,y,shade(hex(c),k));}for(let r=0;r<4;r++)px([5,13,8,1][r],r*4+1,hex(l));};
const tubo=(c,l)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){let k=[.62,.78,.92,1.06,1.18,1.24,1.18,1.08,1,.95,.9,.86,.8,.74,.66,.56][x];if(y%8===0)k*=.66;if(y%8===1)k*=1.12;px(x,y,shade(hex(c),k));}for(let y=0;y<16;y++)if(y%8>2&&y%8<7){px(8,y,hex(l));px(7,y,shade(hex(l),.7));px(9,y,shade(hex(l),.7));}};
const tuboT=(c,l)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));px(x,y,d>6.6?shade(hex(c),.7):d>4.6?shade(hex(c),1.12):d>3.6?shade(hex(c),.55):shade(hex(l),d>2?.75:1.1));}};
const cristal=(a,b,c)=>()=>{clear();const A=hex(a),B_=hex(b),C=hex(c),mx=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);const S=[];for(let i=0;i<11;i++)S.push([R()*16,R()*16,R()]);for(let y=0;y<16;y++)for(let x=0;x<16;x++){let m=99,m2=99,q=0;for(const s of S){let dx=Math.abs(x+.5-s[0]),dy=Math.abs(y+.5-s[1]);dx=Math.min(dx,16-dx);dy=Math.min(dy,16-dy);const d=dx+dy*.7;if(d<m){m2=m;m=d;q=s;}else if(d<m2)m2=d;}if(m2-m<.75){if(R()<.55)continue;px(x,y,shade(A,.62));continue;}const f=q[2];px(x,y,shade(f>.8?mx(B_,C,.55):f>.45?B_:mx(A,B_,.45),y+.5<q[1]?1.08:.9));}for(let i=0;i<3;i++)px(R()*16|0,R()*16|0,mx(C,W1,.6));};
const luz=(a,b)=>()=>{cells(7,hex(a),hex(b));dots(16,pal('#ffffff'));};
const TERRA=['#4a4664','#565272','#625e80'],PED=['#2c3050','#363b5e','#41476e'];
Object.assign(P,{
 dirt:po(...TERRA),grass_top:lua('#a8aec6','#b8bed4','#c8cee2'),grass_side(){capa('#b8bed4',4,po(...TERRA));},podzol_top:lua('#7a6a96','#8a7aa8','#9a8aba'),podzol_side(){capa('#8a7aa8',3,po(...TERRA));},mud:po('#38304e','#443a5c','#50466a'),clay:po('#8a96c0','#98a4cc','#a8b4d8'),
 stone:estrelado(...PED),granite:estrelado('#5c3a5e','#6c466e','#7e547e'),marble:chapa('#e4e8f4',0),slate:estrelado('#1a1c34','#222542','#2c3052',9),
 sand:lua('#d8c8ea','#e4d6f2','#f0e6fa'),redsand:lua('#d08a72','#dc9a80','#e8ac92'),gravel(){cells(18,hex('#9aa0bc'),hex('#4c4e6c'));},sandstone(){bricks(hex('#d2c2e6'),hex('#8a7aa8'),16,5,.05);},sandstone_top:chapa('#d2c2e6',0),cutsandstone:chapa('#d2c2e6','#ffb84c'),
 snow(){nz(pal('#eaf2ff','#f4f9ff','#ffffff'),.4,[2,4]);cratera(5,6,2.2,'#f0f5ff');cratera(12,12,1.5,'#f0f5ff');},snow_side(){capa('#f4f9ff',4,po(...TERRA));},packedice:chapa('#7ad8ff','#ffffff'),
 bedrock(){nz(pal('#0c0a18','#161228','#201a38'),.9,[4,8]);dots(6,pal('#ff4af0'));},obsidian:estrelado('#0e0a22','#181234','#241a4a',16),
 cobble(){cells(9,hex('#565c86'),hex('#23264a'));dots(4,pal('#ffffff'));},mosscobble(){cells(9,hex('#565c86'),hex('#23264a'));dots(26,pal('#3cffb0','#22c890'));},stonebrick:chapa('#6c7498','#4ce0ff'),mossbrick:chapa('#5a7a8a','#3cffb0'),goldbrick:chapa('#e0b040','#ffffff'),brick:chapa('#c8504c','#ffd02c'),icebrick:chapa('#a8e4ff','#ffffff'),
 coal_ore(){ore(estrelado(...PED),['#08060e','#16121e','#2a2438','#443c58']);},copper_ore(){ore(estrelado(...PED),['#c8601c','#ff8a2c','#ffb45c','#ffe0b0']);},iron_ore(){ore(estrelado(...PED),['#8aa0c0','#b8d0ec','#e0f0ff','#ffffff']);},gold_ore(){ore(estrelado(...PED),['#d89000','#ffc82c','#ffe87a','#ffffff']);},ruby_ore(){ore(estrelado(...PED),['#c0104c','#ff2c6c','#ff80a8','#ffe0ea']);},diamond_ore(){ore(estrelado(...PED),['#10a0d8','#2ce0ff','#a0f4ff','#ffffff']);},
 coal_block:chapa('#24222e','#ff4a3c'),copper_block:chapa('#e08a4c','#ffffff'),iron_block:chapa('#d4dcec','#3cb0ff'),gold_block:chapa('#ffc62c','#ffffff'),ruby_block:chapa('#f0305c','#ffffff'),diamond_block:chapa('#3cd8f4','#ffffff'),amethyst:cristalB,glowstone:luz('#fff6b0','#ffb02c'),moss:po('#1c8a78','#22a08a','#2ab89e'),
 lava(){nz(pal('#a0108c','#d01cb0','#ff3cd0','#ff9ae8'),.4,[2,4]);},water:po('#dcdcf0','#e8e8fa','#ffffff'),
 terra_o:chapa('#f08a3c',0),terra_r:chapa('#d04a4a',0),terra_y:chapa('#f0c03c',0),terra_w:chapa('#e4dcea',0),terra_b:chapa('#6a5478',0),
 oak_leaves:cristal('#1c9ac8','#3cc8f0','#a8f0ff'),mogno_leaves:cristal('#2a5ad8','#5088ff','#b8d0ff'),pequi_leaves:cristal('#1ca878','#3cdca0','#b0ffe0'),arau_leaves:cristal('#4a3cc8','#7a68f4','#cac0ff'),snow_leaves:cristal('#a8c8e8','#d4e8ff','#ffffff'),palm_leaves:cristal('#6ac82c','#a0f04c','#e0ffb0'),ipe_y:cristal('#e89a10','#ffc83c','#fff0b0'),ipe_p:cristal('#d82c90','#ff60b8','#ffc8e8'),ipe_v:cristal('#8a2cd8','#b45cff','#e4c4ff'),
 tallgrass(){sprite(T=>{for(const [x,h,c] of [[3,7,'#3cc8f0'],[6,11,'#8a7aff'],[9,9,'#3cffb0'],[12,12,'#5088ff']]){T.l(8+(x-8)*.8,15,x,15-h,c);T.r(x-.5,14-h,2,2,'#e8fbff');}});},fern(){sprite(T=>{T.l(8,15,8,5,'#8a90a8');T.l(4,8,12,8,'#8a90a8');T.l(5,5,11,11,'#8a90a8');T.r(7,2,2,3,'#ff4a3c');T.e(8,8,1.6,1.6,'#e8fbff');});},
 mush_r(){sprite(T=>{T.r(7,9,2,6,'#c4cce0');T.e(8,7,6,2.6,'#8a96b8');T.e(8,5,3,2.8,'#7af0ff');T.r(3,7,2,1,'#ffd02c');T.r(7,8,2,1,'#ffd02c');T.r(11,7,2,1,'#ffd02c');});}});
function cristalB(){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const u=(x+(y>>2)*3)%8,v=y%8;px(x,y,shade(hex('#a860ff'),u<4?(v<4?1.35:1.05):(v<4?.95:.7)));}dots(6,pal('#ffffff'));}
for(const [k,c,l,t] of [['oak','#8a96b0','#3cc8f0','#aab4cc'],['ipe','#a08ab0','#ff60b8','#bca8cc'],['mogno','#5c6488','#5088ff','#747ca2'],['arau','#6c8a9c','#3cffb0','#88a6b8'],['pequi','#a8a090','#ffb02c','#c4bcac'],['palm','#b8c0a0','#a0f04c','#d0d8ba']]){P[k+'_log']=tubo(c,l);P[k+'_top']=tuboT(c,l);P[k+'_planks']=tabua(t,l);}
// ---------- bichos astronautas ----------
const NAO=new Set(['boi','borboleta','peixe','peixeb','boto','aranha']);
function astro(k,md){if(NAO.has(k))return md;const ps=md.parts,by=n=>ps.find(p=>p.n===n),he=by('head'),bo=by('body');const br='#eef2fa',ci='#8a96b8',la='#ff8a2c';
 if(he&&he.b.length){const q=he.b,l=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(const b of [q[0],...q.slice(1,3)])for(let i=0;i<3;i++){l[i]=Math.min(l[i],b[i]);h[i]=Math.max(h[i],b[i]+b[i+3]);}const g=.9;for(let i=0;i<3;i++){l[i]-=g;h[i]+=g;}const s=h.map((v,i)=>v-l[i]),e=Math.max(.45,Math.min(...s)*.07);
  // aro de vidro: 12 arestas, pra ver o rosto por dentro
  for(const y of [l[1],h[1]-e])for(const [x,z,w,d] of [[l[0],l[2],s[0],e],[l[0],h[2]-e,s[0],e],[l[0],l[2],e,s[2]],[h[0]-e,l[2],e,s[2]]])he.b.push([x,y,z,w,y===l[1]?e*1.8:e,d,y===l[1]?br:'#bfe8ff','white',y===l[1]?0:.35]);for(const x of [l[0],h[0]-e])for(const z of [l[2],h[2]-e])he.b.push([x,l[1],z,e,s[1],e,'#bfe8ff','white',.35]);
  he.b.push([l[0]+e*1.5,h[1]-e*3,h[2]-e*.5,s[0]*.28,e*.9,e*.6,'#ffffff','white',.8]);he.b.push([h[0]-e*1.6,h[1],(l[2]+h[2])/2,e*.7,s[1]*.34,e*.7,ci,'white'],[h[0]-e*1.9,h[1]+s[1]*.34,(l[2]+h[2])/2-e*.3,e*1.3,e*1.3,e*1.3,'#ff3a2c','white',1]);}
 if(bo&&bo.b.length){const b=bo.b[0],hu=md.kind==='human';if(hu){bo.b.push([b[0]+b[3]*.16,b[1]+b[4]*.25,b[2]-2.6,b[3]*.68,b[4]*.62,2.6,br,'white'],[b[0]+b[3]*.24,b[1]+b[4]*.2,b[2]-2.9,b[3]*.2,b[4]*.7,1.4,ci,'white'],[b[0]+b[3]*.56,b[1]+b[4]*.2,b[2]-2.9,b[3]*.2,b[4]*.7,1.4,ci,'white'],[b[0]+b[3]*.2,b[1]+b[4]*.55,b[2]+b[5]+.05,b[3]*.6,b[4]*.18,.3,la,'white',.3]);}
  else{const y=b[1]+b[4],w=b[3]*.52,x=b[0]+b[3]*.24,z=b[2]+b[5]*.28,t=Math.max(1.2,b[4]*.24);bo.b.push([x,y,z,w,t,b[5]*.42,br,'white'],[x+w*.1,y+t*.3,z-b[5]*.04,w*.3,t*1.1,b[5]*.5,ci,'white'],[x+w*.6,y+t*.3,z-b[5]*.04,w*.3,t*1.1,b[5]*.5,ci,'white'],[b[0]-.25,b[1]+b[4]*.12,b[2]+b[5]*.56,b[3]+.5,b[4]*.92,b[5]*.08,la,'white',.2]);}}
 // os humanos usam roupa branca
 if(/^(eu|vila)/.test(k))for(const p of ps)for(const b of p.b)if(b[7]==='cloth')b[6]=p.n==='body'?'#f2f5fc':'#dfe6f4';return md;}
CAAPORA_MOD({id:'espaco',ligar(){trocaTexturas({P,cor:[255,255,255,255,255,255,130,110,255],tint:{1:W1,2:W1,3:[130,110,255],4:W1},modelo:astro,
 // céu preto de estrelas até de dia
 ceu(E,{day,r}){const m=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),k=1-r*.4;E.zen=m(E.zen,[.018,.016,.062],.95*k);E.hor=m(E.hor,m([.05,.04,.14],[.21,.16,.42],day),.92*k);E.glow=m(E.glow,[.20,.10,.32],.8);E.cl=m(E.cl,m([.12,.09,.24],[.52,.40,.80],day),.85);E.star=Math.max(E.star,.86*(1-r));E.amb=m(E.amb,[.60,.60,.80],.55*day);E.sun=E.sun.map((v,i)=>v*(day>.4?[1.05,1.02,1.08][i]:1));}});},
 desligar(){trocaTexturas(null);},ganchos:{}});
})();
