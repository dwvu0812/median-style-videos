# Short 99 — "Nếu bạn cao bằng toà nhà, bạn có đứng nổi không?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 63,87 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: cao gấp 10 thì nặng gấp 1.000, xương chỉ khoẻ gấp 100, gãy chân → chân cột đình thì tim không bơm nổi máu lên đầu → tim to thì thân nóng không toả kịp → mọc tai to như voi → đứng được nhưng không còn hình người.
- Người nhỏ để lo: bé trai bị che, không xem được pháo hoa.
- **Hết giả ở 37,37 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đêm pháo hoa, con trai bị che… | 0,25 s | 7,46 s |
| 2. Nhưng cao gấp mười thì rộng và… | 7,51 s | 15,92 s |
| 3. Thế nên bạn làm chân to như… | 15,97 s | 24,40 s |
| 4. Thế nên bạn làm tim to bằng… | 24,45 s | 33,78 s |
| 5. Thế nên bạn mọc thêm đôi tai… | 33,83 s | 42,26 s |
| 6. Cho đến khi con nhìn sang bạn.… | 42,31 s | 48,39 s |
| 7. Vì mỗi hình dáng chỉ hợp với… | 48,44 s | 56,24 s |
| 8. Bạn uống thuốc nhỏ lại, rồi công… | 56,29 s | 62,97 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/99-nguoi-khong-lo-short/script.txt videos/99-nguoi-khong-lo-short/audio/ videos/99-nguoi-khong-lo-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/99-nguoi-khong-lo-short/animation.html videos/99-nguoi-khong-lo-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **bị** 1,45 · **thuốc** 4,71 · **mười** 6,38 · **một** 10,36 · **một** 13,34 · **gãy** 15,21 · **to** 16,86 · **không** 21,80 · **to** 25,32 · **nóng** 32,70 · **đôi** 34,72 · **ổn** 37,37 · **xem** 41,09 · **nhìn** 43,01 · **không** 46,88 · **một** 49,69 · **Galileo** 54,58 · **công** 57,69 · **một** 59,62 · **pháo** 61,32.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
fireworks-far 0,10 · crowd-murmur 1,45 · gulp 4,71 · grow-whoosh 5,51 · big-thud 6,28 · heavy-drop 10,36 · tick 13,34 · bone-crack 15,31 · stone-thud 16,86 · heartbeat-weak 21,80 · heartbeat-strong 25,32 · steam-hiss 32,70 · flap-whoosh 34,72 · calm-chord 37,37 · firework-burst 41,09 · huh 43,01 · low-hit 46,88 · page-flip 49,69 · crumble 51,16 · shiver 52,48 · quill-scratch 54,58 · shrink-whoosh 56,44 · hup 57,69 · ting 59,62 · firework-burst 61,32 · rewind 62,97

Giọng xong khoảng 61,97 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nếu bạn cao bằng toà nhà, bạn có đứng nổi không?".
- Bình luận ghim: "Nếu được cao thêm, bạn muốn cao bao nhiêu?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Galileo Galilei, 'Hai khoa học mới' (1638): định luật bình phương – lập phương. Phóng to 10 lần thì thể tích và cân nặng gấp 1.000, tiết diện xương và diện tích da chỉ gấp 100 (tự tính: 1,7 m × 10 = 17 m; 70 kg × 1.000 = 70 tấn). J. B. S. Haldane, 'On Being the Right Size' (1926). Hươu cao cổ có huyết áp khoảng gấp đôi người để đưa máu lên đầu (sinh lý học động vật). Voi dùng tai để toả nhiệt; động vật nhỏ mất nhiệt nhanh (sinh học đại cương).

## Chỗ chưa chắc
- 17 m và 70 tấn là tự tính từ người 1,7 m, 70 kg. "Xương khoẻ gấp 100" là tiết diện gấp 100; xương thật còn gãy vì uốn, nên con số chỉ là bậc lớn.
- Tim "to bằng tủ lạnh" và "bơm mạnh gấp đôi" là hình ảnh. Hươu cao cổ (cao khoảng 5 m) huyết áp gấp đôi người; người 17 m sẽ cần cao hơn thế nhiều.
- "Gần bốn trăm năm trước": sách của Galileo in năm 1638, tức 388 năm.
- "Con voi thu nhỏ thì chết rét" là cách nói gọn của ý: vật nhỏ mất nhiệt nhanh (Haldane 1926).
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Khoảng 2 giây ở câu "mỗi hình dáng chỉ hợp với một cỡ" màn hình gần như chỉ có nền sao và phụ đề.
- Bé trai ở cảnh khổng lồ rất nhỏ (khoảng 55 điểm ảnh), có vòng phóng to giúp.
- Khung cuối bé ngồi trên vai, khung đầu bé đứng dưới đất (nối vòng 0,97).

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "người khổng lồ" MẠNH (8 Short mới từ 20 nghìn view, cao nhất 964K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
