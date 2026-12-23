/* kit3d/objects/hand.js — bàn tay nhìn từ phía lòng bàn tay, nước, da nhăn, dây thần kinh, mạch máu. Đơn vị: cm. Ngón tay chỉ lên +y, lòng bàn tay hướng về máy quay (+z). */
KIT3D.add("hand", {
  full: true, lookZ: 0.6, parts: ["index", "middle", "ring", "pinky", "thumb"],
  knobs: { wrinkle: [0, 1, 0, 1], swell: [-0.6, 1, 0, 1], curl: [0, 1, 0, 1], glow: [0, 1, 0, 1], nerve: [0, 1, 0, 1], cut: [0, 1, 0, 1], vessels: [0, 1, 0, 1], squeeze: [0, 1, 0, 1], press: [0, 1, 0], flow: [0, 1, 0], wet: [0, 1.2, 1], rise: [-9, 1, 0], waterLevel: [-6, 0, -3.35] },
  cams: { whole: { x: -1.05, y: 2.75, dist: 38, turn: 0, tilt: 11 }, tips: { x: -0.5, y: 5.55, dist: 20.5, turn: 0, tilt: 11 }, closeTips: { x: -0.1, y: 6.0, dist: 16, turn: 0, tilt: 9 }, indexMiddle: { x: -1.75, y: 5.7, dist: 15.5, turn: -4, tilt: 9 }, ringPinky: { x: 1.8, y: 4.9, dist: 15.5, turn: 4, tilt: 9 }, palm: { x: -0.6, y: -0.6, dist: 26, turn: 0, tilt: 14 }, fromLeft: { x: -0.6, y: 3.2, dist: 38, turn: -32, tilt: 13 }, fromRight: { x: -0.6, y: 3.2, dist: 38, turn: 32, tilt: 13 } },
  glsl: `uniform float WATER;
// finger i: base xyz, splay, | y of the two joints, length, half width
const vec4 FB[5]=vec4[5](vec4(-2.62,-.50,.0,.030),vec4(-.84,0.,.12,.004),vec4(.95,-.12,.04,-.020),vec4(2.58,-.95,-.05,-.050),vec4(-2.75,-4.75,.45,.47));
const vec4 FL[5]=vec4[5](vec4(2.55,4.75,7.15,.84),vec4(2.95,5.45,8.0,.88),vec4(2.7,5.05,7.5,.83),vec4(2.0,3.7,5.85,.71),vec4(1.5,3.75,6.35,.92));
const float CV[5]=float[5](.0200,.0150,.0215,.0330,.012);

vec3 toF(vec3 p,int i){ vec4 b=FB[i]; p-=b.xyz; float c=cos(b.w),s=sin(b.w); p.xy=mat2(c,-s,s,c)*p.xy; // splay
  float y=max(p.y,0.); p.z-=CV[i]*(1.+2.4*curl[i])*y*y*(1.+.18*sin(T*1.3+float(i)*1.7)); return p; }

// the water wrinkles: long, wandering, forking valleys with puffy skin in between. 0 = flat, -1 = valley floor
vec2 wr(vec2 q,float id){ // q = (arc, y)
  vec2 wv=vec2(gn(q*vec2(.9,.55)+id*9.),gn(q*vec2(.8,.6)+id*5.+40.));
  vec2 u=vec2(q.x/.285,q.y/1.15)+wv*vec2(1.25,.55)+id*17.3;
  float n=abs(gn(u)); float v=pow(1.-clamp(n*3.1,0.,1.),2.1);
  float n2=abs(gn(u*vec2(1.9,1.7)+31.)); float v2=pow(1.-clamp(n2*3.4,0.,1.),2.);
  return vec2(-v-.33*v2*(1.-v), smoothstep(.0,.38,n)); }

float arcOf(vec3 p,vec4 L,float r){ float a=atan(p.x,p.z); return mix(a*r,p.x*1.12,smoothstep(L.z-L.w*1.9,L.z-L.w*.75,p.y)); }
// surface relief of a finger, in cm (added outward)
float relief(vec3 p,int i,float r){ float W=wrinkle[i], SW=swell[i];
  vec4 L=FL[i]; float id=float(i), a=atan(p.x,p.z), arc=arcOf(p,L,r); float pal=smoothstep(1.75,.85,abs(a)), cr=smoothstep(1.75,.55,abs(a))*(.75+.6*gn(vec2(arc*1.7,id*7.+p.y*.4)));
  float h=0.;
  // joint creases
  float bow=.10*cos(a*1.3)+.035*gn(vec2(arc*2.,id*3.));
  h-=cr*(.038*gs(p.y-L.y-.04-bow+.08,.032)+.030*gs(p.y-L.y-.04-bow+.08,.13));
  h-=cr*.016*gs(p.y-L.y+.17-bow*.4,.026);
  h-=cr*(.040*gs(p.y-L.x-.09-bow*.7+.06,.034)+.030*gs(p.y-L.x-.02-bow*.7+.06,.16)); h-=cr*.028*gs(p.y-L.x+.14-bow*.3+.06,.03);
  h-=cr*.034*gs(p.y-.30-bow*.5,.05);
  // fine cross lines everywhere on the palm side
  h-=pal*.006*pow(1.-clamp(abs(gn(vec2(arc*1.6+id*5.,p.y*4.6)))*4.,0.,1.),2.);
  if(W>.001){
    float tipm=smoothstep(L.y+.12,L.y+.75,p.y), mid=smoothstep(L.x+.25,L.x+.8,p.y)*smoothstep(L.y-.15,L.y-.6,p.y), low=smoothstep(.4,.9,p.y)*smoothstep(L.x-.2,L.x-.7,p.y);
    float m=pal*(tipm*mix(1.,.45,smoothstep(L.z-.45,L.z-.05,p.y))+.34*mid+.16*low); float g=clamp(W*1.5-.5*(1.-gn(vec2(arc,p.y)*.8+id)*1.2)*(1.-W),0.,1.);
    vec2 w=wr(vec2(arc,p.y),id); h+=m*g*(1.-.35*clamp(SW,0.,1.))*(.074*w.x+.036*w.y); }
  return h; }

float nail(vec3 p,int i){ vec4 L=FL[i]; float g=L.w/.85; vec3 q=p-vec3(0.,L.z-.665,-.32*g); q.z+=.62*q.x*q.x; vec3 r=vec3(.46*g,.66,.06); float k=length(q/r); return (k-1.)*.075*mix(1.,4.,smoothstep(1.,3.,k)); }
float fing(vec3 q,int i,bool det){
  vec3 p=toF(q,i); vec4 L=FL[i]; float w=L.w;
  float cap=length(p-vec3(0.,clamp(p.y,-1.,L.z-w),0.))-w; if(cap>1.15) return cap-.4;
  float SW=swell[i], y=p.y, pd=(L.y+L.z)*.5+.02;
  float sw=1.+SW*(.33-.21*gs(y-L.x,.30)-.19*gs(y-L.y,.28));
  float b1=gs(y-(L.x*.52),L.x*.42), b2=gs(y-(L.x+L.y)*.5,(L.y-L.x)*.36), b3=gs(y-pd+.12,(L.z-L.y)*.44);
  float rx=(w*mix(1.05,.84,clamp(y/L.z,0.,1.))+.02*b1+.03*b2+.085*b3+.05*gs(y-L.x,.5)+.025*gs(y-L.y,.4))*sw;
  float rp=(w*mix(.90,.70,clamp(y/L.z,0.,1.))+.10*b1+.13*b2+.22*b3)*sw, rd=w*mix(.92,.62,clamp(y/L.z,0.,1.));
  float rz=mix(rd,rp,smoothstep(-.35,.35,p.z/w));
  float cy=L.z-w*1.16, e=max(y-cy,0.)/(L.z-cy)+max(-y-.1,0.)/1.15;           // rounded end
  vec3 s=vec3(p.x/rx,e,p.z/rz); float k=length(s);
  float d=(k-1.)*min(rx,rz); 
  if(det&&d<.35) d-=relief(p,i,rx);
  if(press>.001){ float zc=w*mix(1.35,.60,press*smoothstep(L.y-.5,L.y+.35,y)); d=-smin(-d,-(p.z-zc)*.95,.07); }
  return min(d,nail(p,i)); }

float ell(vec3 p,vec3 r){ float k=length(p/r); return (k-1.)*min(r.x,min(r.y,r.z)); }
float palm(vec3 p){ float SW=(swell[0]+swell[1]+swell[2]+swell[3]+swell[4])*.2;
  vec3 q=p-vec3(-.05,-5.0,-.15); vec3 b=vec3(2.72,3.9,.35)+vec3(.25,0.,.35)*SW; q=abs(q)-b; float d=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.95;
  d=smin(d,ell(p-vec3(-2.35,-5.1,.65),vec3(1.75,2.7,1.2)),1.);
  d=smin(d,ell(p-vec3(2.5,-5.8,.55),vec3(1.5,3.0,1.1)),1.);
  d=smin(d,ell(p-vec3(-1.95,-1.35,.45),vec3(1.25,.95,.85)),.7); d=smin(d,ell(p-vec3(.1,-1.2,.5),vec3(1.15,.95,.85)),.7); d=smin(d,ell(p-vec3(2.1,-1.75,.4),vec3(1.3,1.0,.85)),.7);
  if(d<.4&&p.z>0.){ float c1=p.y+2.55-.10*p.x-.09*p.x*p.x+.05*gn(p.xy*2.), c2=p.y+3.6+.30*p.x+.03*p.x*p.x;
    d+=.07*gs(c1,.07)*smoothstep(-2.6,-1.6,p.x)+.06*gs(c2,.07)+.006*pow(1.-clamp(abs(gn(p.xy*2.4))*4.,0.,1.),2.); }
  return d; }

vec3 HP(vec3 p){ p.y-=rise; float a=.035*sin(T*.9)-.03; float c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; return p; }
float hand(vec3 w,bool det){ vec3 p=HP(w); float d=1e3; 
  float bb=length(max(abs(p-vec3(-.6,-.6,2.1))-vec3(5.4,9.4,3.6),0.)); if(bb>1.5) return bb;
  float g=1e3; for(int i=0;i<4;i++) g=min(g,fing(p,i,det)); 
  d=smin(palm(p),g,.55); d=smin(d,fing(p,4,det),.6); return d; }

float wave(vec2 p){ float t=T; float d=length((p-vec2(-.2,.3))*vec2(.62,1.)); 
  return .035*sin(dot(p,vec2(.9,.5))*1.3+t*1.7)+.028*sin(dot(p,vec2(-.6,1.1))*1.9-t*2.1)+.05*sin(d*3.6-t*6.)*exp(-d*.24)*smoothstep(1.5,3.,d)+.05*fbm(p*.9+vec2(t*.35,-t*.2)); }
vec3 wnor(vec2 p,float k){ vec2 e=vec2(.03,0.); float h=wave(p); return normalize(vec3(-(wave(p+e.xy)-h)/e.x*k,1.,-(wave(p+e.yx)-h)/e.x*k)); }

vec3 nor(vec3 p,float e){ vec2 k=vec2(1,-1); return normalize(k.xyy*hand(p+k.xyy*e,true)+k.yyx*hand(p+k.yyx*e,true)+k.yxy*hand(p+k.yxy*e,true)+k.xxx*hand(p+k.xxx*e,true)); }
float march(vec3 ro,vec3 rd,float t,float tm,int n,bool det,float eps){ for(int i=0;i<n;i++){ float d=hand(ro+rd*t,det); if(d<eps) return t; t+=d*.72; if(t>tm) break; } return -1.; }
float shadow(vec3 ro,vec3 rd,float k){ float r=1.,t=.06; for(int i=0;i<30;i++){ float d=hand(ro+rd*t,t<.8); r=min(r,.5+.5*k*d/t); if(r<0.) break; t+=clamp(d*.8,.035,.6); if(t>9.) break; } r=max(r,0.); return r*r*(3.-2.*r); }

// which finger is under a point + its own coordinates
vec4 fuv(vec3 w,out int id){ vec3 p=HP(w); float b=1e3; id=-1; vec4 o=vec4(0.); for(int i=0;i<5;i++){ float d=fing(p,i,false); if(d<b){ b=d; vec3 q=toF(p,i); id=i; o=vec4(q.x,q.y,q.z,d); } } if(palm(p)<b-.05){ id=-1; o=vec4(p,b); } return o; }

// water beads sitting on the skin: x = height, y = mask
vec2 beads(vec2 q,float id,float cell,float seed,float keep){ vec2 g=q/cell; vec2 best=vec2(0.); for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 c=floor(g)+vec2(i,j); vec2 r=h22(c+seed+id*13.); vec2 r2=h22(c+seed*3.+id*29.+5.); if(r2.x>keep) continue; 
    vec2 o=(c+.2+.6*r)*cell; vec2 d=(q-o)*vec2(1.,mix(.72,1.,r2.y)); d.x+=.05*cell*gn(q*6.+c); float rad=cell*mix(.12,.36,r2.y*r2.y)*wet; float k=length(d)/max(rad,1e-3); if(k<1.) best=max(best,vec2(sqrt(1.-k*k)*rad*.62,smoothstep(1.,.86,k))); } return best; }


// the nerve of finger i, drawn on the plane of the hand: x = distance, y = length from the wrist
vec2 nerveLine(vec2 p,int i){ p+=.06*sin(p.yx*vec2(2.3,1.9)+float(i)); vec4 b=FB[i]; vec2 a=i==2||i==3?vec2(1.95,-7.5):vec2(-.35,-7.5), m=i==2||i==3?vec2(1.95,-1.75):i==4?b.xy:vec2(-.55,-2.5), e=b.xy+vec2(-sin(b.w),cos(b.w))*(FL[i].z-.75); vec2 o=vec2(1e3,0.); float l=0.;
  for(int j=0;j<3;j++){ vec2 u=j==0?a:j==1?m:b.xy, v=j==0?m:j==1?b.xy:e; vec2 q=p-u,d=v-u; float n=length(d); if(n<.01) continue; float h=clamp(dot(q,d)/(n*n),0.,1.), k=length(q-d*h); if(k<o.x) o=vec2(k,l+h*n); l+=n; } return o; }
vec3 inside(vec3 col,vec3 p,vec3 q,vec2 uv,int id,vec4 L){
  float nm=0.,vm=id>=0?vessels[id]:0.; for(int i=0;i<5;i++) nm=max(nm,nerve[i]); col*=mix(vec3(1.),vec3(.40,.30,.34),max(nm*.75,vm));
  if(vm>.001){ float s=squeeze[id], y=q.y, beat=1.+.10*(1.-s)*sin(T*7.-y*1.5), w=mix(.078,.024,s)*beat, x=uv.x+.10*sin(y*1.9+float(id)*2.)+.03*sin(y*5.3); float m=smoothstep(.1,.9,y)*smoothstep(L.z-.15,L.z-.7,y)*smoothstep(1.5,1.1,abs(uv.x/L.w));
    float d=min(abs(x-.30),abs(x+.30)); vec2 vq=vec2(uv.x*1.5,y*.85)+float(id)*7.3+.25*vec2(gn(uv*2.1),gn(uv*2.1+9.)); vec2 ge=vec2(.02,0.); float v0=gn(vq); float gr=length(vec2(gn(vq+ge)-v0,gn(vq+ge.yx)-v0))/.02; d=min(d,abs(v0)/(gr*1.2+.35)+.018); float c=smoothstep(w,w*.45,d), g=gs(d,w*2.2+.03); 
    float cell=.5+.5*sin(y*3.2-T*mix(9.,2.,s)); col=mix(col,mix(vec3(.78,.035,.03),vec3(.34,.05,.07),s*.7),c*vm*m*.92); col+=vec3(1.,.10,.05)*(g*.30+c*cell*.45)*vm*m*mix(1.,.45,s); }
  for(int i=0;i<5;i++){ float on=nerve[i]; if(on<.001) continue; vec2 l=nerveLine(p.xy,i); float c=cut[i], far=smoothstep(-2.42,-2.18,p.y), ln=smoothstep(.10,.045,l.x), gap=1.-c*gs(p.y+2.3,.20)*1.0; float pul=.55+1.6*pow(.5+.5*sin(l.y*1.7-T*8.5),6.);
    col=mix(col,vec3(.17,.16,.17),ln*c*far*.85*on*gap); float live=on*mix(1.,1.-c,far)*gap; col=mix(col,vec3(1.,.74,.20)*pul,ln*live); col+=vec3(1.,.55,.08)*gs(l.x,.22)*.34*pul*live;
    if(c>.001&&i>=2&&i<4){ float e=min(length(p.xy-vec2(1.95,-2.08)),length(p.xy-vec2(1.95,-2.54))); col+=vec3(1.,.13,.04)*gs(e,.17)*c*(1.2+.8*sin(T*15.)); } }
  return col; }

vec3 skin(vec3 p,vec3 rd,float px,bool full){
  int id; vec4 f=fuv(p,id); float W=id>=0?wrinkle[id]:0., SW=id>=0?swell[id]:(swell[0]+swell[1]+swell[2]+swell[3]+swell[4])*.2; vec3 q=f.xyz; float a=atan(q.x,q.z); vec4 L=id>=0?FL[id]:vec4(1.); vec2 uv=id>=0?vec2(arcOf(q,L,L.w),q.y):q.xy; bool nl=id>=0&&nail(q,id)<f.w+.012&&q.z<.05; float fid=float(id);
  float e=max(.012,px*1.2); vec3 n=nor(p,e), n0=n; vec3 v=-rd;
  // tangent frame for the fine bump
  vec3 tx=normalize(cross(vec3(0,1,0),n)), ty=cross(n,tx);
  float tip=id>=0?smoothstep(L.y-.2,L.y+1.1,q.y):0.;
  // finger-print ridges + pores
  float fade=smoothstep(.030,.008,px); 
  if(full){ vec2 c=vec2(uv.x,(uv.y-(id>=0?(L.y+L.z)*.5-.1:0.))); float wob=.16*gn(uv*1.7+fid*3.);
    #define FP(u) sin(6.2832/.052*(id>=0&&tip>.3? length((u)*vec2(1.25,.8)+vec2(0.,.18))+wob : (u).y+.35*(u).x*(u).x+wob))
    float h0=FP(c), hx=FP(c+vec2(.004,0.)), hy=FP(c+vec2(0.,.004)); n=normalize(n-(tx*(hx-h0)+ty*(hy-h0))*.055*fade);
    vec2 m=vec2(gn(uv*34.),gn(uv*34.+50.)); n=normalize(n+(tx*m.x+ty*m.y)*.10*smoothstep(.05,.012,px)); }
  // wrinkles again, as colour
  float val=0.; if(id>=0){ float m=smoothstep(L.y+.12,L.y+.75,q.y)+.42*smoothstep(L.x+.25,L.x+.8,q.y)*smoothstep(L.y-.15,L.y-.6,q.y); val=clamp(-wr(uv,fid).x,0.,1.)*W*m*smoothstep(2.1,1.1,abs(a)); }
  vec3 alb=vec3(.590,.345,.240); alb=mix(alb,vec3(.640,.285,.225),.6*tip); alb*=1.+.16*fbm(uv*1.1+fid*4.)+.07*gn(uv*6.); alb=mix(alb,alb*vec3(1.05,.86,.82),smoothstep(-.1,.5,gn(uv*2.3+9.)));
  alb=mix(alb,vec3(.74,.50,.40),.34*W*tip*(1.-val));       // soaked skin goes pale on the ridges
  alb=mix(alb,alb*vec3(.80,.50,.46),clamp(val*.75,0.,1.)); // and red in the folds
  if(id>=0){ float jc=gs(uv.y-L.y-.02,.10)+gs(uv.y-L.x-.02,.13)+gs(uv.y-.1,.1); alb=mix(alb,alb*vec3(.90,.62,.56),.45*clamp(jc,0.,1.)); }
  alb=mix(alb,alb*vec3(.95,1.02,1.05)+vec3(.03,.03,.03),.5*clamp(SW,0.,1.)); if(nl){ alb=vec3(.70,.57,.50); n=n0; }
  alb*=SKIN;
  // beads
  vec2 bd=vec2(0.); vec3 nb=n; if(full){ vec2 sl=vec2(0.,T*.10); 
    #define BD(u) max(beads((u)+vec2(0.),fid,.62,3.,.42),beads(u,fid,.27,11.,.33))
    bd=BD(uv); if(bd.y>0.){ float ee=.006; vec2 b1=BD(uv+vec2(ee,0.)),b2=BD(uv+vec2(0.,ee)); nb=normalize(n0-(tx*(b1.x-bd.x)+ty*(b2.x-bd.x))/ee*.9); } }
  // light
  vec3 kl=normalize(vec3(-.88,.55,.36)), rl=normalize(vec3(.92,.32,-.28)), fl=normalize(vec3(.35,.25,1.));
  float sh=shadow(p+n0*.03,kl,5.), shr=full?shadow(p+n0*.03,rl,7.):1.;
  float nk=dot(n,kl), nks=dot(normalize(mix(n0,n,.35)),kl);
  vec3 wrap=vec3(.36,.19,.13); vec3 dif=clamp((vec3(nks)+wrap)/(1.+wrap),0.,1.); dif=mix(vec3(max(nk,0.)),dif,vec3(.85,.6,.5)); 
  vec3 shc=vec3(pow(sh,.72),pow(sh,1.02),pow(sh,1.12));
  float ao=0.,sc=1.; for(int i=1;i<=5;i++){ float h=.05*float(i*i)*.62+.02; ao+=(h-hand(p+n0*h,true))*sc; sc*=.58; } ao=clamp(1.-1.15*ao,0.,1.); vec3 aoc=pow(vec3(ao),vec3(.72,1.12,1.25));
  float th=clamp(hand(p+rl*.55-n0*.1,false)*1.6+.55,0.,1.); 
  vec3 col=alb*(vec3(1.,.94,.83)*2.55*dif*shc);
  col+=alb*aoc*(mix(vec3(.08,.10,.105),vec3(.20,.27,.29),n.y*.5+.5)+vec3(.17,.15,.14)*max(dot(n,fl),0.));
  col+=alb*vec3(1.,.66,.45)*1.1*max((dot(n,rl)+.25)/1.25,0.)*shr;
  col+=vec3(.62,.10,.04)*.55*th*pow(clamp(1.+dot(rd,n0),0.,1.),2.2)*aoc;       // light bleeding through the edges
  col+=alb*vec3(.10,.24,.26)*max(-n.y,0.)*.7*aoc;                                // bounce from the water
  // wet skin: broad sheen + a sharper wet coat
  float fr=.028+.55*pow(1.-max(dot(n,v),0.),5.); vec3 rf=reflect(rd,n); 
  vec3 h=normalize(kl+v); float nh=max(dot(n,h),0.); col+=vec3(1.,.97,.92)*(.16*pow(nh,26.)+.34*pow(nh,150.))*sh*max(nk+.15,0.)*1.6;
  col+=env(rf,.0)*fr*ao*1.15*(.35+.65*sh); 
  { float zc=id>=0?L.w*mix(1.35,.60,press*smoothstep(L.y-.5,L.y+.35,q.y)):9.; float ct=press*smoothstep(zc-.075,zc-.015,q.z); col=mix(col,vec3(.90,.60,.46)*(.55+.45*sh),ct*.42);
    if(flow>.001&&id>=0){ float run=smoothstep(.35,.95,sin((q.y*3.1-T*9.)+3.*gn(uv*vec2(2.,.6)))*.5+.5); col=mix(col,vec3(.12,.50,.62)*(.45+1.5*run),smoothstep(.38,.80,val)*flow*.80); } }
  if(full){ vec3 hp=HP(p); if(hp.z>-.6) col=inside(col,hp,q,uv,id,L); }
  if(id>=0&&glow[id]>.001){ float g=glow[id]*smoothstep(-.2,.7,q.y); col=mix(col,col*.50+GLOW*.40,.62*g)+GLOW*g*(.13+1.9*pow(1.-max(dot(n0,v),0.),2.)); }
  if(bd.y>0.){ vec3 rb=reflect(rd,nb); float fb=.03+.8*pow(1.-max(dot(nb,v),0.),4.); vec3 inn=col*(.80+.55*max(dot(nb,-kl*vec3(1.,1.,-.3)),0.)); float sp=pow(max(dot(nb,normalize(kl+v)),0.),420.); 
    vec3 dc=inn+env(rb,1.)*fb*.8+vec3(1.)*sp*3.2*max(sh,.35); col=mix(col,dc,bd.y); }
  return col; }

vec3 shadeWater(vec3 p,vec3 rd,vec2 uv,float px){
  float hd=max(hand(p,false),0.); vec3 n=wnor(p.xz,.75); vec2 ed=vec2(.08,0.); if(hd<1.4){ vec2 g=vec2(hand(p+ed.xyy,false)-hd,hand(p+ed.yyx,false)-hd)/ed.x; n=normalize(n+vec3(g.x,0.,g.y)*1.1*exp(-hd*5.)); }
  float fr=.02+.98*pow(1.-max(dot(n,-rd),0.),5.); vec3 r=reflect(rd,n); r.y=abs(r.y);
  vec3 rc=env(r,.35)*.55; float t=march(p+vec3(0.,.05,0.),r,.05,16.,46,false,.03); if(t>0.){ rc=skin(p+vec3(0.,.05,0.)+r*t,r,.06,false); }
  vec3 q=refract(rd,n,1./1.33); vec3 deep=vec3(.012,.115,.125); vec3 bc=deep; t=march(p,q,.02,9.,46,false,.02); if(t>0.){ vec3 s=skin(p+q*t,q,.06,false); vec3 ab=exp(-t*vec3(.62,.20,.17)); bc=s*ab+deep*(1.-ab); }
  float ca=pow(1.-clamp(abs(gn(p.xz*1.1+T*.4)+.5*gn(p.xz*2.3-T*.5))*2.2,0.,1.),4.); bc+=vec3(.08,.22,.22)*ca*.30;
  vec3 c=mix(bc,rc,clamp(fr*1.25,0.,1.)); 
  c+=vec3(1.,.97,.9)*2.2*pow(max(dot(n,normalize(normalize(vec3(-.86,.58,-.5))-rd)),0.),260.);
  c+=vec3(.5,.7,.7)*.5*smoothstep(.10,.0,abs(hd-.05));
  if(press>.001){ vec2 b=beads(uv*5.2+vec2(0.,T*.05),0.,1.,3.,.55)+beads(uv*11.,2.,1.,8.,.4); float k=clamp(b.y,0.,1.)*press*.8; c=mix(c,c*1.12+vec3(.03,.05,.055)+vec3(.8)*smoothstep(.86,1.,b.x*6.)*.25,k*.6); c+=vec3(.5,.7,.75)*.05*press*smoothstep(.10,.0,abs(fract(uv.x*.55-uv.y*.3+.15)-.5)-.09); }
  return c; }

vec3 scene(vec2 uv){
  vec3 ww=normalize(TA-RO),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww); float FO=4.; vec3 rd=normalize(uv.x*uu+uv.y*vv+FO*ww);
  float D=length(TA-RO), px=D/FO*2./R.y;
  float tw=1e3; if(rd.y<0.&&WATER>.5){ tw=(waterLevel-RO.y)/rd.y; for(int i=0;i<3;i++){ vec3 q=RO+rd*tw; tw+=(waterLevel+wave(q.xz)*.8-q.y)/rd.y; } }
  vec3 bg=backdrop(uv); 
  float t=march(RO,rd,max(D-9.,.5),min(D+9.,tw),150,true,px*.35);
  vec3 c; if(t>0.&&t<tw) c=skin(RO+rd*t,rd,px,true); else if(tw<1e3){ vec3 q=RO+rd*tw; c=shadeWater(q,rd,uv,px); float far=smoothstep(4.,26.,-q.z); c=mix(c,bg,far); } else c=bg;
  if(press>.001){ vec2 b=beads(uv*5.2+vec2(0.,T*.05),0.,1.,3.,.55)+beads(uv*11.,2.,1.,8.,.4); float k=clamp(b.y,0.,1.)*press*.8; c=mix(c,c*1.12+vec3(.03,.05,.055)+vec3(.8)*smoothstep(.86,1.,b.x*6.)*.25,k*.6); c+=vec3(.5,.7,.75)*.05*press*smoothstep(.10,.0,abs(fract(uv.x*.55-uv.y*.3+.15)-.5)-.09); }
  return c; }

` });
