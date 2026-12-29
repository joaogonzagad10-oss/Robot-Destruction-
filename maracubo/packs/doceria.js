// Resource pack "Doceria" para o Caapora. Zonolox Studios.
(()=>{
const {R,px,gp,hex,pal,shade,nz,dots,cells,bricks,ring,leaves,ore,sprite,noise,clear}=TEX.T;
const P={};
const CONF=['#ff4f7d','#ffd23c','#4cc9ff','#7de05a','#ffffff','#b06cff'];
const granulado=(n,y0=0,y1=16)=>{for(let i=0;i<n;i++){const x=R()*16|0,y=y0+(R()*(y1-y0)|0),c=hex(CONF[R()*CONF.length|0]);px(x,y,c);R()<.5?px(x+1,y,shade(c,.86)):px(x,Math.min(y1-1,y+1),shade(c,.86));}};
const bolo=()=>{nz(pal('#5a2f1c','#693822','#78432a','#885035'),.7,[4,8]);dots(8,pal('#43200f','#a06a48'));};
const biscoito=()=>{nz(pal('#d29a58','#dba766','#e4b475','#ecc186'),.5,[4,8]);dots(6,pal('#b87e40'));dots(5,pal('#f6d7a4'));};
const amargo=()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const a=x%8,b=y%8;let k=1+(R()-.5)*.05;if(a===0||b===0)k=1.35;else if(a===7||b===7)k=.6;else if(a===1||b===1)k=1.15;px(x,y,shade(hex('#4a2618'),k));}};
const cobertura=(cs,h0)=>{const H=[5,7,8,6,4,4,6,9,10,7,5,4,5,8,7,5];for(let x=0;x<16;x++){const h=h0+H[x]-4;for(let y=0;y<h;y++)px(x,y,shade(hex(cs),y===0?1.12:y===h-1?.84:1+(R()-.5)*.05));if(H[x]>6)px(x,h-2,shade(hex(cs),1.2));px(x,h,shade(gp(x,h),.66));}};
const waffle=c=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const a=x%4,b=y%4;let k=1+(R()-.5)*.05;if(a===0||b===0)k=1.16;else if(a===1||b===1)k=.7;else k=.86;px(x,y,shade(hex(c),k));}};
const bengala=(a,b)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const s=((x+y)%8)<4;let k=[.8,.94,1.06,1.16,1.1,1.02,.96,.86][x>>1];px(x,y,shade(hex(s?a:b),k));}};
const pirulito=(a,b)=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const u=x-7.5,v=y-7.5,d=Math.hypot(u,v),t=Math.atan2(v,u);const s=Math.sin(t*2+d*1.05)>0;px(x,y,shade(hex(s?a:b),d>8.5?.82:1.04));}};
const bala=c=>()=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=Math.min(x,y,15-x,15-y);let k=e===0?.72:e===1?.9:1;const u=(x+y)/30;k*=1.16-u*.34;px(x,y,shade(hex(c),k));}for(let i=0;i<6;i++){px(3+i,3,[255,255,255]);if(i<4)px(3,3+i,[255,255,255]);}px(12,12,shade(hex(c),1.5));px(11,12,shade(hex(c),1.4));};
const algodao=(a,b,c)=>()=>leaves([a,b,c,'#fff6fb'],{n:46});
const liso=(...c)=>()=>nz(pal(...c),.4,[2,4]);
Object.assign(P,{
 dirt:bolo,grass_top(){nz(pal('#ff9ac6','#ffa8cf','#ffb6d8','#ffc6e2'),.45,[2,4]);granulado(9);},grass_side(){bolo();cobertura('#ffa8cf',3);granulado(4,0,3);},
 podzol_top(){nz(pal('#5a2f1c','#6b3a24','#7a462c'),.6,[4,8]);granulado(13);},podzol_side(){bolo();cobertura('#3c1c10',2);},mud(){nz(pal('#3a1c10','#472415','#55301d'),.35,[2,4]);},clay:liso('#c9b4f0','#d5c2f6','#e0d0fa'),
 stone:biscoito,granite(){biscoito();for(const [x,y] of [[3,3],[10,2],[7,7],[13,9],[3,11],[9,13]]){for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])px(x+a,y+b,hex('#4a2618'));px(x,y,hex('#7a4630'));}},marble:liso('#f3e6cf','#f9efdd','#fdf6e9'),slate:amargo,
 sand(){nz(pal('#fbeedd','#fdf4e8','#ffffff'),.7,[4,8]);dots(8,pal('#ecd6bd'));},redsand(){nz(pal('#c98a4c','#d59a5c','#e0aa6e'),.7,[4,8]);},gravel(){cells(20,hex('#fff0f6'),hex('#d98ab0'));granulado(16);},
 sandstone(){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const f=y%4;px(x,y,shade(hex(f===3?'#ff9ac6':'#e8bd7c'),f===0?1.1:f===2?.88:1+(R()-.5)*.06));}},sandstone_top:waffle('#e8bd7c'),cutsandstone:waffle('#f0c98c'),
 snow(){nz(pal('#fff4f8','#fffafc','#ffffff'),.4,[2,4]);for(let x=0;x<16;x++)px(x,((Math.sin(x*.8)*2+5)|0),hex('#f0e2ea'));},snow_side(){bolo();cobertura('#fffafc',3);},ice:()=>{nz(pal('#6fd0ff','#86dbff','#9fe5ff'),.3,[2,4]);for(let y=0;y<16;y++)for(let x=0;x<16;x++)px(x,y,gp(x,y),195);for(let i=0;i<4;i++)px(3+i,4-i,[255,255,255],235);},packedice:bala('#6fc8ff'),
 bedrock(){nz(pal('#1c0c08','#2c140c','#3a1c12'),.9,[4,8]);},obsidian:bala('#5a2a78'),
 cobble(){cells(9,hex('#dba766'),hex('#7a4a28'));dots(8,pal('#4a2618'));},mosscobble(){cells(9,hex('#dba766'),hex('#7a4a28'));dots(34,pal('#ffa8cf','#ffc6e2'));},stonebrick(){bricks(hex('#e0ae6c'),hex('#fff4e6'),8,8,.06);},mossbrick(){bricks(hex('#e0ae6c'),hex('#fff4e6'),8,8,.06);granulado(16);},goldbrick(){bricks(hex('#f7b733'),hex('#fff4e6'),16,8,.05);},brick(){bricks(hex('#ff7fa8'),hex('#fff4e6'),8,4,.12);},icebrick(){bricks(hex('#8adcff'),hex('#ffffff'),8,8,.05);},
 coal_ore(){ore(biscoito,['#24100a','#3a1c12','#57301f','#7a4a34']);},copper_ore(){ore(biscoito,['#b85c10','#e88420','#ffa63c','#ffd08a']);},iron_ore(){ore(biscoito,['#8ad8c0','#b8f0dc','#dcfff2','#ffffff']);},gold_ore(){ore(biscoito,['#d89000','#ffc21c','#ffe062','#fff6c0']);},ruby_ore(){ore(amargo,['#b0103c','#f02c5c','#ff6a90','#ffd0dc']);},diamond_ore(){ore(amargo,['#1888d8','#3cbcff','#8ce0ff','#ffffff']);},
 coal_block:bala('#3a1c12'),copper_block:bala('#f09030'),iron_block:bala('#c8f4e4'),gold_block:bala('#ffc62c'),ruby_block:bala('#f0305c'),diamond_block:bala('#48c4ff'),amethyst:bala('#a868f0'),glowstone(){cells(8,hex('#fff27a'),hex('#ffb43c'));dots(14,pal('#ffffff','#fff9c0'));},moss:liso('#64a834','#70b53e','#7cc24a'),
 water:liso('#e4e4e4','#ececec','#f6f6f6'),lava(){nz(pal('#a04808','#d07010','#f09820','#ffc04c'),.35,[2,4]);},
 terra_o:bala('#ff9a4c'),terra_r:bala('#ff5c74'),terra_y:bala('#ffd84c'),terra_w:liso('#fff0dc','#fff6e8','#fffaf2'),terra_b:amargo,
 tallgrass(){sprite(T=>{for(const [x,h,b] of [[2,8,-1],[4,12,1],[6,10,-1],[8,13,0],[10,9,1],[12,12,-1],[14,8,1]])T.l(8+(x-8)*.8,15,x+b,15-h,CONF[x%3===0?0:x%3===1?3:2]);});},
 fern(){sprite(T=>{T.r(7,8,2,8,'#ffffff');T.e(8,6,5,5,'#ff5c8c');T.e(8,6,3.2,3.2,'#ffffff');T.e(8,6,1.8,1.8,'#ff5c8c');});},
 oak_leaves:algodao('#ff8fc4','#ffa8d2','#ffc2e0'),mogno_leaves:algodao('#7ad8c4','#94e6d4','#b4f2e4'),pequi_leaves:algodao('#b08cf4','#c4a6fa','#d8c2ff'),arau_leaves:algodao('#6cc0ff','#8cd0ff','#aee0ff'),palm_leaves:algodao('#8ce05c','#a6ec78','#c2f69a'),ipe_y:algodao('#ffc42c','#ffd452','#ffe482'),ipe_p:algodao('#ff6cb0','#ff8cc4','#ffaed8'),ipe_v:algodao('#9a5cf0','#b07cf6','#c8a0fc')});
for(const [k,a,b,w] of [['oak','#f0344c','#ffffff','#e6b06a'],['ipe','#ff7ab4','#ffffff','#f4a8c0'],['mogno','#4a2618','#8a5034','#8a5034'],['arau','#2cb88c','#ffffff','#a8dcc4'],['pequi','#ff8a2c','#ffffff','#f0a050'],['palm','#ffc81c','#ffffff','#f6d67c']]){P[k+'_log']=bengala(a,b);P[k+'_top']=pirulito(a,b);P[k+'_planks']=waffle(w);}
const B1=[255,255,255];
CAAPORA_MOD({id:'doceria',ligar(){trocaTexturas({P,cor:[255,255,255,255,255,255,255,132,186],tint:{1:B1,2:B1,3:[255,132,186],4:B1}});},desligar(){trocaTexturas(null);},ganchos:{}});
})();
