# Short 58 — "Cá mập bơi vòng quanh, thứ gì cứu bạn?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Loạt "anh nón lá gặp nạn" (tập đầu là Short 56 cát lún): cùng một nhân vật, gặp nguy ngay giây 0, có cái kết. Giữ cùng một kiểu giọng và nhạc cho cả loạt.
Kiểu hình: 2D, cùng bộ với Short 38 và 56. Dài 29,67 giây. Ghép tiếng xong cho chủ nhân xem trước khi đăng.

Cắt ngang mặt biển. Giây 0: cá mập đã bơi sát người. Cuối video anh ta lội ra lại, cá mập quay lại: nối về giây 0.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Một con cá mập đang bơi vòng… | 0,25 s | 4,42 s |
| 2. Ngoài đời, cả năm hai nghìn không… | 4,47 s | 11,07 s |
| 3. Vậy lúc nào nó cắn?… | 11,12 s | 12,50 s |
| 4. Lúc bạn quay lưng, đập nước bỏ… | 12,55 s | 18,20 s |
| 5. Cách đúng: quay mặt lại. Nhìn thẳng… | 18,25 s | 22,17 s |
| 6. Nếu nó vẫn lao tới: đánh vào… | 22,22 s | 24,78 s |
| 7. Đừng rời mắt khỏi nó, cho tới… | 24,83 s | 28,22 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/58-ca-map-short/script.txt videos/58-ca-map-short/audio/ videos/58-ca-map-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/58-ca-map-short/animation.html videos/58-ca-map-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng. Hình 2D nên máy không có GPU vẫn xuất được, chỉ chậm hơn.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **bơi** 1,12 · **cỗ** 3,17 · **bốn** 7,95 · **Bốn** 9,95 · **cắn** 11,80 · **quay** 12,90 · **chú** 15,84 · **nhanh** 17,10 · **quay** 18,92 · **Nhìn** 19,75 · **lùi** 20,95 · **đánh** 23,35 · **chân** 26,53.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
splash 0,05 · drone 0,30 · sting 3,17 · rewind 4,35 · ting 7,95 · thud 9,95 · wobble 11,80 · splash 12,90 · alarm 15,84 · chomp 17,10 · whoosh 18,92 · ting 19,75 · water 20,95 · punch 23,35 · splash 23,75 · ting 26,53 · water 28,47

Giọng xong khoảng 27,97 s, hình còn khoảng 1,69 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Cá mập bơi vòng quanh, thứ gì cứu bạn?". Bình luận ghim: "Bạn sẽ bơi chạy, hay quay mặt lại?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- International Shark Attack File (Florida Museum), báo cáo 2024: 47 vụ cắn vô cớ trên toàn thế giới; 4 người chết trong các vụ vô cớ (7 nếu tính mọi vụ). Lời đọc nói "vô cớ": đừng bỏ chữ đó.
- Lời khuyên của ISAF: tránh đập nước quá mạnh; cá mập lại gần thì giữ nó trong tầm mắt, di chuyển chậm về bờ; nó cắn thì đánh vào mắt và khe mang.
- "Bạn bơi sao nhanh bằng nó" là điều hiển nhiên, không có con số trong lời.
- Hình minh hoạ, không theo tỉ lệ.

## Vì sao chọn chủ đề này
Đo ngày 24/12 bằng `python3 scripts/topic_demand.py`: "cá mập tấn công": kênh khác 333 nghìn view sau 7 ngày, 201 nghìn sau 2 tuần.
Vì sao làm thành loạt có nhân vật: xem `research/2026-12-24-kenh-short-viet-trieu-view.json` (44 kênh Short Việt lớn: nhóm trên 100 nghìn view đều có mặt người hoặc nhân vật, và làm theo loạt).

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js`.
