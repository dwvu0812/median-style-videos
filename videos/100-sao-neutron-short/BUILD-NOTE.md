# Short 100 — "Một thìa sao neutron nặng bằng cái gì?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 61,47 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: sao thường là cầu lửa → chọn sao đã tắt thì sức hút kéo dãn tàu → đứng xa thả tay máy thì vỏ quá cứng → chờ vỏ tự nứt, hớt được một mẩu → mẩu bằng viên đường nặng 1 tỷ tấn, gãy tay máy, mang về cũng nổ.
- Người nhỏ để lo: bé gái xin một mẩu sao làm quà sinh nhật.
- **Hết giả ở 32,73 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Sinh nhật con gái, con xin đúng… | 0,25 s | 7,50 s |
| 2. Thế nên bạn chọn một ngôi sao… | 7,55 s | 17,47 s |
| 3. Nhưng ép chặt thế thì sức hút… | 17,52 s | 25,85 s |
| 4. Nhưng vỏ của nó cứng hơn thép… | 25,90 s | 32,33 s |
| 5. Giờ thì ổn cả rồi. Trong thìa… | 32,38 s | 36,62 s |
| 6. Cho đến khi bạn nhấc nó lên.… | 36,67 s | 42,43 s |
| 7. Mà có mang về được thì cũng… | 42,48 s | 52,37 s |
| 8. Bạn về tay không. Con hỏi: sao… | 52,42 s | 60,58 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/100-sao-neutron-short/script.txt videos/100-sao-neutron-short/audio/ videos/100-sao-neutron-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/100-sao-neutron-short/animation.html videos/100-sao-neutron-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 2,45 · **quả** 5,58 · **một** 8,27 · **hai** 15,20 · **mạnh** 19,11 · **kéo** 21,20 · **một** 24,23 · **cứng** 26,60 · **tự** 30,17 · **ổn** 32,73 · **một** 34,41 · **nhấc** 37,37 · **một** 39,40 · **gãy** 41,55 · **xuyên** 45,38 · **bung** 50,79 · **vẫn** 56,75 · **nguyên** 58,88.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
night-crickets 0,10 · twinkle 2,45 · pop 3,72 · rocket-whoosh 4,50 · fire-roar 5,58 · soft-hum 8,27 · big-explosion 12,16 · scale-clunk 13,20 · ting 15,20 · low-drone 19,11 · stretch-rubber 21,20 · servo-whirr 24,23 · metal-clang 26,58 · metal-clang 28,15 · clock-ticks 29,02 · rumble-crack 30,17 · scoop 31,00 · calm-chord 32,73 · sparkle 34,41 · servo-strain 37,37 · heavy-drop 39,40 · metal-snap 41,55 · wood-crash 45,38 · falling-whistle 46,86 · pressure-release 49,08 · big-explosion 50,79 · footsteps 52,47 · pop 53,32 · twinkle 56,75 · soft-piano 58,88 · rewind 60,58

Giọng xong khoảng 59,58 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Một thìa sao neutron nặng bằng cái gì?".
- Bình luận ghim: "Nếu hái được một thứ trên trời, bạn chọn gì?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA ('Neutron Stars Are Weird!', 'What's Inside a Dead Star'): sao neutron là lõi còn lại sau vụ nổ sao lớn, nặng hơn Mặt Trời, rộng khoảng 20 km; một viên đường vật chất sao neutron nặng khoảng 1 tỷ tấn, một thìa nặng cỡ núi Everest. Horowitz và Kadau, Physical Review Letters 2009: vỏ sao neutron bền hơn thép khoảng 10 tỷ lần (TỪ TRÍ NHỚ, chưa tra lại). Động đất sao (starquake) làm nứt vỏ là hiện tượng đã quan sát gián tiếp. Lực triều kéo dãn vật thể tới gần; vật chất neutron rời khỏi sao sẽ bung ra dữ dội (Astronomy Magazine, mục hỏi đáp 2018; là suy luận lý thuyết).

## Chỗ chưa chắc
- "Một viên đường nặng một tỷ tấn" theo NASA. National Geographic ghi khoảng 100 triệu tấn. Tuỳ chỗ lấy trong sao và cỡ viên đường.
- "Cứng hơn thép hàng tỷ lần" (Horowitz và Kadau 2009, khoảng 10 tỷ lần) viết từ trí nhớ, hôm nay chưa tra lại.
- "Rộng hai mươi cây số": có nguồn ghi đường kính 20 km, có nguồn ghi bán kính khoảng 12 km.
- Vỏ sao nứt (động đất sao) là điều suy ra từ tín hiệu, chưa ai thấy tận mắt. Chuyện "hớt một mẩu" và "bung ra thành vụ nổ" là suy luận lý thuyết, không ai làm được.
- "Rơi xuyên qua Trái Đất" là hình ảnh nếu mẩu ấy còn giữ được độ đặc; thật ra nó bung ra trước.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Cái cân "nặng hơn cả Mặt Trời" chỉ hiện khoảng 1,2 giây.
- Mặt anh Lem trong cửa sổ tàu nhỏ.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "sao neutron" MẠNH (7 Short mới từ 20 nghìn view, cao nhất 194K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
