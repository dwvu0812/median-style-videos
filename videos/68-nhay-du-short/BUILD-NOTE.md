# Short 68 — "Dù không bung, bạn còn cơ hội nào?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 32,97 giây.

Rơi tự do, rồi đáp đất. Lúc dù chúi xuống là đoạn căng nhất.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem giật dây. Dù không bung.… | 0,25 s | 3,82 s |
| 2. Nhưng sau lưng anh còn một cái… | 3,87 s | 10,06 s |
| 3. Anh cắt bỏ dù hỏng, rồi giật… | 10,12 s | 14,96 s |
| 4. Thoát rồi! Anh đâu ngờ, giờ mới… | 15,01 s | 18,23 s |
| 5. Sắp đáp đất, dù đang mở rất… | 18,28 s | 24,83 s |
| 6. Anh vội trả lái, bay thẳng lại,… | 24,88 s | 31,93 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/68-nhay-du-short/script.txt videos/68-nhay-du-short/audio/ videos/68-nhay-du-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/68-nhay-du-short/animation.html videos/68-nhay-du-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **không** 1,40 · **hết** 3,12 · **một** 4,81 · **bảy** 6,01 · **cắt** 10,29 · **giật** 11,42 · **cái** 13,36 · **nguy** 17,16 · **đáp** 18,45 · **mở** 19,43 · **sát** 21,73 · **lao** 23,56 · **bay** 25,86 · **đều** 27,10 · **chụm** 27,90.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
wind 0,02 · flap 1,40 · sting 3,12 · ting 4,81 · snip 10,29 · chute 11,52 · beep 13,36 · whoosh 21,73 · gust 23,56 · thud 28,02 · whoosh 27,10 · ting 27,90 · rewind 32,08

Giọng xong khoảng 31,07 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Dù không bung, bạn còn cơ hội nào?". Bình luận ghim: "Cho bạn nhảy miễn phí, bạn có dám không?"
- Mỗi ngày 1 Short.

## Nguồn
- USPA (Hiệp hội nhảy dù Mỹ), khảo sát 2025: khoảng 726 lần nhảy mới có một lần dùng dù phụ; 16 người chết trên 3,47 triệu lần nhảy.
- USPA: phần lớn các năm, đa số ca tử vong là do đáp đất hỏng khi dù vẫn mở tốt; hay gặp là bẻ lái ở tầm thấp. Máy tự kích hoạt (AAD) gần như xoá các ca không kịp giật dù.

## Chỗ chưa chắc
- Số 1/726 là khảo sát hội viên USPA năm 2025, người nhảy tự báo. Lời nói "khoảng bảy trăm".
- Đoạn trả lái rồi kéo phanh ở tầm thấp là cách chung; không phải bài dạy nhảy dù.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "nhảy dù không bung": 2 Short mới trên 20 nghìn view, cao nhất 80 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
