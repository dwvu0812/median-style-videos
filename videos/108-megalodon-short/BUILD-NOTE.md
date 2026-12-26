# Short 108 — "Megalodon còn trốn dưới đáy biển không?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 62,07 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: lặn xuống chỗ sâu nhất thì đó là nước lạnh, ít mồi, không phải chỗ của nó → lên vùng ấm gần bờ thì con cá hơn 15 m phải có người thấy → tìm bữa ăn của nó: cá voi không có vết cắn → tìm răng rụng: nhặt được một cái → đo tuổi: khoảng 3 triệu năm, không có cái nào mới.
- Người nhỏ để lo: bé trai mê cá mập, cầm cái răng hoá thạch.
- **Hết giả ở 39,38 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai được tặng một cái răng… | 0,25 s | 8,40 s |
| 2. Bạn lặn xuống chỗ sâu nhất, tối… | 8,45 s | 15,68 s |
| 3. Thế nên bạn quay lên vùng biển… | 15,73 s | 24,77 s |
| 4. Thế nên bạn thôi tìm nó. Bạn… | 24,82 s | 31,91 s |
| 5. Thế nên bạn tìm thứ nó đánh… | 31,96 s | 38,98 s |
| 6. Giờ thì ổn cả rồi. Có răng… | 39,03 s | 42,88 s |
| 7. Cái răng ấy đã khoảng ba triệu… | 42,93 s | 50,87 s |
| 8. Bạn về, đặt cái răng lên bàn,… | 50,91 s | 61,16 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/108-megalodon-short/script.txt videos/108-megalodon-short/audio/ videos/108-megalodon-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/108-megalodon-short/animation.html videos/108-megalodon-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 1,01 · **đáy** 5,43 · **lên** 7,34 · **chỗ** 9,02 · **vùng** 11,49 · **vùng** 16,62 · **mười** 18,85 · **thấy** 22,39 · **bữa** 26,50 · **không** 30,18 · **đánh** 32,98 · **một** 37,53 · **ổn** 39,38 · **đo** 41,90 · **khoảng** 43,60 · **một** 46,98 · **xe** 56,20 · **trốn** 59,03 · **đâu** 59,55.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
sea-waves-gulls 0,05 · ting 1,01 · kid-excited 3,36 · deep-rumble 5,43 · hero-hit 7,34 · hatch-clank 7,64 · sub-dive-bubbles 8,50 · sonar-ping 9,02 · warm-swell 11,49 · ice-crackle 12,83 · bubbles-rise 15,78 · boat-horn 16,62 · low-hit 18,85 · camera-clicks 22,39 · sad-blip 23,42 · whoosh-soft 24,97 · whale-song 26,50 · scan-beep-fail 30,18 · idea-ping 32,98 · teeth-rain-clicks 33,53 · detector-beeps 35,90 · discovery-chime 37,53 · calm-chord 39,38 · kid-cheer 40,03 · lab-door-hum 41,90 · machine-scan 43,08 · dial-slam 43,60 · tick-row 44,77 · empty-thud 46,98 · time-whoosh 48,00 · table-tap 51,16 · deep-drone 53,60 · bus-horn-far 56,20 · soft-vanish 59,03 · warm-swell 59,55 · rewind 61,16

Giọng xong khoảng 60,16 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Megalodon còn trốn dưới đáy biển không?".
- Bình luận ghim: "Bạn có dám bơi nếu megalodon còn sống không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Bảo tàng Lịch sử Tự nhiên London (NHM, 'Megalodon: the truth about the largest shark that ever lived'): răng dài tới 18 cm; ước lượng dài 15–18 m; sống ở vùng biển ấm nhiệt đới và cận nhiệt đới; gần như mọi hoá thạch là răng. Wikipedia: nghiên cứu 2025 dựa trên cột sống ước lượng tới 24,3 m; tuyệt chủng khoảng 3,6 triệu năm trước (đánh giá 2019), có nguồn ghi 2,6 triệu năm. Cá mập thay răng suốt đời, rụng hàng nghìn cái (sinh học đại cương). Lý do 'không thể còn sống' (không răng mới, không vết cắn trên cá voi, không ai thấy) là lập luận chung của NHM và các nhà cổ sinh.

## Chỗ chưa chắc
- Năm tuyệt chủng: nguồn ghi khoảng 3,6 triệu năm (đánh giá 2019) hoặc 2,6 triệu năm. Lời nói "khoảng ba triệu năm".
- Chiều dài: 15–18 m theo Bảo tàng London; một nghiên cứu năm 2025 ước lượng tới 24 m. Chưa ai có bộ xương đủ. Lời nói "hơn mười lăm mét".
- "Rụng cả nghìn cái răng" là số chung của cá mập, không phải số đo riêng của megalodon.
- "Chết từ trước khi có loài người": loài người hiện đại có khoảng 300.000 năm. Nếu tính cả họ hàng người vượn (vài triệu năm) thì hai bên có thể chồng lên nhau một chút. Lời nói theo nghĩa loài người hiện đại.
- Một nghiên cứu năm 2022 cho thấy megalodon cũng sống được ở nước mát hơn và ở đó nó to hơn. Lời nói "cá của vùng nước ấm, gần bờ" là ý chính của bảo tàng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Trong các cảnh tàu lặn, bố chỉ là một khuôn mặt nhỏ sau cửa kính.
- Cảnh thước thời gian (khoảng 2,3 giây) không có bố.
- Cảnh đáy sâu có một mảng tối phẳng lớn ở nửa dưới màn hình.
- Ô trống "răng mới: 0" vẽ nét mờ; chữ "rất cũ" trên đồng hồ bị kim che.
- Khung đầu không có bàn, cảnh cuối có bàn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "megalodon" MẠNH (9 Short mới từ 20 nghìn view, cao nhất 585K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
