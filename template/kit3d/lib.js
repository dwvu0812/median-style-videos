/* kit3d/lib.js — the common ground of every 3D object: noise, shapes, light, floor, camera, film look.
 * An object file (objects/*.js) only says WHAT IT LOOKS LIKE: its shape (map) and its surface (surface). How: TU-DUNG-VAT-3D.md */
(function () {
  const K = (window.KIT3D = { objects: {} });
  K.common = `precision highp float; out vec4 O;
uniform vec2 R; uniform float T, AA; uniform vec3 RO, TA, SKIN, BGA, BGB, BGL, BGR, GLOW;
#define PI 3.14159265
float h11(float n){ return fract(sin(n*127.1)*43758.5453); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float gn(vec2 p){ vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
  #define G(o) dot(h22(i+o)*2.-1.,f-o)
  return mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y); }
float fbm(vec2 p){ return gn(p)*.6+gn(p*2.03+7.)*.3+gn(p*4.1+3.)*.15; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float gs(float x,float w){ x/=w; return exp(-x*x); }


// ---- shapes: distance from point p to the thing. negative = inside ----
float ball(vec3 p,float r){ return length(p)-r; }
float egg(vec3 p,vec3 r){ float k=length(p/r); return (k-1.)*min(r.x,min(r.y,r.z)); }
float brick(vec3 p,vec3 b,float round_){ vec3 q=abs(p)-b+round_; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-round_; }
float rod(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
float cone2(vec3 p,vec3 a,vec3 b,float ra,float rb){ vec3 q=p-a,d=b-a; float h=clamp(dot(q,d)/dot(d,d),0.,1.); return (length(q-d*h)-mix(ra,rb,h))*.9; }
float can(vec3 p,float r,float h,float round_){ vec2 q=vec2(length(p.xz),abs(p.y))-vec2(r,h)+round_; return min(max(q.x,q.y),0.)+length(max(q,0.))-round_; }
float ring(vec3 p,float R1,float r){ return length(vec2(length(p.xz)-R1,p.y))-r; }
float join(float a,float b,float k){ return smin(a,b,k); }            // melt two shapes together
float carve(float a,float b,float k){ return -smin(-a,b,k); }        // cut b out of a, with a soft edge
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float groove(float x,float w){ return gs(x,w); }                       // 1 at the line x=0, fading over w
float lumps(vec3 p){ return (gn(p.xy+p.z*.31)+gn(p.yz+17.+p.x*.31)+gn(p.zx+41.+p.y*.31))*.62; } // bumpy noise that looks right from every side
float cracks3(vec3 p,float sharp){ return pow(1.-clamp(abs(lumps(p))*sharp,0.,1.),2.); }
float cracks(vec2 p,float sharp){ return pow(1.-clamp(abs(gn(p))*sharp,0.,1.),2.); }
// a blurred bathroom: big window on the left, warm wall lamp on the right, teal tiles
float box(vec2 p,vec2 b,float s){ vec2 d=abs(p)-b; return smoothstep(s,-s,max(d.x,d.y)); }
vec3 env(vec3 d,float sharp){ 
  float up=d.y*.5+.5; vec3 c=mix(vec3(.045,.10,.115),vec3(.20,.33,.35),smoothstep(.25,.95,up));
  float az=atan(d.x,d.z), el=asin(clamp(d.y,-1.,1.)); float s=mix(.28,.05,sharp);
  c+=vec3(1.,.97,.90)*7.*box(vec2(az+1.18,el-.52),vec2(.34,.52),s)*(1.-.55*sharp*(gs(az+1.18,.03)+gs(el-.55,.03)));
  c+=vec3(1.,.62,.34)*1.5*box(vec2(az-1.55,el-.35),vec2(.22,.5),s);
  c+=vec3(.55,.8,.9)*.9*box(vec2(az-2.6,el-.6),vec2(.5,.3),s);
  return c; }
vec3 backdrop(vec2 uv){ // what is behind the hand, very out of focus
  vec3 c=mix(BGA,BGB,smoothstep(-.9,1.1,uv.y+uv.x*-.35));
  c+=BGL*gs(length((uv-vec2(-.62,.62))*vec2(1.,.62)),.52);
  c+=BGR*gs(length(uv-vec2(.62,.30)),.34);
  for(int i=0;i<11;i++){ float f=float(i); vec2 q=vec2(h11(f+1.)*1.5-.75,h11(f+31.)*1.7-.45)+.012*vec2(sin(T*.5+f),cos(T*.4+f)); float r=mix(.035,.085,h11(f+61.)); float d=length(uv-q);
    c+=mix(vec3(1.,.72,.42),vec3(.5,.85,.9),h11(f+91.))*.032*smoothstep(r,r*.82,d)*(.6+.5*smoothstep(r*.5,r,d)); }
  return c; }

vec3 tone(vec3 x){ x*=.86; x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.),vec3(1./2.2)); }
`;
  K.main = `
void main(){ vec3 c=vec3(0.); int n=int(AA); for(int j=0;j<n;j++) for(int i=0;i<n;i++){ vec2 o=(vec2(i,j)+.5)/AA-.5; vec2 uv=(gl_FragCoord.xy+o-.5*R)*2./R.y; c+=tone(min(max(scene(uv),0.),6.)); } c/=AA*AA; c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.90);
  vec2 u=gl_FragCoord.xy/R; c*=mix(.72,1.,pow(16.*u.x*(1.-u.x)*u.y*(1.-u.y),.22)); c=mix(c,c*c*(3.-2.*c),.25); c+=(h22(gl_FragCoord.xy+T*61.).x-.5)*.012; O=vec4(c,1.); }`;
  // ---- the renderer that ready-made light gives to a new object ----
  K.stage = `
struct Mat { vec3 col; float rough; float metal; float soft; vec3 glow; };
uniform float FLOOR, FY;
float map(vec3 p,bool fine); Mat surface(vec3 p,vec3 n);
vec3 norm(vec3 p,float e){ vec2 k=vec2(1,-1); return normalize(k.xyy*map(p+k.xyy*e,true)+k.yyx*map(p+k.yyx*e,true)+k.yxy*map(p+k.yxy*e,true)+k.xxx*map(p+k.xxx*e,true)); }
float hit(vec3 ro,vec3 rd,float t,float tm,int n,bool fine,float eps){ for(int i=0;i<n;i++){ float d=map(ro+rd*t,fine); if(d<eps) return t; t+=d*.75; if(t>tm) break; } return -1.; }
float shade(vec3 ro,vec3 rd,float k){ float r=1.,t=.06; for(int i=0;i<30;i++){ float d=map(ro+rd*t,t<.8); r=min(r,.5+.5*k*d/t); if(r<0.) break; t+=clamp(d*.8,.035,.7); if(t>12.) break; } r=max(r,0.); return r*r*(3.-2.*r); }
const vec3 KEY=vec3(-.75,.60,.36);
vec3 lit(vec3 p,vec3 rd,float px,bool full){
  vec3 n=norm(p,max(.008,px)), v=-rd, kl=normalize(KEY), rl=normalize(vec3(.92,.32,-.28)); Mat m=surface(p,n);
  float sh=shade(p+n*.03,kl,6.), nk=dot(n,kl); vec3 wrap=vec3(.36,.19,.13)*m.soft; vec3 dif=clamp((nk+wrap)/(1.+wrap),0.,1.)*sh;
  float ao=0.,sc=1.; for(int i=1;i<=5;i++){ float h=.05*float(i*i)*.62+.02; ao+=(h-map(p+n*h,true))*sc; sc*=.58; } ao=clamp(1.-1.15*ao,0.,1.);
  vec3 b=m.col*(1.-m.metal), c=b*vec3(1.,.94,.83)*2.55*dif+b*ao*(mix(vec3(.08,.10,.105),vec3(.24,.30,.32),n.y*.5+.5)+vec3(.17,.15,.14)*max(n.z,0.))+b*vec3(1.,.66,.45)*1.1*max(dot(n,rl),0.);
  float fr=pow(1.-max(dot(n,v),0.),5.); vec3 f0=mix(vec3(.04),m.col,m.metal), F0=f0+(1.-f0)*fr*(1.-m.rough*.7); vec3 h=normalize(kl+v); float pw=mix(900.,8.,sqrt(m.rough));
  c+=F0*env(reflect(rd,n),1.-m.rough)*ao*(.35+.65*sh)*mix(1.,.45,m.rough); c+=F0*vec3(1.,.97,.92)*pow(max(dot(n,h),0.),pw)*(pw+8.)*.05*sh*step(0.,nk);
  return c+m.glow; }
vec3 roadLit(vec3 p,vec3 rd,vec3 bg,float px){ // wet asphalt with puddles
  float near=smoothstep(.10,.02,px), pud=smoothstep(-.10,.16,fbm(p.xz*.23+3.)); vec2 e=vec2(.02,0.); vec2 q=p.xz*7.; vec2 g=vec2(gn(q+e*7.)-gn(q),gn(q+e.yx*7.)-gn(q))/e.x*.055*(1.-pud)*near;
  vec2 rp=vec2(gn(p.xz*2.1+vec2(T*1.4,T)),gn(p.xz*2.1+40.-vec2(T,T*1.3)))*.05*pud; vec3 n=normalize(vec3(-g.x+rp.x,1.,-g.y+rp.y)); 
  vec3 col=vec3(.030,.032,.036)*(1.+1.1*gn(q*1.7)+.5*gn(q*.3)); float sh=shade(p+vec3(0.,.03,0.),normalize(KEY),5.), ao=clamp(map(p+vec3(0.,.12,0.),false)*2.2+.15,0.,1.);
  vec3 c=col*(vec3(1.,.94,.83)*2.4*sh+.5)*mix(.35,1.,ao); vec3 r=reflect(rd,n); r.y=abs(r.y); float fr=mix(.10,.05,pud)+.9*pow(1.-max(dot(n,-rd),0.),4.); vec3 rc=mix(env(r,.6)*.5,bg,.35); float t=hit(p+vec3(0.,.03,0.),r,.04,18.,46,false,.03); if(t>0.) rc=lit(p+r*t,r,.05,false);
  return mix(c,rc,clamp(fr*mix(.55,1.15,pud),0.,1.)); }
vec3 scene(vec2 uv){
  vec3 ww=normalize(TA-RO),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww),rd=normalize(uv.x*uu+uv.y*vv+4.*ww); float D=length(TA-RO), px=D/4.*2./R.y; vec3 bg=backdrop(uv);
  float tf=FLOOR>.5&&rd.y<0.?(FY-RO.y)/rd.y:1e3; float t=hit(RO,rd,max(D-12.,.5),min(D+14.,tf),160,true,px*.35);
  vec3 c=bg; if(t>0.) c=lit(RO+rd*t,rd,px,true); else if(tf<1e3){ vec3 q=RO+rd*tf; c=mix(roadLit(q,rd,bg,px),bg,smoothstep(5.,30.,-q.z)); }
  return over(c,uv,rd,D); }
`;
  K.program = (gl, frag) => {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { const log = gl.getShaderInfoLog(o), L = s.split("\n"), m = /ERROR: \d+:(\d+)/.exec(log); throw new Error("Lỗi trong GLSL: " + log.trim() + (m ? "\n   dòng đó là: " + (L[m[1] - 1] || "").trim().slice(0, 240) : "")); } return o; };
    const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, "#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }")); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, "#version 300 es\n" + frag)); gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    const u = {}, N = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); for (let i = 0; i < N; i++) { const q = gl.getActiveUniform(P, i); u[q.name.replace("[0]", "")] = [gl.getUniformLocation(P, q.name), q.type, q.size]; }
    return (o, w, h) => { gl.useProgram(P); for (const n in u) { const [loc, ty, size] = u[n], v = o[n]; if (v === undefined) continue; if (ty === gl.FLOAT) size > 1 ? gl.uniform1fv(loc, v) : gl.uniform1f(loc, v); else if (ty === gl.FLOAT_VEC2) gl.uniform2fv(loc, v); else gl.uniform3fv(loc, v); }
      const band = Math.max(60, Math.ceil(h / 8)); for (let y = 0; y < h; y += band) { gl.scissor(0, y, w, band); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.flush(); } gl.finish(); };
  };
  /* K.add("ten", { knobs, cams, parts, floor, floorY, glsl })  — a new object. knobs: { name: [min, max, start] }; in GLSL each knob is a float with the same name.
   * parts: ["a","b"] + knobs with a 4th value 1 = one value per part (a float array in GLSL). full:true = the file brings its own scene() (only the hand). */
  K.add = (name, o) => { const decl = Object.keys(o.knobs || {}).map((k) => (o.knobs[k][3] ? `uniform float ${k}[${o.parts.length}];` : `uniform float ${k};`)).join(" "); const over = /vec3\s+over\s*\(/.test(o.glsl) ? "vec3 over(vec3 c,vec2 uv,vec3 rd,float D);\n" : "vec3 over(vec3 c,vec2 uv,vec3 rd,float D){ return c; }\n";
    K.objects[name] = { floor: 0, floorY: 0, parts: [], cams: {}, knobs: {}, ...o, name, frag: o.full ? K.common + decl + "\n" + o.glsl + K.main : K.common + decl + "\n" + over + K.stage + o.glsl + K.main }; };
})();
