# Short 91 — "Nếu tàng hình được, bạn sẽ nhìn thấy gì?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 55,70 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: sơn giống tường thì lộ cái bóng → trong suốt như thuỷ tinh thì vẫn thấy, cơm trong bụng lộ → áo dẫn ánh sáng đi vòng → con không thấy bạn → bạn cũng không thấy gì.
- Người nhỏ để lo: bé gái áo vàng, nơ đỏ.
- **Hết giả ở 33,47 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Chơi trốn tìm với con gái, lần… | 0,25 s | 8,68 s |
| 2. Nhưng con bước sang một bên là… | 8,73 s | 13,77 s |
| 3. Nhưng thuỷ tinh vẫn bẻ cong ánh… | 13,82 s | 19,69 s |
| 4. Thế nên bạn đổi cách: khoác một… | 19,74 s | 33,07 s |
| 5. Giờ thì ổn cả rồi. Con đi… | 33,12 s | 37,47 s |
| 6. Và bạn cũng không thấy gì. Muốn… | 37,52 s | 45,24 s |
| 7. Bạn quờ quạng bước đi, và vấp… | 45,29 s | 47,69 s |
| 8. Con chạy tới, ôm chầm lấy khoảng… | 47,74 s | 54,78 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/91-nguoi-tang-hinh-short/script.txt videos/91-nguoi-tang-hinh-short/audio/ videos/91-nguoi-tang-hinh-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/91-nguoi-tang-hinh-short/animation.html videos/91-nguoi-tang-hinh-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **bị** 2,34 · **tàng** 5,75 · **sơn** 6,60 · **một** 9,51 · **trong** 12,26 · **nhìn** 16,50 · **lơ** 18,44 · **một** 21,13 · **sóng** 29,30 · **một** 31,67 · **ổn** 33,47 · **xuyên** 35,43 · **không** 38,05 · **đi** 40,13 · **vòng** 43,14 · **vấp** 46,64 · **khoảng** 49,09 · **thua** 53,31.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
giggle 0,05 · ta-da 2,34 · determined-sting 5,75 · paint-roller 6,60 · footsteps 9,51 · glass-shimmer 12,26 · glass-ting 16,50 · boing 18,44 · whoosh-soft 21,13 · radio-hum 29,30 · sparkle 31,67 · calm-chord 33,47 · footsteps 35,43 · lights-out 38,05 · blink 40,13 · wind-pass 43,14 · crash 46,64 · giggle 49,09 · soft-piano 53,31 · rewind 54,78

Giọng xong khoảng 53,78 s, hình còn khoảng 1,92 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nếu tàng hình được, bạn sẽ nhìn thấy gì?".
- Bình luận ghim: "Nếu tàng hình được một ngày, bạn sẽ làm gì?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Schurig, Pendry, Smith và cộng sự, Science 2006 (Đại học Duke): áo choàng siêu vật liệu đầu tiên, giấu một ống đồng nhỏ trước sóng vi ba ở một tần số. Quang học cơ bản: vật trong suốt vẫn thấy được vì chiết suất khác không khí (khúc xạ, phản xạ); mắt chỉ nhìn được khi võng mạc hấp thụ ánh sáng, nên áo choàng dẫn hết ánh sáng đi vòng thì người bên trong không nhìn thấy gì. Ý 'thức ăn trong bụng lộ ra' là của H. G. Wells, tiểu thuyết Người vô hình, 1897.

## Chỗ chưa chắc
- Chưa có áo tàng hình cho ánh sáng nhìn thấy với vật to bằng người. Bản 2006 chỉ giấu một ống đồng nhỏ trước sóng vi ba ở một tần số.
- "Bữa cơm lơ lửng" là ý của nhà văn H. G. Wells, đúng về lý nhưng không phải thí nghiệm.
- Về lý thuyết có thể chừa một khe nhỏ cho mắt, nhưng khi đó chỗ khe sẽ lộ ra. Lời không nhắc chi tiết này.
- Không có cách nào làm cơ thể người trong suốt như thuỷ tinh; đây là thí nghiệm tưởng tượng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "người tàng hình" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 531K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
