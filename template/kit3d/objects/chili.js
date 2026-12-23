/* kit3d/objects/chili.js — quả ớt đỏ. Nút open: mở một cửa sổ ở hông, thấy ruột rỗng, màng trắng và hạt.
 * Vòng 0, tả bằng lời, từ trên xuống như ảnh thật:
 *   1. Cuống xanh cong, đầu cuống hơi loe.
 *   2. Đài xanh ÔM TRÊN ĐỈNH quả như cái mũ nhỏ, mép lượn 5 cánh. Không có phần đỏ nào nằm trên đài.
 *   3. Thân đỏ bóng, vai tròn, thon dài, cong, hơi móp chỗ này chỗ kia, đầu nhọn.
 *   Bên trong: vỏ dày đều, rỗng, một màng trắng dọc lưng, hạt dẹt bám vào màng. */
KIT3D.add("chili", {
  floor: 0, floorY: -3,
  knobs: { open: [0, 1, 0] },
  cams: { chili: { x: 0.2, y: 0.2, dist: 30, turn: 20, tilt: 12 }, chiliIn: { x: 0, y: 0.2, dist: 17, turn: 8, tilt: 6 } },
  glsl: `
vec3 bend(vec3 p){ p.x-=.055*p.y*p.y-.12; return p; }                       // cả vỏ, ruột, hạt dùng CHUNG một chỗ bẻ cong
float body(vec3 q){ q.xz*=1.+.05*sin(q.y*2.3+1.)+.07*lumps(q*.8); return cone2(q,vec3(0.,1.5,0.),vec3(0.,-3.1,0.),.95,.07)*.85; }
float inside(vec3 q){ return body(q)+.15; }                                  // lòng rỗng = chính thân quả, thu vào .15. Vỏ dày đều
float window(vec3 q){ return egg(q-vec3(0.,.05,2.2-1.35*open),vec3(.60+.05*lumps(q*2.),1.45,1.))*.8; }   // nằm ngoài khi open = 0, tiến vào dần
float calyx(vec3 q){ float a=atan(q.z,q.x); return max(body(q)-.05,(2.02+.13*cos(a*5.)+.05*lumps(q*2.))-q.y); }   // mũ = lớp mỏng phủ thân, chỉ giữ phần trên mép lượn
float stalk(vec3 q){ float d=cone2(q,vec3(0.,2.25,0.),vec3(.12,2.9,0.),.24,.13); return join(d,cone2(q,vec3(.12,2.9,0.),vec3(.50,3.5,0.),.12,.17),.12); }
float rib(vec3 q){ return brick(q-vec3(.05*sin(q.y*3.),.1,-.42),vec3(.05,1.55,.34),.04); }
float seed(vec3 q,vec3 c,float a){ q-=c; q.xy=rot(a)*q.xy; q.yz=rot(.5)*q.yz; return egg(q,vec3(.155,.19,.055)); }
float seeds(vec3 q){ float s=seed(q,vec3(-.20,1.05,.02),.4); s=min(s,seed(q,vec3(.22,.80,.05),-.5)); s=min(s,seed(q,vec3(-.22,.48,.04),.9)); s=min(s,seed(q,vec3(.20,.20,.02),.2));
  s=min(s,seed(q,vec3(-.18,-.08,.05),-.3)); s=min(s,seed(q,vec3(.17,-.38,.03),.8)); return min(s,seed(q,vec3(-.10,-.68,.02),.1)); }
float map(vec3 p,bool fine){
  vec3 q=bend(p); float d=carve(body(q),inside(q),.02); d=carve(d,window(q),.05);
  if(d<.3||inside(q)<.1) d=min(d,max(min(rib(q),seeds(q)),inside(q)));         // max(..., inside): ruột không bao giờ lòi ra ngoài
  d=min(d,join(calyx(q),stalk(q),.12));
  return d*.8; }
Mat surface(vec3 p,vec3 n){
  vec3 q=bend(p); vec3 c=vec3(.50,.022,.014)*(1.+.35*lumps(q*1.1)); float rough=.17, soft=.45;
  c=mix(c,vec3(.42,.10,.02),.5*smoothstep(1.6,2.2,q.y));                        // gần cuống ngả cam
  float cut=smoothstep(-.03,-.07,body(q)); c=mix(c,vec3(.56,.20,.10),cut); rough=mix(rough,.35,cut);  // thịt vỏ ở mép cắt và trong lòng: nhạt hơn
  if(rib(q)<.02&&inside(q)<.01){ c=vec3(.62,.50,.36); rough=.45; soft=.8; }
  if(seeds(q)<.02){ c=vec3(.62,.46,.20)*(1.+.3*lumps(q*4.)); rough=.4; soft=.6; }
  if(min(calyx(q),stalk(q))<.03){ c=vec3(.10,.20,.035)*(1.+.4*lumps(q*vec3(5.,1.5,5.))); rough=.42; soft=.4; }
  return Mat(c,rough,0.,soft,vec3(0.)); }
` });
