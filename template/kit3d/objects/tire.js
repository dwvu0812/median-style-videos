/* kit3d/objects/tire.js — lốp xe lăn trên đường ướt. Bánh xe quay quanh trục x, tâm ở (0, 1.6, 0), chạm đường ở y = -1.5. */
KIT3D.add("tire", {
  floor: 1, floorY: -1.5,
  knobs: { speed: [0, 1, 1], channel: [0, 1, 1] }, // speed: bánh quay + nước bắn; channel: nước chạy trong rãnh
  cams: { tire: { x: 0.1, y: 1.3, dist: 27, turn: 30, tilt: 9 }, tread: { x: 0, y: 0.5, dist: 19, turn: 14, tilt: 8 } },
  glsl: `
const vec3 C=vec3(0.,1.6,0.);
vec3 wheel(vec3 p){ p-=C; p.yz=rot(-T*5.2*speed)*p.yz; return p; }              // the turning wheel's own coordinates
float along(vec3 q){ return atan(q.y,q.z)*3.1; }                                   // cm around the tread
float grooves(vec3 q){ float x=abs(q.x), g=max(groove(x-.34,.065),groove(x-.88,.060)); 
  float s=along(q)+x*.75; float c=abs(fract(s/.649)-.5)*.649; g=max(g,(1.-smoothstep(.030,.062,c))*smoothstep(.34,.40,x)); float c2=abs(fract(along(q)/.3246-.0)-.5)*.3246; g=max(g,.45*(1.-smoothstep(.010,.026,c2))*smoothstep(.27,.22,x)); return g; }
float map(vec3 p,bool fine){ vec3 q=wheel(p); float r=length(q.yz);
  float d=brick(vec3(q.x,r-2.42,0.),vec3(1.32,.68,9.),.34); d=max(d,1.80-r);             // rubber: a rounded box swept around the axle
  if(fine&&d<.25){ float top=smoothstep(2.75,2.95,r); d+=.15*grooves(q)*top; d+=.02*groove(r-2.45,.03)+.02*groove(r-2.2,.02); }
  float rim=can(q.yxz,1.86,1.02,.08); rim=carve(rim,can(q.yxz-vec3(0.,1.15,0.),1.60,.42,.1),.08); float a=atan(q.y,q.z); vec3 h=q; h.yz=rot(-(floor(a/1.2566)+.5)*1.2566+1.5708)*q.yz; // five holes
  rim=carve(rim,length(h.yz-vec2(1.02,0.))-.36,.1); rim=join(rim,can(q.yxz-vec3(0.,.72,0.),.42,.2,.06),.12);
  return min(d,rim); }
Mat surface(vec3 p,vec3 n){ vec3 q=wheel(p); float r=length(q.yz); 
  if(r<1.84) return Mat(vec3(.62,.64,.67),.28,.95,0.,vec3(0.));
  float g=grooves(q)*smoothstep(2.75,2.95,r); vec3 c=vec3(.026,.027,.030)*(1.+.35*gn(q.xy*9.)); float ru=mix(.46,.60,smoothstep(2.6,3.,r));
  float run=smoothstep(.2,.9,.5+.5*sin(along(q)*4.+T*16.*speed+abs(q.x)*5.)), low=smoothstep(2.4,-1.2,p.y); vec3 w=vec3(.05,.55,.75)*(.35+1.1*run)*g*channel*low;
  return Mat(c,mix(ru,.08,g*channel*low),0.,0.,w); }
vec3 over(vec3 c,vec2 uv,vec3 rd,float D){                                         // spray thrown out by the grooves
  vec3 ww=normalize(TA-RO),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww);
  for(int i=0;i<64;i++){ float f=float(i), k=fract(T*1.45+h11(f+3.)), sd=h11(f+9.)<.5?-1.:1.; float a=h11(f+17.), b=h11(f+23.); 
    vec3 s=vec3(sd*(.5+.9*b),-1.42,.55-1.4*a)+vec3(sd*(1.6+3.2*a),(3.2+3.*b),1.6-4.2*b)*k*.62; s.y-=5.2*k*k*.62; if(s.y<-1.5) continue; vec3 q=s-RO; float z=dot(q,ww); vec2 u=vec2(dot(q,uu),dot(q,vv))*4./z; vec2 e=uv-u; e.y*=.72; float rr=(.004+.012*b*b)*(1.-.5*k)*33./D; float m=smoothstep(rr,rr*.55,length(e))*speed*(1.-k*.7);
    c=mix(c,vec3(.45,.66,.72)+vec3(.8)*smoothstep(rr*.5,0.,length(e-vec2(-.3,.3)*rr)),m*.75); }
  return c; }
` });
