# Short 109 — "Bạn có bắt được một ngôi sao băng không?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 65,60 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: tưởng là sao rơi, hoá ra hạt bụi đá → lên cao giăng lưới thì nó xuyên thủng lưới → chờ nó rơi xuống đất thì gần hết cháy sạch, đá sót lại lẫn vào đá thường → ra Nam Cực nhặt được hòn đá đen → con chê không sáng → bụi sao rơi khắp nơi, có trong máng nước mái nhà.
- Người nhỏ để lo: bé gái đòi bố bắt sao băng.
- **Hết giả ở 37,49 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Một vệt sáng xẹt qua trời. Con… | 0,25 s | 9,94 s |
| 2. Nó sáng vì nó lao vào không… | 9,99 s | 17,71 s |
| 3. Nhưng hạt cát bay nhanh thế thì… | 17,76 s | 23,93 s |
| 4. Nhưng gần hết sao băng cháy sạch… | 23,98 s | 31,29 s |
| 5. Thế nên bạn tới nơi không có… | 31,34 s | 37,09 s |
| 6. Giờ thì ổn cả rồi. Bạn mang… | 37,14 s | 42,45 s |
| 7. Bạn bí. Rồi bạn đọc được một… | 42,50 s | 52,87 s |
| 8. Bạn leo lên mái, vét một nắm… | 52,92 s | 64,71 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/109-sao-bang-short/script.txt videos/109-sao-bang-short/audio/ videos/109-sao-bang-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/109-sao-bang-short/animation.html videos/109-sao-bang-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **xẹt** 0,80 · **hứa** 4,91 · **một** 7,75 · **viên** 11,78 · **gần** 13,96 · **một** 16,63 · **xuyên** 19,07 · **rơi** 22,83 · **cháy** 24,92 · **một** 27,90 · **muôn** 29,86 · **không** 32,21 · **một** 36,02 · **ổn** 37,49 · **xị** 40,38 · **bí** 42,67 · **năm** 45,20 · **máng** 50,53 · **nam** 55,03 · **kính** 56,55 · **mái** 61,71 · **chỗ** 63,08.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
night-crickets 0,10 · shooting-star-whoosh 0,80 · girl-gasp 2,50 · pop 4,91 · buzzer-soft 7,01 · zoom-in 7,75 · fast-whoosh 10,04 · fast-whoosh 11,78 · ting 13,96 · balloon-burner 14,96 · net-unfold 16,63 · bullet-zip 19,07 · soft-thud 22,83 · fizzle 24,92 · rock-thud 27,90 · confused-boing 29,86 · cold-wind 32,21 · ting 36,02 · calm-chord 37,49 · pop 39,48 · sad-trombone 40,38 · hmm 42,67 · idea-ding 43,51 · dust-shimmer 45,20 · camera-click 47,98 · zoom-in 50,53 · ladder-steps 52,97 · scoop 53,80 · magnet-clicks 55,03 · lens-focus 56,55 · sparkle 57,98 · twinkle 61,71 · soft-piano 63,08 · rewind 64,71

Giọng xong khoảng 63,71 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bạn có bắt được một ngôi sao băng không?".
- Bình luận ghim: "Bạn đã ước gì khi thấy sao băng?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Rojas và cộng sự, Earth & Planetary Science Letters 2021 (CNRS; Space.com, Science News): khoảng 5.200 tấn bụi vũ trụ (vi thiên thạch) rơi tới mặt đất mỗi năm, đo từ tuyết ở Dome C, Nam Cực. Genge và Larsen, tạp chí Geology 2017 (Imperial College; Smithsonian): khoảng 500 vi thiên thạch lấy từ khoảng 300 kg cặn máng nước mái nhà, phần lớn ở Oslo; cách làm: rửa, sàng, dùng nam châm. Sao băng: hạt bụi đá lao vào khí quyển ở 11–72 km/giây, cháy sáng ở độ cao khoảng 70–100 km (NASA, Hội Sao băng Mỹ; TỪ TRÍ NHỚ). Nam Cực là nơi tìm được nhiều thiên thạch nhất vì đá đen nổi trên băng trắng (chương trình ANSMET; TỪ TRÍ NHỚ).

## Chỗ chưa chắc
- "Nhanh hơn viên đạn mấy chục lần" là tự so (đạn khoảng 1 km/giây, sao băng 11–72 km/giây); số tốc độ và độ cao viết từ trí nhớ, hôm nay chưa tra lại.
- 5.200 tấn mỗi năm là số của một nghiên cứu năm 2021, tính từ vài mét vuông tuyết ở Nam Cực rồi nhân ra cả Trái Đất. Khoảng sai số: 4.000–6.700 tấn.
- Tìm bụi sao trong máng nước là việc khó: phần lớn hạt tròn bóng trong bụi mái nhà là bụi công nghiệp. Nghiên cứu năm 2017 phải lọc khoảng 300 kg cặn mới có khoảng 500 hạt. Truyện cho "bạn" tìm thấy ngay một viên là nói cho gọn.
- Không phải hạt bụi sao nào cũng bị nam châm hút, nhưng nhiều hạt có sắt nên cách dùng nam châm là cách thật.
- Bài báo đăng tạp chí Geology số năm 2017 (lên mạng từ cuối 2016).
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Lúc đứng trên thang, bố trông hơi như lơ lửng cạnh mái nhà.
- Lỗ thủng trên lưới trông hơi giống hình ngôi sao.
- Nhãn cuối "chỉ cần biết chỗ tìm" nhỏ.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "sao băng" MẠNH (8 Short mới từ 20 nghìn view, cao nhất 683K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
