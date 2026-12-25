# Short 74 — "Lạc trong rừng, cứ đi thẳng à?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 35,90 giây.

Rừng ngày âm u. Giỏ nấm là mạch truyện. Còi: ba hồi, nghỉ, rồi lặp lại.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem mải hái nấm, ngẩng lên… | 0,25 s | 4,87 s |
| 2. Nên anh đi thẳng, suốt một tiếng.… | 4,92 s | 10,50 s |
| 3. Rõ ràng đi thẳng, sao lại về… | 10,55 s | 12,86 s |
| 4. Vì trời âm u, không có mặt… | 12,91 s | 20,40 s |
| 5. Càng đi, anh càng mệt, mà người… | 20,45 s | 25,51 s |
| 6. Anh thổi còi, ba hồi. Nghỉ. Rồi… | 25,56 s | 30,78 s |
| 7. Đội cứu hộ tìm ra anh. Hoá… | 30,83 s | 34,86 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/74-lac-rung-short/script.txt videos/74-lac-rung-short/audio/ videos/74-lac-rung-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/74-lac-rung-short/animation.html videos/74-lac-rung-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **lạc** 1,97 · **đi** 3,67 · **giỏ** 7,51 · **giỏ** 9,45 · **về** 11,90 · **lệch** 15,37 · **gắn** 17,30 · **đi** 19,33 · **dừng** 23,61 · **thổi** 25,73 · **kêu** 29,90 · **tìm** 31,34 · **ngay** 33,01.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
wind 0,02 · crow 1,97 · steps 3,67 · ting 7,51 · sting 9,45 · whoosh 15,37 · ting 19,33 · thud 23,61 · whistle 25,73 · whistle 28,13 · cheer 31,34 · honk 33,01 · rewind 35,01

Giọng xong khoảng 34,01 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Lạc trong rừng, cứ đi thẳng à?". Bình luận ghim: "Bạn từng đi lạc ở đâu chưa?"
- Mỗi ngày 1 Short.

## Nguồn
- Souman và cộng sự (Viện Max Planck), Current Biology 2009, qua National Geographic, ABC News: gắn GPS, 4 người đi trong rừng lúc trời âm u đều đi vòng tròn mà không biết.
- US Forest Service (fs.usda.gov, "If you get lost"): dừng lại, bình tĩnh, ở yên một chỗ; thổi còi ba hồi là tín hiệu cầu cứu.

## Chỗ chưa chắc
- Thí nghiệm nhỏ: chỉ 4 người đi trong rừng lúc trời âm u. Lúc có nắng thì người ta đi khá thẳng.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "lạc trong rừng": 3 Short mới trên 20 nghìn view, cao nhất 339 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
