# Short 75 — "Đỉa bám chân, xát muối hay hơ lửa?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 36,97 giây.

Ruộng lúa, rồi cận cảnh da cắt ngang. Hình trên khung phim ghi "NHIỀU NGƯỜI LÀM" thay cho "TRONG PHIM".

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem lội ruộng bắt cá, lên… | 0,25 s | 5,22 s |
| 2. Nó rớt ra thật. Nhưng trước khi… | 5,27 s | 10,09 s |
| 3. Anh cất cái bật lửa. Mà lạ,… | 10,14 s | 14,25 s |
| 4. Vì nó cắn rất êm. Rồi nước… | 14,30 s | 19,01 s |
| 5. Anh lách móng tay vào dưới miệng… | 19,06 s | 23,66 s |
| 6. Máu rỉ mấy tiếng mới ngừng. Nhưng… | 23,71 s | 30,27 s |
| 7. Nên khát mấy, anh cũng đun sôi… | 30,32 s | 35,91 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/75-dia-cam-short/script.txt videos/75-dia-cam-short/audio/ videos/75-dia-cam-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/75-dia-cam-short/animation.html videos/75-dia-cam-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **đỉa** 2,30 · **hơ** 3,71 · **nôn** 7,77 · **không** 13,18 · **làm** 16,26 · **hút** 17,78 · **lách** 19,24 · **Bật** 20,82 · **lỗ** 26,00 · **ở** 28,84 · **đun** 31,52 · **thả** 33,47.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
squish 0,02 · sting 2,30 · lighter 3,71 · squish 7,77 · ting 13,18 · heartbeat 16,26 · inflate 17,78 · slide 19,24 · pop 20,82 · sting 26,00 · boil 31,52 · splash 33,47 · rewind 36,06

Giọng xong khoảng 35,06 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Đỉa bám chân, xát muối hay hơ lửa?". Bình luận ghim: "Nhà bạn hay gỡ đỉa bằng cách nào?"
- Mỗi ngày 1 Short.

## Nguồn
- Healthline, Popular Science, Art of Manliness: đừng hơ lửa, xát muối, bóp con đỉa vì nó có thể nôn ngược vào vết cắn, dễ nhiễm trùng; lách móng tay dưới miệng nó cho bật ra, rửa xà phòng, ép vết cắn.
- Tuổi Trẻ News, Báo Nghệ An: nhiều ca đỉa sống trong mũi sau khi tắm, uống nước suối; có ca gần 2 tháng. Bác sĩ khuyên đun sôi nước.

## Chỗ chưa chắc
- Đỉa có tiết chất gây tê hay không thì các nguồn còn cãi nhau. Lời chỉ nói "nó cắn rất êm".
- Đỉa nằm trong mũi thì đi bác sĩ, đừng tự gắp. Video không nói câu này, mô tả nên ghi.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "đỉa cắn": 3 Short mới trên 20 nghìn view, cao nhất 392 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
