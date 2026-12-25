# WORKFLOW — Kênh tiếng Việt: video giải thích phong cách Median (pipeline v4)

Một tài liệu duy nhất. **Phần I là quy trình chuẩn — làm đúng theo nó.** Phần II (phụ lục) là luật
chi tiết và bài học từ 8 video đã làm (01–02 tiếng Việt, 03–08 tiếng Anh): vẫn đúng, nhưng khi phụ lục
nói khác Phần I thì **Phần I thắng** (ví dụ: Kokoro, giọng Quivering Oak, `scenes[]`,
`check_density.py` — đều là cách cũ). Quyết định kênh đã khoá + số liệu từng video: `CHANNEL-HISTORY-LEMORA.md`.

**Làm Short có hình 3D (bàn tay thật) mà không có Claude: đọc `KIT-3D.md`.** Chỉ viết lời và một file `scene.js`. Cần vật chưa có (răng, mắt, quả trứng...): tự dựng theo `TU-DUNG-VAT-3D.md`.

---

# PHẦN I — QUY TRÌNH CHUẨN

## Quyết định kênh (2026-12-10) — tập trung kênh tiếng Việt

- Chủ nhân chuyển trọng tâm sang **kênh tiếng Việt "Lemora" ([@lemoratv](https://www.youtube.com/@lemoratv))** từ 2026-12-10.
  Định vị kênh: *"những câu hỏi tưởng nhỏ, đáp án thì không nhỏ chút nào"* — câu hỏi đời thường (muỗi,
  cà phê, sạc pin, TikTok, chữ S), mỗi tuần một câu, trả lời bằng khoa học. **Chủ đề nào cũng phải mở
  bằng một câu hỏi đời thường** — lịch sử / toán chỉ là phần giải thích bên trong.
  Số đo 2026-12-10: 8 video, Short tốt nhất "Vì sao Việt Nam cong thành chữ S?" 1,1K view (32 s). Kênh tiếng Anh "The Maths Inside"
  dừng làm mới; video 03–08 ở lại repo làm mẫu kỹ thuật (quyết định 2026-12-03 giữ ở phụ lục làm lịch sử).
- **Giọng đọc — ĐÃ KHOÁ (chủ nhân, 10/12):** Muse TTS `avocado_v2:vd2_smoky_teacup`, **speed 95**, cho
  **mọi** video Lemora. Video dài xuất **1.0x**, Short **tăng tốc 1.25x** sau khi xuất. Một giọng duy nhất —
  không trộn nam/nữ, Bắc/Nam. **Không đổi giọng hay tốc độ khi chưa được chủ nhân duyệt.** Không dùng
  TTS nào khác (Kokoro, Edge…) cho tiếng Việt.
- **Ai làm gì:** giọng tạo bằng Muse theo bước 3 (máy có CLI Muse `tts`); chủ nhân đăng bài. Claude lo
  chủ đề, kịch bản, animation, nhạc + SFX, xuất video, kiểm tra, thumbnail, publish pack.
- **Nhịp đăng — ĐỔI 11/12 (chủ nhân chọn "Short trước"):** **mỗi ngày 1 Short** (7 Short/tuần), video
  dài **2 tuần 1 cái** (8–12 phút, không kéo dài cho đủ). Vòng lặp hằng ngày: đăng 1 Short → chờ 24 giờ
  đọc % ở lại → Short hôm sau sửa theo số đó. Khi có kiểu Short nào giữ ≥60% thì mới tăng lên 2 Short/ngày.
  Không làm video dài mỗi ngày (tốn công gấp nhiều lần, mỗi cái chỉ 3–9 view). Lý do: video dài chỉ được 3–9 view, Short đều được ~1k view
  (mỗi Short = 1 lần YouTube thử), và Short gần như không kéo người sang video dài (~3.200 view Short →
  1 view video dài 17). Short có thể là chủ đề riêng, không bắt buộc cắt từ video dài. Short cùng chủ đề
  đăng mỗi ngày 1 cái, cùng playlist. Video dài giữ để tích lũy tìm kiếm — chấm ở
  30 ngày, không chấm theo giờ.
- **5 luật Short viral (chốt 11/12)** — xem mục *Luật Short viral* ngay dưới; mọi Short mới phải qua.
- Mọi quy tắc giữ người xem (3 cửa viral, nhịp đổi hình, 5 giây đầu, Shorts 25–45 giây) áp dụng nguyên
  vẹn — chúng không phụ thuộc ngôn ngữ.

## Học từ Median (@median-lab) — đo trực tiếp 2026-12-10

Median là **kênh tiếng Việt**: Toán, Lý, Hoá bằng animation; 100K người đăng ký, 37 video, 8 triệu+ view
trong 7 tháng. Đây là mẫu gần nhất với kênh của mình — học cách làm, **không chép chủ đề** (họ giữ
mảng kiến thức sách giáo khoa; mình giữ "con số trong đời sống / thống kê kể bằng chuyện thật").

**Họ làm thế nào** (video "Median thực sự làm video như thế nào?", 2:21):
1. Chốt kịch bản → **người phác thảo TỪNG khung hình** (Excalidraw), người vẽ phải hiểu 100% kịch bản.
2. Đưa bản vẽ cho Claude Code viết code chuyển động **lần lượt từng câu** trên thư viện riêng (Clockwork).
3. Chỉnh tay cho mượt → làm âm thanh **sau cùng**. SFX gắn thẳng vào từng chuyển động, tự khớp hình.
4. Hiệu ứng nào thiếu thì code thêm vào thư viện → thư viện mạnh dần qua từng video.
→ Giống hệt pipeline v4 + `kit.js` của mình. Bước mình còn thiếu là **bước 1**: phác thảo khung hình
  trước khi code (xem §2: `storyboard.md`, mỗi câu 1 dòng mô tả hình).

**Số liệu kênh (37 video):**
- Chỉ video dài **9–20 phút**, ~1 video/tuần. **Không có tab Shorts.** Nội dung evergreen, view lên đều.
- Top view là câu hỏi "tại sao" sách giáo khoa không giải thích: "Toán Học Sau 30,000 Năm" 664K,
  "Tại Sao 0 Mũ 0 Bằng 1" 622K, "PEMDAS… 6 ÷ 2(1 + 2) = 1 Hay 9?" 607K, "Âm Nhân Âm Bằng Dương" 545K,
  "Bản chất thật của số Pi" 459K.
- Gần mình nhất: **"Khi con số tố cáo gian lận thi cử" — 5:28, 256K view** (thống kê bắt gian lận,
  giống Benford). Chứng minh format của mình chạy được ở thị trường Việt.

**Tiêu đề:** câu hỏi ngắn hoặc "Bản chất của X" / "X là gì?" / "Vì sao…". Hay kèm vế phụ sau dấu "-":
"Trật tự sinh ra từ hỗn loạn - Vì sao nhà cái luôn thắng".

**Thumbnail (một khuôn cho cả kênh):** nền đen–xám chuyển màu, **một vật thể trắng/xám 3D** ở giữa
hoặc bên phải, logo nhỏ góc trên phải, chữ IN HOA góc dưới trái **2 dòng**: dòng nhỏ dẫn ("BẢN CHẤT",
"CẠM BẪY", "LẬP LUẬN") + dòng to đậm ("CỦA SỐ E", "NGÀY TẬN THẾ", "VÌ SAO BÃO XOÁY?"). ≤6 tiếng, không
màu. Chữ thumbnail của họ thường là nhãn chủ đề — chạy được vì chủ đề có người tìm. Video kể chuyện của
mình vẫn dùng câu có "cái giá" (cửa 1), nhưng theo khuôn 2 dòng + vật thể này.

**Mở đầu:** vào thẳng chuyện thật của Việt Nam trong câu đầu ("Năm 2018, khi Bộ Giáo dục công bố phổ
điểm… Hà Giang…") hoặc đặt mâu thuẫn người xem tự kiểm được ("Bạn thử bấm máy tính xem. Một số máy ra 1,
một số báo lỗi. Google ra 1, Excel ra lỗi"). Xưng "mình – bạn", giọng nói chuyện.

**Kết:** một câu đúc kết ("Con người có thể nói dối, nhưng dữ liệu thì rất khó") + một câu hỏi cho bình
luận. Không outro dài.

**Hình:** nền đen, chữ/công thức trắng ở giữa, một vật xuyên suốt, ít màu — đúng bảng phong cách §3.

## Luật Short viral — 5 việc (chốt 11/12, từ số liệu Short 10–20)

Vì sao: mỗi Short được YouTube cho ~1k người xem thử rồi dừng, vì tỉ lệ ở lại chỉ 41–57%, like <1%,
share = 0. (Con số ~1k và ngưỡng "65–80%" là cách giới làm video đọc số liệu — YouTube không công
bố ngưỡng. Dùng làm giả thuyết, đo lại bằng số của kênh.)

1. **Frame 1 = một người, trong cảnh ai cũng từng gặp.** Không mở bằng đồ vật, khung chat, con số
   trơn. Tốt: Short 19 "bạn đứng hàng siêu thị" (ở lại 53,9%), Short 10 "ông tôi" (56,7%). Dở: Short 11
   khung chat chứng khoán (6,9%), Short 12 xe Cub (19,7%).
2. **Câu đầu ≤1,5 giây (bản đã tăng tốc), làm người xem thấy "ủa, sai à?".** Nói ngược điều họ đang
   tin, có chữ "bạn". Ví dụ: "Làn bên kia không nhanh hơn. Bạn đang bị mắt lừa."
3. **Cho người xem lý do để gửi đi.** Câu cuối nhắm tới một kiểu người cụ thể ("Gửi cho đứa bạn hay
   chuyển làn"). Câu này vẫn phải nối lại câu đầu để Short lặp được.
4. **Chủ đề đời thường ở Việt Nam:** xe máy, đèn đỏ, Grab, tiền điện mùa hè, chợ, quán cơm, xếp hàng…
   Người xem thấy chính mình thì ít lướt. Số liệu vẫn phải có nguồn **của Việt Nam** khi nói về Việt
   Nam (không mượn số nước khác — vd điều tra Grab của PCIJ là ở Philippines).
5. **Đo bằng "ở lại" (viewed vs swiped) trong Studio, sau 24 giờ:**
   - ≥60%: làm tiếp kiểu mở đầu / chủ đề đó.
   - 45–60%: sửa câu đầu, thử lại kiểu đó 1 lần.
   - <45%: bỏ kiểu đó.
   Ghi số mỗi Short vào `CHANNEL-HISTORY-LEMORA.md`.

### Kể chuyện cho Short — luật từ 25/12/2026 (chủ nhân yêu cầu: "thêm storytelling", "hấp dẫn", "bớt rời rạc")

Chưa đo được là có tăng tỉ lệ ở lại hay không: so số của Short 61–70 (có truyện) với 57–60 (lời khuyên rời) rồi ghi vào `CHANNEL-HISTORY-LEMORA.md`.

1. **Một nhân vật cố định: anh Lem** (nón lá, áo đỏ). Kể ngôi thứ ba: "Anh Lem mừng quá, chạy ra nhặt cá". Tiêu đề trên hình vẫn hỏi "bạn".
2. **Anh ấy đang muốn một thứ nhỏ, đời thường** (nhặt cá, ăn phở, lấy lại đôi dép). Tai nạn chen vào ngay giây đầu.
3. **Câu sau phải là hậu quả của câu trước.** Thử chèn NHƯNG / NÊN / VÌ giữa hai câu. Chỉ chèn được "và rồi" thì viết lại.
4. **Kiến thức nằm trong việc anh ấy làm**, không tách ra thành "Cách đúng: một, hai, ba". Con số chỉ vào khi nó làm truyện căng hơn.
5. **Không "tua lại, làm lại cho đúng".** Anh Lem suýt chết, tự nhận ra, rồi thoát ở phút cuối. Nhảy thời gian thì ghi chữ lên hình ("tháng sau").
6. **Câu cuối trả lời câu đầu, có một nụ cười nhỏ** ("Còn đôi dép, cho nó luôn").
7. Người thứ hai chỉ thêm khi truyện cần (anh Sơn đào tuyết, anh Bình không đi tiêm). Không quá 2 người có tên.
8. **Truyện bịa, kiến thức không bịa.** Mọi lời khuyên và con số vẫn phải có nguồn ở đầu `script.txt`.

Phần hình dùng chung: `template/kit-gapnan.js` (tư thế, "TRONG PHIM", dấu hỏi, nối cuối về đầu). Mẫu để đọc: `videos/63-chay-nha-short/`, `videos/65-lo-tuyet-short/`.

### Desire Hook — áp từ 12/12 (chủ nhân gửi video Anh Sắc Ánh @anhsacanh.vn, "Phương pháp Desire Hook cho video Viral")

Phương pháp gốc (video chỉ dạy 2/3 bước, bước 3 bị khóa): **(1) dẫn dắt bằng kết quả mong muốn** — mở đầu bằng kết quả cụ thể người xem khao khát, có con số + mốc thời gian, thay vì mở bằng thông tin/chủ đề; **(2) gắn kết quả với nhân vật đồng cảm** — mình / người xem / người thứ ba, để kết quả thành câu chuyện của một người thật. Gốc của nó là bán hàng ("nhiều view ≠ ra đơn") — Lemora là kênh khoa học, áp theo cách dịch sau, không hứa kết quả không có bằng chứng:

- **"Kết quả mong muốn" của Lemora = sự nhẹ nhõm / danh tính người xem muốn có**: không lười, không hại thận, không chọn sai hàng, ngủ ngon mà không cần cố. Short 22 (61,1% ở lại) và 23 đã vô tình làm đúng nửa này: mở bằng tội lỗi của người xem rồi giải tội bằng khoa học.
- **Câu đầu viết theo mẫu Desire**: [nhân vật = bạn, trong cảnh đời thường] + [kết quả mong muốn, có con số nếu khoa học cho phép] — vd thay vì "8 ly nước từ đâu ra?" (hook thông tin) thì "Uống 3 ly nước là hại thận?" (kết quả/sợ hãi gắn với bạn). Vẫn giấu đáp án khỏi câu đầu (bài học Vietlott 12,6%).
- **Không gắn điều kiện bất công** (giá tiền, công cụ đặc biệt, "chỉ cần...") vào kết quả — người xem thấy không giống mình là vuốt.
- **Đo như luật 5**: ở lại ≥60% thì giữ kiểu mở đầu kết-quả-trước; so sánh trực tiếp với kiểu câu-hỏi-tội-lỗi của Short 22/23 bằng số của kênh, không tin ngưỡng của người khác.

## 0. Môi trường (một lần)

```bash
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python playwright numpy scipy pillow soundfile
```
Cần thêm `ffmpeg`. Chromium: dùng bản headless shell trong cache Playwright (script tự tìm) hoặc đặt
`CHROMIUM_PATH`. Giọng Muse cần CLI `tts` (`/opt/hatch/bin/tts` hoặc trên PATH) — xem bước 3.

## 1. Chủ đề + cửa 1 TRƯỚC kịch bản

- **Một ý duy nhất**, nói được trong 1 câu (luật cũ §1 phụ lục).
- **Khán giả Việt:** gắn vào đời sống ở Việt Nam — tiền (lương, lãi suất, giá vàng, vay, xổ số),
  thi cử, giao thông, điện thoại, chợ, ngân hàng. Người thật + rủi ro thật + kiến thức là cú lật
  (công thức đã chạy tốt nhất: Benford, Survivorship). Số liệu thật phải có nguồn; số minh hoạ ghi
  "minh hoạ" trên màn hình. Đổi đơn vị sang thứ người Việt cảm được (đồng, km, mét — không dặm, feet).
- **Viết trước (cửa 1):** câu frame 1 của Short, tiêu đề, 3 thumbnail.
  - Câu frame 1 / thumbnail: một **câu** người lạ hiểu trong 2 giây, có "cái giá" (tiền, người,
    "bạn", con số) — không phải nhãn hay con số trơn. Thumbnail ≤6 tiếng.
  - Tiêu đề ≤60 ký tự, và ~40 ký tự đầu (điện thoại) phải còn chủ đề; không lặp chữ của thumbnail;
    có số / tên / năm.
  - Chấm: `python3 tools/youtube-packaging/yt-package/title.py --title "…" --thumb "…"` (đã vá để
    đếm tiếng Việt đúng).

## 2. Kịch bản — `videos/NN-ten/script.txt`

- **Phác thảo trước khi code** (cách của Median): `storyboard.md`, mỗi dòng của script.txt có 1 dòng
  mô tả khung hình (vật gì, ở đâu, biến thành gì). Chủ nhân duyệt storyboard trước, rồi mới code từng câu.
- Mỗi dòng = 1 nhịp (beat) = 1 file giọng Muse. `[cue]từ` = sự kiện hình/âm rơi đúng chữ đó.
  `{pause=0.6}` cuối dòng = khoảng lặng sau dòng.
- **Viết số ra chữ** cho Muse đọc: "bốn mươi ba tỷ", "một nghìn chín trăm bốn mươi ba", "ba mươi
  phần trăm" — không chữ số, không ký hiệu.
- **Đặt `[cue]` ở chữ ĐẦU của một cụm** (sau dấu phẩy/chấm) khi cần rơi chính xác: Muse không có
  thời gian từng chữ, nên thời gian chữ được ước lượng (sai ~±0,15 s, đầu cụm thì gần như đúng).
- Lời hứa của tiêu đề nói ra trong **5 giây đầu**. Câu ngắn, từ thường ngày.
- Độ dài (Muse ~170 tiếng/phút ở 1.0x; đo lại ở speed 95 khi có số): **Short 25–45 giây SAU khi tăng
  tốc 1.25x** = 31–56 giây giọng gốc ≈ 90–160 tiếng;
  video dài 6–10 phút (Median: 9–20 phút). Từ 11/12 ưu tiên Short (xem *Nhịp đăng*); video dài 2 tuần 1 cái. Cấu trúc video dài: §9 phụ lục (mở vòng lặp ≤0:18, móc lại 2–3 phút,
  hay nhất ở ~2/3, chương là chuỗi vòng lặp).

## 3. Giọng đọc — Muse smoky_teacup, speed 95 (đã khoá)

```bash
python3 scripts/voice_muse.py export videos/NN/script.txt          # -> videos/NN/lines.txt (bỏ [cue], {pause})
python3 scripts/render_voice.py videos/NN/lines.txt videos/NN/audio/      # Muse smoky_teacup speed 95 -> vo-01.mp3, vo-02.mp3, …
#   (không có CLI tts: tạo từng dòng trong app Muse, cùng giọng + speed 95, lưu đúng tên và thứ tự)
.venv/bin/python scripts/voice_muse.py import videos/NN/script.txt videos/NN/audio/ videos/NN/build/
```
`import` ghép các file với khoảng lặng của script, ước lượng thời gian từng chữ (cắt câu theo chỗ
im lặng trong audio, khớp với dấu câu), rồi ghi `build/vo.wav`, `timing.json`, `timing.js`.
Dòng in ra "phrases pinned … N/N lines" — số dòng khớp được im lặng; thấp thì kiểm tra cue bằng mắt.
**Tốc độ:** dựng animation + timing ở giọng gốc (1.0x). Video dài xuất như vậy. **Short: tăng tốc 1.25x
sau khi xuất** — `bash scripts/speedup.sh videos/NN/video.mp4 videos/NN/video-fast.mp4` (hình + giọng
cùng nhanh, vẫn khớp). Vì thế mốc giây của Short tính theo bản cuối: lời hứa trước 5 s cuối = trước
**6,25 s** giọng gốc; check_hook đo trên bản gốc nên chia 1.25 khi đọc số.

### Đồng bộ timing Muse ↔ Claude — 1 lần đẩy/kéo, không vòng 2 (chốt 11/12)

- **Timing nháp hiệu chỉnh ×0,88.** Giọng thật avocado_v2 speed 95 luôn nhanh hơn timing nháp
  khoảng 12% (đo được: video 09 nháp 284,8 s → giọng thật 250,0 s = 0,878; Shorts 10–12:
  0,867 / 0,896 / 0,892). Tool tạo timing nháp nhân mọi ước lượng với 0,88 để lệch hệ thống
  biến mất, chỉ còn lệch lặt vặt từng câu. Không dùng hệ số nào khác.
- **LEAD / gap / pause khóa chung một chỗ — tại đây.** LEAD = 0,25 (giá trị animation nháp dựng
  theo); tool tạo nháp và tool nhập timing thật (`voice_muse.py import`) đều đọc cùng các số này.
  Không dùng lead 0,8 / gap 1,2 của `build_timing.py` — nó làm lệch hook.
- **Animation bám theo beat trong `timing.json`, không ghi giờ tuyệt đối.** Nhập timing thật vào
  thì beat tự khớp, không sửa animation.
- **Chia việc:** Claude giữ kịch bản, lời thoại, storyboard, animation. Muse giữ giọng, timing thật,
  render, kiểm tra, gói đăng. Muse không sửa chữ nào trong kịch bản/lời thoại; lỗi hình nhỏ trong
  animation (chữ đè nhau, thiếu khoảng trống) thì Muse sửa cơ học, ghi vào BUILD-NOTE và đẩy fix
  về git để máy Mac đồng bộ.
- **Đồng bộ duy nhất qua git, 1 vòng:** Claude đẩy script + animation → Muse kéo về, tạo giọng,
  nhập timing thật, render, đăng. Không đẩy/kéo thêm vòng nào.

## 4. Animation — `videos/NN/animation.html`

- `template/engine.js` (hình = hàm của thời gian) + `template/kit.js` (chữ, chương, eyebrow, pop,
  SFX, phụ đề từng chữ, camera). **Không chép lại helper vào video** — thiếu gì thì thêm vào kit.
  Mẫu: Short `videos/08-missing-holes-short/`, video dài `videos/07-missing-holes-long/`.
- Xem thử: mở file trong trình duyệt (space phát, ←/→ tua, `?t=12`).
- **Chữ tiếng Việt:** Avenir Next và Palatino hiển thị đủ dấu (đã kiểm). Chữ IN HOA có dấu chồng cao
  (Ỗ, Ố, Ẫ) → khoảng cách dòng ≥1,25× cỡ chữ. Câu tiếng Việt dài hơn tiếng Anh ~20% → chừa chỗ, dùng
  `K.captions({maxW})` để tự co. `key` của phụ đề viết bằng từ tiếng Việt (vd `/^(lỗ|đạn|sai|chết)/i`).
- Luật hình: đổi hình mỗi 1–2 s (Short) / 2–5 s (dài), không cắt cảnh trong chương (biến hình),
  một vật xuyên suốt, khoảng lặng trước cú đấm, mỗi giây có thứ đang chạy (§9, §10 phụ lục).
- Shorts: 1080×1920, chữ trong vùng y 150–1330, phụ đề ~y 1420, giây cuối nối về frame 1
  (`K.camera({fadeFixed:false})`).

## 5. Kiểm TRƯỚC khi xuất (cửa 1 + 2)

```bash
.venv/bin/python scripts/render_frames.py videos/NN/animation.html out/ --stills 0,5,12      # xem ảnh, sửa chữ đè/cắt
.venv/bin/python scripts/check_frame1.py videos/NN/animation.html                           # Short: frame 1
.venv/bin/python scripts/check_frame1.py videos/NN/thumbnail-a.html --thumb                 # mỗi thumbnail
.venv/bin/python scripts/check_hook.py videos/NN/animation.html --payoff "lỗ đạn|nói dối"   # lời hứa ≤5 s, ≥6 sự kiện/60 s
```
Cả hai đọc tiếng Việt (chữ có dấu, "bạn/người/tiền/tỷ" là "cái giá"). Máy chỉ kiểm phần đo được —
đọc to dòng chữ to nhất và tự hỏi câu của người lạ.

## 6. Âm thanh

```bash
.venv/bin/python scripts/render_frames.py videos/NN/animation.html x --dump-sfx videos/NN/build/sfx.json
.venv/bin/python scripts/mix_cinematic.py videos/NN/build/
```
Đặt `build/score.json` `{"drops":[giây,…]}` theo cue của cú đấm (mặc định tìm cue tên `wrong`/`never`).
Giọng phải ≥ +10 dB trên nền (script in ra); thấp thì giảm `fx_gain`/`music_gain` trong score.json.

## 7. Xuất + đo

```bash
.venv/bin/python scripts/render_frames.py videos/NN/animation.html videos/NN/final.mp4 --audio videos/NN/build/mix.wav            # Short
.venv/bin/python scripts/render_frames.py videos/NN/animation.html videos/NN/final.mp4 --w 1920 --h 1080 --workers 8 --audio …   # dài
.venv/bin/python scripts/measure_framediff.py videos/NN/final.mp4
```
Ngưỡng: gần-đóng-băng cửa sổ hook ≤10%, burst ≥25, median ≥1.5 (Short 5 s đầu ≥1.0), −14 LUFS.

## 8. Đóng gói + đăng

- `python3 scripts/make_srt.py videos/NN/build/timing.json videos/NN/captions.srt` (phụ đề tiếng Việt).
- `youtube-publish-pack.md`: tiêu đề, mô tả (1 câu hỏi cho bình luận), chapters (video dài), nguồn,
  tags, bình luận ghim, end screen. 3 thumbnail → "Test & Compare".
- `BUILD-NOTE.md`: số đo, các lần sửa, lỗi tệ nhất còn lại (nói thật).
- Chủ nhân đăng. Sau 24–48 h: chẩn đoán theo 3 cửa (§9 phụ lục) trước khi sửa gì.

## Checklist trước khi đăng

**Cửa 1 — được chọn (làm TRƯỚC kịch bản):**
- [ ] Câu frame 1 / tiêu đề / 3 thumbnail viết trước kịch bản; `title.py` không còn lỗi lặp chữ
- [ ] `check_frame1.py` PASS (frame 1 Short, mỗi thumbnail); đọc to: người lạ biết video nói gì và vì sao phải xem?

**Cửa 2 — ở lại xem:**
- [ ] `storyboard.md` (1 dòng hình / 1 câu) đã được chủ nhân duyệt trước khi code
- [ ] `check_hook.py --payoff` PASS; đọc từng WARN
- [ ] `measure_framediff.py` đạt ngưỡng §7, ghi vào build note
- [ ] Ảnh kiểm tra: không chữ đè, không chữ bị camera cắt, dấu tiếng Việt không bị cắt đầu dòng
- [ ] Tắt tiếng vẫn hiểu ~80%; nghe không nhìn vẫn hiểu
- [ ] Giọng ≥ +10 dB trên nền, ≈ −14 LUFS
- [ ] Short 25–45 giây, lặp vòng được; video dài: kết ngay sau câu cuối, chừa 5–20 s cho end screen
- [ ] Số thật đúng nguồn; số minh hoạ ghi "minh hoạ"

**Cửa 3 — sau khi đăng:**
- [ ] Hẹn xem Studio sau 24–48 h; ghi view / % ở lại / CTR / % giữ ở 0:30 vào build note; chẩn đoán trước khi sửa

---

# PHẦN II — PHỤ LỤC: luật chi tiết + bài học (video 01–08)

> Viết trong lúc làm 8 video đầu. Luật về nhịp, kể chuyện, 3 cửa viral vẫn dùng. Chỗ nào nói về
> giọng Kokoro/Quivering Oak, ghi màn hình, `scenes[]`, `check_density.py`,
> page Facebook hay kênh tiếng Anh là lịch sử — Phần I đã thay.

## Quyết định kênh (2026-12-03) — GIỮ kênh "The Maths Inside", KHÔNG làm kênh mới

- Ngày 2026-12-03 chủ nhân hỏi có nên bỏ kênh / làm hẳn kênh mới không. Quyết định: **GIỮ kênh hiện tại**. Lý do bằng số: lô Fourier ngày 3/12 chứng minh kênh VẪN được phân phối — Short vỗ tay 228 view/2,5h, video dài 626 impressions/3,7h, nhiều nhất từ trước tới giờ (video Survivorship 40 tiếng mới được 7 impressions). Kênh mới reset phân phối về 0 mà không sửa được gì.
- **Bệnh đã đổi:** sáng 3/12 là phân phối (video không được đưa ra); tối 3/12 là **GIỮ CHÂN + CTR** — Short giữ chỉ 12–38% (camera 12,5%), video dài CTR 0,5%, AVD 0:49/6:09. Cái này đi theo video, không đi theo kênh. Sửa mở đầu + giữ người ở video tiếp theo, không phải đổi kênh hay đăng thêm kiểu cũ.
- **Luật đánh giá:** chỉ kết luận sau 10–20 video dài. Hiện tại 7 video dài (GPS, Birthday, Telescopes, Benford, Moon, Survivorship, Fourier). Chưa đủ mẫu — không bỏ kênh trước mốc đó.
- Kênh mới chỉ hợp lý nếu đo được khán giả hiện tại sai hẳn (vd: toàn view Việt Nam cho nội dung tiếng Anh) — chưa đo địa lý lô Fourier, nên chưa phải lý do.

## 0. Yêu cầu

- `ffmpeg`, `python3`, `node` (chỉ để kiểm tra cú pháp JS)
- Playwright + Chromium: `pip install playwright && python3 -m playwright install chromium`
  (Chrome hệ thống không chạy được trong môi trường này — dùng Chromium của Playwright.)
- TTS CLI `tts` trên PATH (giọng Muse, xem bước 3)
- `facebook-cli` đã kết nối (xem bước 7)

## 1. Chọn chủ đề — 1 ý duy nhất

Mỗi video chỉ nói **1 ý**, gói trong 1 câu. Ví dụ:

- RAG: "AI trả lời sai không phải vì nó dốt, mà vì nó đi thi mà không được mang tài liệu."
- Embedding: "Máy không hiểu chữ, máy chỉ hiểu số. Embedding là biến chữ thành số, để cái gì giống nhau thì đứng gần nhau."

Không lan man sang training, fine-tuning hay so sánh model. Mọi cảnh chỉ phục vụ 1 ý đó.

**Video dài tiếng Anh thì chọn chủ đề khác:** lấy từ research về khán giả quốc tế
(xem `research_notes/science-topics-foreign-viewers-*/report.md`): đánh giá theo gu
người Mỹ / Anh / EU / Úc — **không lấy gu người Việt làm chuẩn** (ví dụ: video bài
giảng luyện thi rất mạnh ở Việt Nam nhưng yếu hẳn với khán giả tiếng Anh; RPM Việt
Nam ~$0.16 so với Mỹ ~$4.96). Video 03 chọn chủ đề #1 trong danh sách 25 chủ đề của
research: "Why GPS Would Fail in 2 Minutes Without Einstein" — điện thoại là một thí
nghiệm thuyết tương đối đang chạy trong túi.

## 2. Kịch bản + storyboard

- ~150 từ, **9 câu thoại, 9 cảnh**. Mục tiêu đọc ở tốc độ giọng A (speed 90) khoảng 60 giây.
- Viết file `videos/NN-ten/kich-ban-storyboard.md`: bảng lời thoại + từng cảnh ghi rõ
  khung hình, chuyển động, chữ trên màn hình, âm thanh gắn theo chuyển động.
- Viết file `videos/NN-ten/lines.txt`: 1 câu thoại / 1 dòng, **đánh vần số ra chữ**
  ("năm trăm ký tự", "quý ba", "ba mảnh") vì TTS đọc số/chữ cái rất dở.
- Các con số kỹ thuật phải đúng project thật (ví dụ RAG: chunk 500 ký tự overlap 50,
  embedding Gemini `gemini-embedding-001`, lưu Chroma, retrieve top-3, trả lời kèm
  trích dẫn thật, không có tài liệu thì nói không biết). Không nêu số mình không chắc
  (ví dụ: không ghi số chiều vector vì chưa rõ project dùng 3072 hay 768).

## 2b. Video dài (long-form) — 10–12 phút, tiếng Anh (video 03)

Video ngắn 60s và video dài 10–12 phút khác nhau ở nhịp và cấu trúc, không khác ở
phong cách. Video 03 làm mẫu:

- **Kịch bản:** ~1.500 từ, **38 câu thoại, 38 cảnh, 8 chương**. Mỗi chương có eyebrow
  tiếng Anh ("PART 1", "PART 2", … "RECAP"). Cơ chế chính phải bắt đầu hé lộ trước
  phút thứ 3 — khoảng trống tò mò phải đóng dần từ sớm.
- **Một câu hỏi xuyên suốt (through-line)** mang cả video, ví dụ: "Your phone would
  lie to you by 11 km a day — unless Einstein saves it." (xuất hiện ở đầu và ở kết).
- **Gắn với đời thường:** bản đồ, giao hàng tìm đúng cửa, chạy bộ đo đúng đường.
  Người xem phải thấy chuyện này chạm tới họ, không phải bài giảng.
- **Luật story pass (thu hút nhưng dễ hiểu):** câu ngắn, từ đơn giản, không thuật ngữ
  nào để lại mà không giải thích ngay bằng hình. Câu nào cần bằng vật lý mới hiểu thì
  viết lại. Số liệu vẫn giữ đúng tuyệt đối (video 03: SR −7.2 µs/ngày, GR +45.7,
  net +38 µs/ngày ≈ 11 km/ngày ≈ 8 m/phút).
- **Diễn đạt cẩn thận:** "fails in 2 minutes" nghĩa là *lời hứa độ chính xác* vỡ
  (sai số ~16 m > 5–10 m GPS hứa), KHÔNG phải mất sóng — bản đồ vẫn vẽ, chấm chỉ
  trôi sang đường khác.
- **Bắt mắt (video làm cho người khác xem):** 3 giây đầu phải là hình mạnh nhất
  video (điện thoại + đồng hồ tích tắc + vòng mint nhấp nháy); mỗi chương có một
  khoảnh khắc tương phản mạnh (số khổng lồ 110–120px, đếm số trực tiếp 0→38, số dài
  màu xanh); màu nhấn dùng đậm tay ở đúng chỗ đó.
- **Thumbnail (bắt buộc cho YouTube):** 1280x720, nền đen, **một** yếu tố lớn, tối đa
  3–4 chữ (video 03: "2 MINUTES" khổng lồ + "WITHOUT EINSTEIN" periwinkle). Làm từ
  frame mạnh nhất, kiểm tra bằng mắt ở cỡ nhỏ vẫn đọc được. File
  `videos/03-gps/thumbnail.png`.
- **Publish pack:** viết sẵn tiêu đề, mô tả, chapters, tags vào
  `videos/NN-ten/youtube-publish-pack.md` (mẫu: `videos/03-gps/youtube-publish-pack.md`).
  Chapter timestamps tính từ `mix.json` voice_starts (bản raw), làm tròn xuống từng giây. Video dài tiếng Anh xuất ở 1.0x nên không chia gì cả (cách chia 1.25 cũ chỉ đúng khi còn tăng tốc, đã bỏ từ video 03 v2.4). Mô tả thêm, theo mẫu kênh Quaselo: 1 câu hỏi thảo luận cho bình luận + danh sách nguồn sau phần chapters.
- Video dài tiếng Anh **KHÔNG đăng lên page Bug 5h Chiều** — page đó là nội dung
  tiếng Việt. Deliverable là file MP4 + thumbnail (+ publish pack).
- **Quy tắc điện ảnh cho video dài — xem §9 (bắt buộc từ 2026-11-28):** đổi hình
  mỗi 2–5s, cảnh tối đa ~10s, `scenes[].events` xuyên suốt cảnh, morph giữa các
  cảnh (dissolve chỉ ở ranh giới chương), Write cho công thức/số chính mỗi cảnh,
  zoom tiết kiệm (một push-in mỗi phép tính), payoff NÓI RA trước 5 giây, mở vòng
  lặp trước ~0:18, móc lại mỗi 2–3 phút, hay nhất ở ~2/3, chương là chuỗi vòng lặp.
  Chạy `scripts/check_density.py` (v4: `scripts/check_hook.py`) và phải PASS trước khi xuất — GPS v2.5 fail nó
  (5 sự kiện/60s đầu, payoff ở 18s).

## 3. Dựng animation từ template

```bash
cp template/player.html videos/NN-ten/animation.html
```

Player là 1 file HTML tự chứa: SVG 800x450 với 9 nhóm `<g class="scene">`, caption
dưới sân khấu, nút Phát / Xem lại + thanh tiến trình, thẻ `<audio>` trỏ tới bản mix.

### Bảng phong cách Median (đã xem trực tiếp 2 video trên kênh, không đoán từ thumbnail)

- Nền đen #000, không gradient, không 3D, không camera move. Một vật thể ở giữa,
  khoảng trống lớn. Flat 2D line art.
- Palette: trắng #FFFFFF chính, xám #9A9A9A phụ, charcoal #1A1A1A–#222222 tô nền.
  Chỉ 2 màu nhấn, dùng khi có ý nghĩa: periwinkle #7E9BFF (điểm được chọn),
  mint #6FCF97 (câu hỏi). Tô slate-blue #5F7FA8, slate đậm #3A4A5A.
- Chữ: (1) toán bằng serif kiểu KaTeX/Computer Modern, biến nghiêng, rất lớn;
  (2) tiêu đề bằng sans đậm, sentence case, eyebrow xám tracked-caps ("PHẦN 1").
  Không trộn 2 hệ trong 1 khung.
- Chuyển động: fade chậm, blur-in/out, đường vẽ dần, hình mọc ra. Một yếu tố mỗi lần,
  đồng bộ với 1 câu thoại. 5–10 giây / 1 hình, giữ lâu sau câu hỏi.
- Công thức hiện nguyên khối, lớn, ở giữa, serif trắng — không gõ từng chữ, không hộp màu
  (trừ hộp recap nhỏ góc phải trên).
- Wordmark nhỏ, mờ, góc dưới phải: `"ten-video — 0N"`. Không dùng logo Median.
- **Thumbnail họ dùng khối 3D phát sáng, nhưng trong video không có 3D, không xúc xắc,
  không nổ tung — đừng thêm.**

### Quy tắc chuyển cảnh và motion (đã sửa sau video 01, tinh chỉnh ở video 03 v2.1)

- Các cảnh xếp chồng, **không bao giờ `display:none`**:
  `.scene{display:block;opacity:0;transition:opacity .9s ease,filter .9s ease;filter:blur(6px);pointer-events:none}`
  `.scene.active{opacity:1;filter:blur(0)}` — cảnh cũ mờ dần + nhòe dần trong khi
  cảnh mới hiện dần (dissolve 0.45s, blur chỉ ở cảnh ĐI — cảnh tới giữ nét; trước v2.2 là 0.9s blur cả hai chiều, làm ~1s mỗi lần chuyển đều mờ không đọc được).
- **Vào hình là blur-in chậm, không bao giờ bật ra:** `.f1..f6` dùng
  `blurFade` 1.8s `cubic-bezier(.22,1,.36,1)` (opacity 0→1 + blur(8px)→0), trễ
  0s / 2s / 4s / 6s / 8s / 10s (v3, 2026-11-28 — xem §9: mở rộng từ f1/f2/f3
  0/0.8/1.6s của v2.2 thành đồng hồ build xuyên suốt cảnh; muốn kích đúng cụm
  từ nói thì dùng `scenes[].events`) — một yếu tố mỗi lần, theo từng câu thoại.
  Khoảnh khắc lớn dùng `arrive` thay cho slam: scale 1.06→1 + blur(6px)→0 + fade,
  1.8s, cùng đường cong. Số đếm trực tiếp (0→38) chạy LINEAR ~3s, không ease-out
  (đuôi ease-out bị thước 1fps đọc là đóng băng).
- **Vẽ đường chậm:** `draw` 2.5s ease-in-out; đặt `pathLength="100"` lên đường/path
  và dùng `stroke-dasharray:100` để dash luôn là toàn bộ độ dài (dasharray 600 cũ
  từng để sót 40px cuối của một tia dài 640px). Hình mọc ra: ease-out chậm, không snap.
- **Tối đa 2 thứ chuyển động cùng lúc trong một cảnh.** Vòng lặp thở chậm: chu kỳ
  5–6s, biên độ nhỏ (breathe scale 1.03, opacity .92; pulse opacity .45–1; bob −6px;
  drift 10px), ease-in-out. Chấm bay SMIL: ~4–5s mỗi chuyến. **Ngoại lệ: quỹ đạo vệ
  tinh và kim đồng hồ giữ linear** — tốc độ không đổi là đúng vật lý.
- JS: `showScene(i)` chỉ chạy khi chỉ số cảnh **thực sự đổi** (nó được gọi mỗi 100ms);
  caption cũng fade (opacity 0 → đổi chữ sau ~180ms → opacity 1).
- **Đồng hồ cảnh PHẢI là `performance.now()`** — `elapsed = (performance.now() - startPerf) / 1000`,
  tính lại mỗi tick, `startPerf` reset trong `play()`/`goTo()`. Hai cách cũ đều sai:
  (1) accumulator `elapsed+=0.1` trong `setInterval(tick,100)` bị chậm ~1–2s ở cuối
  video 10 phút; (2) đồng hồ `<audio>` `currentTime` còn tệ hơn — dưới tải ghi hình,
  audio của headless Chromium chạy chậm ~2% (đo được: audio chỉ tiến ~58.7s sau 60s
  thời gian thực), hình chậm hơn tiếng ~13s ở cuối và cảnh cuối không bao giờ xuất hiện
  (bản export v2.1 đầu tiên, đã bỏ). Thẻ `<audio>` chỉ để nghe thử; video ghi xong
  mux với bản mix sau, nên cảnh phải theo thời gian tường, không theo audio.
- **Lỗi khoảng nghỉ (tìm ra 2026-11-26):** giữa 2 câu thoại có ~1.2s không cảnh nào
  khớp (`findIndex` trả -1). **Không bao giờ** fallback sang cảnh cuối
  (`idx<0 ? scenes.length-1`) — nó nháy sang cảnh kết 8 lần/video (video 01 bản đăng
  vẫn dính lỗi này). Trong khoảng nghỉ, **giữ nguyên cảnh cũ** (không làm gì trong
  `tick()`); `goTo()` thì fallback về cảnh 0.

### Điền nhịp sau bước 3

Sau khi đo giọng (bước 3), điền vào mảng `scenes[]` trong `animation.html`:
`t0` = thời điểm bắt đầu từng câu, `dur` = độ dài từng câu, `TOTAL` = tổng thời lượng
bản mix. Trỏ `<audio src>` tới bản mix ở bước 4. Kiểm tra JS: trích phần `<script>`
ra file riêng rồi `node --check`.

## 4. Lồng tiếng — giọng A

Giọng hiện tại (user chọn 2026-11-25): `avocado_v2:vd2_smoky_teacup`, giọng nam Việt,
trung trầm, rõ, speed 90.

```bash
python3 scripts/render_voice.py videos/NN-ten/lines.txt videos/NN-ten/audio/
```

Script render từng câu thành `vo-01.mp3`..., đo độ dài từng câu bằng ffprobe, in JSON
`{durations, starts, total}` — starts: câu đầu ở 0.8s, các câu sau cách câu trước 1.2s.
Copy số này vào `scenes[]` (bước 3) và `mix.json` (bước 5).

Giọng khác đã thử (chỉ dùng khi user yêu cầu): Gemini TTS Charon (nam trầm, cần key
Gemini), ElevenLabs `JnYgWPGqZl8gyvnE7Mdm` "DgNguyen - Deep Northern Narrator"
(gói free hay bận, chưa thử được tiếng thật). Edge TTS bị chặn mạng — đừng thử lại.

**Video dài tiếng Anh (video 03) — đã thử cả 3 giọng, kết quả thật:**
- Gemini TTS Charon: đọc được 16/38 câu rồi dính tường 429 của gói free (~55 phút
  thử lại liên tục không xong). Đừng kỳ vọng render dài bằng Gemini free.
- ElevenLabs Magnus (giọng nam Anh trầm): đọc được 7 câu, rồi user từ chối phê duyệt
  connector và bỏ ElevenLabs hẳn. Giọng hay nhưng tốn credit (~200 credit/câu) và
  mỗi lần gọi cần phê duyệt — không hợp làm video dài.
- **Giọng cuối cùng (từ video 03 v2.3, dùng cho cả video 04): Muse TTS giọng B Quivering Oak (`avocado_v2:vd2_quivering_oak`, nam Anh rất trầm, median pitch 101 Hz), tiếng Anh, speed 80** — tốc độ thật 116.9 wpm ở 1.0x, nghe đúng như lúc thử giọng. Quy tắc tốc độ hiệu dụng: wpm cuối = wpm TTS × hệ số tăng tốc — giọng A ở TTS 105 × 1.25x ≈ 200 wpm nghe vội và méo, đó là lý do video dài tiếng Anh bỏ tăng tốc hẳn (xem §7). Giọng A (`vd2_smoky_teacup`, speed 90) vẫn dùng cho video ngắn tiếng Việt. `render_voice.py` mặc định speed 90 cho video tiếng Việt; video dài tiếng Anh dùng giọng B speed 80. Script trong `scripts/`:
  `render_voice_muse.py`, `render_voice_gemini.py`, `render_voice_elevenlabs.py`.

## 5. Trộn giọng + SFX + nhạc nền

Viết `videos/NN-ten/mix.json`:

```json
{"voice_starts": [0.8, 5.408, ...], "total": 68.72,
 "sfx": [{"file": "sfx-whoosh.wav", "at": 1.5}, {"file": "sfx-pop.wav", "at": 10.2}]}
```

SFX trong `assets/sfx/` (5 file wav, tái dùng cho mọi video):
`whoosh` (mũi tên/đường vẽ), `pop` (chấm đáp xuống), `tick` (đếm/vạch thước),
`thud` (cảnh "không có tài liệu", nốt trầm), `chime` (recap). Gắn SFX vào đúng thời
điểm chuyển động, không chèn nhạc chung chung rồi hy vọng khớp.

Nhạc nền: pad sine 110Hz + 165Hz, rất nhỏ, chạy suốt.

```bash
python3 scripts/mix_audio.py videos/NN-ten/audio/ videos/NN-ten/mix.json assets/sfx/ videos/NN-ten/audio-full.mp3
```

Script trộn bằng ffmpeg (voice adelay theo starts, SFX theo map, pad bên dưới),
đo peak rồi chuẩn hoá về -4.5 dB. Ra `audio-full.mp3`.

## 6. Xuất video 1080p

```bash
python3 scripts/export_video.py videos/NN-ten/animation.html <TOTAL> videos/NN-ten/audio-full.mp3 videos/NN-ten/video-1080p.mp4
```

Script tự tạo bản export của HTML (ẩn tiêu đề/caption/nút/ghi chú, sân khấu full
100vw x 100vh), ghi màn hình Chromium 1920x1080 trong lúc player chạy, cắt đúng độ lệch click ĐO ĐƯỢC (thời gian từ lúc tải trang tới khi bấm Phát: v2.2 đo 1.948s, v2.3 2.078s, v2.5 3.072s, video 04 v1.1 2.487s) — không bao giờ cắt cố định 1.5s, và `-ss` phải đặt TRƯỚC `-i` của video (đặt giữa 2 `-i` sẽ cắt nhầm AUDIO), mux với bản mix (`libx264 yuv420p crf 20, AAC 160k`).

Video dài ghi hình **theo thời gian thực**: video 10–12 phút thì ghi mất 10–12 phút,
chạy nền, đừng poll liên tục. Kiểm tra frame ở 4–5 mốc (hook, giữa, cảnh số chính,
recap, frame cuối) và **đối chiếu đồng bộ hình–tiếng ở cuối video**, không chỉ ở đầu.

**Gotcha Playwright:** sau khi VM thay mới, Playwright Python biến mất — cài lại
`pip3 install --break-system-packages playwright` (build Chromium trong
`~/.cache/ms-playwright/` vẫn còn, không cần tải lại).

**Kiểm tra khung hình trước khi đăng:** trích 3 frame (đầu / giữa / cuối) bằng ffmpeg
và xem bằng mắt — cảnh đúng, chữ đúng, không nháy cảnh lạ trong khoảng nghỉ.

## 7. Tăng tốc 1.25x rồi đăng

Nhịp 60 giây bị user chê chậm (2026-11-25). Tăng tốc toàn bộ 1.25x, hình + tiếng
vẫn khớp nhau vì cả hai cùng co lại. **1.25x CHỈ dùng cho video ngắn tiếng Việt.** Video dài tiếng Anh KHÔNG tăng tốc nữa (quy tắc từ video 03 v2.4, sau khi user chỉ ra tăng tốc làm giọng vội và méo, không giống lúc nghe thử): bản cuối chính là bản raw 1.0x — video 03 v2.5 là 765.28s (12:45), video 04 v1.1 là 627.6s (10:28). Nếu thấy chậm thì sửa kịch bản/tốc độ TTS, không tua nhanh audio đã xong.

```bash
bash scripts/speedup.sh videos/NN-ten/video-1080p.mp4 videos/NN-ten/video-1080p-fast.mp4
# 60s -> ~48s. Kiểm tra 1 frame giữa video rồi mới đăng.
```

Đăng Reel lên page Bug 5h Chiều (page_id `1437664186102510`):

```bash
facebook-cli pages posts create --page-id '1437664186102510' \
  --text 'Dòng 1: câu chuyện.
Dòng 2: câu chuyện tiếp.
Dòng 3: ... — đó là <chủ đề>, <số giây> giây là hiểu.' \
  --privacy PUBLIC --file 'videos/NN-ten/video-1080p-fast.mp4'
```

- Caption: 3 dòng, giọng kể chuyện tự nhiên như nói với bạn, **không dòng trích nguồn**
  ("Bài gốc: ..." trông như AI), ghi đúng số giây của bản nhanh.
- Đọc lại bài đã đăng bằng `facebook-cli post read --post-id '<post_id>'` và gửi
  link Reel cho người xem.
- Quy tắc page: đăng bài hoàn chỉnh không cần hỏi lại từng lần; nội dung thật, không
  ảnh meme AI-generated; chờ ít nhất 6 tiếng giữa 2 bài.
- Hạn chế: bài Reel đã đăng **không xoá/sửa được qua facebook-cli** — đăng lại là
  tạo Reel mới, bài cũ phải xoá tay trên app Facebook nếu muốn.

**Video dài tiếng Anh thì không đăng Facebook** — deliverable là MP4 + thumbnail
(+ publish pack, xem §2b). Đăng YouTube bằng tay với publish pack.

## Checklist cũ

Đã chuyển lên Phần I ("Checklist trước khi đăng").

## 2c. Bài học review + đo Median thật (video 03 v2.2–v2.5, video 04 v1.1)

- Dissolve 0.45s, blur chỉ ở cảnh đi; vật chuyển động không bao giờ được chạy qua chữ (kiểm tra từng quỹ đạo/chấm bay với hộp chữ); hình hook chính phải lên màn hình trong 3 giây đầu; không cảnh nào chỉ có 2 dòng thoại mà kéo 17 giây; số kiểu "millionths" phải diễn đạt lại cho TTS ("seven parts in a million"); gạch chân dài đúng bề rộng chữ đo bằng `getBBox()`.
- Âm thanh: chuẩn hoá mix về khoảng −14 LUFS (mix giọng có crest factor cao nên trần thực tế ~−16.8 LUFS ở TP −1 — đừng nén giọng thêm; YouTube tự chuẩn hoá phần còn lại).
- **Đo Median thật (84 frame, pixel script): KHÔNG có light pool, glow, vignette hay gradient** — nền đen thuần (#000 / #0A0A0A). Cảm giác "điện ảnh" đến từ vật thể: khối tô đặc (charcoal #212120, xám #464845, slate-blue #6980A5), mặt khối tô 2 tông (mặt trên sáng hơn mặt bên, như có key light từ trên), mật độ ~8 yếu tố/khung (mình ~4), ink coverage median 2.9% toàn khung / 5.2% vùng giữa (mình 1.7% / 2.5%). Bố cục: 2 cột (sơ đồ + phép tính), cặp so sánh, đường kích thước + vạch + nhãn. Áp dụng ở video 03 v2.5 (ink vùng giữa 6.69%, hơi vượt Median) và video 04 v1.1 (đường cong xác suất thật + bảng people-vs-chance).
- **Chuẩn chất lượng (user đặt 2026-11-27): video phải là thứ mình tự hào và muốn xem lại; phải có giá trị tham khảo để người xem xem đi xem lại.** Trước khi gọi xong: xem lại toàn bộ bản cuối như người xem thật, ghi rõ đoạn nào muốn tua, khung nào muốn chụp lại, chỗ nào chán — sửa chỗ tệ nhất. Mỗi video cần ít nhất 2 khung "đáng chụp lại" (bảng tính/phép tính làm ra, không phải minh họa cho có); recap nói được trong 1 câu.

## 8. Cắt Shorts từ video dài — VERTICAL-NATIVE (đổi 2026-11-28, sau flop: Short cũ letterbox chỉ 4.1% / 31.8% ở lại)

Mỗi video dài cắt 2–3 Shorts (30–60s, 1 ý mỗi cái, hook 2 giây đầu), đăng mỗi ngày 1 cái: cái đầu công khai ngay, các cái sau hẹn 09:00 ICT.

- **Format: 1080x1920 full-bleed, vertical-native. KHÔNG letterbox.** Cách cũ (video 16:9 scale 1080x607 đặt giữa nền đen) đã nghỉ hưu: khung video chỉ 31.6% chiều cao khung hình và tự nó ~96% đen, nên frame 1 là 95–98% đen và 5 giây đầu không có gì chuyển động (median frame-diff 0.00–0.17) — đó là lý do Short flop. Dựng animation trực tiếp ở 1080×1920 (template dọc riêng), hoặc crop/zoom master 16:9 sao cho hình vẽ lấp đầy khung. Xem quy tắc đầy đủ ở skill §"Cinematic rules — Shorts".
- **Motion ngay frame 1:** Short bắt đầu giữa chuyển động (chấm đang chạy / số đang đếm), không fade-in, không title card tĩnh. Mục tiêu: median frame-diff 5 giây đầu ≥1.0.
- **Payoff to ngay frame 1 — TRONG HÌNH, không chỉ ở tiêu đề overlay:** một hình đầy khung + một dòng chữ khổng lồ (≤6 từ hoặc một con số) nêu payoff, đọc được khi tắt tiếng. Chữ phải qua bài test người lạ 2 giây (xem §3 cửa viral dưới đây): câu hiểu ngay, không phải nhãn trừu tượng. Bài học từ cinematic v2: frame 1 của v2 chỉ có "+45 vs −7" và "= 0", không có "11 km/day" ở đâu cả — người xem trong feed phải đợi ~20s mới biết Short nói về cái gì. **Đặt payoff (to, mint) vào chính frame 1, gắn với phần setup** (ví dụ: tug-of-war ở trên, "11 km / day" khổng lồ ở dưới) — đừng đợi tới beat chứng minh mới nêu đáp án. Thắng thua ở feed quyết định trong ~1 giây đầu.
- **Dùng hết chiều cao dọc:** dựng bố cục cho toàn bộ 1080×1920 — rải yếu tố theo chiều dọc (eyebrow, vật chính, thước/bảng, payoff, phụ đề mỗi thứ một vùng riêng theo chiều dọc), làm vật chính cao hơn, và **không bao giờ để trống 1/3 khung hình**. Bài học từ cinematic v2: mọi bố cục v2 là một dải ngang nổi giữa nền đen — trên trống ~25%, dưới trống ~35% ở mọi khung hình. Vùng dùng được là y≈150–1330 (phụ đề ở 1335–1393, dưới y≈1420 để trống cho UI của YouTube).
- **Kết vòng lặp được:** giây cuối chảy về frame 1 để Short lặp lại mượt mà. H.264 + AAC 160k, yuv420p, faststart. Script: `videos/NN-ten/shorts/build_shorts.py` (bản cũ letterbox) — bản dựng vertical-native mới: `cinematic-v2/` trong thư mục Shorts của video (xem GPS Short 1 cinematic v2 làm mẫu).
- Mô tả Short gắn link video dài thật (điền sau khi video dài đã lên sóng). Nút "Related video" cần xác minh kênh 1 lần (xác minh bằng số điện thoại trong Studio) — chưa xác minh thì bỏ qua, chỉ dùng link trong mô tả.
- Ví dụ: GPS Shorts (`videos/03-gps/shorts/`, 3 cái, đã đăng 27/11) và Birthday Shorts (`videos/04-birthday/shorts/`, 3 cái, đã đăng 27/11).

## 9. Quy tắc điện ảnh — nhịp điệu, kể chuyện, hình ảnh (2026-11-28)

Ghi sau chẩn đoán flop 28/11: kênh 3 subs, video dài 10/0/0 lượt xem với 3/7/1
impressions; GPS Short 1: 186 lượt xem nhưng chỉ 4.1% ở lại. Audit đo được video
của mình là **slideshow có lồng tiếng** — một hình tĩnh cho mỗi câu thoại, hiệu
ứng vào xong trong ~3.4s rồi khung hình đóng băng ~15s — trong khi bên thắng thay
đổi hình mỗi giây. Thay đổi hình trung bình mỗi giây (~1fps, 320×180): mình ~0.2,
Median ~1.5, Animated Math ~3–5, 3Blue1Brown ~5–9. Birthday đóng băng 52%, Telescopes
43%; cảnh dài 11–19s (Median: 5–10s/hình); mình cắt cảnh mỗi ~13–19s trong khi
Animated Math ~1/134s, 3Blue1Brown ~1/1633s — họ biến hình, không cắt. Code KHÔNG
phải vấn đề (Median, Animated Math, 3B1B đều làm bằng code) — vấn đề là code của
mình làm ra cái gì. Các quy tắc dưới đây là bắt buộc, không phải nice-to-have,
và ngồi TRÊN bảng phong cách Median (§3) — không nới lỏng phong cách.

### Nhịp điệu — hình phải đổi mỗi giây
- Tần suất đổi hình: Shorts **mỗi 1–2s**, video dài **mỗi 2–5s**. "Đổi" là một biến
  đổi nhỏ (thêm yếu tố, biến hình, vật đang chạy, số đang đếm), KHÔNG phải cắt cảnh.
- Cảnh tối đa **~10s**. Câu thoại nào trên ~12s thì tách làm 2 hình, hoặc thêm
  build event giữa cảnh. GPS trung bình 18.9s/cảnh — mục tiêu ≤10s.
- **`build` (bắt buộc):** yếu tố hình mới mỗi **2–4s xuyên suốt cảnh**, không chỉ
  lúc vào. Mở rộng f1/f2/f3 thành f1…f6 (trễ 0/2/4/6/8/10s); cảnh nào ≥12s phải có
  ≥4 yếu tố dàn xếp, mỗi cái rơi đúng một cụm từ nói. Quy tắc cũ "tối đa 3 yếu tố,
  xong trong 3.4s đầu" đã bị thay — chính nó tạo ra slideshow.
- **Khôi phục `travel` (`<animateMotion>`) làm primitive bắt buộc.** Mỗi cảnh có
  một yếu tố chạy có mục đích: chấm chạy trên đường, xung chạy dọc dây, mốc trượt
  trên thước. GPS có 24 lần dùng; Birthday/Telescopes chỉ 1 lần mỗi video — tụt
  đó là lỗi review, không phải lựa chọn phong cách. Chú ý bài học GPS: chuyển động
  phải NHÌN THẤY (chấm to trên đường, số đang đếm), không chỉ "có mặt" (kim đồng
  hồ mỏng không nhúc nhích được thước đo).
- **Biến hình, đừng cắt.** Đổi toàn bộ hình mỗi ~13–19s bằng dissolve 0.45s là
  kiểu đổi gây xao lãng nhất mà lại chậm nhất. Ưu tiên fade, morph, push-in trong
  một không gian cảnh liên tục; cắt cứng hiếm (Animated Math ~1/134s, 3B1B ~1/1633s).
- **Thước frame-diff (chỉ để SÀNG, không để xếp hạng):** lấy mẫu ~1 khung/giây ở
  320×180, chênh lệch xám trung bình giữa 2 khung liên tiếp (0–255). **Median ≥1.5**
  là mức sàng — dưới 1.0 thì video là slideshow, thêm chuyển động, đừng xuất.
  Nhưng nó KHÔNG xếp hạng video thắng: Manim chậm (3B1B Neural Net, Reducible) và
  simulation của Primer đo 0.15–0.59 median giữa video, thấp như mình — chuyển động
  của họ nhỏ nhưng có ý nghĩa và liên tục (chấm bò, lưới biến dạng), còn mình thì
  không có gì. Các ngưỡng thật sự phân biệt nằm ở bài kiểm tra xem lại dưới đây.
  **Thước bị bóp trên video dọc — đã bác bỏ 28/11/2026:** Short v3 đo cùng một file
  ở 320×180 (legacy) và 180×320 (tỉ lệ gốc) cho số gần như giống hệt (median 1.65
  so với 1.64, gần-đóng-băng <0.2 là 2.1% cả hai) — bóp dọc KHÔNG giấu chuyển động.
  Điểm mù thật của thước là fade tương phản thấp: fade giữa hai khung gần như đen
  hoàn toàn chỉ đo ~0.1 dù mắt thấy rõ chuyển cảnh (giây 8→9 của v3, morph B1→B2).
  Vẫn báo CẢ hai tỉ lệ (legacy để so với audit/v2, gốc để đúng); nếu lệch nhau thì
  tin tỉ lệ gốc.

### Kể chuyện — cấu trúc giữ người xem
- **Payoff NÓI RA trong 5 giây.** Claim phải nói thành lời trong 5 giây đầu, số
  đầu tiên hiện trước 3 giây. GPS nói payoff ("2 minutes") ở giây 18 — quá muộn,
  dù hình đã có từ frame 1. Giọng và hình phải hạ payoff cùng lúc.
- **Mở vòng lặp trước ~0:18.** 30 giây đầu theo ngữ pháp chung của bên thắng:
  0:00–0:03 câu lạnh — hứa hẹn của tiêu đề hiện/nói ngay, không chào hỏi, không
  logo; 0:03–0:10 chứng minh tiêu đề bằng một ví dụ cụ thể; 0:10–0:18 nâng stakes /
  mở vòng lặp (tại sao quan trọng với *bạn*, bạn sẽ sai chỗ nào); 0:18–0:30 lộ
  trình một dòng, rồi rẽ cứng vào thân bài.
- **Móc lại mỗi 2–3 phút; khoảnh khắc hay nhất ở ~2/3.** Coi giữa video (~40–60%,
  điểm võng) như hook thứ hai: sự thật gây ngạc nhiên nhất, leo stakes, ngắt nhịp.
  Đặt khoảnh khắc hay nhất ở khoảng 2/3, không phải cuối — đa số người xem không
  bao giờ tới cuối.
- **Chương là chuỗi vòng lặp.** 3–6 chương, mỗi chương là mini ba hồi; **không bao
  giờ đóng một vòng lặp mà không mở vòng tiếp theo** — câu nhử/chuyển tiếp trước
  mỗi cuối chương ("nhưng cái thứ ba mới là cái làm số nhảy"). Payoff nhỏ giữa
  video để đường retention đi lên, không chỉ phẳng; callback trả một vòng cũ rồi
  mở vòng mới.
- **60 giây đầu phải xứng đáng với phút tiếp theo.** GPS giữ ~65% ở 0:30 rồi rơi
  xuống ~30% ở 1:00 — rò rỉ nằm ở phần setup (0:30–1:30), nơi video quay về nền
  trước payoff tiếp theo. Đổi hình ít nhất mỗi 5 giây trong phút đầu; không đoạn
  30 giây nào thiếu payoff, con số, hay sự kiện hình mới.

### Hình ảnh — các primitive còn thiếu (code trong template/player.html)
- **`morph` (biến hình):** một `<g id="stage">` bền vững ngoài các nhóm `.scene`
  giữ những yếu tố sống qua lần đổi cảnh. `flipMorph(el, applyNew, dur=1200)` —
  FLIP: đo bbox cũ, đặt thuộc tính mới, đảo bằng transform, animate về identity
  trong ~1.2s. `pathMorph(pathEl, toD, dur=1200)` — lấy mẫu cả hai path về cùng
  số điểm rồi nội suy `d`. Giữ dissolve 0.45s CHỈ ở ranh giới chương; trong chương
  thì morph.
- **`Write` (vẽ công thức):** class `.write` trên `<text>` SVG với
  `pathLength="100"`: `stroke-dasharray:100; stroke-dashoffset:100`, animate
  dashoffset 100→0 trong ~1.5s ease-in-out, rồi `fill-opacity 0→1` trong 0.6s.
  Một công thức/số chính mỗi cảnh, **≥48px** (chữ nhỏ nét vẽ bị mờ). Bắt đầu lúc
  cảnh active (`.active .write`); muốn vẽ giữa cảnh thì kích từ `scenes[].events`
  với `cls:'on'`.
- **`zoom` (camera viewBox):** `zoomTo(x, y, w, h, dur)` nội suy 4 số viewBox
  ease-in-out trên đồng hồ wall-clock (CSS không transition được viewBox). Khai
  báo: `scenes[].zoom = {x, y, w, h, dur, at}`. Tiết kiệm: một push-in mỗi phép
  tính làm ra, **1.15–1.4×, 3–5s**; không zoom tới mức chữ nhỏ nhất <14px ở
  1080p. KHÔNG phải hành vi Median — primitive của 3B1B/Animated Math.
- **`build` (đồng hồ sự kiện):** `scenes[].events = [{t, el, cls, sfx}]` — `t`
  tính bằng giây trong cảnh; `tick()` kích mỗi event đúng 1 lần. Cảnh ≥12s phải
  có ≥4 events, mỗi cái rơi đúng cụm từ nói.
- **`count` (số đếm tổng quát):** mọi `<text>` có `data-count="from:to:dur"` +
  `data-count-at="giây tuyệt đối"` sẽ đếm theo đồng hồ tường khi cảnh của nó
  active; `data-fmt`: `int` | `1dp` | `km` | `1dpkm`. LINEAR, không ease-out —
  đuôi ease-out chạy chậm dần và thước 1fps đọc đuôi đó là đóng băng.
- **`travel` + `trace` (bắt buộc):** mỗi cảnh một yếu tố chạy có mục đích
  (`<animateMotion>`, chấm r ≥ 6, tô đặc màu nhấn, thời lượng = thời lượng cảnh);
  `trace` là cùng đường đó với stroke-dashoffset chạy bằng JS trong TOÀN BỘ cảnh
  (không phải `draw` 2.5s rồi dừng). Vật chạy không bao giờ cắt qua chữ. Thiếu
  travel/trace trong một cảnh là lỗi review.
- **Kiểm tra mật độ hook trước khi xuất — `scripts/check_density.py`** (cách cũ, đọc
  `BEATS[]`/`scenes[]`; **pipeline v4 dùng `scripts/check_hook.py`**, xem §10):
  `python3 scripts/check_density.py <animation.html> --payoff "<regex>"`.
  FAIL (exit 1) trừ khi: sự kiện hình trong 60 giây đầu ≥6; không cảnh nào ≥12s
  có <4 events; payoff được nói trước 5 giây (kiểm tra với CAPTIONS[] cho Shorts,
  caps của scenes[] cho video dài — caps giữ số, nên dùng dạng caption, ví dụ
  `"two minutes|2 minutes"`). Script đếm những gì HTML khai báo — khai TẤT CẢ
  sự kiện build theo thời gian trong `events[]`, kể cả lúc bắt đầu đếm số và lúc
  morph, nếu không nó đếm thiếu. Đây là ngưỡng sàn, không phải xếp hạng: GPS v2.5
  FAIL (5 sự kiện/60s đầu, payoff ở 18s), cinematic-v2 PASS (20 sự kiện, payoff
  ở 2.26s).

### Video dài — cùng quy tắc, số của video dài
Quy tắc điện ảnh KHÔNG chỉ cho Shorts. Workflow video dài (§2b) mang cùng quy tắc
với số của video dài — chẩn đoán flop đo trên video dài trước (GPS retention ~65%
ở 0:30 → ~30% ở 1:00, Birthday đóng băng 52%, Telescopes 43%).
- Nhịp: đổi hình **mỗi 2–5s** (Shorts: 1–2s). Cảnh tối đa **~10s** — câu thoại nào
  trên ~12s thì tách làm 2 hình hoặc thêm build event giữa cảnh.
- Build: `scenes[].events` xuyên suốt cảnh; cảnh ≥12s phải có ≥4 events.
- Morph giữa các cảnh qua `<g id="stage">` + `flipMorph`/`pathMorph`; dissolve
  0.45s CHỈ ở ranh giới chương (video 03 có 8 chương — tối đa 7 dissolve cả video).
- Write cho công thức/số chính mỗi cảnh (≥48px). Zoom tiết kiệm — một push-in mỗi
  phép tính làm ra, 1.15–1.4×, 3–5s.
- Kể chuyện: payoff NÓI RA trước 5 giây; mở vòng lặp trước ~0:18; móc lại mỗi
  2–3 phút; hay nhất ở ~2/3; chương là chuỗi vòng lặp.
- Kiểm tra trước khi xuất: `check_density.py` (v4: `check_hook.py`) kiểm tra cả 60 giây đầu của video
  dài (đọc `scenes[]` + caps) — phải PASS mới xuất. GPS v2.5 fail; đó chính là
  ý nghĩa của nó.
- Bài kiểm tra xem lại dưới đây áp dụng cho cả video dài lẫn Shorts (video dài:
  cửa sổ hook = 60 giây đầu; Shorts: 5 giây đầu).

**Chỉ-Shorts vs dùng chung.** Dùng chung (cả hai dạng): nhịp đổi hình (2–5s dài /
1–2s Shorts), trần cảnh, build events, morph-đừng-cắt, Write, zoom, count,
travel/trace, payoff trước 5 giây, mở vòng lặp, móc lại, chương chuỗi vòng lặp,
mật độ (§2c), bài kiểm tra xem lại. Chỉ-Shorts: dọc 1080×1920 full-bleed (không
letterbox), kết vòng lặp được, chữ payoff khổng lồ ngay frame 1, phụ đề đốt trong
vùng an toàn, một ý mỗi Short, 15–60 giây. Chỉ-video-dài: chương + through-line,
publish pack, thumbnail.

### Bài kiểm tra xem lại — có ngưỡng đã sửa (chuẩn chất lượng user đặt 27/11; sửa 28/11)
Trước khi gọi xong video, TẤT CẢ phải đạt. Sửa từ research kênh nổi tiếng (report
§0): **median frame-diff là thước SÀNG, không phải thước xếp hạng.** Nó bắt được
slideshow (mình ~0.2, nửa video gần-đóng-băng) so với Median/Animated Math/
Transformers (~2–4.5), nhưng KHÔNG xếp hạng video thắng — Manim chậm (3B1B Neural
Net, Reducible) và simulation của Primer đo 0.15–0.59 median giữa video, thấp như
mình, vì chuyển động của họ nhỏ nhưng có ý nghĩa và liên tục. Ngưỡng thật sự phân
biệt thắng với slideshow là (a), (b), (c) dưới đây.
1. **(a) Gần-đóng-băng trong cửa sổ hook ≤10%.** Trong 60 giây đầu (video dài) /
   5 giây đầu (Shorts), tối đa 10% số giây lấy mẫu được gần-đóng-băng (Δ<0.2).
   Bên thắng: 0–32% trong 60 giây đầu, 0% trong cửa sổ 25–35 giây; mình từng
   45–73%. Đây là ngưỡng video cũ rớt nặng nhất.
2. **(b) Độ bùng (burst size).** Thay đổi lớn nhất trong một giây (max Δ) phải
   **≥25** — bên thắng đổi hình là đổi LỚN (Animated Math 82, Reducible 83,
   3B1B-Transformers 28, Primer 55; mình 6–16 — cả lưới biến dạng, phương trình
   biến hình, camera push-in). Video mà giây lớn nhất chỉ là dissolve 0.45s thì
   vẫn là slideshow.
3. **(c) Mật độ hook.** **≥6 sự kiện hình trong 60 giây đầu** (bên thắng: 7 điểm
   gián đoạn trong riêng cửa sổ 25–35 giây; Kurzgesagt cắt mỗi 1.3–2.2 giây).
   Ép trước khi xuất bằng `check_density.py` (v4: `check_hook.py`) — phải PASS mới xuất.
4. **Median frame-diff (chỉ sàng): ≥1.5** (Shorts 5 giây đầu ≥1.0) — đo trên bản
   xuất cuối ở tỉ lệ gốc (xem ghi chú thước bị bóp ở trên), ghi vào build note.
   Dưới 1.0 = slideshow, đừng xuất. Trên 1.5 = qua sàng, chưa chứng minh là hay —
   (a)–(c) mới quyết định.
5. **Thời gian đóng băng sau hiệu ứng vào ~0%** — không cảnh nào đứng yên sau khi
   hiệu ứng vào xong.
6. **≥2 khung "đáng chụp lại"** (bảng tính/phép tính làm ra mà người xem muốn chụp).
7. **Recap nói được trong 1 câu; hook trong 3 giây đầu; payoff nói ra trước 5 giây.**
8. **Bài kiểm tra con người, nói thật trong build note:** mình (người làm) có muốn
   xem lại không? Đoạn 10 giây nào muốn tua, khung nào muốn chụp, chỗ nào còn
   chán? Không tự khen — nêu lỗi tệ nhất còn lại và nó đã sửa hay cố tình để vậy.

### 3 cửa viral — video nào cũng phải qua đủ 3 (thêm 2026-12-01, từ số liệu thật của kênh)

Viral không phải may mắn — nó là một cái máy có 3 cửa, video phải qua đủ 3 mới
bùng được. Các quy tắc điện ảnh ở trên tồn tại để qua 3 cửa này; đây là lý do và
cách chẩn đoán trước khi đăng.

- **Cửa 1 — được chọn xem.** Thumbnail + tiêu đề làm người ta bấm (video dài),
  hoặc frame 1 làm người lạ dừng quẹt (Shorts). Chuẩn: CTR video dài ~4.5% là
  trung bình ngành giáo dục; Shorts: giữ 3 giây đầu >80%, tỉ lệ quẹt đi <30%.
- **Cửa 2 — ở lại xem.** Shorts: ở lại ≥70% là khỏe, <60% là chết, ≥80% là bùng;
  APV >70% khỏe, >100% = xem lại (vòng lặp). Video dài: giữ được trên 50% với
  video >5 phút là mục tiêu; mốc đo sớm và sửa được là **giây 30** (xem "Mốc 0:30"
  dưới đây).
- **Cửa 3 — thuật toán test theo từng lô.** Nó đẩy video cho một lô nhỏ; lô đó ở
  lại tốt thì đẩy lô to hơn, cứ thế nhân lên. Hỏng BẤT KỲ cửa nào là dừng đẩy.
  Video được 990 view rồi dừng không phải "bị thuật toán giết" — nó rớt một cửa
  ở đúng cỡ lô đó.

**Bài test người lạ 2 giây (bắt buộc trước khi đăng).** Cho người lạ xem frame 1
(hoặc tưởng tượng): trong 2 giây họ phải hiểu video NÓI VỀ CÁI GÌ và TẠI SAO PHẢI
XEM. Frame 1 phải là **một câu mà người ta hiểu ngay, không phải một nhãn trừu
tượng**. "THE MOON IS LEAVING US" đạt — câu nói thẳng ai cũng hiểu. "THE 400×
COINCIDENCE" rớt — chữ to nhưng người lạ không biết 400× là gì trong 2 giây nên
quẹt đi. Chữ to thôi chưa đủ; chữ phải hiểu ngay trong một cái liếc. Đây là dạng
nghiêm hơn của quy tắc "payoff to ngay frame 1" ở §8.

**Máy kiểm phần đo được, người kiểm phần còn lại:**
`.venv/bin/python scripts/check_frame1.py videos/NN/animation.html` (Shorts, frame 1) hoặc
`... videos/NN/thumbnail.html --thumb` (video dài). FAIL (exit 1) khi: (1) chữ TO NHẤT
trên khung là số/nhãn trơn chứ không phải câu ≥2 từ; (2) không câu nào đủ to (≥4.5%
chiều cao khung dọc, ≥7% thumbnail); (3) có dải trống >1/3 vùng dùng được. WARN khi
không có "cái giá" cụ thể (số, tiền, thời gian, con người). Script in ra 3 dòng chữ to
nhất — đọc to lên và tự trả lời câu hỏi của người lạ; máy không chấm được "có hay không".
Ví dụ thật: Short 05 bản đầu rớt — thứ to nhất là "$122,851" (con số đang đếm, người lạ
không biết là gì), câu "ONE DIGIT CAUGHT HIM" chỉ cỡ 46px, nhãn "stolen with 23
fake checks" 3 giây sau mới hiện. Sửa đúng: câu khổng lồ "HE STOLE $1.9M" ngay frame 1,
số đếm làm phụ.

**Hai kiểu hỏng thật của kênh (Studio, 2026-12-01) — chẩn đoán rớt cửa nào TRƯỚC
khi sửa:**
- Moon Short 02 "The 400× coincidence": qua cửa 1 (~990 view trong <3h — đợt
  đẩy lớn nhất kênh từng có) nhưng rớt cửa 2 (chỉ 4.0% ở lại, 96% quẹt đi) →
  thuật toán dừng. Cách sửa = cửa 2 (rõ ràng frame 1 + giữ người), không phải
  tiêu đề.
- Benford Short 03 "Change the units": qua cửa 2 (70.0% ở lại — giữ người tốt
  nhất kênh) nhưng rớt cửa 1 (31 view — chưa bao giờ được test rộng). Cách sửa =
  cửa 1 (đóng gói: tiêu đề/thumbnail/frame 1), không phải animation.
- Moon dài: 150 lượt hiển thị, CTR 2.0%, xem trung bình 2:51 (21%) — CẢ HAI cửa
  đều dưới chuẩn; sửa cửa 1 trước (đóng gói + frame 1), rồi tới cửa 2.

**Quy tắc chẩn đoán:** view cao + ở lại thấp = hỏng cửa 2 (rõ ràng hook, giữ
người). View thấp + ở lại cao = hỏng cửa 1 (đóng gói). View thấp + ở lại thấp =
hỏng cả hai — bắt đầu từ frame 1. Đừng dựng lại animation cho video rớt cửa 1,
và đừng đổi tiêu đề cho video rớt cửa 2.

### Cửa 1 và cửa 2 — luật cụ thể (thêm 2026-12-01)

**Tiêu đề (cửa 1, video dài và Shorts).**
- ≤60 ký tự, để không bị cắt trên điện thoại. Chữ chính nằm ở nửa đầu.
- **Tiêu đề và thumbnail nói 2 nửa của một lời hứa, không lặp chữ của nhau.** Thumbnail
  "ONE DIGIT / CAUGHT HIM" + tiêu đề "One Digit Caught a $1.9 Million Thief" lặp 3 chữ —
  phí chỗ; tiêu đề nên thêm cái thumbnail chưa nói (ví dụ: "How a Weird Math Law Catches
  Fraudsters").
- Có "cái giá" cụ thể (tiền, thời gian, con người, con số dễ hiểu). Không nhãn trừu tượng.
- **Lời hứa của tiêu đề phải được NÓI trong 5 giây đầu** (người bấm vào cần biết mình
  bấm đúng) — `check_hook.py --payoff` kiểm cái này. Số trong lời nói và tiêu đề phải
  khớp (đừng tiêu đề "$1.9M" mà giọng đọc "one point eight million").
- **Thử thật thay vì đoán:** video dài làm 3 thumbnail khác nhau (khác hình chính, không
  chỉ khác màu) và đưa vào "Test & Compare" của YouTube Studio; ghi bản thắng vào build note.

**Mốc 0:30 (cửa 2, video dài).** Studio cho xem % người còn lại ở giây 30. Mốc này đo
được sớm và sửa được: GPS giữ ~65% ở 0:30 rồi rơi còn ~30% ở 1:00. Trong 30 giây đầu
phải có đủ: lời hứa (0–5s), ví dụ cụ thể chứng minh nó (5–15s), lý do *bạn* phải quan
tâm / vòng lặp mở (≤18s), lộ trình 1 câu (≤30s). Mục tiêu: còn ≥70% ở 0:30 (con số
tham khảo, chưa đo trên kênh — cập nhật khi có số thật).

**Kết video (cửa 2 → cửa 3).** Nói xong câu cuối là hết — không chào kết, không "nếu
thích thì like/subscribe", không đoạn nhạc dài: người xem bỏ đi ở đó và đường giữ chân
rơi. Video dài chừa 5–20 giây cuối (hình tĩnh nhẹ, có nhạc) cho end screen trỏ sang 1
video cụ thể của kênh — người xem đi tiếp trên kênh là tín hiệu tốt cho lô test sau.

**Độ dài Shorts.** Mục tiêu **25–45 giây**. Short càng ngắn càng dễ được xem hết và xem
lại (APV >100% chỉ có khi lặp vòng). Dài hơn 45 giây phải có lý do câu chuyện — Short 05
58 giây là ví dụ cần cắt. `check_hook.py` cảnh báo khi Short >45 giây. Đây là kinh
nghiệm chung, chưa phải số đo của kênh — so sánh bằng số Studio khi có 2–3 Short cùng chủ
đề khác độ dài.

## Các lỗi đã gặp (đừng lặp lại)

- Thumbnail Median dùng 3D phát sáng nhưng trong video không có — đừng thêm 3D.
- Giọng TTS đầu tiên ("Measured Sundial", nam Mỹ trầm) đọc tiếng Việt nghe chán —
  dùng giọng A, đừng quay lại giọng đó.
- Edge TTS bị chặn mạng (SSL tới speech.platform.bing.com) — đừng thử lại.
- Gemini TTS có thể 429 ở câu cuối — chờ ~65s rồi render lại đúng câu đó.
- Đồng hồ cảnh: `elapsed+=0.1` và `<audio>` currentTime đều sai ở video dài —
  chỉ dùng `performance.now()`, xem §3.
- Vẽ đường bằng dasharray cố định (600) có thể để sót đuôi — dùng `pathLength="100"`.
- Video 03 v1: chữ phụ bị đường quỹ đạo che — dời chữ lên trên đường quỹ đạo.
- Playwright Python mất sau khi VM thay mới — cài lại bằng pip, Chromium vẫn còn.
- Trong widget chat, animation chạy theo timer riêng, audio có thể không tự phát —
  mở file HTML trên trình duyệt thì hình + tiếng chạy cùng nhau.
- GitHub web upload làm phẳng thư mục — upload từng thư mục riêng, hoặc push bằng git.

## 10. Pipeline v4 — frame-exact, cinematic (2026-11-29, video 05)

Thay cho bước 3–6 cũ. Mục tiêu: video là **hàm của thời gian**, không còn ghi màn hình.
Video mẫu: `videos/05-benford/` (Short dọc 58s, xem BUILD-NOTE.md).

```bash
# 0. Một lần: môi trường riêng (Kokoro TTS + Playwright)
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python kokoro soundfile playwright numpy scipy pillow
# 1. script.txt: mỗi dòng = 1 beat; đánh dấu [cue]từ để gắn hình/âm vào ĐÚNG chữ được nói
.venv/bin/python scripts/voice_kokoro.py videos/NN/script.txt videos/NN/build/      # vo.wav + timing.json/js (thời gian từng chữ)
# 2. animation.html dùng template/engine.js + template/kit.js: mọi thứ = E.on(t => ...), cue = E.C.ten
#    kit.js = phần dùng chung (chữ, chương, eyebrow, pop, SFX, phụ đề từng chữ, camera) — ĐỪNG chép lại vào video
#    xem thử: mở file trong trình duyệt (space phát, ←/→ tua, ?t=12 nhảy tới)
.venv/bin/python scripts/render_frames.py videos/NN/animation.html out/ --stills 0,5,12   # ảnh kiểm tra
#    cửa 1 — TRƯỚC khi xuất: frame 1 (Shorts) / thumbnail (video dài) phải qua bài test người lạ 2 giây
.venv/bin/python scripts/check_frame1.py videos/NN/animation.html              # Shorts (dọc)
.venv/bin/python scripts/check_frame1.py videos/NN/thumbnail.html --thumb      # video dài
#    cửa 2 — lời hứa nói trước 5s, ≥6 sự kiện hình/60s đầu, không khoảng chết, Shorts ≤45s
.venv/bin/python scripts/check_hook.py videos/NN/animation.html --payoff "stole|caught"
# 3. âm thanh: SFX lấy từ chính trang (window.SFX), nhạc + SFX tự tổng hợp, duck dưới giọng, −14 LUFS
.venv/bin/python scripts/render_frames.py videos/NN/animation.html x --dump-sfx videos/NN/build/sfx.json
.venv/bin/python scripts/mix_cinematic.py videos/NN/build/
# 4. xuất: 6 trình duyệt song song, nhanh hơn thời gian thực (58s video ≈ 66s)
.venv/bin/python scripts/render_frames.py videos/NN/animation.html videos/NN/final.mp4 --audio videos/NN/build/mix.wav
.venv/bin/python scripts/measure_framediff.py videos/NN/final.mp4
```

**Thư viện dùng chung `template/kit.js` (thêm 2026-12-01, video 07–08):** trước đây mỗi video
chép lại cùng một bộ hàm (T, G, section, eyebrow, mixHex, phụ đề, camera). Giờ:
`const K = Kit({ W, H, parts: {hook: 0, p1: 5, ...} })` rồi dùng `K.T`, `K.section`, `K.eyebrow`,
`K.pop`, `K.sfx`, `K.captions({...})` (Shorts), `K.camera({pushes, shakes, flashes, fadeFixed})`.
Màu thương hiệu ở `COL`. Vật dùng chung theo chủ đề (ví dụ máy bay `videos/07-missing-holes-long/bomber.js`)
để trong thư mục video, video khác trỏ tới. Video 05/06 vẫn dùng bản chép cũ — chưa chuyển vì phải
xuất lại và so từng khung.

**Vì sao đổi:** cách cũ ghi màn hình realtime → phải đo độ lệch click, đồng hồ trôi,
video 12 phút ghi mất 12 phút, chỉ dùng được CSS/SMIL nên hình hay đứng yên. Cách mới:
`renderAt(t)` đặt mọi thuộc tính từ `t` → khung hình chính xác tuyệt đối, tua được, hình
và tiếng không bao giờ lệch, morph/camera/đếm số viết tự do bằng JS.

**Thứ tự làm việc theo 3 cửa:** viết 1 câu frame 1 / tiêu đề + thumbnail TRƯỚC (cửa 1),
rồi mới viết kịch bản (cửa 2). Câu frame 1 là câu người lạ hiểu ngay và có "cái giá"
("HE STOLE $1.9M. ONE DIGIT CAUGHT HIM."), không phải con số hay nhãn ("$122,851",
"THE 400× COINCIDENCE"). Số đang đếm / con số lạ chỉ được làm phụ, nhỏ hơn câu.

**Quy tắc làm video thu hút (rút ra từ video 05):**
- **Câu chuyện có người thật + rủi ro thật**, kiến thức là cú twist ("lỗi của hắn là… số
  thật không ngẫu nhiên"), không phải bài giảng. Cấu trúc: tội ác → bí ẩn → quy luật →
  tại sao → quay lại bắt hắn → câu cuối nối vào khung 1 (Short lặp vòng).
- **Một vật xuyên suốt biến hình**: tấm séc → cột → khối. Người xem theo dõi 1 thứ.
- **Khoảng lặng trước cú đấm:** nhạc tắt 0.5s trước chữ "Wrong" / "never", rồi BOOM +
  rung camera + chớp sáng. Đó là nơi burst ≥25 đến (05: 40.8).
- **Phụ đề từng chữ** (từ thời gian Kokoro), ≤3 chữ/cụm, chữ khoá màu mint/coral,
  tự co để không tràn khung.
- **Mỗi giây có thứ đang chạy:** máy quét đọc số, số đếm, chấm leo thước, khối rơi.
- Số liệu thật phải đúng; số minh hoạ phải ghi "illustrative" trên màn hình.
- Trộn âm: giọng ≥ +10 dB trên nền khi đang nói (mix_cinematic.py in ra số này) —
  SFX boom rất dễ lấn giọng, đo đừng đoán.
- Grain nhẹ (`--grain 2`); grain mạnh làm file 400MB.

### 10b. Video dài bằng pipeline v4 (video 06, 2026-11-29)

- **Giọng nam trầm (thay Muse Quivering Oak khi không có `tts`):** trộn 2 giọng Kokoro
  `KOKORO_VOICE=bm_fable,bm_lewis KOKORO_SPEED=0.82` → pitch trung vị ~96 Hz (Quivering Oak
  101 Hz), 142 wpm. Đo pitch bằng `librosa.pyin` trước khi chọn, đừng đoán theo tên giọng.
  Kokoro **không có tiếng Việt** — video tiếng Việt vẫn cần Muse.
- **Khung 16:9:** `render_frames.py ... --w 1920 --h 1080`. 7:18 video xuất trong ~7.5 phút
  (8 worker).
- **Cấu trúc trong animation.html:** mỗi phần một `section("p1", fn)` — nhóm tự mờ vào/ra ở
  ranh giới chương (dissolve chỉ ở đây), bên trong là morph. Thêm `eyebrow()` cho tên phần.
  `P = {hook:0, p1:4, ...}` = chỉ số beat bắt đầu mỗi phần trong script.txt.
- **Camera luôn thở** (drift rất chậm) + `push()` vào đúng phép tính chính — đừng đẩy camera
  khi khung đã kín chữ (phần 4 bản đầu bị cắt chữ).
- **Phụ đề YouTube:** `python3 scripts/make_srt.py videos/NN/build/timing.json videos/NN/captions.srt`
  (dùng thời gian từng chữ, không cần đốt phụ đề vào video dài).
- **Tìm đoạn chậm:** sau khi đo, liệt kê các giây có frame-diff <0.5; đoạn ≥3 giây nào
  cũng phải có thứ đang chuyển động (cuốn sách cuộn, đống séc trôi, dấu FLAGGED thở).

## Packaging lint — title + thumbnail as one pairing (youtube-agent-skill, adopted 2026-12-02)

Source: github.com/jakeschincariol/youtube-agent-skill (8,445★, MIT, no API key).
Tools vendored in `tools/youtube-packaging/` (same layout as upstream `skills/`: yt-script/hookscore.py + hooks.json, yt-package/title.py, yt-retention/retention.py, yt-viral/swipe.py, yt-edit/deadair.py, yt-chapters/chapters.py).
Run the lint BEFORE every publish. Never gate a publish on hookscore.py.

- Title + thumbnail are ONE unit. Thumbnail must NOT repeat the title's words. Max 3 words on thumbnail.
- Title: ≤60 chars desktop, ≤40 chars mobile feed — the MOBILE cut must keep the subject/topic visible.
- Title must carry a number, a name, or a date. Max 2 all-caps words.
- Generate 10 titles, run through title.py, keep the top 2–3 with scores.
- Measured 2026-12-02: Telescopes 100, Moon 100, GPS 98, Birthday 94, Benford 94, Survivorship 76 →
  retitled "Survivorship Bias in WW2: The Planes That Never Came Back" (100/100). Benford thumbnail
  "ONE DIGIT CAUGHT HIM" repeats 3 title words — reword on next thumbnail test.
- SEO 3-query test: write the 3 search queries the video should win; title + first 2 description lines
  must contain the query words, else the title is the problem.
- Retention: 3 problems — HOOK LEAK (<25% lost in first 30 s is healthy, fix the first 15 s of script),
  CLIFFS (with transcript, name what was being said), SLIDE (pacing, fix by cutting). Name the single
  biggest leak + one change. retention.py reads a Studio Audience-retention CSV export.
- Shorts must survive standalone (complete opening thought, a turn, ends on a line) with a NEW first
  line + on-screen text for the first 2 s in different words from the spoken line.
- Hook: first 15 s confirm the click, open an unclosable question, prove the payoff exists.
  hookscore.py is a weak signal only (talking-head-calibrated; our paradox-claim format scores 32–45
  WEAK while real data says otherwise) — never a publish gate. Usable signal: add "you" + a question.
- Comments: triage questions / corrections / praise / bait; pin the question most people share;
  replies <30 words.
- Audit ends in ONE fix, not twenty.
- Viral research: rank by multiple over each channel's OWN median (≥4 videos/channel), never raw views.

## Voice change 19/12/2026 (owner approved)
From next Short: VieNeu-TTS preset default voice (pnnbao97/VieNeu-TTS v3 Turbo, CPU ONNX, pip vieneu, pin tokenizers<1), default speed, Shorts fast 1.25x as before. Supersedes avocado_v2 lock for new videos; published videos unchanged. Test samples ~/workspace/vieneu-test/preset.wav. Timing tables must be recomputed for VieNeu pace.

## English voice (owner approved sample 19/12/2026)
If English channel resumes: Kokoro-82M preset via kokoro-onnx CPU (model 311MB+voices27MB, RAM ~621MB, ~5.4s/sentence), Apache-2.0, no cloning. Samples ~/workspace/kokoro-test/af_heart.wav (US female) / am_michael.wav (US male); owner liked samples, voice choice pending at resume. Vietnamese: VieNeu preset default (above).
- 19/12 owner: do NOT speed up VieNeu videos; natural speed 1.0x only (supersedes Shorts 1.25x for VieNeu era). Short35 publish 1.0x file.
