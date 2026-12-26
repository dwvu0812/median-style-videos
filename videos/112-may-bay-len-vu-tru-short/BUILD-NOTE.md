# Short 112 — "Sao máy bay không bay thẳng lên vũ trụ?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,03 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: kéo cần lái thì không khí loãng, cánh hết chỗ tựa → bay nhanh thì động cơ thiếu không khí, tắt lửa → mang ô xy theo thì thành tên lửa có cánh, lên 108 km → tới vũ trụ, lơ lửng → 5 phút sau rơi lại, vì muốn ở lại phải bay ngang 28.000 km/giờ.
- Người nhỏ để lo: bé gái ngồi cạnh cửa sổ máy bay.
- **Hết giả ở 34,40 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Trên máy bay, con gái dí mũi… | 0,25 s | 8,94 s |
| 2. Nhưng càng lên cao, không khí càng… | 8,99 s | 17,44 s |
| 3. Thế nên bạn bay thật nhanh, để… | 17,49 s | 24,66 s |
| 4. Thế nên bạn mang theo bình ô… | 24,71 s | 34,00 s |
| 5. Giờ thì ổn cả rồi. Trời ngoài… | 34,05 s | 40,29 s |
| 6. Năm phút sau, hai bố con rơi… | 40,34 s | 50,08 s |
| 7. Chiếc tên lửa có cánh năm ấy… | 50,13 s | 56,96 s |
| 8. Bạn hạ cánh. Con gái hỏi: vũ… | 57,01 s | 67,14 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/112-may-bay-len-vu-tru-short/script.txt videos/112-may-bay-len-vu-tru-short/audio/ videos/112-may-bay-len-vu-tru-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/112-may-bay-len-vu-tru-short/animation.html videos/112-may-bay-len-vu-tru-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **cửa** 1,93 · **mười** 2,86 · **kéo** 7,89 · **loãng** 10,62 · **hai** 13,41 · **không** 16,17 · **hút** 21,00 · **tắt** 23,78 · **bình** 25,63 · **tên** 29,07 · **một** 32,44 · **ổn** 34,40 · **đen** 35,90 · **lơ** 36,88 · **rơi** 41,67 · **ở** 43,93 · **hai** 48,11 · **một** 51,73 · **gấp** 55,53 · **ở** 61,07 · **đừng** 65,27.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
jet-cabin-hum 0,05 · kid-giggle 1,93 · ting 2,86 · sparkle 4,27 · whoosh-up 7,89 · wind-thin 10,62 · ting 13,41 · warning-tone 15,02 · engine-strain 16,17 · jet-roar 17,94 · air-suck 21,00 · wind-thin 21,17 · flame-out-puff 23,78 · engine-spool-down 24,18 · clunk 25,63 · gas-hiss 26,23 · transform-whoosh 28,62 · rocket-ignite 29,07 · ting 30,14 · rocket-roar 30,34 · bell-hit 32,44 · calm-chord 34,40 · silence-drop 35,90 · float-whoosh 36,88 · kid-laugh 37,88 · clock-tick-fast 40,49 · falling-whistle 41,67 · low-hit 43,93 · space-hum 44,67 · whoosh-fast 48,11 · pop 51,73 · low-hit 53,03 · pop-run 55,08 · deep-boom 55,53 · tyre-screech 57,46 · kid-question 58,51 · map-pop 61,07 · car-pass 62,39 · whoosh-up 63,30 · jet-cabin-hum 64,67 · warm-swell 65,27 · rewind 67,14

Giọng xong khoảng 66,14 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Sao máy bay không bay thẳng lên vũ trụ?".
- Bình luận ghim: "Nếu có vé lên vũ trụ 5 phút, bạn có đi không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
X-15 chuyến 91 (Wikipedia, NASA, Space.com): ngày 22/8/1963 phi công Joseph Walker đưa máy bay tên lửa X-15 lên 107,96 km, không trọng lượng khoảng 5 phút, tốc độ cao nhất 6.106 km/giờ. Ranh giới vũ trụ quy ước (đường Kármán): 100 km. Trạm vũ trụ quốc tế bay ở khoảng 400 km với khoảng 28.000 km/giờ (NASA). Máy bay chở khách bay ở khoảng 10–12 km; máy bay phản lực bay bằng cao nhất khoảng 26 km (SR-71; TỪ TRÍ NHỚ). Tự tính: 6.106 / 28.000 ≈ một phần năm; năng lượng chuyển động tỉ lệ với bình phương tốc độ nên gấp khoảng 21 lần. Hà Nội – Hạ Long theo đường bộ khoảng 150 km.

## Chỗ chưa chắc
- "Hai, ba mươi cây số" là trần bay của máy bay phản lực nhanh nhất (khoảng 26 km bay bằng); máy bay chở khách chỉ lên được khoảng 12–13 km. Số viết từ trí nhớ.
- "Một phần năm": chuyến X-15 năm 1963 đạt 6.106 km/giờ. "Gấp hơn hai mươi lần" là năng lượng chuyển động (tỉ lệ bình phương tốc độ, khoảng 21 lần); nhiên liệu thật còn cần nhiều hơn thế.
- Ranh giới vũ trụ 100 km là quy ước. Mỹ dùng mốc 80 km.
- "Gần hơn từ Hà Nội ra Hạ Long": đường bộ khoảng 150 km; đường chim bay khoảng 130 km.
- Máy bay chở khách không thể gắn thêm bình ô xy để thành tên lửa. Đó là thí nghiệm tưởng tượng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Ở các cảnh cắt ngang máy bay, nhãn của thước độ cao nằm đè lên vách khoang và cửa sổ trái, gần đầu con gái (không che mặt).
- Đường nét đứt 100 km chạy xuyên qua đồng hồ "5 phút".
- 0,6 giây đầu của cảnh bản đồ chỉ có đường đi lên; đường Hà Nội → Hạ Long hiện ra đúng lúc đọc tới.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "máy bay lên vũ trụ" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 227K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
