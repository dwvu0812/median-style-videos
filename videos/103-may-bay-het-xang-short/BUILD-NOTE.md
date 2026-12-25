# Short 103 — "Máy bay hết xăng giữa trời có rơi như hòn đá không?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 67,30 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: hết xăng nhưng không rơi, chúi mũi để lượn → động cơ tắt thì mất điện → chong chóng gió bung ra → chỉ có một lần hạ cánh, nhắm đường băng cũ → tới nơi quá cao, lái nghiêng trượt cạnh → chạm đất thì có trẻ con đạp xe giữa đường băng.
- Người nhỏ để lo: con gái ngồi hàng ghế đầu, và hai đứa trẻ đạp xe.
- **Hết giả ở 40,25 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bạn là cơ trưởng. Con gái bạn… | 0,25 s | 8,20 s |
| 2. Bạn tưởng máy bay sẽ rơi như… | 8,25 s | 18,21 s |
| 3. Nhưng động cơ tắt thì điện cũng… | 18,26 s | 27,28 s |
| 4. Nhưng lượn thì chỉ có một lần… | 27,33 s | 32,96 s |
| 5. Nhưng tới nơi, bạn còn quá cao.… | 33,01 s | 39,85 s |
| 6. Giờ thì ổn cả rồi. Mọi người… | 39,90 s | 43,55 s |
| 7. Giữa đường băng có hai đứa trẻ… | 43,60 s | 54,43 s |
| 8. Chuyện này có thật, năm một chín… | 54,48 s | 66,40 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/103-may-bay-het-xang-short/script.txt videos/103-may-bay-het-xang-short/audio/ videos/103-may-bay-het-xang-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/103-may-bay-het-xang-short/animation.html videos/103-may-bay-het-xang-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **hàng** 2,10 · **mười** 4,84 · **im** 6,69 · **không** 10,47 · **chúi** 14,02 · **hơn** 16,98 · **tối** 20,39 · **một** 23,50 · **một** 28,25 · **một** 31,18 · **quá** 34,20 · **lái** 35,35 · **chạm** 38,95 · **ổn** 40,25 · **hai** 44,37 · **không** 49,13 · **đạp** 50,18 · **dừng** 53,35 · **một** 62,47 · **phải** 64,59.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
jet-cabin-hum 0,05 · kid-giggle 2,10 · whoosh-up 4,84 · engine-spool-down 6,69 · alarm-beep 7,59 · falling-whistle 8,60 · wind-soft 10,47 · creak 14,02 · ting 16,98 · power-down 20,39 · strain-grunt 21,79 · clunk-whirr 23,50 · power-up-blip 25,41 · low-hit 28,25 · radar-ping 31,18 · warning-tone 34,20 · wind-roar 35,35 · tyre-screech 38,95 · calm-chord 40,25 · applause 41,05 · bike-bell 44,37 · gasp 44,77 · silence-drop 49,13 · brake-squeal 50,18 · metal-scrape 50,88 · thud-stop 53,35 · soft-piano 54,83 · paper-whoosh 62,47 · warm-swell 64,59 · rewind 66,40

Giọng xong khoảng 65,40 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Máy bay hết xăng giữa trời có rơi như hòn đá không?".
- Bình luận ghim: "Bạn có biết máy bay tắt hết động cơ vẫn lượn được không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Chuyến bay Air Canada 143, 'Gimli Glider', 23/7/1983 (Wikipedia, CBC Archives, Hội đồng điều tra Canada): Boeing 767 hết nhiên liệu ở độ cao 41.000 feet (12.500 m) vì tính nhầm đơn vị; chong chóng gió khẩn cấp (ram air turbine) bung ra cấp điện và thuỷ lực; cơ trưởng Pearson lái nghiêng trượt cạnh (sideslip) để giảm độ cao; hạ xuống đường băng quân sự cũ ở Gimli đã thành đường đua, hôm đó có người và trẻ em đạp xe trên đường băng; càng mũi sập, mũi cạ đường toé lửa; cả 69 người đều sống. Tỉ lệ lượn khoảng 12:1 (số phổ thông, chưa tra báo cáo gốc).

## Chỗ chưa chắc
- Chuyện thật (Air Canada 143, 23/7/1983) không có con gái cơ trưởng trên máy bay; chi tiết đó là bịa cho truyện. Lời nói "chuyện này có thật" là nói về vụ hết xăng, lượn, đường băng cũ, trẻ con đạp xe và 69 người sống.
- Nguồn ghi 2 hoặc 3 cậu bé đạp xe ở cuối đường băng. Lời nói "hai đứa trẻ".
- Tỉ lệ lượn khoảng 12:1 là số phổ thông, chưa tra báo cáo điều tra gốc. Lời nói "hơn mười cây số".
- Trong chuyện thật, bánh mũi không khoá được nên mũi cạ đường; chính điều đó giúp hãm. Lời gộp thành "đạp phanh hết cỡ, mũi cạ xuống đường".
- Có 10 người bị thương nhẹ khi thoát ra bằng cầu trượt. Lời nói "đều sống", không nói "không ai bị thương".
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Cảnh lái nghiêng nhìn từ phía sau, đọc được nhưng chưa đẹp.
- Ở cảnh "12 km", dải đất trông còn gần.
- Hai đứa trẻ đạp xe vẽ đơn giản, không dùng người mẫu của kit.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "máy bay hết xăng" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 337K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
