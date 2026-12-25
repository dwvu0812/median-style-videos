# Short 104 — "Thiên thạch lao tới Trái Đất, bạn chặn nó bằng gì?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,60 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: bắn nổ thì thành cả nghìn mảnh vẫn bay tới → đẩy lệch thì tên lửa không đẩy nổi → cho tàu đâm thật nhanh (đã thử năm 2022) → cú đâm chỉ lệch chút xíu nên phải đâm sớm nhiều năm → trượt rồi, nhưng một tảng khác tới từ phía Mặt Trời.
- Người nhỏ để lo: bé gái xem phim khủng long.
- **Hết giả ở 45,67 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái xem phim khủng long, quay… | 0,25 s | 10,66 s |
| 2. Bạn làm như trong phim: bắn nổ… | 10,71 s | 18,43 s |
| 3. Thế nên bạn không phá nữa. Bạn… | 18,48 s | 27,10 s |
| 4. Năm hai nghìn không trăm hai mươi… | 27,15 s | 38,01 s |
| 5. Nhưng cú đâm chỉ làm nó lệch… | 38,06 s | 45,28 s |
| 6. Giờ thì ổn cả rồi. Tảng đá… | 45,33 s | 49,20 s |
| 7. Cho đến một buổi sáng, bầu trời… | 49,25 s | 60,15 s |
| 8. Bạn ôm con, phủi mảnh kính trên… | 60,20 s | 67,71 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/104-chan-thien-thach-short/script.txt videos/104-chan-thien-thach-short/audio/ videos/104-chan-thien-thach-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/104-chan-thien-thach-short/animation.html videos/104-chan-thien-thach-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **thiên** 2,51 · **một** 6,79 · **nhận** 9,39 · **bắn** 11,93 · **cả** 14,17 · **đẩy** 20,20 · **một** 24,64 · **hơn** 32,60 · **đổi** 35,41 · **một** 39,30 · **sớm** 42,48 · **ổn** 45,67 · **trượt** 46,78 · **loé** 50,81 · **phía** 54,66 · **hai** 58,88 · **nhìn** 65,53 · **kịp** 66,08.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
tv-dino-roar 0,05 · kid-question 2,51 · news-sting 5,29 · deep-rumble 6,79 · hero-hit 9,39 · missile-launch 10,63 · explosion 11,93 · debris-rattle 14,17 · low-hit 15,88 · rocket-burn 20,20 · strain-creak 22,59 · whoosh-fast 23,14 · impact 26,55 · radio-beep 27,40 · counter-ticks 32,60 · impact 33,50 · ting 35,41 · blip 39,30 · thud 40,90 · clock-rewind 42,48 · calm-chord 45,67 · soft-whoosh 46,78 · birds 49,40 · bright-flash 50,81 · glass-shatter 51,81 · sun-hum 52,16 · warning-tone 54,66 · camera-click 57,28 · glass-tinkle 60,45 · soft-piano 60,75 · radar-ping 65,53 · warm-swell 66,08 · rewind 67,71

Giọng xong khoảng 66,71 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Thiên thạch lao tới Trái Đất, bạn chặn nó bằng gì?".
- Bình luận ghim: "Bạn nghĩ nên bắn nổ hay đẩy lệch?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA DART (26/9/2022), Thomas và cộng sự, Nature 2023: tàu nặng khoảng 570 kg đâm vào tiểu hành tinh Dimorphos (rộng khoảng 160 m) ở khoảng 6,1 km/giây (hơn 22.000 km/giờ); chu kỳ quay quanh Didymos ngắn đi 33 phút. NASA Planetary Defense: cho nổ có thể làm vỡ thành nhiều mảnh vẫn bay tiếp; làm lệch quỹ đạo cần làm sớm nhiều năm. Thiên thạch Chelyabinsk (Nga, 15/2/2013): rộng khoảng 20 m, tới từ phía Mặt Trời nên không ai thấy trước, sóng nổ làm vỡ kính, khoảng 1.500 người bị thương (TỪ TRÍ NHỚ, chưa tra lại hôm nay).

## Chỗ chưa chắc
- Vụ Chelyabinsk (15/2/2013: đá rộng khoảng 20 m, khoảng 1.500 người bị thương vì kính vỡ) viết từ trí nhớ, hôm nay chưa tra lại.
- DART làm đổi vòng quay của Dimorphos QUANH tảng đá lớn Didymos (ngắn đi 33 phút, Nature 2023), không phải đổi đường bay quanh Mặt Trời. Lời nói "mỗi vòng ngắn đi ba mươi ba phút".
- Tàu DART nặng khoảng 570 kg lúc đâm; tốc độ khoảng 6,1 km/giây, tức khoảng 22.000 km/giờ.
- "Cả nghìn mảnh" là hình ảnh. Có nghiên cứu nói nổ hạt nhân sát giờ chót vẫn có ích với đá nhỏ; lời đã giản lược theo ý chính của NASA là đẩy lệch sớm thì tốt hơn.
- Trong truyện, tảng đá "to bằng sân bóng" và việc "bạn" chặn nó là bịa.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Lỗ kính vỡ trên cửa sổ trông hơi giống ngôi sao xanh.
- Hình "đâm sớm / đâm muộn" chỉ có nhãn, không có thước thời gian.
- Thẻ "2013 · Nga" chỉ hiện khoảng 1,6 giây.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "chặn thiên thạch" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 516K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
