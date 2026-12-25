# Short 105 — "Nếu chạy nhanh như Flash, bạn có tới nơi nguyên vẹn?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 59,40 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: đạp mạnh thì giày trượt → tăng tốc vừa mức đường bám thì 6 km mới đủ nhanh → không khí ép gần 5 tấn → áo nhọn đầu thì tốn sức 20.000 con ngựa → ăn trước 1.000 bát phở → tới nơi nhưng dừng lại cũng cần 6 km.
- Người nhỏ để lo: bé gái chờ ở cổng trường lúc trời sắp mưa.
- **Hết giả ở 35,06 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Trời sắp mưa. Con gái đang chờ… | 0,25 s | 8,90 s |
| 2. Nhưng giày bạn trượt tại chỗ. Mặt… | 8,95 s | 17,08 s |
| 3. Nhưng không khí không kịp tránh. Ở… | 17,13 s | 24,67 s |
| 4. Nhưng rẽ không khí ra thì tốn… | 24,72 s | 34,66 s |
| 5. Giờ thì ổn cả rồi. Chưa đầy… | 34,71 s | 38,82 s |
| 6. Rồi vụt lại sau lưng. Tăng tốc… | 38,87 s | 46,06 s |
| 7. Bạn chạy bộ ngược về, lần này… | 46,11 s | 49,08 s |
| 8. Con vẫn đứng đó, cặp che trên… | 49,13 s | 58,49 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/105-chay-nhanh-nhu-flash-short/script.txt videos/105-chay-nhanh-nhu-flash-short/audio/ videos/105-chay-nhanh-nhu-flash-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/105-chay-nhanh-nhu-flash-short/animation.html videos/105-chay-nhanh-nhu-flash-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **chờ** 1,62 · **tiếng** 5,00 · **đạp** 7,61 · **trượt** 9,54 · **vừa** 12,83 · **sáu** 14,59 · **không** 17,74 · **gần** 20,81 · **một** 22,31 · **hơn** 27,94 · **chừng** 30,75 · **ăn** 33,19 · **ổn** 35,06 · **hiện** 37,45 · **vụt** 39,05 · **sáu** 42,29 · **tận** 44,62 · **tốc** 47,83 · **tránh** 54,86 · **dừng** 56,84.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
distant-thunder 0,10 · school-bell 1,62 · whoosh-rings 5,00 · shoe-stomp 7,61 · shoe-squeal 9,54 · run-steps-speeding-up 12,83 · ding 14,59 · air-slam 17,74 · heavy-thud 20,81 · metal-click 22,31 · smooth-wind 22,81 · battery-low-beep 25,07 · horse-stampede 27,94 · bowl-clink 30,75 · slurp-fast 33,19 · calm-chord 35,06 · school-bell 37,45 · fast-whoosh 39,05 · brake-screech 39,65 · sizzle 42,29 · thud-stop 44,62 · rain-start 46,26 · tired-steps 47,83 · rain-loop 49,08 · soft-wind 54,86 · soft-piano 56,84 · rewind 58,49

Giọng xong khoảng 57,49 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nếu chạy nhanh như Flash, bạn có tới nơi nguyên vẹn?".
- Bình luận ghim: "Nếu chạy nhanh như Flash, bạn sẽ chạy đi đâu đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Tự tính bằng vật lý phổ thông. Tốc độ âm thanh trong không khí khoảng 340 m/giây (1.235 km/giờ). Ma sát giày – đường cho gia tốc tối đa khoảng 1 g: quãng đường để đạt 340 m/giây là v²/(2g) ≈ 5,9 km, dừng lại cũng vậy. Lực cản không khí lên người đứng thẳng (Cd·A ≈ 0,7 m²): 0,5 × 1,2 × 340² × 0,7 ≈ 48.500 N ≈ 4,9 tấn lực; công suất ≈ 16,5 MW ≈ 22.000 mã lực. Một bát phở khoảng 450 kcal ≈ 1,9 triệu jun, đủ cho khoảng 0,1 giây (chưa tính cơ bắp chỉ dùng được khoảng 25%). Cả quãng 12 km cần cỡ 400 triệu jun cơ học, tức khoảng 1.000 bát nếu tính hiệu suất cơ.

## Chỗ chưa chắc
- Mọi con số là TỰ TÍNH bằng vật lý phổ thông (ghi ở mục Nguồn), không lấy từ bài báo nào. Người thật không chạy được thế.
- Lực cản gần 5 tấn tính với hệ số cản của người đứng thẳng ở tốc độ thấp; sát tốc độ âm thanh thì lực còn lớn hơn. Áo nhọn đầu giảm bao nhiêu thì lời không nói.
- "Một bát phở chừng một phần mười giây" tính 450 kcal dùng hết 100%. Cơ bắp chỉ dùng được khoảng một phần tư, nên thật ra còn ít hơn.
- "Một nghìn bát" tính cho cả quãng 12 km với cơ bắp dùng được một phần tư (khoảng 930 bát).
- Hệ số bám giày – đường lấy bằng 1. Đường ướt thì quãng tăng tốc và quãng dừng còn dài hơn 6 km.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Số "≈ 1.235 km/giờ" trên hình là số đổi ra từ 340 m/giây, lời không đọc số này.
- Bụng no chỉ thấy từ bát thứ 8; lúc chạy bộ về đã gầy lại.
- Lớp áo nhọn đầu vẽ nhạt.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "chạy nhanh như flash" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 527K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
