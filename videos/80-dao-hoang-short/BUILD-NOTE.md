# Short 80 — "Lạc đảo hoang, uống nước biển được không?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 37,83 giây.

Đảo nhỏ, bè, cơ thể cạn nước, mưa, chữ HELP nhìn từ trên cao, máy bay.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem tỉnh dậy trên đảo hoang,… | 0,25 s | 4,87 s |
| 2. Nhưng ngoài khơi làm gì có nước… | 4,92 s | 8,82 s |
| 3. Uống no cả bụng, sao anh lại… | 8,88 s | 11,23 s |
| 4. Vì nước biển quá mặn. Muốn thải… | 11,28 s | 17,20 s |
| 5. Nên anh bỏ cái bè, hứng nước… | 17,25 s | 23,57 s |
| 6. Uống no rồi, anh mới nhặt lá… | 23,62 s | 30,90 s |
| 7. Máy bay thấy anh thật. Người ta… | 30,95 s | 36,78 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/80-dao-hoang-short/script.txt videos/80-dao-hoang-short/audio/ videos/80-dao-hoang-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/80-dao-hoang-short/animation.html videos/80-dao-hoang-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **tỉnh** 0,60 · **kết** 3,67 · **uống** 7,53 · **khát** 10,38 · **quá** 11,82 · **lấy** 14,04 · **càng** 16,30 · **hứng** 18,36 · **chừng** 22,47 · **xếp** 25,58 · **ba** 28,89 · **thấy** 31,30 · **cho** 34,30.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
waves 0,02 · gasp 0,60 · splash 3,67 · gulp 7,53 · ting 10,38 · sting 11,82 · drip 14,04 · crack 16,30 · rain 18,36 · ting 22,47 · rustle 25,58 · ting 28,89 · plane 31,30 · pop 34,30 · rewind 36,93

Giọng xong khoảng 35,93 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Lạc đảo hoang, uống nước biển được không?". Bình luận ghim: "Ra đảo hoang, bạn mang theo thứ gì?"
- Mỗi ngày 1 Short.

## Nguồn
- Discover, Outdoor Life: nước biển khoảng 3% muối; thận phải lấy thêm nước của cơ thể để thải muối, càng uống càng khát. Ước chừng: thiếu nước sống khoảng 3 ngày, thiếu ăn khoảng 3 tuần.
- NPR, CBS News: tháng 4/2024, ba người kẹt trên đảo Pikelot (Thái Bình Dương) hơn một tuần, xếp chữ HELP bằng lá cọ, máy bay hải quân Mỹ nhìn thấy.

## Chỗ chưa chắc
- "Ba ngày không uống, ba tuần không ăn" là cách nhớ ước chừng; nắng nóng thì ngắn hơn.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "lạc đảo hoang": 4 Short mới trên 20 nghìn view, cao nhất 142 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
