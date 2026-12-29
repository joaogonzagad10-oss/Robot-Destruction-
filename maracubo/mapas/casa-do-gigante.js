// Mapa "Casa do Gigante" para o Caapora. Zonolox Studios.
(()=>{
const F0=50,Y=51; // chão e altura dos pés
let base=null;
function gerar(){
 const E=new Map(),S=(x,y,z,k,m=0)=>{x=Math.round(x);y=Math.round(y);z=Math.round(z);if(y<1||y>=H)return;const c=ck(x>>4,z>>4);let e=E.get(c);if(!e)E.set(c,e=new Map());e.set((x&15)|(z&15)<<4|y<<8,k?ID[k]|m<<8:0);};
 const box=(x0,y0,z0,x1,y1,z1,k)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)S(x,y,z,typeof k==='function'?k(x,y,z):k);};
 const cil=(cx,cz,r,y0,y1,k,oco)=>{for(let x=-Math.ceil(r);x<=r;x++)for(let z=-Math.ceil(r);z<=r;z++){const d=Math.hypot(x,z);if(d>r+.2||(oco&&d<r-.95))continue;for(let y=y0;y<=y1;y++)S(cx+x,y,cz+z,k);}};
 const bola=(cx,cy,cz,a,b,c,k)=>{for(let x=-Math.ceil(a);x<=a;x++)for(let y=-Math.ceil(b);y<=b;y++)for(let z=-Math.ceil(c);z<=c;z++)if((x/a)**2+(y/b)**2+(z/c)**2<=1.05)S(cx+x,cy+y,cz+z,typeof k==='function'?k(x,y,z):k);};
 const esc=(x,z,y0,y1,m)=>{for(let y=y0;y<=y1;y++)S(x,y,z,'ladder',m);};
 const LX=83,LZ=61,T=97;
 // ===== quintal =====
 box(-20,Y,-60,104,Y+1,72,null);
 for(let z=-44;z<-4;z++)for(let x=33;x<=48;x++){const p=(z+44)%9;if(p<7&&!((x===33||x===48)&&(p===0||p===6)))S(x,F0,z,(x+z)%5?'stonebrick':'cobble');}
 box(33,Y,-12,48,Y,-5,(x,y,z)=>x===33||x===48||z===-12||z===-5?'wool_k':'wool_o'); // capacho com "OI"
 {const L=['.XXX..X.','X...X.X.','X...X.X.','X...X.X.','.XXX..X.'];L.forEach((l,a)=>[...l].forEach((c,b)=>{if(c==='X')S(45-b-1,Y,-6-a-.0,'wool_w');}));}
 const flor=(x,z,h,c)=>{for(let y=0;y<h;y++){S(x,Y+y,z,'wool_g');S(x+1,Y+y,z,'wool_g');}for(let i=1;i<6;i++){S(x+1+i,Y+4+(i>>1),z,'moss');S(x+1+i,Y+4+(i>>1),z+1,'moss');S(x-i,Y+8+(i>>1),z,'moss');S(x-i,Y+8+(i>>1),z-1,'moss');}
  for(let a=0;a<8;a++){const t=a*Math.PI/4;bola(x+.5+Math.cos(t)*5,Y+h+3+Math.sin(t)*5,z,2.6,2.6,1,c);}bola(x+.5,Y+h+3,z,3,3,2,'wool_y');};
 flor(60,-20,15,'wool_w');flor(70,-13,21,'wool_i');flor(22,-34,12,'wool_r');flor(64,-36,10,'wool_p');flor(8,-26,17,'wool_b');
 // ===== casa =====
 box(0,F0,0,LX,F0,LZ,(x,y,z)=>((x/6|0)+(z/6|0))%2?'marble':'slate');
 const par=(x,y,z,dentro)=>dentro?(y<Y+2?'mogno_planks':y<Y+12?(y===Y+11?'mogno_planks':((x+z)%6===0?'mogno_planks':'oak_planks')):'terra_w'):(y<Y+3?'cobble':'brick');
 for(let y=F0;y<=T;y++){for(let x=-2;x<=LX+2;x++){S(x,y,-1,par(x,y,-1,1));S(x,y,-2,par(x,y,-2,0));S(x,y,LZ+1,par(x,y,LZ+1,1));S(x,y,LZ+2,par(x,y,LZ+2,0));}for(let z=-1;z<=LZ+1;z++){S(-1,y,z,par(-1,y,z,1));S(-2,y,z,par(-2,y,z,0));S(LX+1,y,z,par(LX+1,y,z,1));S(LX+2,y,z,par(LX+2,y,z,0));}}
 for(const [x,z] of [[-2,-2],[LX+2,-2],[-2,LZ+2],[LX+2,LZ+2]])for(let y=F0;y<=T;y++)for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])S(x+(x<0?a-1:a),y,z+(z<0?b-1:b),'mogno_log');
 box(-4,T+1,-5,LX+4,T+1,LZ+4,(x,y,z)=>x<0||x>LX||z<0||z>LZ?'mogno_planks':x%14<2||z%15<2?'mogno_log':'glass');
 box(-4,T+2,-5,LX+4,T+2,-4,'mogno_planks');
 // ----- A PORTA -----
 const px0=30,px1=51,pa=39;
 box(px0,Y,-2,px1,Y+pa,-1,null);box(px0,F0,-2,px1,F0,-1,'mogno_planks');
 for(let y=Y;y<=Y+pa+2;y++)for(const x of [px0-2,px0-1,px1+1,px1+2])for(const z of [-3,-2,-1,0])S(x,y,z,'mogno_log');
 box(px0-3,Y+pa+1,-4,px1+3,Y+pa+3,0,(x,y)=>y===Y+pa+3?'mogno_planks':'mogno_log');
 for(let t=0;t<=15;t++)for(let h=0;h<pa;h++){const x=px0-2-t,z=-4-t;const qu=t<2||t>13||t===7||t===8||h<4||h>pa-4||(h>16&&h<21);const beira=t===2||t===6||t===9||t===13||h===4||h===16||h===21||h===pa-4;
  const k=qu?'mogno_planks':beira?'mogno_log':'pequi_planks';S(x,Y+h,z,k);S(x,Y+h,z-1,k);if(qu){S(x,Y+h,z-2,k);S(x-1,Y+h,z,k);}}
 for(const h of [5,19,33])for(let y=0;y<4;y++){S(px0-2,Y+h+y,-4,'iron_block');S(px0-1,Y+h+y,-4,'iron_block');S(px0-2,Y+h+y,-5,'iron_block');}
 {const x=px0-2-13,z=-4-13;for(let y=14;y<24;y++)for(const d of [0,1])S(x+d+1,Y+y,z-2+d,'gold_block');bola(x+4,Y+19,z-5,2,2,2,'gold_block');S(x+2,Y+19,z-3,'gold_block');S(x+3,Y+19,z-4,'gold_block');bola(x-4,Y+19,z+3,2,2,2,'gold_block');S(x-2,Y+19,z+1,'gold_block');S(x-3,Y+19,z+2,'gold_block');S(x+2,Y+15,z-3,'coal_block');S(x+2,Y+16,z-3,'coal_block');}
 for(const x of [px0-9,px1+9]){box(x-1,Y+27,-5,x+1,Y+31,-3,(a,b)=>b===Y+27||b===Y+31?'iron_block':'glowstone');S(x,Y+32,-3,'iron_block');}
 // janelas
 const jan=(f,a0,a1,y0,y1)=>{const m=(a0+a1)>>1,n=(y0+y1)>>1;for(let a=a0-1;a<=a1+1;a++)for(let y=y0-1;y<=y1+1;y++){const b=a<a0||a>a1||y<y0||y>y1||a===m||y===n;f(a,y,b?'mogno_planks':'glass');}};
 jan((a,y,k)=>{S(-1,y,a,k);S(-2,y,a,k==='glass'?null:k);},8,34,Y+16,Y+36);jan((a,y,k)=>{S(a,y,-1,k);S(a,y,-2,k==='glass'?null:k);},62,78,Y+16,Y+34);
 for(const z of [4,37])box(0,Y+10,z-1,1,Y+39,z+2,(x,y,q)=>(q+x)%2?'wool_r':'terra_r');box(0,Y+39,2,1,Y+40,40,'gold_block');
 // ===== mesa =====
 for(const [x,z] of [[31,19],[62,19],[31,34],[62,34]])box(x,Y,z,x+2,Y+17,z+2,'pequi_planks');
 box(31,Y+14,20,64,Y+17,20,'pequi_planks');box(31,Y+14,35,64,Y+17,35,'pequi_planks');box(30,Y+18,19,65,Y+19,37,(x,y,z)=>x===30||x===65||z===19||z===37?'mogno_planks':'pequi_planks');esc(32,18,Y,Y+19,2);
 const m=Y+20;
 cil(48,28,7,m,m,'marble');cil(48,28,7.6,m+1,m+1,'wool_b',1);
 for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){const d=Math.hypot(x,z),a=Math.atan2(z,x);if(d>5.2||(a<-1&&a>-2.1))continue;for(let y=1;y<=7;y++)S(48+x,m+y,28+z,y===7||(d>4.3&&y>5&&(x*3+z*5)%4)?'wool_i':y===3||y===5?'snow':'terra_b');if(d>3.4&&d<4.6&&(x+z)%3===0)S(48+x,m+8,28+z,'ruby_block');}bola(48,m+9,28,1.4,1.4,1.4,'wool_r');
 cil(59,31,3.4,m,m+7,'wool_b',1);cil(59,31,2.4,m,m+5,'terra_b');for(const y of [2,3,4,5])S(64,m+y,31,'wool_b');for(const y of [2,5]){S(63,m+y,31,'wool_b');}
 for(let x=0;x<=9;x++)for(let z=0;z<=6;z++)for(let y=0;y<6;y++){if(z>x*.72+.6)continue;const tunel=x>=3&&x<=8&&z===1&&y<2||x>=8&&z===1&&y<2;const furo=(x*7+y*5+z*3)%17===0&&y>1;if(tunel||furo){if(tunel)S(35+x,m+y,23+z,null);continue;}S(35+x,m+y,23+z,'wool_y');} // queijo com túnel
 box(33,m,32,46,m,33,'iron_block');box(36,m,34,46,m,34,'iron_block');box(47,m,32,53,m,33,'coal_block');
 box(52,m,21,61,m,27,(x,y,z)=>z===21||z===27?'snow':(z%2===0&&x>52&&x<61&&(x*5+z)%7)?'wool_k':'snow');
 cil(33,28,1.6,m,m+5,'snow');S(33,m+6,28,'glowstone');
 // ===== cadeira =====
 for(const [x,z] of [[69,20],[79,20],[69,30],[79,30]])box(x,Y,z,x+1,Y+10,z+1,'mogno_planks');box(69,Y+11,20,80,Y+12,31,(x,y,z)=>y===Y+12&&x>69&&x<79&&z>20&&z<31?'wool_g':'mogno_planks');
 box(79,Y+13,20,80,Y+32,31,(x,y,z)=>z===20||z===31||y>Y+29||y<Y+16||z%4===1?'mogno_planks':null);esc(68,20,Y,Y+12,0);esc(68,21,Y,Y+12,0);S(74,Y+13,30,'chest',(3)|1<<2);
 // ===== gato no tapete =====
 cil(14,24,15,Y,Y,'wool_p');cil(14,24,12.5,Y,Y,'wool_w');cil(14,24,11.5,Y,Y,'wool_p');
 const pelo=(x,y,z)=>y<-3?'wool_w':((z+40)%5===0&&y>0)?'terra_o':'wool_o';
 bola(13,Y+5,22,7,6.4,10,pelo);bola(15,Y+5,34,5.4,5,4.8,(x,y,z)=>z>2&&y<0?'wool_w':((x+20)%4===0&&y>2)?'terra_o':'wool_o');
 for(const s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<4-i;j++)S(15+s*(2+j*1),Y+9+i,33,j===0&&i<2?'wool_i':'terra_o');
 for(const s of [-1,1])for(const d of [1,2,3])S(15+s*(d+0),Y+6-(d===2?1:0),39,'wool_k');S(15,Y+4,39,'wool_i');S(15,Y+4,40,'wool_i');for(const s of [-1,1])for(let d=3;d<8;d++)S(15+s*d,Y+3+(d>5?1:0),39,'wool_w');
 for(const s of [-1,1])bola(15+s*4,Y+1,40,2,1.6,3,'wool_w');
 for(let i=0;i<11;i++){const x=12,z=1+i;for(const [a,b] of [[0,0],[1,0],[2,0]])for(let y=0;y<=i;y++)S(x+a,Y+y,z+b,y>i-2?(i%3===0?'terra_o':'wool_o'):'wool_o');} // o rabo é a escada
 // ===== balcão, pia e fogão =====
 const b=Y+19;box(14,Y,49,70,b-1,49,(x,y)=>{const q=(x-14)%14;return y<Y+2?'slate':q===0||q===13||y===Y+2||y===b-1?'mogno_planks':(q===1||q===12||y===Y+3||y===b-2)?'mogno_log':'oak_planks';});box(14,Y,50,14,b-1,LZ,'oak_planks');box(14,b,49,70,b,LZ,'marble');
 for(const x of [25,31,67])box(x,Y+13,48,x,Y+15,48,'gold_block');
 box(16,b-5,51,29,b,56,(x,y,z)=>x===16||x===29||z===51||z===56||y===b-5?'iron_block':y<b-1?'water':null);for(let y=b+1;y<b+10;y++)S(22,y,58,'iron_block');for(let z=54;z<=58;z++)S(22,b+10,z,'iron_block');S(22,b+9,54,'iron_block');S(18,b+1,58,'ruby_block');S(26,b+1,58,'diamond_block');
 box(43,Y+1,48,57,b-1,49,(x,y,z)=>{if(y>b-4)return z===48?((x-43)%4===2&&y===b-2?'iron_block':'coal_block'):'coal_block';const jn=x>45&&x<55&&y>Y+4&&y<b-6;return jn?(z===48?'glass':'glowstone'):y===b-5&&x>44&&x<56&&z===48?'iron_block':'slate';});
 box(43,b,49,57,b,LZ,'coal_block');for(const [x,z] of [[46,52],[54,52],[46,59],[54,59]])cil(x,z,2,b,b,'iron_block',1);
 cil(50,55,6,b+1,b+9,'iron_block',1);cil(50,55,5,b+1,b+6,'terra_o');for(const [x,z] of [[48,53],[52,57],[51,53]])S(x,b+7,z,'wool_g');S(43,b+8,55,'coal_block');S(42,b+8,55,'coal_block');S(57,b+8,55,'coal_block');S(58,b+8,55,'coal_block');esc(50,48,b+1,b+9,2);for(const x of [49,50,51])esc(x,50,b+7,b+9,3);
 // escadinha até o balcão
 esc(38,48,Y,b,2);
 // cubos de açúcar até a prateleira
 for(let i=0;i<13;i++)box(43-i,b+1,58,43-i,b+1+i,60,'snow');
 const pr=b+14;box(14,pr,56,31,pr,LZ,'pequi_planks');for(const x of [16,29])for(let i=0;i<4;i++)box(x,pr-1-i,58+i,x,pr-1-i,LZ,'mogno_planks');
 for(const [x,c,h] of [[16,'wool_r',5],[21,'wool_g',7]]){cil(x+1,59,2.3,pr+1,pr+9,'glass',1);cil(x+1,59,1.3,pr+1,pr+h,c);cil(x+1,59,2.3,pr+10,pr+10,'gold_block');}
 // bandeirinhas até o lustre
 const lx=47,lz=27,ly=Y+38;for(let i=1;i<=10;i++){const t=i/11,x=31+(lx-31)*t,z=56+(lz-56)*t,y=pr+(ly-pr)*t,c='wool_'+'rybgipo'[i%7];for(const [a,q] of [[0,0],[1,0],[0,1],[1,1]])S(x+a,y,z+q,c);S(x,y-1,z,c);S(x+1,y-1,z,c);S(x,y-2,z,c);}
 cil(lx,lz,7,ly,ly,'copper_block');cil(lx,lz,7.4,ly-1,ly-1,'copper_block',1);cil(lx,lz,4,ly-1,ly-1,'glowstone');bola(lx,ly-3,lz,2.4,2.4,2.4,'glowstone');box(lx,ly+1,lz,lx,T,lz,'gold_block');
 // relógio
 for(let x=-7;x<=7;x++)for(let y=-7;y<=7;y++){const d=Math.hypot(x,y);if(d>7.2)continue;S(50+x,Y+36+y,LZ,d>6?'gold_block':(d>4.6&&(x===0||y===0))?'coal_block':'wool_w');}for(let i=0;i<5;i++)S(50,Y+36+i,LZ-1,'coal_block');for(let i=0;i<4;i++)S(50+i,Y+36,LZ-1,'coal_block');
 // ===== geladeira =====
 box(71,Y,45,LX,Y+38,LZ,(x,y,z)=>x===71||x===LX||z===LZ||y<Y+2||y===Y+38?'iron_block':x===72&&0?'snow':null);box(72,Y+2,60,LX-1,Y+37,60,'snow');
 for(const y of [Y+13,Y+25])box(72,y,46,LX-1,y,59,(x,q,z)=>x===72&&z===47?null:'glass');box(75,Y+37,50,79,Y+37,54,'glowstone');S(72,Y+7,58,'glowstone');S(72,Y+19,58,'glowstone');
 box(LX-1,Y,32,LX,Y+38,44,(x,y,z)=>x===LX-1&&(y===Y+8||y===Y+22)&&z>33&&z<43?'glass':'iron_block');for(let y=Y+16;y<Y+26;y++)S(LX-2,y,33,'coal_block');
 box(76,Y+14,53,80,Y+20,57,(x,y)=>y<Y+16||y>Y+18?'snow':'wool_b');box(77,Y+21,54,79,Y+22,56,'snow');for(const x of [75,78,81])bola(x,Y+4,50,1.4,2,1.4,'terra_w');box(75,Y+26,55,81,Y+28,58,'wool_r');bola(77,Y+3,56,2,2,2,'wool_g');box(80,Y+2,56,82,Y+7,58,'wool_o');
 box(71,Y,44,81,Y+1,44,'iron_block');for(let i=0;i<2;i++)S(74,Y+i-0,43,i?null:'snow');S(75,Y,43,'snow');S(74,Y,42,null);esc(72,47,Y+2,Y+25,1);
 // ===== casinha do rato =====
 box(-13,F0,43,-2,Y+7,56,(x,y,z)=>x===-13||z===43||z===56||y===Y+7?'cobble':y===F0?'ipe_planks':null);box(-12,Y,44,-3,Y+6,55,(x,y,z)=>x===-12||z===44||z===55||y===Y+6?'oak_planks':null);
 for(const z of [48,49,50])for(let y=Y;y<Y+(z===49?4:3);y++){S(-1,y,z,null);S(-2,y,z,null);}for(const [y,z] of [[Y,47],[Y+1,47],[Y+2,47],[Y+3,48],[Y+4,49],[Y+3,50],[Y+2,51],[Y+1,51],[Y,51]])S(-1,y,z,'mogno_log');
 S(-10,Y,46,'bed');S(-5,Y,53,'table');S(-7,Y,53,'bookshelf');S(-8,Y,53,'bookshelf');S(-8,Y+1,53,'bookshelf');S(-10,Y,53,'chest',3|1<<2);for(const [x,z] of [[-9,44],[-5,44],[-9,55],[-5,55]])S(x,Y+3,z,'glowstone');S(-7,Y+6,49,'glowstone');box(-9,F0,48,-5,F0,51,'wool_r');
 // luzes nos cantos
 for(const [x,z] of [[1,45],[LX-1,2],[1,1],[13,60]]){box(x,Y,z,x,Y+5,z,'iron_block');box(x,Y+6,z,x,Y+7,z,'glowstone');}
 return E;}
const QJ=[[39.5,Y+20.3,24.5,'dentro do queijo'],[13.5,Y+12.2,22.5,'nas costas do gato'],[79.5,Y+26.3,51.5,'na geladeira'],[28.5,Y+34.3,58.5,'na prateleira'],[50.5,Y+39.3,28.5,'no lustre'],[-8.5,Y+.3,49.5,'na casinha do rato'],[50.5,Y+26.3,57.5,'na panela']];
const aqui=()=>G&&G.mapa==='gigante',tem=i=>(G.stats.queijos||0)>>i&1,conta=()=>{let n=0;for(let i=0;i<7;i++)n+=tem(i);return n;};
let malha=null,pil=null,ron=0;const M=new Float32Array(16);
const MQ=[[-5,0,-4,10,4,3,'#ffc21c','white',.35],[-3.4,0,-1,6.8,4,3,'#ffc21c','white',.35],[-1.8,0,2,3.6,4,3,'#ffc21c','white',.35],[-5,4,-4,10,.8,3,'#fff0a0','white',.5],[-3.4,4,-1,6.8,.8,3,'#fff0a0','white',.5],[-1.8,4,2,3.6,.8,3,'#fff0a0','white',.5],[-3,1.2,-4.2,2,1.6,.4,'#d88a08','white',.2],[1.4,2,-4.2,1.6,1.4,.4,'#d88a08','white',.2]];
const pinta=()=>{if(pil)pil.textContent='Queijos dourados: '+conta()+' de 7';};
const ganchos={
 desenho(){if(!aqui())return;const c=F.cam;for(let i=0;i<7;i++){if(tem(i))continue;const q=QJ[i],x=q[0]-c[0],y=q[1]-c[1]+Math.sin(F.time*2+i)*.1,z=q[2]-c[2];if(x*x+z*z>4900||!boxVis(x-.5,y,z-.5,x+.5,y+.8,z+.5))continue;if(!malha){const a=[];MQ.forEach((b,k)=>boxVerts(a,b,0,k+1));malha=meshFrom(a);}const s=1.25;M4.trs(x,y,z,0,F.time*1.6+i,0,s,s,s,M);drawMesh(malha,M,1,[1,1],null,1,0);}},
 passo(dt){if(!aqui())return;const p=G.p;p.fallY=Math.min(p.fallY,p.y+2); // leve como um rato
  if(p.y<30&&!G.esp){Object.assign(p,{x:41,y:Y+.1,z:-30,vy:0});}
  for(let i=0;i<7;i++){if(tem(i))continue;const q=QJ[i];if(Math.random()<dt*3&&Math.hypot(q[0]-p.x,q[2]-p.z)<30)addPart({x:q[0]+rnd(-.5,.5),y:q[1]+rnd(0,.9),z:q[2]+rnd(-.5,.5),s:.05,r:1,g:.85,b:.3,l:.9,L:.9,vx:0,vy:.5,vz:0,gr:0});
   if(Math.hypot(q[0]-p.x,q[2]-p.z)<1.25&&Math.abs(q[1]-p.y-.6)<1.7){G.stats.queijos=(G.stats.queijos||0)|1<<i;SND.good();for(let k=0;k<26;k++)addPart({x:q[0],y:q[1]+.4,z:q[2],s:rnd(.05,.12),r:1,g:rnd(.7,.95),b:.25,l:1,L:1,vx:rnd(-3,3),vy:rnd(1,5),vz:rnd(-3,3),gr:1});pinta();const n=conta();
    if(n<7)UI.title('Queijo '+n+' de 7','Achou o que estava '+q[3]+'!');else{UI.title('Dono da casa!','Você achou os 7 queijos dourados do gigante');give('diamond',7);give('totem',1);for(let k=0;k<90;k++)addPart({x:p.x,y:p.y+2,z:p.z,s:rnd(.08,.16),r:rnd(.4,1),g:rnd(.3,1),b:rnd(.3,1),l:2.4,L:2.4,vx:rnd(-6,6),vy:rnd(3,9),vz:rnd(-6,6),gr:1});}save();}}
  ron-=dt;if(ron<0&&Math.hypot(p.x-15,p.z-30)<26){ron=2.6;for(let k=0;k<3;k++)addPart({x:16+k*.6,y:Y+11+k*.9,z:36,s:.16+k*.05,r:.95,g:.95,b:1,l:2,L:2,vx:.3,vy:.7,vz:0,gr:0});SND.tone(58,46,1.1,.05,'sawtooth',220);}},
 hud(h){pil=null;if(!aqui())return;const go=h.querySelector('#goal')||document.querySelector('#goal');if(go)go.style.display='none';pil=el('div');pil.style.cssText='position:absolute;left:50%;top:40px;transform:translateX(-50%);background:#120c08a6;padding:4px 12px;font-size:14px;color:#ffd84c;white-space:nowrap';h.append(pil);pinta();},
 comeca(){if(aqui()&&!G.stats.gig){G.stats.gig=1;setTimeout(()=>{if(aqui()&&mode==='play')UI.title('Casa do Gigante','A porta está aberta. Ache os 7 queijos dourados!');},300);}}};
CAAPORA_MOD({id:'gigante',ligar(){},desligar(){},ganchos,mapa:{gerar,QJ,mundo:()=>({spawn:[41,Y,-38],p:{x:41,y:Y+.1,z:-38,yaw:-.08,pitch:-.22},inv:[{k:'torch',n:32},{k:'bread',n:10},{k:'pick_iron',n:1,d:250}]})}});
})();
