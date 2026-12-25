# Short 88 — "Rơi vào sao Mộc, bao giờ bạn chạm đất?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 66,10 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: vành đai phóng xạ → bọc thép, lao nhanh thì rơi 170.000 km/giờ → nóng hơn mặt Mặt Trời → tấm chắn nhiệt thì hãm gấp 230 lần → tên lửa hãm rồi bung dù → chờ mãi không có đất.
- Người nhỏ để lo: bé gái cầm cuốn sách có hình sao Mộc.
- **Hết giả ở 35,99 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái chỉ vào sao Mộc trong… | 0,25 s | 10,06 s |
| 2. Thế nên bạn bọc tàu bằng vỏ… | 10,11 s | 18,42 s |
| 3. Chạm vào khí quyển ở tốc độ… | 18,47 s | 27,84 s |
| 4. Nhưng hãm gấp như thế, mọi thứ… | 27,89 s | 35,59 s |
| 5. Giờ thì ổn cả rồi. Bạn trôi… | 35,64 s | 40,82 s |
| 6. Bạn chờ mãi. Xung quanh tối dần,… | 40,87 s | 50,50 s |
| 7. Mà vẫn chưa thấy đất. Vì sao… | 50,55 s | 57,76 s |
| 8. Bạn quay về, trả con lá cờ… | 57,81 s | 65,20 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/88-roi-vao-sao-moc-short/script.txt videos/88-roi-vao-sao-moc-short/audio/ videos/88-roi-vao-sao-moc-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/88-roi-vao-sao-moc-short/animation.html videos/88-roi-vao-sao-moc-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **sao** 0,95 · **cắm** 5,39 · **phóng** 7,98 · **vỏ** 11,18 · **một** 16,25 · **nóng** 20,48 · **một** 22,52 · **cháy** 26,59 · **hai** 30,18 · **tên** 33,08 · **dù** 34,91 · **ổn** 35,99 · **đám** 37,53 · **mãi** 41,22 · **ép** 43,76 · **tắt** 46,09 · **làm** 52,22 · **chất** 55,31 · **lá** 58,96 · **đứng** 63,73.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
room-tone 0,05 · page-turn 0,95 · ting 5,39 · space-hum 6,68 · geiger 7,98 · clang 11,18 · whoosh 11,78 · riser 16,25 · fire-roar 20,48 · clang 22,52 · sizzle 26,59 · low-groan 30,18 · rocket-roar 33,08 · parachute-open 34,91 · calm-chord 35,99 · wind-soft 37,53 · clock-tick 41,22 · metal-creak 43,76 · power-down 46,09 · deep-drone 52,22 · bubble-low 55,31 · soft-piano 58,96 · silence 63,73 · rewind 65,20

Giọng xong khoảng 64,20 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Rơi vào sao Mộc, bao giờ bạn chạm đất?".
- Bình luận ghim: "Nếu được chọn, bạn muốn xuống hành tinh nào?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA (Galileo Probe, 7/12/1995): vào khí quyển sao Mộc ở khoảng 170.000 km/giờ (47 km/giây), hãm tới 230 g, tấm chắn nhiệt 152 kg cháy mất khoảng 80 kg, lớp khí trước mũi nóng khoảng 15.500 độ (gấp hơn hai lần mặt Mặt Trời), gửi dữ liệu 58 phút, tắt ở 23 bar và khoảng 152 độ C. NASA: sao Mộc nặng gấp 318 lần Trái Đất, không có bề mặt rắn, vành đai bức xạ mạnh nhất trong các hành tinh.

## Chỗ chưa chắc
- Thời gian tàu Galileo gửi dữ liệu: NASA ghi 58 phút, có nguồn ghi 57,6 hoặc 61,4 phút. Lời dùng 58.
- Nhiệt độ lúc tắt: 152–153 độ C. Lời nói "một trăm năm mươi độ".
- Sâu bên trong sao Mộc có lõi đặc hay lõi loãng thì chưa rõ (tàu Juno gợi ý lõi loãng). Lời chỉ nói "không có mặt đất nào cả" cho phần con người rơi tới được.
- Con người không sống nổi qua vành đai phóng xạ và cú hãm; đây là thí nghiệm tưởng tượng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "rơi vào sao mộc" MẠNH (5 Short mới từ 20 nghìn view, cao nhất 2,3 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
