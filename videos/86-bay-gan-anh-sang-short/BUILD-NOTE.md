# Short 86 — "Bay gần bằng tốc độ ánh sáng, bạn về nhà lúc nào?" (ghi chú cho Muse)

**ĐÂY LÀ BẢN THỬ KHUÔN KỂ CHUYỆN MỚI. Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 64,57 giây.

## Khuôn mới khác gì (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**, không phải "anh Lem". Người trong hình vẫn là anh Lem (nón lá, áo đỏ), nhưng lời không gọi tên.
- Dài hơn 60 giây (các tập 61–85 dài 33–39 giây).
- **5 lần hỏng nối nhau**, lần sau do cách sửa lần trước gây ra: bay thường quá lâu → đạp ga thì ngất → tăng tốc nhẹ mãi thì ngốn nhiên liệu → bỏ hết đồ, bay nhanh thì hạt cát thành bom → dựng khiên.
- Có một người nhỏ để lo: bé gái 6 tuổi, áo vàng, nơ đỏ.
- **Hết giả ở 40,70 s** ("Giờ thì ổn cả rồi"), rồi mới tới cú lật thật ở 46,71 s (mở cửa tàu).
- Câu cuối trả lời câu đầu: bà cụ áo vàng, nơ đỏ chính là bé gái. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM" và không có dấu "?" giữa màn hình. Trong `animation.html`: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu 6 đọc nhẹ nhõm như đã xong. Dừng một nhịp trước "Cho đến khi bạn mở cửa tàu". Hai câu cuối đọc chậm nhất, đừng bi luỵ.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái sáu tuổi chỉ lên sao… | 0,25 s | 9,69 s |
| 2. Chờ thế thì con không còn nữa.… | 9,74 s | 16,23 s |
| 3. Thế nên bạn tăng tốc nhẹ thôi,… | 16,28 s | 24,20 s |
| 4. Nhưng máy chạy mãi thì ngốn nhiên… | 24,25 s | 33,49 s |
| 5. Nhưng nhanh cỡ này, một hạt bụi… | 33,54 s | 40,30 s |
| 6. Giờ thì ổn cả rồi. Bạn tới… | 40,35 s | 45,96 s |
| 7. Cho đến khi bạn mở cửa tàu.… | 46,01 s | 56,17 s |
| 8. Ra đón bạn là một bà cụ… | 56,22 s | 63,66 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/86-bay-gan-anh-sang-short/script.txt videos/86-bay-gan-anh-sang-short/audio/ videos/86-bay-gan-anh-sang-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/86-bay-gan-anh-sang-short/animation.html videos/86-bay-gan-anh-sang-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **Chức Nữ** 1,32 · **một (tấm ảnh)** 5,30 · **hơn (bốn trăm nghìn)** 7,87 · **không (còn nữa)** 10,44 · **đạp** 11,81 · **ngất** 15,51 · **nhẹ** 17,18 · **hơn (chín mươi chín)** 21,81 · **nhiên liệu** 25,38 · **sáu trăm tấn** 29,63 · **bỏ hết** 30,98 · **hạt cát** 35,30 · **ba trăm tấn** 36,74 · **một (tấm khiên)** 38,63 · **ổn** 40,70 · **chụp** 42,26 · **mười ba** 44,81 · **mở** 46,71 · **năm mươi tư** 48,08 · **trôi (càng chậm)** 51,34 · **chỉnh** 54,85 · **một (bà cụ)** 56,87 · **lâu rồi** 60,88 · **chờ** 61,85.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
crickets 0,05 · twinkle 1,32 · camera-click 5,30 · slow-beep 7,87 · clock-fast 10,44 · rocket-roar 11,81 · thud 15,51 · engine-hum 17,18 · whoosh 21,81 · creak 25,38 · boom-low 29,63 · throw 30,98 · ting 35,30 · explosion 36,74 · clang 38,63 · calm-chord 40,70 · camera-click 42,26 · tick 44,81 · door-open 46,71 · low-hit 48,08 · two-clocks 51,34 · beep 54,85 · soft-piano 56,87 · silence 61,85 · rewind 63,66

Giọng xong khoảng 62,66 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu. Ở "chờ bố thôi" nên bớt nhạc, gần như im.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bay gần bằng tốc độ ánh sáng, bạn về nhà lúc nào?". Tiêu đề phải có chữ "tốc độ ánh sáng" (đo 25/12: cụm này mạnh; "nghịch lý anh em sinh đôi" yếu, dưới 6 nghìn view).
- Bình luận ghim: "Nếu là bạn, bạn có đi không?"

## Nguồn và phép tính
- John Baez, Don Koks, "The Relativistic Rocket" (math.ucr.edu/home/baez/physics/Relativity/SR/Rocket/rocket.html): tăng tốc đều 1 g; công thức thời gian trên tàu, thời gian ở nhà, và nhiên liệu cho động cơ lý tưởng (biến hết khối lượng thành ánh sáng).
- Tự tính bằng đúng công thức đó, sao Chức Nữ (Vega) cách 25,04 năm ánh sáng, tăng tốc nửa đường rồi hãm nửa đường, cả đi lẫn về:
  - trên tàu 12,89 năm → lời nói "mười ba năm";
  - ở nhà 53,82 năm → "năm mươi tư năm". Bé 6 tuổi thành 60 tuổi;
  - giữa đường 99,74% tốc độ ánh sáng → "hơn chín mươi chín phần trăm";
  - nhiên liệu khứ hồi gấp khoảng 598.000 lần khối lượng tàu → "gần sáu trăm tấn mỗi ký";
  - hạt 1 miligam ở tốc độ đó mang 1,16 × 10¹² J ≈ 278 tấn thuốc nổ TNT → "gần ba trăm tấn".
- Tàu Voyager 1 bay khoảng 17 km/giây (NASA) → tới Vega mất khoảng 441.000 năm → "hơn bốn trăm nghìn năm".

## Chỗ chưa chắc
- **Chưa tra lại web hôm 25/12:** câu "tăng tốc gấp thì máu dồn khỏi đầu, vài giây là ngất" (hiện tượng ngất do gia tốc ở phi công) và câu "đồng hồ vệ tinh định vị phải chỉnh mỗi ngày". Cả hai viết theo trí nhớ. Muse hoặc chủ nhân nên tra trước khi đăng.
- Đồng hồ GPS bị lệch vì HAI thứ: tốc độ (chạy chậm đi) và trọng lực yếu hơn (chạy nhanh lên). Lời chỉ nhắc "chuyện này" là thời gian phụ thuộc chuyển động. Mô tả video nên ghi thêm một dòng.
- Bụi thật giữa các sao hầu hết nhỏ hơn hạt cát rất nhiều. Lời nói "một hạt bụi bằng hạt cát" là giả định để dễ hình dung.
- "Động cơ tốt nhất mà vật lý cho phép" là động cơ lý tưởng, chưa ai chế được. Con số 600 tấn là mức thấp nhất trên giấy.
- Tấm khiên có đỡ nổi hay không thì chưa ai biết. Lời chỉ nói "dựng một tấm khiên", không nói nó đủ.
- Chưa có ai bay kiểu này. Đây là thí nghiệm tưởng tượng; góc hình có ghi "thí nghiệm tưởng tượng, hình không theo tỉ lệ".
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh. Đây là một phép thử.

## Vì sao chọn chủ đề này
Đo ngày 25/12: "du hành tốc độ ánh sáng" có Short mới 898 nghìn, 26 nghìn, 24 nghìn, 22 nghìn view; một Short cũ 848 nghìn. Ai cũng nghe "thời gian trôi chậm" mà ít người hiểu, đúng kiểu chủ đề của Median. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
