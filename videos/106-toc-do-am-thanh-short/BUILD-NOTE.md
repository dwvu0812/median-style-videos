# Short 106 — "Hét thật to thì tiếng có đi nhanh hơn không?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,10 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: hét to thì tiếng vẫn đi 340 m/giây → gõ dây thép nhanh gấp 15 nhưng không ra lời → bay nhanh gấp đôi tiếng động thì tiếng rớt lại, thành tiếng nổ → gọi điện thoại, tới gần như ngay → con nghe rõ rồi cúp máy.
- Người nhỏ để lo: bé trai thả diều cuối cánh đồng.
- **Hết giả ở 43,01 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bạn đứng ở hiên, gọi: con ơi,… | 0,25 s | 9,24 s |
| 2. Nhưng to hơn không phải là nhanh… | 9,29 s | 15,53 s |
| 3. Thế nên bạn đổi đường đi. Tiếng… | 15,58 s | 28,13 s |
| 4. Thế nên bạn tự mang lời đi.… | 28,18 s | 39,83 s |
| 5. Thế nên bạn thôi dùng tiếng. Bạn… | 39,88 s | 45,84 s |
| 6. Vì trong điện thoại, lời của bạn… | 45,89 s | 54,37 s |
| 7. Con nghe rõ từng lời. Rồi con… | 54,42 s | 57,67 s |
| 8. Cuối cùng, bạn đi bộ ra tận… | 57,72 s | 67,19 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/106-toc-do-am-thanh-short/script.txt videos/106-toc-do-am-thanh-short/audio/ videos/106-toc-do-am-thanh-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/106-toc-do-am-thanh-short/animation.html videos/106-toc-do-am-thanh-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **về** 2,29 · **một** 5,03 · **quay** 6,67 · **hét** 8,01 · **ba** 12,93 · **ba** 14,65 · **thép** 17,71 · **gõ** 21,77 · **một** 24,59 · **máy** 30,01 · **rớt** 35,86 · **một** 37,26 · **điện** 41,64 · **ổn** 43,01 · **gần** 44,32 · **sóng** 49,09 · **một** 53,27 · **cúp** 55,94 · **đi** 58,57 · **có** 63,68 · **chân** 65,71.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
evening-field-crickets 0,10 · man-call-far 2,29 · soft-whoosh-rings 3,52 · ting 6,67 · man-shout 8,01 · whoosh-rings-big 11,45 · pop 12,93 · low-hit 14,65 · metal-ring 17,71 · wire-unreel 19,37 · hammer-tap 21,77 · hammer-tap 22,72 · hammer-tap 23,67 · ding 24,59 · clack-clack 26,20 · jet-engine-start 28,43 · jet-takeoff 30,01 · jet-fly-loop 30,81 · voice-trail-off 35,86 · sonic-boom 37,26 · kite-flop 38,16 · phone-dial 41,64 · calm-chord 43,01 · phone-pickup-blip 44,32 · electric-shimmer 49,09 · zip 50,85 · big-hit 53,27 · phone-hangup-beep 55,94 · footsteps-grass 58,57 · shoulder-pat 61,17 · footsteps-grass-two 63,68 · soft-piano 65,71 · rewind 67,19

Giọng xong khoảng 66,19 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Hét thật to thì tiếng có đi nhanh hơn không?".
- Bình luận ghim: "Hồi nhỏ ai hay ra đồng gọi bạn về ăn cơm?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Vật lý phổ thông: âm thanh trong không khí ở 20 độ C đi khoảng 343 m/giây, không phụ thuộc to hay nhỏ; trong thép khoảng 5.100 m/giây (gấp khoảng 15 lần); sóng vô tuyến và ánh sáng đi 300.000 km/giây, gấp âm thanh khoảng 880.000 lần. Tự tính: 1 km mất gần 3 giây trong không khí, khoảng 0,2 giây trong thép. Bay nhanh hơn âm thanh thì sóng âm dồn lại thành tiếng nổ siêu thanh (NASA).

## Chỗ chưa chắc
- Tốc độ tiếng động đổi theo nhiệt độ: 343 m/giây ở 20 độ C, khoảng 349 m/giây ở 30 độ C. Lời nói "ba trăm bốn mươi".
- Trong thép khoảng 5.100 m/giây (gấp khoảng 15 lần); dây thép mảnh thì hơi khác thanh thép đặc.
- Cuộc gọi điện thoại thật có trễ khoảng 0,1–0,3 giây do máy móc xử lý, không phải do sóng đi chậm. Lời nói "gần như ngay lập tức".
- Một phần đường đi của cuộc gọi là cáp quang, ánh sáng trong cáp đi khoảng 200.000 km/giây. Lời nói số của sóng vô tuyến trong không khí: 300.000 km/giây.
- Máy bay bay nhanh hơn tiếng động thấp sát cánh đồng là bịa; tiếng nổ siêu thanh thật có thể làm vỡ kính.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Vòng tiếng ở cảnh máy bay nhạt trên nền trời cam.
- Cột sóng chỉ có ở hai cảnh điện thoại.
- Khung cuối hai bố con ở hiên, khung đầu bé ở xa bên phải.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "tốc độ âm thanh" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 191K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
