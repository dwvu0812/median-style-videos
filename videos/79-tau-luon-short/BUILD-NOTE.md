# Short 79 — "Tàu lượn kẹt ngược, có nên tự leo xuống?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 36,90 giây.

Đỉnh vòng tròn, mọi người treo ngược. Cái nón rơi ở đầu, cuối video nó nằm sẵn dưới đất.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Tàu lượn của anh Lem kẹt cứng,… | 0,25 s | 6,11 s |
| 2. Nhưng cái thanh chắn là thứ duy… | 6,16 s | 10,42 s |
| 3. Nên anh ngồi yên. Mà treo ngược… | 10,47 s | 14,15 s |
| 4. Chính cơ thể anh. Tim phải làm… | 14,20 s | 19,02 s |
| 5. Chuyện này có thật. Ở Mỹ, tám… | 19,07 s | 25,60 s |
| 6. Nên anh thở đều, chờ. Cứu hộ… | 25,65 s | 30,70 s |
| 7. Anh xuống tới đất, chân run lẩy… | 30,75 s | 35,84 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/79-tau-luon-short/script.txt videos/79-tau-luon-short/audio/ videos/79-tau-luon-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/79-tau-luon-short/animation.html videos/79-tau-luon-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **kẹt** 1,15 · **rơi** 3,38 · **tự** 5,04 · **thanh** 6,55 · **rơi** 9,10 · **hại** 13,32 · **làm** 15,57 · **đè** 16,77 · **tám** 20,67 · **hơn** 22,46 · **đều** 24,70 · **thở** 26,00 · **leo** 27,41 · **mở** 29,61 · **xuống** 30,93 · **xuống** 33,73.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
scream 0,02 · clunk 1,15 · whoosh 3,38 · ting 5,04 · clunk 6,55 · fall 9,10 · heartbeat 15,57 · creak 16,77 · ting 20,67 · cheer 24,70 · steps 27,41 · clunk 29,61 · thud 30,93 · pop 33,73 · rewind 35,99

Giọng xong khoảng 34,99 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Tàu lượn kẹt ngược, có nên tự leo xuống?". Bình luận ghim: "Sau vụ này bạn còn dám đi tàu lượn không?"
- Mỗi ngày 1 Short.

## Nguồn
- NPR, CBS News: 2/7/2023, lễ hội ở Crandon, Wisconsin (Mỹ), 8 người bị treo ngược trên tàu lượn Fireball, người cuối xuống sau gần 3 tiếng rưỡi, tất cả đều sống; cứu hộ dùng dây đai và thiết bị chuyên dụng.
- ABC News (bác sĩ nói về vụ kẹt hang Nutty Putty 2009): treo ngược lâu làm tim và phổi quá sức, có thể chết trong chưa đầy một ngày.

## Chỗ chưa chắc
- Vụ Wisconsin 2023 có thật. Người cuối xuống sau gần 3 tiếng rưỡi, không phải ai cũng treo đủ từng ấy giờ.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "tàu lượn siêu tốc kẹt": 7 Short mới trên 20 nghìn view, cao nhất 1,3 triệu. Chủ đề mạnh nhất trong 10 tập. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
