# Short 51 — "Sao muỗi chỉ đốt mình bạn?" (ghi chú cho Muse)

Chủ nhân cho gửi thẳng (23/12, "làm xong gửi muse luôn"), **chưa xem kỹ từng video**. Có gì lạ thì hỏi lại. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu: câu hỏi ai cũng từng hỏi, trả lời bằng thí nghiệm thật. Làm ra để người xem gửi cho: đứa hay bị muỗi đốt. Dài 35,1 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 35,1 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bốn người ngồi chung. Muỗi chỉ đốt… | 0,25 s | 2,9 s |
| 2. Không phải tại máu bạn ngọt đâu.… | 2,88 s | 4,8 s |
| 3. Từ xa, nó lần theo hơi thở.… | 4,77 s | 8,0 s |
| 4. Tới gần, nó chọn theo mùi da.… | 8,01 s | 14,5 s |
| 5. Người ta thử thật rồi. Cho từng… | 14,49 s | 20,6 s |
| 6. Mấy năm sau thử lại, vẫn y… | 20,62 s | 23,0 s |
| 7. Uống bia vào, còn bị nhiều hơn.… | 23,03 s | 25,2 s |
| 8. Thì bật quạt. Gió thổi tan mùi,… | 25,21 s | 28,4 s |
| 9. Còn cách rẻ nhất: đi chơi, nhớ… | 28,36 s | 32,8 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/51-muoi-dot-ban-short/script.txt videos/51-muoi-dot-ban-short/audio/ videos/51-muoi-dot-ban-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
Muỗi 1,3 · **mình bạn** 1,9 · máu bạn ngọt 3,5 · hơi thở 5,9 · mùi da 9,2 · axit béo 10,9 · **quán thịt nướng** 13,3 (cú cười 1) · vớ ở tay 16,5 · muỗi chọn 17,7 · **cả trăm lần** 19,1 · Mấy năm sau 20,8 · bia 23,2 · nhiều hơn 24,2 · bật quạt 25,4 · tìm không ra 27,2 · rủ đứa hay bị đốt theo 30,2 · **xem video này đó** 31,8 (cú cười, nghỉ một nhịp trước câu này).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
**muỗi vo ve** 0,1 · vỗ "bốp" 1,9 · vù 2,9 · "tè" sai rồi 3,5 · thở 5,9 · hít hít 9,2 · sủi bọt 10,9 · **thịt nướng xèo** 13,0 · kéo vớ 16,1 · **cả đàn vo ve** 17,7 · "ting" 19,1 · lật lịch 20,6 · cụng ly 23,2 · vo ve to hơn 24,2 · **quạt vù** 25,4 · "boing" lạc đường 27,2 · kèn oai 30,2 · **dừng nhạc cái rẹt** 31,6 · vỗ "bốp" 32,2.

Giọng xong ~32,8 s, hình còn ~2,3 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề đừng nói axit béo. Gợi ý: "Sao muỗi chỉ đốt mình bạn?". Bình luận ghim: "Gắn tên cái lá chắn muỗi của nhóm bạn."
- Video liên quan: Để trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- ĐH Rockefeller, tạp chí Cell 2022: người hút muỗi có nhiều axit cacboxylic (một loại axit béo) trên da hơn, giữ nguyên mấy năm. Mới thấy đi kèm nhau, chưa chứng minh là nguyên nhân.
- "×100": một người hút nhất so với hai người ít nhất, không phải mức trung bình.
- Bia: thử ở lễ hội Lowlands (Hà Lan), nhóm Radboud. Chưa rõ vì sao.
- Quạt: ĐH bang Michigan 2003, gió làm loãng mùi và CO₂. Đỡ muỗi, không hết hẳn.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
