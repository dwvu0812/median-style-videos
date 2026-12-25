# Short 82 — "Vách máy bay bật tung, có bị hút ra ngoài?" (ghi chú cho Muse)

**Chủ nhân bảo làm xong thì đưa Muse luôn (25/12).** Muse lồng tiếng được. Chủ nhân chưa xem hình trước khi giao, nên nếu chủ nhân đòi sửa thì sửa theo.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 39,43 giây.

Trong khoang, nhìn ngang. Gió thật to lúc bật vách, rồi nhỏ dần từ chữ "yếu". Lúc đeo mặt nạ chỉ còn tiếng thở.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Vách máy bay bật tung, ngay cạnh… | 0,25 s | 5,44 s |
| 2. Gió giật thật. Cái nón bay mất,… | 5,49 s | 10,35 s |
| 3. Thứ gì đang giữ anh lại?… | 10,40 s | 11,93 s |
| 4. Cái dây an toàn. Khí trong khoang… | 11,98 s | 18,36 s |
| 5. Nhưng trên cao, không khí loãng lắm.… | 18,41 s | 25,67 s |
| 6. Phi công hạ thật nhanh, xuống chỗ… | 25,72 s | 33,71 s |
| 7. Điện thoại của khách rơi hơn bốn… | 33,76 s | 38,38 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/82-vach-may-bay-short/script.txt videos/82-vach-may-bay-short/audio/ videos/82-vach-may-bay-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/82-vach-may-bay-short/animation.html videos/82-vach-may-bay-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **bật** 0,80 · **bị** 4,04 · **bay** 6,68 · **bay** 7,73 · **dính** 9,25 · **giữ** 10,92 · **dây** 12,15 · **ùa** 15,11 · **yếu** 17,48 · **loãng** 19,67 · **ba** 21,46 · **đeo** 22,63 · **hạ** 26,09 · **Một** 31,40 · **hơn** 34,74 · **vẫn** 36,88.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
wind 0,02 · explosion 0,80 · scream 4,04 · whoosh 6,68 · whoosh 7,73 · clunk 12,15 · wind 15,11 · heartbeat 19,67 · breath 22,63 · jet 26,09 · cheer 31,40 · fall 34,74 · thud 36,05 · phone 36,88 · rewind 38,53

Giọng xong khoảng 37,53 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Vách máy bay bật tung, có bị hút ra ngoài?". Bình luận ghim: "Đi máy bay bạn có cài dây suốt chuyến không?"
- Mỗi ngày 1 Short.

## Nguồn
- NTSB (hồ sơ DCA24MA063): ngày 5/1/2024, chuyến Alaska Airlines 1282, tấm bịt cửa bật ra lúc máy bay ở khoảng 4.500 mét; 177 người trên máy bay đều sống. CBS News, Bloomberg: điện thoại của khách rơi xuống lề đường, vẫn chạy (báo ghi rơi từ 16.000 feet, gần 4.900 mét).
- Cục Hàng không Mỹ (FAA), qua AOPA và Flight Safety: ở khoảng 10.700 mét, thiếu oxy thì chỉ còn tỉnh táo chừng 30 đến 60 giây.

## Chỗ chưa chắc
- "Ba mươi giây" là mức thấp của 30 đến 60 giây, ở độ cao khoảng 10.700 mét. Vụ ở Mỹ năm 2024 thấp hơn nhiều (khoảng 4.500 mét), nên đừng ghép hai con số này làm một.
- Độ cao điện thoại rơi: báo ghi 16.000 feet (gần 4.900 mét), hồ sơ NTSB ghi vách bật ở 14.830 feet (khoảng 4.500 mét). Lời nói "hơn bốn cây số" đúng với cả hai.
- Có vụ khác từng có người bị hút ra thật. Đừng nói là "không bao giờ".
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "cửa máy bay bật mở": 3 Short mới trên 20 nghìn view, trong đó cái hỏi "mở cửa máy bay có dễ không" 2,1 triệu; cái cao nhất (2,5 triệu) là gấp máy bay giấy, không tính. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
