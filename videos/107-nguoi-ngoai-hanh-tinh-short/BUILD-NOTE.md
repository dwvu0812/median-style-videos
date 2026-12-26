# Short 107 — "Gọi cho người ngoài hành tinh, bao giờ họ trả lời?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 64,80 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: hét lên trời thì tiếng tắt ở chỗ hết không khí → dùng sóng vô tuyến thì sao gần nhất cũng mất hơn 8 năm mới có câu đáp, mà chưa chắc có ai → nhắm chùm đông sao nhất (thư năm 1974) → thư mới đi được 2 phần nghìn đường, câu đáp về sau 50.000 năm → nghĩ ngược lại: ngồi nghe.
- Người nhỏ để lo: bé gái muốn có bạn trên trời.
- **Hết giả ở 32,46 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái chỉ lên trời đêm: trên… | 0,25 s | 6,89 s |
| 2. Nhưng tiếng hét cần không khí để… | 6,94 s | 16,07 s |
| 3. Nhưng trời rộng quá. Ngôi sao gần… | 16,12 s | 23,86 s |
| 4. Thế nên bạn nhắm vào chỗ đông… | 23,91 s | 32,06 s |
| 5. Giờ thì ổn cả rồi. Thư đang… | 32,11 s | 35,90 s |
| 6. Cho đến khi bạn tính đường đi.… | 35,95 s | 46,49 s |
| 7. Bạn không chờ nổi. Con bạn cũng… | 46,54 s | 53,88 s |
| 8. Thế nên bạn dựng một cái chảo… | 53,93 s | 63,90 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/107-nguoi-ngoai-hanh-tinh-short/script.txt videos/107-nguoi-ngoai-hanh-tinh-short/audio/ videos/107-nguoi-ngoai-hanh-tinh-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/107-nguoi-ngoai-hanh-tinh-short/animation.html videos/107-nguoi-ngoai-hanh-tinh-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **trời** 0,95 · **hứa** 4,23 · **hét** 5,47 · **hết** 10,12 · **sóng** 12,37 · **bốn** 18,50 · **tám** 20,67 · **đông** 24,98 · **một** 30,61 · **ổn** 32,46 · **chờ** 34,59 · **đường** 36,84 · **hai** 42,00 · **năm** 45,20 · **họ** 50,24 · **sắp** 52,83 · **chảo** 55,00 · **nghe** 57,40 · **ngồi** 62,23.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
night-crickets 0,05 · kid-question 0,95 · hero-hit 4,23 · man-shout-echo 5,47 · shout-fading-up 7,09 · sound-cut-silence 10,12 · radio-tune-beeps 12,37 · whoosh-fast 14,41 · space-zoom-out 16,17 · ting 18,50 · blip-send 19,40 · clock-ticks 20,67 · question-pluck 22,43 · servo-aim 23,96 · sparkle-swell 24,98 · old-radio-click 27,51 · data-chirp-send 30,61 · calm-chord 32,46 · soft-whoosh 33,12 · clock-tick-slow 34,59 · counter-ticks 36,84 · low-hit 38,27 · tiny-blip 42,00 · sad-trombone-soft 45,20 · yawn 46,69 · idea-ping 48,46 · reverse-swell 50,24 · radar-ping 52,83 · metal-clank-build 55,00 · headphone-static 57,40 · soft-piano 57,77 · warm-swell 62,23 · rewind 63,90

Giọng xong khoảng 62,90 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Gọi cho người ngoài hành tinh, bao giờ họ trả lời?".
- Bình luận ghim: "Nếu họ trả lời, bạn muốn hỏi câu gì đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Bức thư Arecibo (Wikipedia, NASA APOD, National Geographic): phát một lần ngày 16/11/1974 từ kính Arecibo, nhắm chùm sao M13 cách hơn 25.000 năm ánh sáng (chùm có vài trăm nghìn ngôi sao); thư tới nơi sau khoảng 25.000 năm, câu đáp về sau gần 50.000 năm. Sao gần nhất ngoài Mặt Trời: Proxima Centauri, khoảng 4,2 năm ánh sáng (NASA). Sóng vô tuyến đi nhanh bằng ánh sáng; âm thanh cần không khí. Tự tính: 2026 − 1974 = 52 năm; 52 / 25.000 ≈ 0,2% = hai phần nghìn.

## Chỗ chưa chắc
- "Hàng trăm nghìn ngôi sao" trong chùm M13: nguồn hay ghi khoảng 300.000, có nguồn ghi tới nửa triệu.
- Thư năm 1974 chỉ phát một lần, khoảng 3 phút. Chính người gửi coi đó là một lần trình diễn kỹ thuật hơn là một cuộc gọi thật. Lời nói "gửi tới đó một bức thư bằng sóng".
- "Hai phần nghìn quãng đường" là tự tính (52 năm trên 25.000 năm). Khi thư tới nơi thì chùm sao đã dịch đi một chút; lời bỏ qua chi tiết này.
- "Lên cao chừng một trăm cây số là hết không khí" là nói gọn: không khí loãng dần, không có ranh giới rõ.
- Chưa có bằng chứng nào về người ngoài hành tinh. Lời nói rõ "chưa ai biết".
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Sóng vô tuyến vẽ đè qua nhãn "100 km: hết không khí".
- Khoảng 2 giây cảnh Trái Đất ("nhanh bằng ánh sáng") không có người.
- Ở cảnh dạy con nghe, tay bố chạm vào đầu con.
- Cái chảo ở cảnh cuối nằm sát mép phải (không bị cắt).

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "người ngoài hành tinh" MẠNH (9 Short mới từ 20 nghìn view, cao nhất 6,3 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
