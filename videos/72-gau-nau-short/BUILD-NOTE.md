# Short 72 — "Gặp gấu nâu, leo cây hay chạy?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 33,17 giây.

Rừng thông. Gấu mẹ, gấu con, giỏ dâu. Đoạn gấu ngửi quanh người cần im, chỉ còn tiếng thở.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem mải hái dâu rừng, ngẩng… | 0,25 s | 5,50 s |
| 2. Nhưng gấu cũng biết leo cây. Chạy… | 5,55 s | 9,52 s |
| 3. Nên anh lùi từng bước, thật chậm.… | 9,57 s | 13,64 s |
| 4. Vì sau lưng anh có gấu con.… | 13,69 s | 17,92 s |
| 5. Hết đường lùi, anh nằm sấp xuống,… | 17,97 s | 21,87 s |
| 6. Gấu mẹ ngửi một vòng, thấy anh… | 21,92 s | 28,02 s |
| 7. Anh nằm thêm một lúc rồi mới… | 28,07 s | 32,12 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/72-gau-nau-short/script.txt videos/72-gau-nau-short/audio/ videos/72-gau-nau-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/72-gau-nau-short/animation.html videos/72-gau-nau-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **gấu** 2,62 · **leo** 4,27 · **biết** 6,14 · **càng** 7,33 · **lùi** 9,92 · **nổi** 12,79 · **gấu** 14,54 · **lao** 17,04 · **nằm** 18,99 · **ôm** 20,19 · **ngửi** 22,25 · **gấu** 25,75 · **nằm** 28,25 · **gấu** 30,30.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
growl 0,02 · roar 2,62 · steps 4,27 · scratch 6,14 · whoosh 7,33 · steps 9,92 · growl 12,79 · ting 14,54 · roar 17,04 · thud 18,99 · sniff 22,25 · punch 25,75 · munch 30,30 · rewind 32,27

Giọng xong khoảng 31,27 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Gặp gấu nâu, leo cây hay chạy?". Bình luận ghim: "Lúc đó bạn có nằm im nổi không?"
- Mỗi ngày 1 Short.

## Nguồn
- National Park Service (nps.gov/subjects/bears/safety.htm, nps.gov/articles/bearattacks.htm): đừng chạy, đừng leo cây, không thắng được gấu; lùi chậm, nói nhỏ nhẹ; đừng đứng giữa gấu mẹ và gấu con.
- Gấu nâu chạm vào người: nằm sấp, tay đan sau gáy, nằm yên tới khi nó đi hẳn; nếu nó cắn mãi thì đánh trả. Gấu đen tấn công: đánh trả, đừng giả chết.

## Chỗ chưa chắc
- Lời khuyên lấy từ Cơ quan Vườn quốc gia Mỹ, cho gấu ở Bắc Mỹ. Gấu ở Việt Nam là loài khác.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "gấu tấn công": 4 Short mới trên 20 nghìn view, cao nhất 150 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
