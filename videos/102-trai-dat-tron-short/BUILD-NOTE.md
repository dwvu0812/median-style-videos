# Short 102 — "Không có tên lửa, làm sao bạn biết Trái Đất tròn?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 62,57 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: ra biển thì mặt biển phẳng lì → lên núi vẫn phẳng → chỉ con tàu khuất dần thì con bảo "mờ thôi" → bóng tròn lúc nguyệt thực, con tin → con hỏi "to cỡ nào", bí → hai cái que ở Hà Nội và Sài Gòn.
- Người nhỏ để lo: bé trai xem điện thoại rồi tin Trái Đất phẳng.
- **Hết giả ở 31,50 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai xem điện thoại xong, bảo:… | 0,25 s | 8,20 s |
| 2. Nhưng mặt biển phẳng lì tới tận… | 8,25 s | 16,60 s |
| 3. Thế nên bạn chỉ cho con một… | 16,65 s | 24,58 s |
| 4. Thế nên bạn chờ đêm nguyệt thực.… | 24,63 s | 31,10 s |
| 5. Giờ thì ổn cả rồi. Con gật… | 31,15 s | 35,68 s |
| 6. Bạn đứng hình. Rồi bạn nhớ tới… | 35,73 s | 46,34 s |
| 7. Nếu đất phẳng, hai bóng phải bằng… | 46,39 s | 55,50 s |
| 8. Con tròn mắt. Không tên lửa, không… | 55,55 s | 61,66 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/102-trai-dat-tron-short/script.txt videos/102-trai-dat-tron-short/audio/ videos/102-trai-dat-tron-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/102-trai-dat-tron-short/animation.html videos/102-trai-dat-tron-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **Trái** 2,14 · **chứng** 4,73 · **biển** 7,47 · **phẳng** 8,84 · **đỉnh** 11,10 · **mười** 14,65 · **một** 17,69 · **mờ** 23,70 · **nguyệt** 25,50 · **tròn** 28,33 · **ổn** 31,50 · **to** 34,57 · **đứng** 35,90 · **một** 40,10 · **dài** 45,24 · **hơn** 49,46 · **bốn** 54,05 · **hai** 58,42 · **đủ** 60,07.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · phone-blip 2,14 · pop 4,73 · sea-waves 6,97 · ruler-slide 8,84 · climb-steps 10,20 · mountain-wind 11,50 · whoosh-up 12,95 · ding 14,65 · ship-horn 17,39 · water-plop 19,89 · shrug-boing 23,70 · night-crickets 24,68 · low-hum 25,50 · ting 28,33 · calm-chord 31,50 · question-blip 34,57 · freeze-crack 35,90 · harp-gliss 36,90 · stick-thunk 40,10 · phone-ring 41,51 · stick-thunk 43,54 · bell-noon 44,24 · ting 45,24 · buzzer 47,86 · pencil-arc 49,46 · ruler-slide 50,96 · whoosh-out 52,75 · ding-big 54,05 · stick-clack 58,42 · soft-piano 60,07 · rewind 61,66

Giọng xong khoảng 60,66 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Không có tên lửa, làm sao bạn biết Trái Đất tròn?".
- Bình luận ghim: "Bạn sẽ chứng minh Trái Đất tròn bằng cách nào?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Eratosthenes (khoảng năm 240 trước Công nguyên, thủ thư ở Alexandria): đo bóng nắng giữa trưa ở hai thành phố, tính ra chu vi Trái Đất. Aristotle: bóng Trái Đất lên Mặt Trăng lúc nguyệt thực luôn tròn. Tàu khuất thân trước, cột buồm sau. Đường chân trời chỉ thấy cong rõ từ độ cao khoảng 10 km trở lên (Lynch, Applied Optics 2008, TỪ TRÍ NHỚ). Tự tính: Hà Nội 21,03 độ Bắc, TP.HCM 10,78 độ Bắc, lệch 10,25 độ; theo hướng bắc – nam cách nhau khoảng 1.140 km; 1.140 × 360 / 10,25 ≈ 40.000 km. Chu vi Trái Đất thật: 40.008 km qua hai cực.

## Chỗ chưa chắc
- Số "hơn mười độ" và "hơn một nghìn một trăm cây số" là tự tính từ vĩ độ Hà Nội (21,03) và TP.HCM (10,78), khoảng cách theo hướng bắc – nam. Đường chim bay thật giữa hai nơi khoảng 1.140–1.150 km vì kinh độ gần bằng nhau.
- Hai nơi phải đo cùng lúc mặt trời lên cao nhất. Kinh độ lệch nhau chưa tới 1 độ nên "đúng giữa trưa" chênh khoảng 3 phút, bỏ qua được.
- Chỉ hai cái que thì chưa loại được trường hợp "đất phẳng, mặt trời ở gần". Vì vậy lời đặt bóng tròn lúc nguyệt thực TRƯỚC, rồi mới dùng que để đo cỡ.
- "Phải lên cao hơn mười cây số mới thấy hơi cong" viết từ trí nhớ (Lynch 2008), chưa tra lại hôm nay.
- Ông thủ thư là Eratosthenes (khoảng năm 240 trước Công nguyên); lời không gọi tên.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Bản đồ Việt Nam vẽ tay, thô.
- Góc hơn 10° vẽ đúng tỉ lệ nên hai cái que đứng sát nhau; bóng que trên hình đất cong mảnh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "trái đất phẳng" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 193K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
