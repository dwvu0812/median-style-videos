# Short 115 — "Khi Mặt Trời chết, Trái Đất chạy đi đâu?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 67,03 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: Mặt Trời nóng dần, 1 tỷ năm nữa biển bốc hơi → dời Trái Đất ra xa bằng tảng đá bay sượt qua → Mặt Trời phình gấp hơn 100 lần, dời tiếp ra gần sao Mộc → ổn → Mặt Trời co thành cục than nhỏ, Trái Đất đóng băng → dời vào sát cục than, nhưng nó cũng nguội dần.
- Người nhỏ để lo: bé trai và chậu hoa hướng dương.
- **Hết giả ở 35,00 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai trồng một chậu hoa hướng… | 0,25 s | 9,55 s |
| 2. Nhưng rắc rối tới sớm hơn. Mặt… | 9,60 s | 17,46 s |
| 3. Thế nên bạn dời Trái Đất ra… | 17,51 s | 27,71 s |
| 4. Nhưng rồi Mặt Trời phình to gấp… | 27,76 s | 34,60 s |
| 5. Giờ thì ổn cả rồi. Trời ấm… | 34,65 s | 38,51 s |
| 6. Cho đến khi Mặt Trời thổi bay… | 38,55 s | 47,05 s |
| 7. Thế nên bạn lại dời Trái Đất,… | 47,10 s | 55,03 s |
| 8. Bạn kể hết cho con nghe. Con… | 55,08 s | 66,13 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/115-mat-troi-chet-short/script.txt videos/115-mat-troi-chet-short/audio/ videos/115-mat-troi-chet-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/115-mat-troi-chet-short/animation.html videos/115-mat-troi-chet-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 0,84 · **năm** 4,95 · **hứa** 8,34 · **nóng** 12,36 · **bắt** 16,23 · **Trái** 18,21 · **bay** 22,11 · **hàng** 26,66 · **phình** 28,52 · **gần** 33,55 · **ổn** 35,00 · **nở** 37,57 · **thổi** 39,45 · **một** 41,19 · **đóng** 46,13 · **vào** 48,97 · **nguội** 52,91 · **cầm** 57,58 · **hạt** 64,46.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · pop 0,84 · ding 4,95 · pop 8,34 · whoosh-space 9,60 · low-hum-rise 12,36 · steam-hiss 16,23 · whoosh-out 18,21 · rock-swoosh 22,31 · fast-ticks 26,66 · deep-rumble 28,52 · gulp 30,02 · gulp 30,62 · ding 33,55 · calm-chord 35,00 · pop-bloom 37,57 · big-whoosh 39,45 · ember-crackle 41,19 · freeze-crack 46,13 · fire-crackle 48,97 · low-fade 52,91 · birds 55,08 · ting 57,58 · soft-piano 64,46 · rewind 66,13

Giọng xong khoảng 65,13 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Khi Mặt Trời chết, Trái Đất chạy đi đâu?".
- Bình luận ghim: "Nếu phải mang một hạt giống đi, bạn mang hạt gì?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Astronomy Magazine ('Time will tell', 2004): khoảng 1 tỷ năm nữa Mặt Trời sáng hơn 10%, biển bắt đầu bốc hơi; sau đó thành sao khổng lồ đỏ, phình ít nhất 100 lần. Korycansky, Laughlin, Adams, Astrophysics and Space Science 2001 ('Astronomical engineering: a strategy for modifying planetary orbits'): cho một thiên thể lớn bay sượt qua Trái Đất nhiều lần để đẩy quỹ đạo ra xa dần; ScienceDaily 2008 tóm tắt: một lần sượt qua mỗi khoảng 6.000 năm. Schröder và Smith 2008: nếu không dời, Trái Đất bị nuốt sau khoảng 7,6 tỷ năm. Sau giai đoạn khổng lồ đỏ, Mặt Trời thành sao lùn trắng cỡ Trái Đất, nguội dần (thiên văn đại cương; TỪ TRÍ NHỚ). 'Năm tỷ năm' là số tròn hay dùng; có nguồn ghi 6 tỷ.

## Chỗ chưa chắc
- "Năm tỷ năm" là số tròn hay dùng; có nguồn ghi 6 tỷ, và tính năm 2008 ghi Trái Đất bị nuốt sau khoảng 7,6 tỷ năm nếu không dời.
- Cách dời Trái Đất bằng tảng đá bay sượt qua là một bài tính trên giấy (2001). "Sáu nghìn năm một lần" lấy từ bản tóm tắt báo chí năm 2008. Tính sai một lần là tảng đá đâm vào Trái Đất.
- Mặt Trời không "tắt" và không nổ: nó phình thành sao khổng lồ đỏ, rồi co lại thành sao lùn trắng. Phần sao lùn trắng viết từ trí nhớ.
- Dời Trái Đất "tới gần sao Mộc" và "vào sát cục than" là bịa cho truyện. Ở sát sao lùn trắng thì lực kéo của nó có thể làm hại hành tinh.
- Hoa hướng dương sống hàng tỷ năm là hình ảnh của truyện.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Dải đất nhỏ nên anh Lem chỉ cao khoảng 240 px trong các cảnh quỹ đạo.
- Hình quỹ đạo chỉ dùng phần giữa màn hình.
- Ở sân, bong bóng lời của bố nằm gần quầng sáng Mặt Trời.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "mặt trời chết" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 37K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
