# Tự dựng một vật 3D mới

Dành cho Muse, khi video cần một vật chưa có trong kho. Làm video từ vật có sẵn: xem `KIT-3D.md`.

**Bạn chỉ tả 2 thứ: hình dáng và màu.** Ánh sáng, bóng đổ, mặt đường ướt, máy quay, chữ: đã có sẵn và tự chạy.

```bash
.venv/bin/python scripts/kit3d.py object tooth              # tạo template/kit3d/objects/tooth.js từ mẫu
.venv/bin/python scripts/kit3d.py turn tooth                # chụp 8 phía -> template/kit3d/objects/tooth.png. MỞ RA XEM
.venv/bin/python scripts/kit3d.py turn tooth --set decay=1  # chụp khi nút decay = 1
.venv/bin/python scripts/kit3d.py turn tooth --zoom 2       # chụp gần gấp đôi, để soi chi tiết
```

Tên vật: chữ thường, không dấu, viết liền. Máy không có GPU vẫn chạy được `turn`, chỉ chậm hơn. Mỗi lần `turn` đè lên ảnh cũ; muốn so thì chép ảnh cũ ra chỗ khác.

File mẫu có sẵn hai quả cầu và nút `open`. Đó chỉ là chỗ giữ chỗ: xoá đi, thay bằng của bạn.

## Ý tưởng chính, đọc kỹ đoạn này

Vật không làm từ hình tam giác. Vật là **một hàm trả lời câu hỏi: "điểm này cách bề mặt bao xa?"**

- Số dương: điểm ở ngoài. Số âm: ở trong. Số 0: đúng trên bề mặt.
- `length(p) - 2.` là quả cầu bán kính 2. Vì mọi điểm cách tâm 2 đơn vị thì ra 0.
- Trừ đi một ít thì vật **phình ra**. Cộng thêm thì **lõm vào**.
- Muốn dời vật sang phải 3: tính với `p - vec3(3.,0.,0.)`.

Trục: x sang phải, y lên trên, z về phía người xem. Vật đặt quanh gốc, cao chừng 6 đơn vị.

## Làm theo đúng 5 vòng. Vòng nào cũng `turn` rồi nhìn ảnh

**Vòng 0: xem ảnh thật, rồi tả bằng lời.** Mở vài tấm ảnh chụp vật thật và nhìn kỹ. Đừng làm theo trí nhớ. Đi từ trên xuống dưới, ghi **phần nào nằm trên phần nào**. Lỗi thật đã gặp: quả ớt có mũ xanh nằm giữa thân, chỏm đỏ thò lên trên, trông như cây kem. Viết ra 5 dòng: vật gồm mấy khối, khối nào to nhất, tỉ lệ dài rộng, chỗ nào cong, chỗ nào sắc, 3 điều khiến người ta nhận ra nó ngay. Ghi thành chú thích ở đầu file.

**Vòng 1: khối thô.** 2–5 khối, ghép bằng `join`. Chưa làm chi tiết. Nhìn ảnh: **chỉ nhìn bóng đen của nó đã nhận ra chưa?** Chưa thì sửa tỉ lệ, chưa được đi tiếp. Đây là vòng quan trọng nhất.

Cách thoát khỏi hình "đồ chơi lắp ghép", làm ngay ở vòng 1:
- **Đồ sống (răng, quả, thân thể) không có mặt phẳng.** Bắt đầu bằng `egg`, đừng bằng `brick`.
- **Cho nó thắt và phình.** Chia `q.xz` cho một số thay đổi theo `y` thì chỗ đó to ra hoặc nhỏ lại. Xem dòng `waist` trong `tooth.js`.
- **Không có hai phần nào giống hệt nhau.** Bốn múi răng là bốn bán kính khác nhau.
- **Chỗ nối phải dày thịt.** `join` với `k` từ 0.4 đến 0.8, đừng 0.2.
- **Que thẳng thì bẻ cong.** Dời `q.x` theo `y*y`.

**Vòng 2: chỗ đặc trưng.** Thêm 3 điều đã viết ở vòng 0: rãnh, lỗ, gờ.

**Vòng 3: bề mặt.** Màu, độ bóng. Màu không bao giờ phẳng lì: luôn nhân thêm một chút loang.

**Vòng 4: chi tiết nhỏ.** Vân, nứt, lỗ li ti. Để trong `if(fine && d < .2)`, và giữ thật nhỏ (dưới 0.03). Lớn hơn thì ở rìa hiện một vệt tối. Soi bằng `--zoom 2`.

**Vòng 5: nút.** Thứ thay đổi trong video (sâu răng, nứt, nóng lên) thành một nút 0–1. `turn` ở 0, 0.5 và 1. Đổi số xong phải chụp lại cả ba. Ảnh ở 0.5 phải **khác rõ** ảnh ở 0. Giống nhau là khối khoét bắt đầu quá xa: cho nó đứng sát mặt vật hơn.

Lỗ hay vết nứt lớn dần: khoét bằng một khối **nằm hẳn bên ngoài vật khi nút = 0**, rồi cho nó tiến vào. Chỉ cho bán kính về 0 thì vẫn sót một chấm nhỏ.

```glsl
float hole(vec3 p){ return ball(p-vec3(0.,1.,2.8-1.4*decay),.35+.6*decay)+.15*lumps(p*2.); }  // lumps làm viền méo tự nhiên
// trong map:      d = carve(d, hole(p), .1);
// trong surface:  c = mix(c, vec3(.04,.02,.01), smoothstep(.1,-.02,hole(p)));   // lòng lỗ tối
```

Thường cần 8–15 lần `turn`. Một lần mà xong thì gần như chắc là chưa đẹp.

### Vật rỗng, mở ra thấy bên trong

```glsl
float inside(vec3 p){ return body(p)+.15; }   // lòng = chính cái thân, thu nhỏ vào .15. Vỏ dày đều khắp nơi
// trong map:
d = carve(body(p), inside(p), .02);           // làm rỗng
d = carve(d, window(p), .05);                 // mở cửa sổ (khối nằm ngoài khi nút = 0)
d = min(d, max(seeds(p), inside(p)));         // đồ bên trong. max(..., inside) giữ nó không lòi ra ngoài
```

Lớp mỏng phủ ngoài (đài hoa, kem trên bánh, tuyết trên mái): `max(body(p)-.05, 2.-p.y)` là lớp dày .05, chỉ có ở chỗ cao hơn y = 2.

Vật cong thì bẻ cong `p` **một lần** ở đầu `map` và đầu `surface`, rồi mọi phần dùng chung. Mẫu đầy đủ: `chili.js`.

## File của một vật

```js
KIT3D.add("tooth", {
  floor: 0, floorY: -3,                       // floor 1 = có mặt đường ướt, ở độ cao floorY
  knobs: { decay: [0, 1, 0] },                // tên: [nhỏ nhất, lớn nhất, lúc đầu]. Trong glsl, decay là một số
  cams: { tooth: { x: 0, y: 0, dist: 30, turn: 20, tilt: 12 } },   // PHẢI có một góc máy trùng tên vật
  glsl: `
float map(vec3 p,bool fine){ ... return d; }  // hình dáng
Mat surface(vec3 p,vec3 n){ ... }             // bề mặt
` });
```

Tên nút và tên góc máy không được trùng với vật khác dùng trong cùng video. Đặt tên nút là chữ tiếng Anh thường, tránh `T`, `p`, `d`, `n`, `mix`, `step`, `smooth`.

### Khối có sẵn (đều trả về khoảng cách)

| Viết | Là gì |
|---|---|
| `ball(p, r)` | quả cầu |
| `egg(p, vec3(a,b,c))` | quả trứng, a b c là **bán kính** theo x, y, z. Số nào cũng phải lớn hơn 0 |
| `brick(p, vec3(a,b,c), bo)` | hộp, nửa cạnh a b c, góc bo tròn `bo` |
| `rod(p, A, B, r)` | que tròn đầu, từ điểm A tới B |
| `cone2(p, A, B, rA, rB)` | que mà hai đầu to nhỏ khác nhau |
| `can(p, r, cao/2, bo)` | hình lon, đứng theo trục y |
| `ring(p, R, r)` | cái vòng, nằm ngang |

### Ghép và cắt

| Viết | Làm gì |
|---|---|
| `min(a, b)` | đặt cạnh nhau, có vết nối rõ |
| `join(a, b, k)` | nối mềm như đất nặn. `k` 0.2 là ít, 1 là nhiều |
| `carve(a, b, k)` | khoét b ra khỏi a. b viết bình thường, **không** thêm dấu trừ |
| `max(a, b)` | chỉ giữ phần chung |
| `abs(d) - 0.1` | biến khối đặc thành vỏ dày 0.2 |
| `p.x = abs(p.x)` | soi gương: dựng nửa phải, có luôn nửa trái. Để lại vết ghép ở giữa nếu hai nửa chạm nhau; khi đó dựng 2 lần rồi `join` |
| `p.xz = rot(góc) * p.xz` | xoay (góc tính bằng radian, 1.57 là một góc vuông) |
| `q.y -= 0.05 * q.x * q.x` | bẻ cong |

### Chi tiết và màu

| Viết | Ra gì |
|---|---|
| `lumps(p * 3.)` | lồi lõm ngẫu nhiên, khoảng -0.5 đến 0.5. Số nhân càng lớn, hạt càng nhỏ |
| `cracks3(p * 2., 3.)` | đường nứt, 0 đến 1. Số thứ hai càng lớn, nứt càng mảnh |
| `groove(x, w)` | bằng 1 ở đường x = 0, mờ dần trong khoảng w |
| `fbm(vec2)`, `cracks(vec2, s)` | như trên nhưng trên mặt phẳng. Dễ bị kéo dài ở mặt bên |
| `smoothstep(a, b, x)` | 0 khi x < a, 1 khi x > b |
| `T` | giờ, tính bằng giây. Dùng để cho vật quay, đập, chảy |

`surface` trả về `Mat(màu, nhám, kim_loại, mềm, tự_sáng)`:
- `màu`: vec3 đỏ, lục, lam từ 0 đến 1. **Chọn tối hơn bạn nghĩ**, vì đèn rất sáng. Da `(.59,.35,.24)`, cao su đen `(.03,.03,.03)`, trắng ngà `(.70,.64,.52)`. Đừng vượt 0.8.
- `nhám`: 0.1 ướt bóng, 0.4 da, 0.7 đất, vải.
- `kim_loại`: 0 hoặc 1. `mềm`: 0 đá, sắt; 1 thịt, sáp, sữa.
- `tự_sáng`: `vec3(0.)`, hoặc màu phát sáng, ví dụ `vec3(1.,.2,.05)*decay`.

Muốn tô khác màu ở từng chỗ thì tính lại khối đó trong `surface`: `float hole = smoothstep(.1, 0., ball(p-H, .5));` rồi `mix(c, màu_khác, hole)`.

## Ví dụ học theo

`template/kit3d/objects/tooth.js`: răng hàm có lỗ sâu lớn dần. **Mẫu cho đồ sống**: thắt cổ, múi lệch nhau, chân cong, lỗ khoét theo nút, hai màu men và chân. Đọc file này trước.

`template/kit3d/objects/chili.js`: quả ớt mở ra thấy hạt. **Mẫu cho đồ rỗng ruột**, và cho lớp mỏng phủ ngoài.

`template/kit3d/objects/tire.js`: lốp xe, khoảng 40 dòng. **Mẫu cho đồ máy móc.** Nó cho thấy cách quấn hoa văn quanh trục tròn, khoét lỗ, và cho bánh quay.

`objects/hand.js` rất khó, **đừng bắt đầu từ nó**. Nó tự lo ánh sáng riêng.

## Lỗi thật đã gặp khi dựng bàn tay và lốp xe

| Nhìn thấy | Vì sao | Sửa |
|---|---|---|
| Giống ma-nơ-canh, giống đồ nhựa | quá thẳng, quá đều | cho hơi cong, mỗi phần to nhỏ khác nhau, màu loang |
| Trắng bệch, mất khối | màu quá sáng | nhân màu với 0.7 |
| Hoa văn chụm lại một điểm ở đỉnh | dùng góc `atan` ở chỗ cong tròn | dùng `lumps`, `cracks3` theo `p` |
| Vật bị cắt phẳng, thủng lỗ | công thức phóng hay bẻ cong quá mạnh | nhân kết quả của `map` với 0.7 |
| Mảng thịt lạ mọc ra ở góc | sai một dấu `abs` | xoá từng khối, `turn` lại, tới khi mảng đó biến mất |
| Lỗ thành cục u | khoét với dấu trừ | `carve(a, b, k)`, b không có dấu trừ |
| Nhìn ra **thứ khác** (ngón chân, thứ nhạy cảm) | bóng dáng mập mờ | đổi góc, thêm phần giúp nhận ra (cả bàn tay, cái cuống), đừng quay sát một khối tròn dài |
| Lấm tấm nhiễu ở xa | chi tiết quá nhỏ | giảm số nhân trong `lumps`, `cracks3` |

## Trước khi dùng vào video, tự hỏi

1. Đưa ảnh cho người chưa biết gì, họ gọi đúng tên trong 1 giây không?
2. Có chỗ nào nhìn nhầm ra thứ khác không?
3. Nút ở 0 và ở 1 khác nhau rõ khi xem trên điện thoại không?
4. Góc nào xấu thì ghi lại, và đừng quay góc đó. Thường nên giữ `turn` trong khoảng -60 đến 60.

Chưa chắc thì gửi ảnh `turn` cho chủ nhân xem trước khi làm cả video.

## Khi bị kẹt

- `LỖI: ... Lỗi trong GLSL`: dòng lỗi được in ngay dưới. Hay gặp nhất: số phải có dấu chấm (`2.` chứ không phải `2`), thiếu `;`.
- Ảnh không có gì: vật nằm ngoài khung, hoặc `map` luôn dương. Thử `return ball(p,2.);` xem có hiện không, rồi thêm lại từng khối.
- Chạy rất chậm: quá nhiều `lumps`, `cracks3` ngoài `if(fine ...)`.
