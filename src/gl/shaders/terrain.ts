export const vertex = /* glsl */ `
uniform float uTime,uProgress,uBand,uPulse,uDrift,uHeal;
uniform vec2 uMouse,uViewport;
attribute vec2 seed;
varying vec2 vUv;
varying float vHeight,vFog,vBand,vRow;
// Four simplex corners in a skewed 3D lattice.
vec3 gradient(vec3 i){
 vec3 h=fract(i*vec3(.1031,.11369,.13787));
 h+=dot(h,h.yxz+19.19);
 return normalize(fract((h.xxy+h.yzz)*h.zyx)*2.-1.+.0001);
}
float corner(vec3 i,vec3 x){float w=max(.6-dot(x,x),0.);return w*w*w*w*dot(gradient(i),x);}
float simplex(vec3 p){
 vec3 i=floor(p+dot(p,vec3(1./3.))), x=p-i+dot(i,vec3(1./6.));
 vec3 r=step(x.yzx,x),a=min(r,1.-r.zxy),b=max(r,1.-r.zxy);
 return 32.*(corner(i,x)+corner(i+a,x-a+1./6.)+corner(i+b,x-b+1./3.)+corner(i+1.,x-.5));
}
void main(){
 vUv=uv;
 float x=seed.x,z=seed.y,t=uTime*.28;
 float hero=1.-smoothstep(0.,1.,uProgress);
 float work=smoothstep(1.,2.,uProgress)*(1.-smoothstep(2.,3.,uProgress));
 float contact=smoothstep(2.,3.,uProgress);
 vec2 p=seed*2.-1.;
 float n=simplex(vec3(x*3.,z*1.9,t*.6));
 float wave=.09*sin(10.*x+z*5.+t)+.07*sin(6.*x-z*6.-t)+.115*n;
 float height=wave*(.38+.85*x);
 vec2 terrain=vec2(p.x*(1.04+z*.28),-.87+z*.31+height+.31*x*x);
 vec2 pos=mix(p,terrain,hero);
 pos.y+=work*.12*sin(x*9.+t+z*6.);
 float dist=length(pos-uMouse);
 pos.y+=.056*sin(dist*23.-t*9.)*exp(-dist*4.)*(1.-uDrift)*hero;
 pos=mix(pos,p*vec2(.36,.22)*(1.+.07*sin(3.*t)+uPulse),contact);
 pos+=uHeal*.4*vec2(n,cos(n*35.));
 vBand=work*max(0.,1.-abs(x-uBand)*8.)+contact*uPulse;
 vFog=mix(.06,.14+.38*(1.-z),hero)*smoothstep(0.,.1,z)*(1.-smoothstep(.84,1.,z));
 vHeight=clamp(.5+height*2.3,0.,1.);
 vRow=step(.94,fract(x*12.+.03));
 float size=mix(1.25,2.7,hero*(1.-z));
 gl_Position=vec4(pos+position.xy*size*2./uViewport,0.,1.);
}`;
export const fragment = /* glsl */ `
uniform vec3 uColorBg,uColorInk,uColorAccent;
varying vec2 vUv;
varying float vHeight,vFog,vBand,vRow;
void main(){
 float alpha=1.-smoothstep(.24,.5,length(vUv-.5));
 vec3 tint=mix(uColorInk,uColorAccent,min(1.,vHeight+.38+vBand));
 gl_FragColor=vec4(mix(uColorBg,tint,.92),alpha*min(1.,vFog+.035*vRow+vBand*.21));
 #include <colorspace_fragment>
}`;
