// Shader "Neon Lager" para o Caapora: de dia, fim de tarde; de noite, neon. Zonolox Studios.
(()=>{
const mix=(a,b,t)=>a+(b-a)*t,m3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const T=(s,a,b)=>{if(!s.includes(a))return s;return s.split(a).join(b);};
const SH={id:'neonlager',
 env(E,{day,sy,sx,r}){const d=day;
  E.zen=m3([.045,.015,.15],[.27,.17,.50],d);E.hor=m3([.46,.07,.42],[1.02,.50,.26],d);E.glow=m3([.10,.02,.16],[.95,.36,.12],d);
  E.amb=m3([.34,.23,.54],[.66,.50,.60],d);E.sun=m3([.13,.06,.30],[.98,.54,.22],d);E.cl=m3([.42,.10,.48],[1.,.56,.50],d);
  if(r>0){E.hor=m3(E.hor,[.42,.26,.40],r*.6);E.sun=E.sun.map(v=>v*(1-r*.7));}
  if(sy>-.06){const n=Math.hypot(sx||.01,.24,.38),k=Math.hypot(sx,.38);const s=[sx/k*.94,.30,.38/k*.94];const l=Math.hypot(...s);E.light=E.sunDir=s.map(v=>v/l);}},
 glsl(s){
  // luz das tochas: âmbar de dia, rosa de noite
  s=T(s,'l+=vec3(1.18,.80,.46)*b','l+=mix(vec3(1.25,.50,1.05),vec3(1.30,.82,.36),smoothstep(.3,.6,uAmb.r))*b');
  // contorno neon na beirada dos blocos
  const fio='{highp vec2 g=fract(vUv.xy);highp float b=min(min(g.x,1.-g.x),min(g.y,1.-g.y));highp vec2 fw=fwidth(vUv.xy);highp float lw=max(.07,max(fw.x,fw.y)*1.1);c+=vNe*min(1.,.07/lw)*(1.-smoothstep(.0,lw,b))*(1.-vF)*(vW==1.||vW==2.||vW==3.?0.:1.)+vNe*.05*(1.-vF);}';
  s=T(s,'out vec3 vC;out vec3 vP;','out vec3 vC;out vec3 vP;out vec3 vNe;uniform vec3 uHor;'.replace('uniform vec3 uHor;',s.includes('LEVE')?'\n#ifndef LEVE\nuniform vec3 uHor;\n#endif\n':'uniform vec3 uHor;'));
  s=T(s,' int n=int(a2.w*255.+.5);',' {float q=.5+.5*sin(w.x*.11+w.z*.08+w.y*.22+uTime*.5);float nt=1.-smoothstep(.15,.75,uHor.g*1.6);vNe=mix(vec3(1.,.12,.72),vec3(.08,.80,1.),q)*nt*1.05*(1.-smoothstep(14.,52.,length(p.xz)));}\n int n=int(a2.w*255.+.5);');
  if(s.includes('in vec3 vLi;in vec3 vFg;in float vF;')){s=T(s,'in vec3 vLi;in vec3 vFg;in float vF;','in vec3 vLi;in vec3 vFg;in vec3 vNe;in float vF;');s=T(s,' o=vec4(mix(c,vFg,vF),1.);}','\n '+fio+'\n\n o=vec4(mix(c,vFg,vF),1.);}');}
  if(s.includes('in vec3 vL;in vec3 vC;in vec3 vP;flat in')){s=T(s,'in vec3 vL;in vec3 vC;in vec3 vP;flat in','in vec3 vL;in vec3 vC;in vec3 vP;in vec3 vNe;flat in');s=T(s,' c=tone(c*li);',' c=tone(c*li);\n '+fio+'\n');}
  // sol gigante listrado
  s=T(s,' float mn=dot(d,uMoonDir);',' if(sn>0.&&uStar<.99){float R=length(sp);float k=.5-(d.y-uSunDir.y)/.52;float ls=step(.42,k)*step(fract(k*11.),mix(.12,.62,clamp((k-.42)*1.8,0.,1.)));float a=smoothstep(.27,.264,R)*(1.-ls)*(1.-uStar)*(1.-uRain*.7);c=mix(c,mix(vec3(1.,.86,.38),vec3(1.,.26,.44),clamp(k,0.,1.)),a);c+=vec3(1.,.38,.20)*(1.-uStar)*smoothstep(.62,.25,R)*.22;}\n float mn=dot(d,uMoonDir);');
  s=T(s,'smoothstep(.052,.048,sq)*(1.-uStar)','0.');
  return s;}};
CAAPORA_MOD({id:'neonlager',ligar(){trocaShader(SH);},desligar(){trocaShader(null);},ganchos:{}});
})();
