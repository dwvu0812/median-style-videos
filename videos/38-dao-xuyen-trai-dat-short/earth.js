/* One fragment shader: the Earth cut in half, its glowing inside, the hole, space around it.
 * draw(u) is a pure function of its uniforms. Units: 1 = Earth radius. S = screen px per Earth radius. */
function Earth(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true, alpha: false });
  const VS = `#version 300 es
  in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;
  const FS = `#version 300 es
  precision highp float; out vec4 O;
  uniform float Xc, yTop, S, yaw, T, hw, blur, p, q, trail, dug, heat, dim, flash;
  float h1(float n){ return fract(sin(mod(n,9973.)*12.9898)*43758.5453); }
  float h2(vec2 v){ v=mod(v,4096.); vec3 k=fract(vec3(v.xyx)*.1031); k+=dot(k,k.yzx+33.33); return fract((k.x+k.y)*k.z); }
  float n2(vec2 v){ vec2 i=floor(v),f=fract(v); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 v,int k){ float s=0.,a=.5; mat2 m=mat2(.8,.6,-.6,.8); for(int i=0;i<k;i++){ s+=a*n2(v); v=m*v*2.03+17.; a*=.5; } return s; }
  float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f); }
  vec3 temp(float r){ // colour of the inside, from the middle out
    vec3 c=mix(vec3(1.,.985,.93),vec3(1.,.93,.70),smoothstep(0.,.19,r));
    c=mix(c,vec3(1.,.74,.25),smoothstep(.185,.25,r)); c=mix(c,vec3(.98,.50,.10),smoothstep(.25,.53,r));
    c=mix(c,vec3(.76,.235,.065),smoothstep(.535,.56,r)); c=mix(c,vec3(.47,.10,.055),smoothstep(.56,.88,r));
    c=mix(c,vec3(.29,.058,.055),smoothstep(.885,.91,r)); c=mix(c,vec3(.16,.04,.05),smoothstep(.91,.995,r)); return c; }
  // layers of rock rushing by: same look at any zoom, smeared by the real speed
  float streak(float u,float v){ float L=log2(S/210.),k=floor(L),f=L-k,s=0.,m=exp2(k);
    for(int i=0;i<12;i++){ float y=v+(float(i)/11.-.5)*blur, w=(n2(vec2(u*.9,y*m*.7))-.5)*.5; float yy=y*m+w;
      float a=n2(vec2(u*.5,yy))*.5+n2(vec2(u*1.1+9.,yy*2.7))*.3+n2(vec2(u*2.7+4.,yy*6.1))*.2, b=n2(vec2(u*.5,yy*2.))*.5+n2(vec2(u*1.1+9.,yy*5.4))*.3+n2(vec2(u*2.7+4.,yy*12.2))*.2; s+=mix(a,b,f); } return s/12.; }
  // sparks of light stuck to the wall: dots when you are slow, long lines when you are fast
  float lines(float u,float v,float n,float cell,float seed){ float L=log2(S/cell),k=floor(L),f=L-k,s=0.; float x=u*n,ix=floor(x),fx=abs(fract(x)-.5)*2.;
    for(int o=0;o<2;o++){ float m=exp2(k+float(o)),y=v*m+h1(ix+seed)*40.,hb=.5*blur*m+.012; for(int j=-2;j<=2;j++){ float iy=floor(y)+float(j),h=h2(vec2(ix+seed,iy)); if(h<.46){ float c=iy+.2+.6*h2(vec2(iy,ix+seed+3.)); s+=(1.-smoothstep(hb*.8,hb*1.15+.01,abs(y-c)))*(.35+h*2.)*(o==0?1.-f:f)*(.03/(.03+hb)+.22); } } }
    return s*exp(-fx*fx*7.); }
  vec3 space(vec2 f){ vec3 c=mix(vec3(.012,.016,.04),vec3(.03,.028,.07),fbm(f/900.+3.,4)); vec2 g=f/54.,i=floor(g); float r=h2(i+7.);
    if(r>.72){ vec2 o=vec2(h2(i+1.3),h2(i+5.1))*.7+.15; float d=length(fract(g)-o)*54.,b=pow(h2(i+9.7),3.); c+=vec3(.85,.9,1.)*exp(-d*d/(.8+2.2*b))*(.25+.75*b)*(.8+.2*sin(T*2.+r*90.)); } return c; }
  void main(){
    vec2 f=vec2(gl_FragCoord.x,1920.-gl_FragCoord.y); float dx=(f.x-Xc)/S, dy=(yTop-f.y)/S, hh=dx*dx+2.*dy+dy*dy; vec2 X=vec2(dx,1.+dy); float rr=sqrt(max(1.+hh,0.)), alt=hh/(1.+rr), px=1./S;
    float aa=1.5*px, cy=cos(yaw), sy=sin(yaw); vec3 c=space(f);
    // air glow outside
    float out_=max(alt,0.); float near=smoothstep(3e4,3e5,S); c+=vec3(.16,.42,1.)*(.75*exp(-out_*55.)+.16*exp(-out_*9.))*(.55+.45*smoothstep(-1.,.9,X.y-X.x*.5));
    c=mix(c,mix(vec3(.30,.55,.92),vec3(.62,.80,.98),smoothstep(0.,1500.,out_*S))*.92+space(f)*.15,near*(alt>0.?1.:0.));
    vec3 hot=vec3(1.,.5,.16);
    if(alt<aa){
      vec3 s; float zc=-X.x*sy/cy, zf=sqrt(max(0.,1.-rr*rr)); bool cut=zf*cy+X.x*sy>0.; float r2=1.+hh+zc*zc, r=sqrt(max(r2,0.)), rim=-(hh+zc*zc)/(1.+r); vec3 g;
      // the shell: ocean, cloud, sunlight from upper left
      vec3 P=vec3(X,zf); float lat=P.y; vec3 W=vec3(P.x*cy-P.z*sy,P.y,P.x*sy+P.z*cy);
      float cl=fbm(vec2(atan(W.z,W.x)*3.+T*.015,lat*5.)+fbm(W.xy*4.+T*.02,4)*1.6,6); float li=clamp(dot(normalize(P),normalize(vec3(.35,.62,.7))),0.,1.);
      vec3 sea=mix(vec3(.012,.07,.20),vec3(.03,.24,.46),li); s=mix(sea,vec3(.9,.95,1.),smoothstep(.5,.78,cl)*.85)*(.18+1.05*li); s+=vec3(.2,.5,1.)*pow(1.-zf,3.)*.8;
      if(cut && r<1.){
        float u=X.x/cy, v=X.y, an=atan(u,v);
        vec2 w=vec2(u,v); float lo=fbm(w*3.+vec2(0.,T*.05),5), wob=(lo-.5)*.02;
        float flow=fbm(w*5.+2.2*vec2(fbm(w*4.+T*.07,4),fbm(w*4.-T*.06+8.,4)),6);          // slow boiling
        float plume=mix(fbm(vec2(atan(-u,-v)*7.+40.+lo*2.,r*3.2-T*.06),5),fbm(vec2(an*7.+lo*2.,r*3.2-T*.06),5),smoothstep(-.35,.35,v/max(r,.001)));                                  // hot rock rising in the mantle
        float L=log2(S/26.),k=floor(L),fr=L-k,det=mix(n2(w*exp2(k)*.6)*.6+n2(w*exp2(k)*1.7)*.4,n2(w*exp2(k+1.)*.6)*.6+n2(w*exp2(k+1.)*1.7)*.4,fr);
        float far=1.-smoothstep(900.,4000.,S);
        g=temp(r+wob*far);
        float mantle=smoothstep(.55,.60,r), core=1.-smoothstep(.50,.55,r), inner=1.-smoothstep(.17,.2,r);
        g*=1.+mantle*(1.25*(plume-.45)+.35*(flow-.5)); g+=mantle*hot*.55*pow(clamp(plume*1.5-.35,0.,1.),3.)*(1.-smoothstep(.6,.97,r));
        g*=1.+core*(1.-inner)*1.05*(flow-.47); g+=core*(1.-inner)*vec3(1.,.8,.4)*.5*pow(clamp(flow*1.6-.45,0.,1.),3.);
        if(S>900.){ float z=smoothstep(900.,3000.,S), k2=streak(u*S/150.,v); g*=mix(1.,(.42+.85*k2)*mix(1.,.84,core),z); g+=z*temp(r)*lines(u*S/1080.+.5,v,34.,620.,3.)*.55; }
        g*=1.+.10*(det-.5)*far;
        g+=hot*.42*exp(-r*2.7);                                                             // light leaking out of the core
        g+=vec3(1.,.72,.35)*(.35*exp(-abs(r-.546)/(.004+px))+.28*exp(-abs(r-.192)/(.005+px))+.16*exp(-abs(r-.896)/(.003+px)));
        g=mix(vec3(.10,.42,.78),g,smoothstep(.0035,.0045+aa,rim+.0005));    // thin skin of sea
        g=mix(g,vec3(.30,.62,.30),(1.-smoothstep(.0035,.0045+aa,rim+.0005))*smoothstep(.12,.10,abs(u))*step(0.,v));
        // the hole
        float d=abs(u)/hw; if(d<1.35){
          float wall=pow(min(d,1.),2.6); vec3 tc=temp(r); float lum=dot(tc,vec3(.3,.5,.2)), z=smoothstep(900.,3000.,S), th=asin(clamp(u/hw,-1.,1.)); // the wall is round: lines crowd at the sides
          float st=z>0.?streak(th*1.6+3.,v):.5;
          vec3 in_=mix(vec3(.018,.014,.03),tc*(.10+.75*wall),.10+.90*wall)*(.55+.9*st); in_+=tc*lum*.05;
          if(z>0.) in_+=z*(tc*.8+vec3(.25,.22,.2))*(lines(th,v,9.,760.,11.)*(.42+1.1*wall)+lines(th+.3,v,17.,1300.,29.)*(.2+.6*wall));
          in_+=vec3(1.,.55,.2)*heat*exp(-max(v-dug,0.)*7.)*(.35+.9*wall)*1.2;
          float a=clamp((v-p)/(q-p+sign(q-p)*1e-6+1e-9),0.,1.), on=step(min(p,q),v)*step(v,max(p,q)); in_+=vec3(1.,.9,.7)*trail*on*pow(1.-a,1.6)*exp(-d*d*5.);
          float open=smoothstep(-px,px,v-dug), e=smoothstep(1.+1.5*px/hw,1.-1.5*px/hw,d)*open; g=mix(g*(1.-.35*smoothstep(1.35,1.,d)*open),in_,e);
          g+=mix(vec3(1.,.82,.6),vec3(1.),.3)*.55*smoothstep(3.2*px/hw,0.,abs(d-1.))*(.35+.65*lum)*open;
        }
      } else g=s;
      if(near>0.){ float dp=-alt*S, gr=n2(vec2(f.x*.35,dp*.08))*.5+n2(vec2(f.x*.09,dp*.02))*.5; vec3 grass=mix(vec3(.16,.42,.13),vec3(.36,.66,.22),gr)*(1.-.35*smoothstep(0.,26.,dp));
        vec3 soil=mix(vec3(.30,.19,.12),vec3(.44,.29,.18),n2(vec2(f.x,dp)*.03)*.7+n2(vec2(f.x,dp)*.11)*.3)*(1.-.5*smoothstep(60.,700.,dp)); g=mix(g,mix(grass,soil,smoothstep(26.,34.,dp)),near); }
      c=mix(c,g,smoothstep(aa,-aa,alt));
    }
    { vec2 k=(X-vec2(0.,dug))*vec2(1.,1.); float q2=length(k), up_=k.y>0.?1.:0.; c+=heat*(vec3(1.,.97,.85)*2.6*exp(-q2*q2*1500.)+vec3(.55,.85,1.)*.55*exp(-q2*9.)+vec3(.8,.95,1.)*.5*exp(-abs(k.x)*70.)*exp(-abs(k.y)*5.)); }
    c+=vec3(1.,.85,.6)*flash*exp(-dot(X,X)*6.);
    c*=1.-dim; vec2 nf=f/vec2(1080.,1920.)-.5; c*=1.-.35*dot(nf,nf)*1.6;
    c=c*(1.+c*.12)/(1.+c*.32)*1.12;
    O=vec4(pow(max(c,0.),vec3(.92))+(h2(f+floor(T*30.)*3.1)-.5)*.018,1.);
  }`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const loc = {}; return (u) => { gl.viewport(0, 0, canvas.width, canvas.height); for (const k in u) { loc[k] = loc[k] || gl.getUniformLocation(P, k); Array.isArray(u[k]) ? gl.uniform2fv(loc[k], u[k]) : gl.uniform1f(loc[k], u[k]); } gl.drawArrays(gl.TRIANGLES, 0, 3); };
}
