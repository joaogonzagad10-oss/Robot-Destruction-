// O amigo secreto dos data packs. Zonolox Studios. (se você está lendo isso, guarde segredo!)
(()=>{
const R=(a,b)=>a+Math.random()*(b-a),FL=Math.floor,pk=a=>a[FL(Math.random()*a.length)];let E={};
const ACHOU=[['coal',2],['iron',1],['apple',2],['stick',4],['bone',2],['bread',1],['feather',3],['torch',4],['coin',3],['string',2],['gold',1],['oak_sapling',1],['seeds',3],['leather',1]];
function modelo(){const c='#dc8c3c',e='#b86c26',cl='#f4d8a8',k='#17151a',B=[];const md={h:.95,w:.7,kind:'quad',parts:MODELS.porco.parts.map(p=>Object.assign({},p,{at:p.at.slice(),b:p.b.map(q=>{q=q.slice();q[7]=q[7]==='skin'?'fur':q[7];return q;})}))},by=n=>md.parts.find(p=>p.n===n);
 for(const p of md.parts)if(!/eye/.test(p.n))for(const b of p.b)b[6]=c;const bo=by('body');bo.b=[[-5.6,-1,-7,11.2,9.6,14,c,'fur'],[-6.1,0,-5.4,12.2,7.4,11,c,'fur'],[-4.8,-1.6,-5.6,9.6,1.6,12,cl,'fur'],[-4.6,8.4,-5.6,9.2,1,11,e,'fur'],[-5.8,3.6,5.6,11.6,2,1.9,'#d83030','white'],[-1.1,1.8,7,2.2,2.2,.8,'#ffd02c','white',.4]];
 const h=by('head');h.b=[[-4.6,-1.4,0,9.2,8,7,c,'fur'],[-5,-.6,.8,10,6.2,5.4,c,'fur'],[-2.6,-1.4,6.6,5.2,3.6,2.8,cl,'fur'],[-1.1,1.2,9.1,2.2,1.4,.8,k,'white'],[-.9,-2.2,7.4,1.8,1.4,1.6,'#f0708c','white'],
  // os óculos
  [-4.7,2.7,6.9,4.2,2.9,.9,k,'white'],[.5,2.7,6.9,4.2,2.9,.9,k,'white'],[-.8,4.3,6.9,1.6,.8,.8,k,'white'],[-5.3,4.3,1.6,.6,.9,6,k,'white'],[4.7,4.3,1.6,.6,.9,6,k,'white'],[-4.2,4.5,7.75,1.5,.7,.2,'#ffffff','white',.8],[1,4.5,7.75,1.5,.7,.2,'#ffffff','white',.8],
  // orelhas caídas
  [-6.6,1.4,1.6,2,5.6,3.4,e,'fur'],[4.6,1.4,1.6,2,5.6,3.4,e,'fur']];
 const ta=by('tail');if(ta)ta.b=[[-1,-.4,-4,2,2,4.4,c,'fur'],[-.9,1,-5,1.8,3.6,1.8,c,'fur']];md.parts=md.parts.filter(p=>!/^ear|^eye/.test(p.n));return md;}
function ligar(){if(!MODELS.caramelo){MODELS.caramelo=modelo();MOBS.caramelo={n:'Caramelo',hp:60,sp:2.1,run:7,dmg:6,neutral:1,drops:[],feed:['bone','beef','pork','chicken','bread'],grp:1,snd:[430,240,.16,'sawtooth',1300]};}}
const late=e=>{for(let i=0;i<2;i++)setTimeout(()=>{if(E.e===e)SND.mob(e.m.snd,.9);},i*230);};
function chega(){const s=G.stats;if(s.caramelo)return;s.caramelo=1;s.car_t=45;const p=G.p,e=spawn('caramelo',p.x,p.y+26,p.z,{owner:true,keep:true,cai:1});E.e=e;UI.title('Au au?','Tem alguma coisa caindo do céu…');SND.tone(1500,300,1.6,.16,'sine');}
function limpa(){E={};}
function passo(dt){const s=G.stats,p=G.p;if(!s.caramelo)return;let e=E.e;if(!e||e.rm||!G.ents.includes(e)){e=E.e=G.ents.find(q=>q.t==='caramelo'&&!q.rm&&!q.dead);if(!e){if(p.dead||!p.onG)return;e=E.e=spawn('caramelo',p.x,p.y+.3,p.z,{owner:true,keep:true});}}
 e.hp=60;e.dead=0;e.owner=true;E.res=(E.res||0)-dt;
 if(e.cai){if(e.vy<-9)e.vy=-9;if(e.onG){e.cai=0;late(e);puff(e.x,e.y+.3,e.z,16);G.shake=.3;UI.title('Caramelo!','Ele gostou de você. Agora vai te seguir pra sempre.');SND.good();}}
 if(!e.cai&&(e.y<p.y-9||e.y<4)&&p.onG){e.x=p.x;e.y=p.y+.2;e.z=p.z;e.vy=0;puff(e.x,e.y+.4,e.z,8);}
 if(e.sit||p.dead||e.cai)return;s.car_t-=dt;if(s.car_t<2.4&&s.car_t>0&&e.onG){E.cv=(E.cv||0)-dt;if(E.cv<0){E.cv=.16;const v=getB(FL(e.x),FL(e.y-.3),FL(e.z));if(v)for(let i=0;i<4;i++)texPart(v,e.x+R(-.4,.4),e.y+.1,e.z+R(-.4,.4),{vx:R(-2,2),vy:R(2,4),vz:R(-2,2),s:.09,l:.7,L:.7});SND.mat('dirt',.5);}}
 if(s.car_t<=0&&e.onG&&Math.hypot(e.x-p.x,e.z-p.z)<9){s.car_t=R(70,120);const [k,n]=pk(ACHOU.filter(a=>ITEMS[a[0]]));const l=give(k,n);if(l)dropItem(k,l,e.x,e.y+.6,e.z);late(e);toast('Caramelo cavou e achou: '+n+' '+ITEMS[k].name+'!',3200);SND.pop&&SND.pop();}}
// caiu no vazio? ele te busca
function salva(src){const s=G.stats,p=G.p;if(src!=='Vazio'||!s.caramelo||E.res>0||!E.casa)return;E.res=90;const c=E.casa();p.x=c[0];p.y=c[1];p.z=c[2];p.vx=p.vy=p.vz=0;p.fallY=p.y;p.suave=1;p.inv=2;sendView(true);const e=E.e;if(e){e.x=p.x+.4;e.y=p.y;e.z=p.z;e.vy=0;late(e);}UI.title('Ufa!','O Caramelo te puxou de volta. Ele cansa: só salva de novo em 1 minuto e meio.');SND.good();return true;}
window.CARAMELO={chega,E:()=>E,casa:f=>{E.casa=f;}};
CAAPORA_MOD({id:'caramelo',ligar,desligar(){},ganchos:{limpa,passo,salva,bicho(t){if(t==='caramelo'){ligar();return true;}}}});
})();
