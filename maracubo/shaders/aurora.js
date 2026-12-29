// Shader "Aurora" para o Caapora: noite clara com luzes dançando no céu. Zonolox Studios.
(()=>{
const m3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),T=(s,a,b)=>s.includes(a)?s.split(a).join(b):s;
const SH={id:'aurora',
 env(E,{day,dusk,r}){const d=day,t=F.time,p=.5+.5*Math.sin(t*.23),q=.5+.5*Math.sin(t*.17+2);
  // a luz do céu respira entre o verde e o roxo
  const lu=m3([.10,.34,.24],[.26,.16,.38],q*.75);
  E.zen=m3([.012,.030,.085],[.07,.24,.56],d);E.hor=m3([.05,.17,.21],[.56,.84,.92],d);E.hor=m3(E.hor,[.62,.44,.66],dusk*.7);E.glow=m3([.0,.05,.05],[.24,.32,.28],d);
  E.amb=m3([.25+lu[0]*(.7+p*.5),.31+lu[1]*(.7+p*.5),.43+lu[2]*(.7+p*.5)],[.60,.72,.84],d);E.sun=m3([.17,.27,.36],[.72,.70,.62],d);E.cl=m3([.10,.22,.26],[.94,.98,1.],d);
  if(r>0){E.zen=m3(E.zen,[.12,.16,.22],r*.6);E.hor=m3(E.hor,[.26,.34,.40],r*.6);E.sun=E.sun.map(v=>v*(1-r*.7));}},
 glsl(s){
  // cortinas de luz: várias camadas, uma acima da outra
  const cor=`vec3 aurora(vec3 d,float I){float N_=#N#;vec3 A=vec3(0.);for(float i=0.;i<N_;i++){float h=i/N_;vec2 p=d.xz/(d.y+.16)*(1.+h*.62);
   float w=sin(p.x*.85+uTime*.050+sin(p.y*.6+uTime*.031)*1.5)*.85+sin(p.x*2.1-uTime*.043)*.26;
   float a=abs(p.y-w-.55),b=abs(p.y-w*.8+1.75),c2=abs(p.x*.9+p.y*.25-sin(p.y*.8+uTime*.04)*.7-2.3),d2=abs(p.x*.9-p.y*.2+sin(p.y*.7-uTime*.035)*.7+2.4);float n=texture(uNoise,vec2(p.x*.31+uTime*.0042,p.y*.05+.3)).r,m=texture(uNoise,vec2(p.x*.95-uTime*.007,.7)).r;
   float f=(exp(-a*5.5)+exp(-b*5.)*.85+(exp(-c2*5.)+exp(-d2*5.))*.7)*smoothstep(.12,.62,n)*(.45+m*1.1);vec3 c=mix(vec3(.10,1.,.52),vec3(.12,.72,.95),smoothstep(.0,.45,h));c=mix(c,vec3(.72,.22,.98),smoothstep(.32,.95,h));A+=c*f*(1.-h*.55);}
   return A/N_*I*smoothstep(.02,.24,d.y);}\n`;
  if(s.includes('float h31(vec3 p)')){s=T(s,'void main(){vec4 q=uInv',(`\n#ifdef LEVE\n${cor.replace('#N#','6.')}\n#else\n${cor.replace('#N#','15.')}\n#endif\n`)+'void main(){vec4 q=uInv');
   s=T(s,' if(d.y>.015){float hh=105.;',' if(d.y>.02)c+=aurora(d,(.25+3.1*uStar)*(1.-uRain*.75));\n if(d.y>.015){float hh=105.;');
   s=T(s,'step(.9955,r)','step(.9925,r)');s=T(s,'a*.93*smoothstep(.015,.16,d.y)','a*mix(.93,.55,uStar)*smoothstep(.015,.16,d.y)');}
  // a água reflete as luzes
  s=T(s,' float sp=pow(max(dot(r,uSunDir),0.),220.)',' {float nt=1.-smoothstep(.22,.62,uHor.g);vec2 ap=r.xz/(r.y+.2);float aw=sin(ap.x*.85+uTime*.05)*.85;rc+=(vec3(.08,.85,.45)*exp(-abs(ap.y-aw-.55)*2.)+vec3(.55,.16,.80)*exp(-abs(ap.y-aw+1.1)*1.8))*(.16+nt*.75)*vL.x;}\n float sp=pow(max(dot(r,uSunDir),0.),220.)');
  return s;}};
let t=0;
CAAPORA_MOD({id:'aurora',ligar(){trocaShader(SH);},desligar(){trocaShader(null);},ganchos:{passo(dt){t-=dt;if(t>0||F.env.dayl>.45||F.rain>.3)return;t=.16;const c=F.cam,a=Math.random()*6.28,r=4+Math.random()*16,x=c[0]+Math.sin(a)*r,z=c[2]+Math.cos(a)*r,y=c[1]-2+Math.random()*7,v=Math.random()<.6;if(lightAt(x,y,z)[0]<.9)return;addPart({x,y,z,s:.045+Math.random()*.04,r:v?.35:.75,g:v?1:.45,b:v?.7:1,a:.9,l:4,L:4,vx:(Math.random()-.5)*.5,vy:.12+Math.random()*.2,vz:(Math.random()-.5)*.5,gr:0});}}});
})();
