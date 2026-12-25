# Short 81 — "Kẹt thang máy, có nên cạy cửa trèo ra?" (ghi chú cho Muse)

**Chủ nhân bảo làm xong thì đưa Muse luôn (25/12).** Muse lồng tiếng được. Chủ nhân chưa xem hình trước khi giao, nên nếu chủ nhân đòi sửa thì sửa theo.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 38,57 giây.

Giếng thang cắt ngang. Tô phở là mạch truyện: mang vào thang ở đầu, nở trương ở cuối. Đoạn New York là màn hình camera, nên có tiếng ngáy của bác bảo vệ.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Thang máy kẹt cứng, anh Lem còn… | 0,25 s | 6,07 s |
| 2. Cửa hé ra thật. Nhưng thang đang… | 6,12 s | 13,01 s |
| 3. Anh rụt đầu vào. Nhưng ngồi trong… | 13,06 s | 17,06 s |
| 4. Không. Buồng thang có khe thông gió,… | 17,11 s | 22,91 s |
| 5. Nên anh bấm chuông, gọi số cứu… | 22,96 s | 26,23 s |
| 6. Ở New York, từng có người kẹt… | 26,28 s | 32,17 s |
| 7. Anh Lem thì may hơn, một tiếng… | 32,22 s | 37,53 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/81-ket-thang-may-short/script.txt videos/81-ket-thang-may-short/audio/ videos/81-ket-thang-may-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/81-ket-thang-may-short/animation.html videos/81-ket-thang-may-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **kẹt** 0,64 · **cạy** 4,84 · **cái** 9,60 · **chạy** 11,43 · **chết** 15,97 · **có** 18,05 · **an** 21,46 · **bấm** 23,31 · **ngồi** 25,11 · **bốn** 28,18 · **không** 30,00 · **sống** 31,44 · **cửa** 33,94 · **nở** 35,90.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
buzz 0,02 · clunk 0,64 · creak 4,84 · wind 9,60 · clunk 11,43 · breath 18,05 · bell 23,31 · thud 25,11 · clock 28,18 · snore 30,00 · cheer 31,44 · ding 33,94 · pop 35,90 · rewind 37,68

Giọng xong khoảng 36,68 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Kẹt thang máy, có nên cạy cửa trèo ra?". Bình luận ghim: "Bạn từng kẹt thang máy chưa, bao lâu?"
- Mỗi ngày 1 Short.

## Nguồn
- KONE (kone.com, "Top 6 elevator myths debunked"): buồng thang có thông gió, không hết khí; tuyệt đối đừng cạy cửa hay tự trèo ra, hãy bấm chuông, ở yên, chờ cứu. Sở Cấp phép bang Texas (TDLR): thang dừng giữa hai tầng thì ở trong, đừng cạy cửa.
- VietNamNet, Báo Mới: có người tử vong vì chui ra khỏi thang kẹt giữa hai tầng rồi rơi xuống hố thang. CBS News, GMA: Nicholas White kẹt một mình gần 41 tiếng trong thang máy ở New York, tháng 10/1999, có camera mà không ai thấy, vẫn sống.

## Chỗ chưa chắc
- Có người gọi vụ New York 1999 là 40 tiếng, có người ghi gần 41 tiếng.
- Bác bảo vệ ngủ gật là vẽ cho vui. Nguồn chỉ nói có camera mà không ai để ý.
- Luật thông gió của thang khác nhau tuỳ nước. Có khói hay cháy thì là chuyện khác, video không nói tới.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "kẹt trong thang máy": 4 Short mới trên 20 nghìn view, cao nhất 2,0 triệu, nhưng cái cao nhất là hài kịch. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
