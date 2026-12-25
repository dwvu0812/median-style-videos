# Short 98 — "Con người có thể bất tử được không?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 66,00 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: tế bào hỏng dần → cho chia ra tế bào mới thì đầu sợi di truyền ngắn dần, khoảng 50 lần là dừng → bật chất nối dài thì thành ung thư → học con sứa biến ngược về non → trẻ lại nhưng não cũng làm lại từ đầu, quên con.
- Người nhỏ để lo: bé gái 5 tuổi hỏi "bố có chết không".
- **Hết giả ở 36,46 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái năm tuổi hỏi: bố ơi,… | 0,25 s | 7,94 s |
| 2. Thế nên bạn để tế bào chia… | 7,99 s | 18,18 s |
| 3. Thế nên bạn bật một chất nối… | 18,23 s | 27,04 s |
| 4. Thế nên bạn tìm thầy khác: một… | 27,09 s | 36,06 s |
| 5. Giờ thì ổn cả rồi. Tóc bạn… | 36,11 s | 40,90 s |
| 6. Cho đến khi con gái chạy tới,… | 40,95 s | 52,89 s |
| 7. Một người sống mãi mà quên hết,… | 52,94 s | 57,02 s |
| 8. Tối đó, con hỏi lại. Bạn trả… | 57,06 s | 65,11 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/98-bat-tu-short/script.txt videos/98-bat-tu-short/audio/ videos/98-bat-tu-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/98-bat-tu-short/animation.html videos/98-bat-tu-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **bố** 2,01 · **tìm** 4,73 · **hỏng** 7,04 · **chia** 8,99 · **ngắn** 14,56 · **năm** 15,98 · **nối** 19,30 · **ung** 24,44 · **một** 28,46 · **sứa** 33,05 · **ổn** 36,46 · **trẻ** 39,18 · **cháu** 43,25 · **không** 45,30 · **bị** 49,98 · **quên** 53,85 · **dừng** 56,11 · **nhớ** 63,17 · **ai** 63,67.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
night-crickets 0,05 · kid-voice-blip 2,01 · ting 4,73 · low-drone 7,04 · pop-split 8,99 · tick 11,37 · snip 14,56 · counter-ticks 15,98 · power-down 16,58 · switch-on 19,30 · bubbling-fast 20,50 · low-hit 24,44 · underwater 27,24 · bloop 28,46 · shrink-whoosh 31,31 · reverse-chime 33,05 · bloop-up 34,32 · calm-chord 36,46 · shimmer 37,28 · ting 39,18 · kid-footsteps 41,20 · record-scratch 43,25 · bloop 45,30 · neuron-sparkle 47,08 · erase-sweep 49,98 · sad-note 53,85 · reverse-whoosh 56,11 · night-crickets 57,31 · soft-piano 63,17 · rewind 65,11

Giọng xong khoảng 64,11 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Con người có thể bất tử được không?".
- Bình luận ghim: "Nếu sống mãi mà quên hết, bạn có chịu không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Hayflick và Moorhead 1961: tế bào người chia khoảng 40–60 lần rồi dừng, do đầu mút nhiễm sắc thể (telomere) ngắn dần. Men telomerase nối dài đầu mút; phần lớn ung thư (hay nêu 85–90%, TỪ TRÍ NHỚ, chưa tra lại) bật men này. Sứa Turritopsis dohrnii (cỡ 4–5 mm): khi già yếu, bị thương hay đói thì biến ngược về dạng polyp non rồi lớn lại, chưa thấy giới hạn số lần (Discover Magazine, Australian Academy of Science; nghiên cứu bộ gen 2022 và 2025). Sứa không có não, chỉ có mạng thần kinh. Ký ức của người nằm ở các kết nối giữa tế bào thần kinh (khoa học thần kinh đại cương).

## Chỗ chưa chắc
- "Phần lớn khối u dùng đúng mẹo này" dựa trên con số hay nêu 85–90% ung thư bật men telomerase. Hôm nay tìm không ra nguồn xác nhận con số, nên lời chỉ nói "phần lớn".
- Già đi không chỉ do đầu mút ngắn. Đây là một trong nhiều lý do. Lời đã giản lược.
- Con sứa "biến ngược" nhờ tế bào đổi loại. Chuyện "người làm thế thì mất ký ức" là SUY LUẬN (ký ức nằm ở kết nối giữa tế bào thần kinh), chưa ai thử, và hiện không làm được trên người.
- Sứa có mạng thần kinh, không có não. Nguồn tìm được hôm nay là bài phổ thông, không phải bài gốc.
- Chủ đề cái chết nói với trẻ nhỏ: câu cuối nói thật "bố sẽ mất". Chủ nhân xem có hợp kênh không.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Anh Lem vắng mặt khoảng 11 giây ở đoạn tế bào.
- Nhãn cuối ghi "mối nối" (lời nói về chỗ ký ức nằm); "da căng lại" chỉ là nhãn và lấp lánh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "con người bất tử" MẠNH (9 Short mới từ 20 nghìn view, cao nhất 1,2 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
