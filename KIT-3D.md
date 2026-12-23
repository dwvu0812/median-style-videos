# Bộ đồ 3D: làm video 3D mà không cần Claude

Dành cho Muse, hoặc bất kỳ ai làm video khi không có Claude. Trang này dạy **làm video từ vật đã có**. Cần vật chưa có thì đọc tiếp `TU-DUNG-VAT-3D.md`, rồi tự dựng.

Chạy mọi lệnh ở thư mục gốc của repo. Chưa có `.venv` thì cài theo WORKFLOW.md, mục máy móc.

**Bạn chỉ viết 2 file:** `script.txt` (lời) và `scene.js` (hình). Chữ chạy theo lời, ánh sáng, da, nước, bóng đổ: bộ đồ tự lo.

**Không sửa** `animation.html`, `lib.js`, `core.js`, và vật mà video khác đang dùng. Vật mới của bạn thì cứ thoải mái.

## Làm một video, 6 bước

```bash
.venv/bin/python scripts/kit3d.py new 56-ten-video-short    # 1. tạo thư mục từ mẫu
#    2. viết lời vào videos/56-ten-video-short/script.txt
#    3. viết hình vào videos/56-ten-video-short/scene.js
.venv/bin/python scripts/kit3d.py check 56                  # 4. soi lỗi. Sửa tới khi "0 lỗi"
.venv/bin/python scripts/kit3d.py look 56                   # 5. chụp ảnh các mốc -> build/look.png. MỞ RA XEM
.venv/bin/python scripts/kit3d.py render 56                 # 6. xuất video-silent.mp4
```

- Sau `new`, gọi video bằng số (`56`) hay tên đầy đủ đều được.
- `check` in ra giờ của từng câu và từng mốc. Gõ sai tên thì nó nói sai ở đâu và gợi ý tên đúng.
- `look 56 --at 0,1.5,3` chụp đúng các giây đó.
- `render 56 --to 5` chỉ xuất 5 giây đầu, ra `videos/56-.../thu.mp4`. File này không lên git.
- **Bước 6 cần Mac có GPU.** Máy Muse không có GPU: làm bước 1–5 ở đó, đẩy git, rồi chạy bước 6 trên Mac của chủ nhân. Đẩy git chỉ khi chủ nhân đồng ý.
- Có giọng thật rồi thì chạy `scripts/voice_muse.py import ...` như WORKFLOW.md bước 3. Hình tự chạy theo giờ mới, không phải sửa `scene.js`. Rồi `look` lại và render lại.

## script.txt

```
Ngâm nước lâu, [wrinkle]ngón tay bạn nhăn lại. {pause=0.3}
Nhưng có một ngón [smooth]vẫn trơn. {pause=0.3}
```

- Mỗi dòng là một câu. Dòng 1 là `beat1`, dòng 2 là `beat2`.
- `[ten]` dán liền trước một chữ: đặt tên cho lúc chữ đó được đọc. Không dấu, không cách. Đừng trùng tên nút (đừng đặt `[curl]`, `[wrinkle2]` thì được).
- `{pause=0.3}` chỉ đặt ở **cuối** dòng.
- Dòng bắt đầu bằng `#` không được đọc. Ghi nguồn số liệu ở đó.

## scene.js

```js
window.SCENE = {
  title: ["Vì sao một ngón", "không nhăn?"],       // chữ to ở trên, 1–2 dòng
  look: "bath",
  start: { camera: "whole", wrinkle: 0 },          // lúc mở đầu
  steps: [                                         // từng việc xảy ra
    { at: 0,         take: 2,   camera: "tips" },
    { at: "wrinkle", take: 1.2, wrinkle: { all: 1, ring: 0 } },
    { at: "smooth",  take: 0.6, glow: { ring: 1 } },
  ],
  labels: [ { from: "smooth", text: "vẫn trơn", x: 700, y: 440, color: "yellow" } ],
};
```

Đọc một bước như sau: **lúc `at`, trong `take` giây, đổi các nút này tới giá trị này.** Nút nào không nhắc tới thì giữ nguyên. Các bước được chạy chồng lên nhau, nhưng đừng đổi **cùng một nút** ở hai bước chồng giờ.

### `at`: lúc nào

| Viết | Nghĩa |
|---|---|
| `2.5` | giây 2,5 |
| `"wrinkle"` | lúc đọc tới chữ có `[wrinkle]` |
| `"wrinkle+0.3"`, `"wrinkle-0.2"` | sau hoặc trước mốc đó |
| `"beat2"`, `"beat2.end"` | đầu hoặc cuối câu 2. Câu nào cũng được: `beat1`, `beat3`... |
| `"end"` | hết video |

Nên dùng tên mốc, ít dùng số giây: có giọng thật thì giờ sẽ đổi, số giây không tự đổi theo.

### Các nút của bàn tay (`hand`)

| Nút | Khoảng | Làm gì |
|---|---|---|
| `camera` | tên góc máy | xem bảng dưới |
| `wrinkle` | 0–1 | da nhăn vì ngâm nước |
| `swell` | -0.6–1 | ngón phồng như găng tay thổi hơi. Số âm: ngón xẹp đi |
| `curl` | 0–1 | ngón gập về phía người xem. Thấy rõ nhất ở `fromLeft`, `fromRight`; nhìn thẳng thì khó thấy |
| `glow` | 0–1 | ngón đổi màu để người xem nhìn vào nó. Đỏ rõ nhất trên da; xanh dương hơi mờ |
| `nerve` | 0–1 | dây thần kinh vàng hiện ra trong ngón |
| `cut` | 0–1 | dây thần kinh bị đứt ở lòng bàn tay. Dùng cho `ring` và `pinky` (cùng một dây) |
| `vessels` | 0–1 | mạch máu hiện ra trong ngón |
| `squeeze` | 0–1 | mạch máu co nhỏ lại (cần `vessels`) |
| `press` | 0–1 | cả bàn tay ép vào kính ướt |
| `flow` | 0–1 | nước chạy trong rãnh nhăn (cần `wrinkle`) |
| `wet` | 0–1.2 | giọt nước trên da |
| `rise` | -9–1 | đẩy cả bàn tay xuống (âm) hoặc lên. `-9` thì chìm gần hết |
| `waterLevel` | -6–0 | mặt nước cao thấp. Bình thường `-3.35` |

`wrinkle`, `swell`, `curl`, `glow`, `nerve`, `cut`, `vessels`, `squeeze` chỉnh được **từng ngón**: `{ all: 1, ring: 0 }`. Tên ngón: `index` trỏ, `middle` giữa, `ring` áp út, `pinky` út, `thumb` cái. Viết một số thì áp cho cả 5 ngón.

`take` là mấy giây (không viết thì 0.8). `ease` là kiểu chạy: `smooth` (mặc định), `soft` (dừng êm), `bounce` (nảy nhẹ, hợp với phồng), `straight` (đều).

### Đổi sang vật khác giữa video

`{ at: "tire", take: 0, object: "tire", camera: "tire" }`: cắt sang lốp xe. Luôn đổi `camera` cùng lúc với `object`, và để `take: 0`. Đổi về: `object: "hand", camera: "whole"`.

Lốp xe (`tire`): nút `speed` 0–1 (bánh quay, nước bắn), `channel` 0–1 (nước chạy trong rãnh). Góc máy: `tire` (cả bánh), `tread` (gần mặt lốp).

Vật mở đầu ghi ở `object: "hand"`. Không ghi thì là `hand`.

### Góc máy của bàn tay

| Tên | Thấy gì |
|---|---|
| `whole` | cả bàn tay |
| `tips` | gần các đầu ngón |
| `closeTips` | rất gần ngón giữa và áp út |
| `indexMiddle` | ngón trỏ và ngón giữa |
| `ringPinky` | ngón áp út và ngón út |
| `palm` | lòng bàn tay |
| `fromLeft`, `fromRight` | nhìn chéo |

Chỉnh thêm: `camera: { to: "tips", dist: 18 }`. Có `x`, `y` (điểm nhìn), `dist` (13–60, nhỏ là gần), `turn` (-50–50, xoay ngang), `tilt` (2–60, nhìn từ trên xuống).

Thấy bao nhiêu? `dist` 38 thấy cả tay, 20 thấy 3 ngón, 15 thấy 2 ngón. Tăng `x` thì máy quay nhìn sang phải (phía ngón út), tăng `y` thì nhìn lên đầu ngón. Ngón út: dùng `ringPinky`, đừng dùng `tips` (bị cắt mất).

### Chọn một lần cho cả video

- `look`: `bath` xanh phòng tắm · `night` tối · `warm` ấm · `lab` xám sáng
- `skin`: `tan` (mặc định) · `light` · `dark`
- `water: false`: bỏ nước
- `glowColor`: `red` (mặc định) · `blue` · `green` · `yellow`
- `titleUntil`: lúc chữ to biến mất. Không viết thì ngay trước câu 2
- `end`: lúc hết video. Không viết thì 1 giây sau lời
- `keep`: các cụm chữ không được ngắt đôi ở phụ đề. Ví dụ `keep: ["vi khuẩn", "nồi cơm"]`

`labels` là chữ phụ: `from`, `until`, `text`, `x` (80–1000), `y` (160–1380), `size`, `color` (`white yellow red green blue`). Chữ tiêu đề nằm ở y 130–340. Lời chạy ở y 1500. Đừng đặt label vào hai chỗ đó, và đừng che thứ đang nói tới. Ở góc `whole` và `tips`, chỗ trống trên đầu ngón là y 160–440 sau khi tiêu đề biến mất. Cứ `look` rồi dời.

## Luật để video dễ xem

1. **Giây 0 đã thấy thứ lạ.** Đặt sẵn trong `start`, đừng mở bằng cảnh trống.
2. **Hình đổi đúng lúc lời nói tới nó.** Dùng `[ten]`, đừng đoán giờ.
3. **Đừng để quá 3 giây không có gì đổi.** `check` sẽ nhắc.
4. **Đừng quay gần chỉ một ngón, và đừng cho một đầu ngón phồng to.** Dễ bị nhìn nhầm thành thứ khác. Luôn thấy ít nhất 2 ngón.
5. **Câu mở đầu không nói luôn đáp án.**
6. **Cuối nối về đầu.** Người xem Short xem lặp. Bước cuối cùng đưa mọi nút về đúng như `start`.
7. **Nói tới cái gì thì máy quay đang ở chỗ đó rồi.** Muốn xem xong mới lùi máy thì dùng `"beat3.end+0.3"`.
8. Mở `build/look.png` xem trước khi render. `check` chỉ bắt lỗi gõ, không biết hình có đẹp hay không.

## Kho đồ hiện có

`hand` (bàn tay, nhìn từ lòng bàn tay), `tire` (lốp xe trên đường ướt) và `tooth` (răng hàm; nút `decay` 0–1 làm lỗ sâu lớn dần; góc máy `tooth`, `toothTop`), `chili` (quả ớt; nút `open` 0–1 mở ra thấy hạt; góc máy `chili`, `chiliIn`). Danh sách mới nhất: `template/kit3d/objects/all.js`.

Kịch bản cần thứ chưa có, ví dụ răng, mắt, quả trứng, cái nồi: **tự dựng**, theo `TU-DUNG-VAT-3D.md`.

Mẫu video đầy đủ để học theo: `videos/55-ngon-tay-nhan-short/scene.js`.

## Khi bị kẹt

| Thấy | Làm |
|---|---|
| `trang không mở được` | `scene.js` thiếu dấu phẩy, ngoặc hoặc nháy |
| `không có nút ...`, `không hiểu mốc ...` | gõ sai tên. Đọc gợi ý ở cuối dòng lỗi |
| `máy này không có GPU` | chạy `render` trên Mac |
| Hình không khớp lời | dùng `[ten]` thay cho số giây |
| Hình nhảy đột ngột | hai bước đổi cùng một nút chồng giờ nhau. Dời một bước |
