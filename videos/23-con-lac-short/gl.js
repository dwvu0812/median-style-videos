/* Light renderer: additive HDR lines -> bloom -> filmic tone map. 1.000 colours on top of each other add up to white. */
window.Light = function (canvas, sim, lor) {
  const W = canvas.width, H = canvas.height, N = sim.N;
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) throw new Error("needs WebGL2 + float buffers");
  gl.getExtension("EXT_float_blend");
  const prog = (vs, fs) => { const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([ty, s]) => { const o = gl.createShader(ty); gl.shaderSource(o, "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n" + s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const c = {}; return { p, u: (n) => (n in c ? c[n] : (c[n] = gl.getUniformLocation(p, n))) }; };
  const tex = (w, h, ifmt, fmt, type, data, filt = gl.NEAREST) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, filt)); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)); return t; };
  // palette: an OKLCH hue sweep, balanced so the whole set averages to neutral white
  const pal = new Float32Array(N * 4), sum = [0, 0, 0];
  for (let i = 0; i < N; i++) { const f = i / (N - 1), hue = (18 + 300 * f) * Math.PI / 180, L = 0.74, c = 0.185, A = c * Math.cos(hue), B = c * Math.sin(hue);
    const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((x) => Math.max(0, x));
    rgb.forEach((x, k) => { pal[i * 4 + k] = x; sum[k] += x / N; }); }
  for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) pal[i * 4 + k] *= 0.42 / sum[k];
  const tAng = tex(N, sim.rows, gl.RG32F, gl.RG, gl.FLOAT, sim.ang), tDev = tex(N, sim.dr, gl.RG32F, gl.RG, gl.FLOAT, sim.dev), tLor = tex(N, lor.rows, gl.RGBA32F, gl.RGBA, gl.FLOAT, lor.out), tPal = tex(N, 1, gl.RGBA32F, gl.RGBA, gl.FLOAT, pal);
  const COMMON = `uniform sampler2D uAng,uPal;uniform float uT[129];uniform float uHz,uS;uniform vec2 uP,uRes;uniform int uStride,uN;
    vec2 ang(int i,float t){float r=max(t,0.)*uHz;int k=int(r);vec2 a=texelFetch(uAng,ivec2(i,k),0).xy,b=texelFetch(uAng,ivec2(i,min(k+1,textureSize(uAng,0).y-1)),0).xy;return mix(a,b,fract(r));}
    vec2 elbow(vec2 a){return uP+uS*vec2(sin(a.x),cos(a.x));}
    vec2 tip(vec2 a){return elbow(a)+uS*vec2(sin(a.y),cos(a.y));}
    uniform sampler2D uLor;uniform float uLT[129],uM[129];uniform vec3 uV;
    vec2 wing(int i,float t){float r=max(t,0.)*120.;int k=int(r);int m=textureSize(uLor,0).y-1;vec3 p=mix(texelFetch(uLor,ivec2(i,min(k,m)),0).xyz,texelFetch(uLor,ivec2(i,min(k+1,m)),0).xyz,fract(r));
      return uP+uV.x*vec2(p.x*uV.y+p.y*uV.z,25.-p.z);}
    vec2 spot(int i,int k){vec2 a=tip(ang(i,uT[k]));return uM[k]<=0.?a:mix(a,wing(i,uLT[k]),uM[k]);}
    vec4 clip(vec2 p){return vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);}
    const vec2 Q[6]=vec2[6](vec2(0,-1),vec2(1,-1),vec2(0,1),vec2(0,1),vec2(1,-1),vec2(1,1));\n`;
  const SEG = `vec2 dir=p1-p0;float L=max(length(dir),1e-3);dir/=L;vec2 n=vec2(-dir.y,dir.x);vec2 q=Q[gl_VertexID];float hw=uW*3.;
    vec2 p=mix(p0-dir*uCap*hw,p1+dir*uCap*hw,q.x)+n*q.y*hw;vD=q.y*3.;vE=vec2(mix(-uCap*hw,L+uCap*hw,q.x),L)/uW;gl_Position=clip(p);\n`;
  const FS = `in float vD;in vec2 vE;in vec3 vC;out vec4 o;void main(){float e=max(max(-vE.x,vE.x-vE.y),0.);o=vec4(vC*exp(-vD*vD-e*e),1.);}`;
  const pRod = prog(COMMON + `uniform float uW,uCap,uI;uniform int uSub;out float vD;out vec2 vE;out vec3 vC;void main(){
    int k=gl_InstanceID;int arm=k&1;k>>=1;int s=k%uSub;int i=(k/uSub)*uStride+uStride/2;vec2 a=ang(i,uT[s]);vec2 e=elbow(a);
    vec2 p0=arm==0?uP:e,p1=arm==0?e:tip(a);${SEG}vC=texelFetch(uPal,ivec2(i,0),0).rgb*uI*(arm==0?.62:1.);}`, FS);
  const pTrail = prog(COMMON + `uniform float uW,uCap,uI,uPow;uniform int uK;out float vD;out vec2 vE;out vec3 vC;void main(){
    int k=gl_InstanceID%uK;int i=(gl_InstanceID/uK)*uStride+uStride/2;vec2 p0=spot(i,k),p1=spot(i,k+1);${SEG}
    float f=1.-(float(k)+.5)/float(uK);float stretch=clamp(9./(L+3.),.22,1.);vC=texelFetch(uPal,ivec2(i,0),0).rgb*uI*pow(f,uPow)*stretch;}`, FS);
  const pDot = prog(COMMON + `uniform sampler2D uDev;uniform float uR,uI,uLR;uniform vec2 uL;uniform int uMode,uSub;out vec2 vQ;out vec3 vC;out vec2 vP;void main(){
    int s=gl_InstanceID%uSub;int i=(gl_InstanceID/uSub)*uStride+uStride/2;vec2 c;
    if(uMode==0)c=spot(i,s);else{float r=uT[0]*uHz;int k=min(int(r),textureSize(uDev,0).y-2);c=uL+uLR*mix(texelFetch(uDev,ivec2(i,k),0).xy,texelFetch(uDev,ivec2(i,k+1),0).xy,fract(r));}
    vec2 q=Q[gl_VertexID];q.x=q.x*2.-1.;vQ=q*2.6;vP=c+q*uR*2.6;gl_Position=clip(vP);vC=texelFetch(uPal,ivec2(i,0),0).rgb*uI;}`,
    `in vec2 vQ,vP;in vec3 vC;out vec4 o;void main(){o=vec4(vC*exp(-dot(vQ,vQ)),1.);}`);
  const QUAD = `out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const pBlur = prog(QUAD, `in vec2 uv;out vec4 o;uniform sampler2D uX;uniform vec2 uD;uniform float uClamp;void main(){vec3 s=vec3(0);float w=0.;for(int i=-12;i<=12;i++){float g=exp(-float(i*i)/50.);s+=min(texture(uX,uv+uD*float(i)).rgb,vec3(uClamp))*g;w+=g;}o=vec4(s/w,1);}`);
  const pOut = prog(QUAD, `in vec2 uv;out vec4 o;uniform sampler2D uX,uB1,uB2;uniform float uExp,uBloom,uFlash,uDim;uniform vec2 uP2;void main(){
    vec2 p=vec2(uv.x,1.-uv.y)*vec2(1080.,1920.);float d=length(p-uP2)/1150.;
    vec3 bg=mix(vec3(.0026,.0030,.0085),vec3(.0002,.0002,.0009),smoothstep(0.,1.,d));
    vec3 c=texture(uX,uv).rgb*uExp+(texture(uB1,uv).rgb*.55+texture(uB2,uv).rgb*.8)*uBloom;c+=uFlash*vec3(.5,.55,.75)*exp(-d*d*14.);
    c=1.-exp(-c*1.25);c=c+bg*(1.-c);c*=uDim;c=pow(c,vec3(1./2.2));
    float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);o=vec4(c+(n-.5)/255.,1.);}`);
  const fbo = (w, h) => { const t = tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, null, gl.LINEAR), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
  const main = fbo(W, H), a1 = fbo(W >> 2, H >> 2), b1 = fbo(W >> 2, H >> 2), a2 = fbo(W >> 4, H >> 4), b2 = fbo(W >> 4, H >> 4);
  gl.bindVertexArray(gl.createVertexArray());
  const bind = (P, unit, name, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u(name), unit); };
  const arr = (x) => { const b = new Float32Array(129); b.set(x.slice(0, 129)); return b; };
  const setup = (P, v, times, stride, lt = [], mo = []) => { gl.useProgram(P.p); bind(P, 0, "uAng", tAng); bind(P, 1, "uPal", tPal); gl.uniform1f(P.u("uHz"), sim.HZ); gl.uniform1f(P.u("uS"), v.S); gl.uniform2f(P.u("uP"), v.px, v.py);
    gl.uniform2f(P.u("uRes"), W, H); gl.uniform1i(P.u("uStride"), stride); gl.uniform1fv(P.u("uT"), arr(times)); gl.uniform1fv(P.u("uLT"), arr(lt)); gl.uniform1fv(P.u("uM"), arr(mo)); bind(P, 3, "uLor", tLor); gl.uniform3f(P.u("uV"), v.LS, Math.cos(v.yaw), Math.sin(v.yaw)); };
  const blur = (src, dst, dx, dy, cl) => { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.useProgram(pBlur.p); bind(pBlur, 0, "uX", src.t); gl.uniform2f(pBlur.u("uD"), dx, dy); gl.uniform1f(pBlur.u("uClamp"), cl); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  return function draw(v) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, main.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    const st = v.stride, cnt = Math.floor(N / st), sub = v.shutter.length;
    if (v.rod > 0.001) { setup(pRod, v, v.shutter, st); gl.uniform1i(pRod.u("uSub"), sub); gl.uniform1f(pRod.u("uW"), v.rodW); gl.uniform1f(pRod.u("uCap"), 1); gl.uniform1f(pRod.u("uI"), v.rod * st / sub); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, cnt * sub * 2); }
    if (v.trail > 0.001) { setup(pTrail, v, v.times, st, v.ltimes, v.mtimes); gl.uniform1i(pTrail.u("uK"), v.times.length - 1); gl.uniform1f(pTrail.u("uW"), v.trailW); gl.uniform1f(pTrail.u("uCap"), 0); gl.uniform1f(pTrail.u("uPow"), v.trailPow); gl.uniform1f(pTrail.u("uI"), v.trail * st); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, cnt * (v.times.length - 1)); }
    if (v.dot > 0.001) { setup(pDot, v, v.shutter, st, v.lshut, v.mshut); bind(pDot, 2, "uDev", tDev); gl.uniform1i(pDot.u("uMode"), 0); gl.uniform1i(pDot.u("uSub"), sub); gl.uniform1f(pDot.u("uR"), v.dotR); gl.uniform1f(pDot.u("uI"), v.dot * st / sub); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, cnt * sub); }
    if (v.lens > 0.001) { setup(pDot, v, [v.sim], 1); bind(pDot, 2, "uDev", tDev); gl.uniform1i(pDot.u("uMode"), 1); gl.uniform1i(pDot.u("uSub"), 1); gl.uniform1f(pDot.u("uR"), 3.2); gl.uniform1f(pDot.u("uI"), v.lens); gl.uniform2f(pDot.u("uL"), v.lx, v.ly); gl.uniform1f(pDot.u("uLR"), v.lr); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, N); }
    gl.disable(gl.BLEND);
    blur(main, a1, 1.2 / a1.w, 0, 3.5); blur(a1, b1, 0, 1.2 / a1.h, 99); blur(b1, a2, 1.6 / a2.w, 0, 99); blur(a2, b2, 0, 1.6 / a2.h, 99);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(pOut.p); bind(pOut, 0, "uX", main.t); bind(pOut, 1, "uB1", b1.t); bind(pOut, 2, "uB2", b2.t);
    gl.uniform1f(pOut.u("uExp"), 1); gl.uniform1f(pOut.u("uBloom"), v.bloom); gl.uniform1f(pOut.u("uFlash"), v.flash); gl.uniform1f(pOut.u("uDim"), 1); gl.uniform2f(pOut.u("uP2"), v.px, v.py); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish();
  };
};
