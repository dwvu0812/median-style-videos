# Short 92 — "Nhảy khỏi trạm vũ trụ, bao lâu thì bạn tới đất?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 62,60 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: nhảy mà không rơi vì đang bay ngang 28.000 km/giờ → tên lửa hãm thì lao vào không khí nóng 1.600 độ → tấm chắn nhiệt thì bị ép nặng gấp 4–5 lần → nằm ngửa → bung dù → bên dưới toàn biển, nhà ở bên kia Trái Đất.
- Người nhỏ để lo: con gái chờ bên bánh sinh nhật.
- **Hết giả ở 35,31 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Tối nay sinh nhật con gái, mà… | 0,25 s | 8,26 s |
| 2. Nhưng bạn không rơi. Bạn cứ trôi… | 8,31 s | 17,99 s |
| 3. Thế nên bạn bật tên lửa đẩy… | 18,04 s | 25,69 s |
| 4. Thế nên bạn ôm một tấm chắn… | 25,74 s | 34,92 s |
| 5. Giờ thì ổn cả rồi. Lửa tắt.… | 34,97 s | 38,71 s |
| 6. Rồi bạn nhìn xuống: bên dưới toàn… | 38,76 s | 45,55 s |
| 7. Người ta từng nhảy từ rất cao:… | 45,60 s | 53,17 s |
| 8. Bạn về tới nhà khi nến đã… | 53,22 s | 61,71 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/92-nhay-tu-tram-vu-tru-short/script.txt videos/92-nhay-tu-tram-vu-tru-short/audio/ videos/92-nhay-tu-tram-vu-tru-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/92-nhay-tu-tram-vu-tru-short/animation.html videos/92-nhay-tu-tram-vu-tru-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **sinh** 0,60 · **bốn** 4,49 · **nhảy** 7,54 · **không** 8,71 · **hai** 12,73 · **trượt** 16,67 · **tên** 18,74 · **hơn** 24,07 · **một** 26,42 · **bốn** 29,82 · **dàn** 32,14 · **ổn** 35,31 · **dù** 37,92 · **biển** 40,37 · **tận** 44,13 · **ba** 49,17 · **nến** 54,07 · **đi** 58,73 · **hãm** 59,91.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
space-hum 0,05 · birthday-chime 0,60 · ping 4,49 · airlock-hiss 7,54 · silence-drop 8,71 · whoosh-orbit 12,73 · swoosh 16,67 · thruster 18,74 · fire-roar 24,07 · clang 26,42 · rumble-low 29,82 · exhale 32,14 · calm-chord 35,31 · parachute-pop 37,92 · waves 40,37 · low-hit 44,13 · wind-high 49,17 · door-creak 54,07 · ping 58,73 · match-strike 59,91 · rewind 61,71

Giọng xong khoảng 60,71 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nhảy khỏi trạm vũ trụ, bao lâu thì bạn tới đất?".
- Bình luận ghim: "Bạn nghĩ ở trạm vũ trụ có trọng lực không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA: Trạm ISS bay ở độ cao khoảng 400 km, tốc độ khoảng 28.000 km/giờ (7,66 km/giây), một vòng 90 phút; trọng lực ở đó vẫn bằng khoảng 90% mặt đất. NASA/Roscosmos: tàu Soyuz hãm rồi bay tiếp khoảng nửa vòng Trái Đất mới hạ cánh; tấm chắn nhiệt chịu khoảng 1.600 độ C; phi hành gia nằm ngửa, chịu 4–5 g. Red Bull Stratos (Felix Baumgartner, 14/10/2012): nhảy từ khí cầu ở 38.969 m, nhanh nhất 1.357 km/giờ. Hà Nội – Huế khoảng 540 km đường chim bay.

## Chỗ chưa chắc
- Trạm ISS bay 27.600 km/giờ; lời làm tròn "hai mươi tám nghìn".
- Nhiệt độ lúc về khí quyển tuỳ tàu: khoảng 1.600 độ là mức hay được nêu cho Soyuz và tàu con thoi.
- "Bay ngang thêm hàng nghìn cây số": tàu Soyuz hãm xong còn bay khoảng nửa vòng Trái Đất. Người rơi không có tàu thì chưa ai thử; có nghiên cứu trên giấy (MOOSE, thập niên 1960).
- Hà Nội – Huế khoảng 540 km đường chim bay, 400 km gần hơn thật.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "nhảy từ vũ trụ xuống trái đất" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 3,7 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
