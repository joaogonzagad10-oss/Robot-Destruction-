// Data pack "Só Cabe Aqui" para o Maracubo. Zonolox Studios.
(()=>{
const R=(a,b)=>a+Math.random()*(b-a),FL=Math.floor,AB=Math.abs;let ui=null,me=null,M=null,E={r:0,br:0};
const s_=k=>s=>s[k]||0,c_=(...k)=>s=>k.reduce((a,q)=>a+(s['c_'+q]||0),0),tem=(...k)=>()=>k.reduce((a,q)=>a+count(q),0);
// n: nome, d: dica, f: conta, q: quanto, r: conta só a partir de agora, g: quanto cresce, p: prêmio, on: bichos que chegam
const MI=[
 {n:'Junte 3 troncos',d:'Segure o dedo na árvore',f:s_('log'),q:3,r:1,g:1},
 {n:'Crie uma Bancada',d:'Mochila › Criar',f:c_('table'),q:1,g:1},
 {n:'Crie uma Picareta de Madeira',d:'Coloque a bancada no chão e fique perto',f:c_('pick_wood','pick_stone','pick_iron'),q:1,g:1},
 {n:'Junte 8 pedregulhos',d:'Cave pra baixo, em escadinha',f:s_('stone'),q:8,r:1,g:1,p:[['bread',3]]},
 {n:'Crie uma Picareta de Pedra',d:'3 pedregulhos + 2 gravetos',f:c_('pick_stone','pick_iron'),q:1,g:1},
 {n:'Crie uma Fornalha',d:'8 pedregulhos na bancada',f:c_('furnace'),q:1,g:1,p:[['coal',6]]},
 {n:'Crie Tochas',d:'Carvão + graveto',f:c_('torch'),q:1,g:1,p:[['apple',3]]},
 {n:'Coloque 15 blocos',d:'Comece sua casa!',f:s_('placed'),q:15,r:1,g:2},
 {n:'Crie uma Cama',d:'3 lãs + 3 tábuas. Olha quem chegou!',f:c_('bed'),q:1,g:1,on:['ovelha','ovelha','ovelha','ovelha']},
 {n:'Durma uma noite',d:'Só dá pra dormir de noite',f:s_('sleep'),q:1,r:1,g:2,p:[['seeds',6],['bucket',1]]},
 {n:'Derreta 3 barras de ferro',d:'Cave fundo e use a fornalha',f:s_('iron'),q:3,r:1,g:2},
 {n:'Asse 2 comidas',d:'Carne crua na fornalha',f:s_('cooked'),q:2,r:1,g:2,on:['vaca','vaca','porco','galinha']},
 {n:'Derrote 3 monstros',d:'Eles entram de noite. Cuidado!',f:s=>(s.k_seco||0)+(s.k_caveira||0)+(s.k_aranha||0),q:3,r:1,g:2,p:[['arrow',16],['bow',1]]},
 {n:'Crie uma Picareta de Ferro',d:'3 ferros + 2 gravetos',f:c_('pick_iron'),q:1,g:2},
 {n:'Colha 3 plantações',d:'Enxada, sementes e paciência',f:s_('harvest'),q:3,r:1,g:3,p:[['wheat_item',4]]},
 {n:'Faça nascer um filhote',d:'Dê trigo pra duas vacas',f:s_('breed'),q:1,r:1,g:3,on:['vaca','vaca'],p:[['apple',6]]},
 {n:'Ache 2 de ouro',d:'Fica bem lá embaixo',f:tem('gold','raw_gold'),q:2,g:3},
 {n:'Dome um cavalo',d:'Dê maçã até ele gostar',f:s_('tame'),q:1,r:1,g:3,on:['cavalo','cavalo'],p:[['saddle',1]]},
 {n:'Coloque 60 blocos',d:'Agora cabe uma casa de verdade',f:s_('placed'),q:60,r:1,g:3},
 {n:'Ache 1 diamante',d:'No fundo, perto da lava',f:tem('diamond'),q:1,g:4},
 {n:'Derrote a Mula-Sem-Cabeça',d:'Ela já está aí dentro…',f:s_('k_mula'),q:1,r:1,g:0,on:['mula'],fim:1}];
const S=()=>G.stats.cabe,aqui=()=>G&&G.mapa==='cabeaqui'&&G.stats.cabe,preso=()=>aqui()&&!S().livre;
const val=()=>{const s=S(),m=MI[s.i];return Math.max(0,Math.min(m.q,m.f(G.stats)-(m.r?s.b||0:0)));};
const fora=(x,z,k=0)=>{const s=S();return AB(x-s.x)>s.r-k||AB(z-s.z)>s.r-k;};
function chegam(m){const s=S();for(const t of m.on||[])for(let i=0;i<30;i++){const x=FL(s.x+R(-s.r+1,s.r-1)),z=FL(s.z+R(-s.r+1,s.r-1)),y=solidTop(x,z,FL(G.p.y)+14);if(y<2||B[idAt(x,y,z)].solid||B[idAt(x,y+1,z)].solid||i<24&&Math.hypot(x+.5-G.p.x,z+.5-G.p.z)<1.6)continue;const yy=y+.05;spawn(t,x+.5,yy,z+.5,{keep:true,cb:1});puff(x+.5,yy+.6,z+.5,12);break;}}
function nova(){const s=S(),m=MI[s.i];s.b=m.r?m.f(G.stats):0;if(m.on)chegam(m);}
function cumpriu(){const s=S(),m=MI[s.i];for(const [k,n] of m.p||[]){const l=give(k,n);if(l)dropItem(k,l,G.p.x,G.p.y+1,G.p.z);}SND.good();E.br=1;for(let i=0;i<40;i++)addPart({x:G.p.x+R(-2,2),y:G.p.y+R(1,3),z:G.p.z+R(-2,2),s:R(.05,.14),r:R(.4,1),g:R(.4,1),b:R(.4,1),l:1.4,L:1.4,vx:R(-3,3),vy:R(2,6),vz:R(-3,3),gr:.8});
  if(m.fim){s.livre=1;UI.title('LIBERDADE!','A barreira sumiu. O mundo inteiro é seu!');give('diamond_block',2);G.shake=.8;SND.boom(.5);save();return;}
  s.r+=m.g;s.i++;const t=s.r*2;UI.title('O mundo cresceu!','Agora ele tem '+t+' por '+t+(m.p?' · ganhou um prêmio':''));SND.tone(180,520,.9,.2,'sawtooth',900);nova();save();if(s.i===5&&window.CARAMELO)setTimeout(()=>{if(aqui())CARAMELO.chega();},4500);}
function acha(){const ox=FL(G.p.x),oz=FL(G.p.z);let b=null,bd=1e9;for(let x=ox-28;x<=ox+28;x++)for(let z=oz-28;z<=oz+28;z++){const c=chunkAt(x>>4,z>>4);if(!c||!c.ready)continue;const d=Math.hypot(x-ox,z-oz);if(d>=bd)continue;for(let y=80;y>48;y--){const k=B[idAt(x,y,z)];if(k.key==='grass'||k.key==='dirt'||k.key==='podzol'){if(B[idAt(x,y+1,z)].log){let ok=true;for(let a=-3;a<=1&&ok;a++)for(let e=-3;e<=1;e++){let q=0;for(let h=-1;h<=1;h++)if(B[idAt(x+a,y+h,z+e)].solid&&!B[idAt(x+a,y+h+1,z+e)].solid)q=1;if(!q&&(a||e)){ok=false;break;}}if(ok){b=[x-1,y,z-1];bd=d;}}break;}if(k.solid&&!k.log&&!k.leaf)break;}}return b;}
function comeca(){if(G.mapa!=='cabeaqui')return;G.keepInv=true;const p=G.p;if(!S()){let c=acha(),pl=false;if(!c){c=[FL(p.x),FL(p.y)-1,FL(p.z)];pl=true;}G.stats.cabe={x:c[0]+.5,z:c[2]+.5,r:2.5,i:0,b:0};let y=c[1]+3;const X=c[0]-1,Z=c[2]-1;while(y>40&&!B[idAt(X,y,Z)].solid)y--;p.x=X+.5;p.z=Z+.5;p.y=y+1.05;p.vx=p.vy=p.vz=0;p.fallY=p.y;p.yaw=.78;p.pitch=.1;G.spawn=[X,y+1,Z];if(pl)worker.send({t:'tree',k:'oak',x:c[0]+1,y:c[1]+1,z:c[2]+1});nova();sendView(true);setTimeout(()=>{if(aqui())toast('Você só pode andar aqui dentro. Cumpra missões pra crescer!',5200);},2600);}
  E.r=S().r;G.fora=(x,z)=>preso()&&fora(x+.5,z+.5);if(window.CARAMELO)CARAMELO.casa(()=>[G.spawn[0]+.5,G.spawn[1]+.1,G.spawn[2]+.5]);}
function prende(e,k){const s=S(),m=s.r-k;let b=0;if(AB(e.x-s.x)>m){e.x=s.x+Math.sign(e.x-s.x)*m;e.vx=0;b=1;}if(AB(e.z-s.z)>m){e.z=s.z+Math.sign(e.z-s.z)*m;e.vz=0;b=1;}return b;}
function passo(dt){if(!aqui())return;const s=S(),p=G.p;E.r=lerp(E.r,s.r,Math.min(1,dt*1.6));if(E.br>0)E.br=Math.max(0,E.br-dt*.45);if(s.livre)return;
  if(p.x<47000){const q=p.ride;if(q&&!q.rm){if(prende(q,.35+q.w/2)){p.x=q.x;p.z=q.z;}}else if(prende(p,.32)&&!(E.t>F.time)){E.t=F.time+.45;E.br=Math.max(E.br,.35);SND.tone(320,260,.12,.06,'sine');}}
  for(const e of G.ents){if(e.t==='item')prende(e,.2);else if(e.m&&!e.dead&&e!==p.ride){if(!e.cb&&!e.m.hostile&&!fora(e.x,e.z,.5))e.cb=1;if(e.cb||e.owner)prende(e,Math.min(s.r-.2,.15+e.w/2));}}
  const m=MI[s.i];if(!p.dead&&val()>=m.q)cumpriu();else if(m.fim&&(E.mu=(E.mu||0)+dt)>12){E.mu=0;if(!G.ents.some(e=>e.t==='mula'&&!e.dead))chegam(m);}}
function pos(x,y,z,v){if(preso()&&fora(x+.5,z+.5)){setB(x,y,z,0);const d=B[v&255];if(!G.creative&&d.drop)give(d.drop,1);}}
function transp(){if(!aqui()||S().livre&&E.br<=0)return;if(!M){M=new Float32Array(16);const a=[];boxVerts(a,[-8,0,-8,16,16,16,'#ffffff','white',1],0,1);me=meshFrom(a);}const s=S(),c=F.cam,r=E.r,b=E.br;beginEnt();gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);const y0=FL(G.p.y)-24;
  const f=[b>.02?.35+b*.6:.22,b>.02?.8:.72,b>.02?.45:1,1];for(const [ax,q] of [[0,-1],[0,1],[1,-1],[1,1]]){const x=s.x+(ax?0:q*r)-c[0],z=s.z+(ax?q*r:0)-c[2],pe=ax?AB(s.z+q*r-G.p.z):AB(s.x+q*r-G.p.x),al=.17+.13*clamp(1-pe/6,0,1)+b*.2;M4.trs(x,y0-c[1],z,0,0,0,ax?r*2:.03,64,ax?.03:r*2,M);drawMesh(me,M,1,[1,1],f,al,0,1);
   for(let i=0;i<8;i++){const h=((F.time*.55+i*3)%24)-8;M4.trs(x,FL(G.p.y)+h-c[1],z,0,0,0,ax?r*2:.06,.12,ax?.06:r*2,M);drawMesh(me,M,1,[1,1],f,Math.min(.8,al*2.6),0,1);}}
  gl.depthMask(true);gl.disable(gl.BLEND);}
function hud(h){ui=null;if(!aqui())return;ui=el('div');ui.style.cssText='position:absolute;left:50%;top:38px;transform:translateX(-50%);width:min(330px,56vw);text-align:center;color:#fff;font-size:14px;line-height:1.3;font-weight:600;text-shadow:0 1px 3px #000;background:#120c08a8;padding:4px 9px 6px;pointer-events:none';h.append(ui);tela();}
function tela(){if(!ui||!ui.isConnected)return;const s=S();ui.hidden=!!UI.p||!!s.livre;if(ui.hidden)return;const T=$('#title');ui.style.opacity=T&&T.classList.contains('v')?0:1;const m=MI[s.i],v=val(),t=`${s.i+1}. ${m.n}${m.q>1?` <small>${v}/${m.q}</small>`:''}<br><small style="font-weight:400">${m.d} · ${s.r*2}×${s.r*2}</small>`;if(ui.t!==t){ui.t=t;ui.innerHTML=t;}}
function limpa(){ui=null;E={r:0,br:0};if(me){freeMesh(me);me=null;M=null;}}
window.CABE={MI,S,val,fora,cumpriu,E:()=>E};
CAAPORA_MOD({id:'cabeaqui',ligar(){},desligar(){},ganchos:{limpa,comeca,passo,pos,transp,hud,tela},mapa:{gerar:()=>new Map(),mundo:()=>({flat:false,seed:1+FL(Math.random()*1e8),diff:1,time:.06,spawn:undefined,p:{dead:true},inv:[{k:'oak_sapling',n:2},{k:'bread',n:3}]})}});
})();
