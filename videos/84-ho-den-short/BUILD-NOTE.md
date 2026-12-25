# Short 84 — "Rơi vào hố đen, chuyện gì xảy ra với bạn?" (ghi chú cho Muse)

**Chủ nhân bảo làm xong thì đưa Muse luôn (25/12).** Muse lồng tiếng được. Chủ nhân chưa xem hình trước khi giao, nên nếu chủ nhân đòi sửa thì sửa theo.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 39,07 giây.

Vũ trụ. Giọng "mẹ ơi" bị kéo chậm dần. Câu cuối nên gần như im hẳn.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Phi thuyền của anh Lem hỏng máy,… | 0,25 s | 5,48 s |
| 2. Anh gọi về cho mẹ. Nhưng càng… | 5,53 s | 9,48 s |
| 3. Còn anh thì thấy mình vẫn bình… | 9,53 s | 12,84 s |
| 4. Chính đôi chân anh. Chân ở gần… | 12,89 s | 19,36 s |
| 5. Gặp hố đen nhỏ, anh thành bún… | 19,41 s | 27,87 s |
| 6. Nhưng mẹ nhìn từ xa thì không… | 27,92 s | 32,87 s |
| 7. Mẹ vẫn vẫy tay với anh. Còn… | 32,92 s | 38,01 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/84-ho-den-short/script.txt videos/84-ho-den-short/audio/ videos/84-ho-den-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/84-ho-den-short/animation.html videos/84-ho-den-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **rơi** 1,84 · **một** 4,21 · **càng** 8,56 · **giết** 11,99 · **đôi** 13,11 · **mạnh** 15,55 · **như** 18,29 · **trước** 20,94 · **lọt** 23,83 · **mười** 25,77 · **đứng** 31,53 · **vẫy** 33,25 · **biết** 35,51.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
alarm 0,02 · whoosh 1,84 · harp 4,21 · slowdown 8,56 · ting 13,11 · creak 15,55 · stretch 18,29 · stretch 20,94 · drone 23,83 · clock 25,77 · stretch 27,37 · freeze 31,53 · silence 35,51 · rewind 38,16

Giọng xong khoảng 37,16 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Rơi vào hố đen, chuyện gì xảy ra với bạn?". Bình luận ghim: "Cho bạn nhìn vào hố đen một lần, bạn có dám không?"
- Mỗi ngày 1 Short.

## Nguồn
- NASA (science.nasa.gov, "New NASA Black Hole Visualization Takes Viewers Beyond the Brink", 6/5/2024): hố đen nhỏ xé vật thể trước khi tới chân trời sự kiện; hố khổng lồ 4,3 triệu lần Mặt Trời thì lọt qua rồi 12,8 giây sau mới bị kéo dài (mô phỏng máy quay rơi vào).
- NASA ("What Happens When Something Gets Too Close to a Black Hole", 5/5/2026): nhìn từ xa, vật chậm dần rồi như đứng im ở mép; bên trong có gì thì chưa ai biết.

## Chỗ chưa chắc
- "Mười ba giây" là làm tròn từ 12,8 giây trong mô phỏng của NASA cho hố đen 4,3 triệu lần Mặt Trời.
- Nhìn từ xa, hình còn đỏ dần rồi mờ hẳn. Lời chỉ nói phần đứng im.
- Trong hình có đĩa khí sáng quanh hố; người thật sẽ bị khí nóng và bức xạ hại trước. Video bỏ qua phần này.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "hố đen": 2 Short mới trên 20 nghìn view, cao nhất 1,1 triệu. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
