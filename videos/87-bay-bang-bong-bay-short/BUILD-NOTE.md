# Short 87 — "Bay bằng bóng bay, bạn lên được bao cao?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 61,23 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: một quả không nhấc nổi → buộc 8.000 quả thì không lái được → mang súng hơi thì lên cao lạnh và thiếu khí → áo bông, bình ô xy → tới nơi thì bóng nổ.
- Người nhỏ để lo: bé trai 4 tuổi, áo xanh lá.
- **Hết giả ở 35,46 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Quả bóng đỏ tuột khỏi tay con… | 0,25 s | 8,68 s |
| 2. Thế nên bạn buộc vào ghế tám… | 8,73 s | 15,12 s |
| 3. Năm một chín tám hai, một ông… | 15,17 s | 25,88 s |
| 4. Nhưng cứ lên một cây số, trời… | 25,93 s | 35,06 s |
| 5. Giờ thì ổn cả rồi. Quả bóng… | 35,11 s | 39,29 s |
| 6. Cho đến khi nó nổ tung trước… | 39,34 s | 47,36 s |
| 7. Tám nghìn quả của bạn cũng lần… | 47,41 s | 51,05 s |
| 8. Về tới sân, con chạy ra: bóng… | 51,10 s | 60,34 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/87-bay-bang-bong-bay-short/script.txt videos/87-bay-bang-bong-bay-short/audio/ videos/87-bay-bang-bong-bay-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/87-bay-bang-bong-bay-short/animation.html videos/87-bay-bang-bong-bay-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **bóng** 0,42 · **đuổi** 5,08 · **chừng** 7,56 · **tám** 9,80 · **không** 12,24 · **gần** 19,35 · **một** 23,22 · **chừng** 27,85 · **loãng** 29,22 · **áo** 33,25 · **ổn** 35,46 · **trên** 37,29 · **nổ** 40,02 · **phồng** 44,00 · **căng** 46,28 · **lần** 48,52 · **dù** 50,37 · **một** 54,49 · **rơi** 58,74.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · balloon-slip 0,42 · kid-cry 2,33 · ting 5,08 · boing-small 7,56 · balloons-rustle 9,80 · whoosh-up 10,30 · wind 12,24 · plane-pass 19,35 · click 23,22 · pop 24,37 · shiver 27,85 · gasp 29,22 · zip 33,25 · calm-chord 35,46 · rubber-squeak 37,29 · pop-big 40,02 · rubber-stretch 44,00 · pop-big 46,28 · pop-many 48,52 · parachute-open 50,37 · thud-soft 51,91 · soft-piano 54,49 · ting-soft 58,74 · rewind 60,34

Giọng xong khoảng 59,34 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bay bằng bóng bay, bạn lên được bao cao?".
- Bình luận ghim: "Hồi nhỏ bạn có thả bóng bay lên trời không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Guinness World Records, Smithsonian (Larry Walters, 2/7/1982: 42 quả bóng khí tượng buộc vào ghế, lên khoảng 4.900 m, mang súng hơi bắn bớt bóng để xuống). Khí quyển chuẩn: lên 1 km lạnh thêm khoảng 6,5 độ. Tự tính: bóng 28 cm chứa 11–14 lít heli, mỗi lít nâng khoảng 1 g, trừ vỏ còn chừng 10 g; 80 kg (người + ghế + dây) cần khoảng 8.000 quả. Độ cao bóng cao su đồ chơi nổ: khoảng 9–10 km (Mental Floss và trang phổ thông, KHÔNG phải nghiên cứu gốc).

## Chỗ chưa chắc
- Độ cao bóng cao su đồ chơi nổ (khoảng 9–10 km) lấy từ trang phổ thông, không phải nghiên cứu gốc. Bơm căng hơn thì nổ thấp hơn. Lời nói "cỡ mười cây số".
- "Chừng mười gam" và "tám nghìn quả" là tự tính (bóng 28 cm, 11–14 lít heli, trừ vỏ). Bóng to nhỏ khác nhau thì số khác.
- Larry Walters: có nguồn ghi 42, 43 hoặc 45 quả. Lời dùng 42 theo Smithsonian.
- Chưa ai lên 10 km bằng bóng đồ chơi. Kỷ lục Guinness là 5.578 m với 1.400 quả (2001).
- Thả bóng bay ngoài trời gây rác và hại chim, rùa. Mô tả nên ghi một dòng: đừng thả.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "bay bằng bóng bay" MẠNH (10 Short mới từ 20 nghìn view, cao nhất 150K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
