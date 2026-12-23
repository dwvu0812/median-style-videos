/* kit3d/objects/tooth.js — răng hàm, có lỗ sâu răng lớn dần.
 * Vòng 0, tả bằng lời:
 *   1. Thân (men) trắng ngà, phình ở giữa, thắt lại ở cổ răng. Không có mặt nào phẳng.
 *   2. Mặt nhai có 4 múi tù, to nhỏ khác nhau, ở giữa trũng xuống, có rãnh hình chữ thập.
 *   3. Hai chân răng vàng hơn, cong nhẹ và choãi ra, nhọn dần.
 *   Ba điều nhận ra ngay: 4 múi, cổ thắt, chân răng choãi. */
KIT3D.add("tooth", {
  floor: 0, floorY: -3,
  knobs: { decay: [0, 1, 0] },
  cams: { tooth: { x: 0, y: -0.1, dist: 30, turn: 20, tilt: 16 }, toothTop: { x: 0, y: 1.2, dist: 22, turn: 18, tilt: 48 } },
  glsl: `
// lỗ sâu: ở decay = 0 nó nằm hẳn BÊN NGOÀI răng, nên không để lại vết nào. Tăng dần thì ăn vào trong. Viền méo nhờ lumps
float hole(vec3 p){ return ball(p-vec3(.25,1.25,2.75-1.35*decay),.35+.62*decay)+.16*lumps(p*2.2); }
float crownOf(vec3 p){
  vec3 q=p-vec3(0.,1.15,0.); float waist=mix(.74,1.,smoothstep(-1.4,.3,q.y));      // thắt ở cổ
  q.xz/=waist; float d=egg(q,vec3(1.75,1.55,1.62)); d=join(d,brick(q,vec3(1.62,1.05,1.45),.95),.4)*.8;
  float c=ball(p-vec3(-.82,1.98,.72),.70); c=min(c,ball(p-vec3(.86,1.90,.70),.66)); c=min(c,ball(p-vec3(-.80,1.88,-.72),.64)); c=min(c,ball(p-vec3(.80,2.0,-.70),.70)); // 4 múi, KHÔNG bằng nhau
  d=join(d,c,.55); return carve(d,egg(p-vec3(0.,2.55,0.),vec3(.95,.62,.85)),.5); }     // mặt nhai trũng
float root(vec3 p,float s){ vec3 q=p; q.x*=s; float y=max(-q.y,0.); q.x-=.16*y-.030*y*y; q.z+=.045*s*y*y; q.z*=.80;   // s = 1 chân phải, -1 chân trái. Choãi rồi cong lại
  return cone2(q,vec3(.70,.35,0.),vec3(.78,-3.0,0.),.74,.20)*.85; }
float rootsOf(vec3 p){ return join(root(p,1.),root(p,-1.),.35); }   // nối bằng join, không soi gương: soi gương để lại vết ghép ở giữa
float map(vec3 p,bool fine){
  float d=join(crownOf(p),rootsOf(p),.75);
  if(fine&&d<.25){ float top=smoothstep(1.35,1.75,p.y), wob=.12*lumps(p*2.);
    d+=top*(.085*groove(p.x+wob,.055)+.075*groove(p.z+wob*1.3,.05));                     // rãnh chữ thập, hơi run tay
    d+=.012*smoothstep(-.1,-.5,p.y)*lumps(p*vec3(5.,1.6,5.)); d+=.008*lumps(p*2.6); }
  return carve(d,hole(p),.10); }
Mat surface(vec3 p,vec3 n){
  float neck=smoothstep(-.55,.15,p.y+.25*lumps(p*1.3)), top=smoothstep(1.35,1.75,p.y);
  vec3 c=mix(vec3(.50,.36,.19),vec3(.62,.56,.44),neck); c*=1.+.22*lumps(p*1.2)+.10*lumps(p*5.);
  c=mix(c,vec3(.42,.31,.17),.55*top*max(groove(p.x+.12*lumps(p*2.),.10),groove(p.z+.156*lumps(p*2.),.10)));  // rãnh ngả vàng
  float h=hole(p); c=mix(c,vec3(.30,.16,.06),smoothstep(.40,.05,h)*decay*.8); c=mix(c,vec3(.040,.022,.014),smoothstep(.10,-.02,h)); // viền nâu, trong đen
  return Mat(c,mix(.62,.20,neck)+.4*smoothstep(.10,0.,h),0.,.7,vec3(0.)); }
` });
