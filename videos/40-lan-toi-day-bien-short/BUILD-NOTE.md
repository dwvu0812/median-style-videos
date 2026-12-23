# Short 40 — "Lặn tới đáy biển, bạn kẹt ở đâu trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: lặn, hỏng, sửa, lặn sâu hơn, lại hỏng. Dài 48,2 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 48,2 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Lặn tới đáy biển. Bạn sẽ kẹt… | 0,25 s | 2,8 s |
| 2. Ngậm ống dài để thở. Mới một… | 2,75 s | 6,7 s |
| 3. Thì đeo bình khí. Xuống bốn mươi… | 6,68 s | 11,2 s |
| 4. Thì đổi sang khí heli. Giọng kêu… | 11,25 s | 17,0 s |
| 5. Thì pha thêm khí hydro. Người ta… | 17,00 s | 22,4 s |
| 6. Thì chui vào tàu ngầm. Tàu thường,… | 22,42 s | 25,9 s |
| 7. Thì làm quả cầu thép, dày hơn… | 25,89 s | 34,6 s |
| 8. Gần mười một nghìn mét. Tới đáy!… | 34,55 s | 39,5 s |
| 9. Nhưng có một thứ xuống tới đây… | 39,45 s | 43,6 s |
| 10. Nó rơi từ tay ai đó, ở… | 43,60 s | 45,6 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/40-lan-toi-day-bien-short/script.txt videos/40-lan-toi-day-bien-short/audio/ videos/40-lan-toi-day-bien-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
ép ngực 4,9 · bốn mươi mét 7,9 · say 9,1 · vịt 12,7 · run 14,3 · bóp bẹp 24,8 (tàu bẹp) · cửa kính nứt 31,2 (to nhất) · mười một nghìn mét 34,7 · một móng tay 37,5 · **Một cái túi ni lông** 42,0 (cú bất ngờ, đọc chậm) · ai đó 44,3 (máy quay phóng lên mặt biển).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
nhảy ùm 1,1 · nước ép 4,9 · lạch cạch bình khí 6,9 · vù lao xuống 7,6 · lảo đảo 9,1 · xì khí 11,4 · **tiếng vịt** 12,7 · run lập cập 14,3 · xì khí 17,2 · cơ thể cọt kẹt 21,0 · cửa tàu đóng 22,6 · **tàu bẹp** 24,8 · cầu thép "keng" 26,5 · **kính nứt rắc** 31,2 · chạm đáy 35,2 · nặng xuống móng tay 38,0 · "ting" túi ni lông 42,0 · vù phóng lên 43,5.

Giọng xong ~45,6 s, hình còn ~2,6 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói cái túi ni lông. Gợi ý: "Lặn tới đáy biển: bạn kẹt ở đâu trước?"
- Video liên quan: Short 38 (Đào xuyên Trái Đất). Cùng kiểu, cùng câu hỏi.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Ngậm ống quá sâu thì nước ép ngực, không hít nổi: kiến thức chung. "Một mét" là mức tròn.
- Say nitơ khi lặn khoảng 30–40 m. Run tay chân vì heli áp suất cao (HPNS): quá khoảng 150 m (Wikipedia).
- Hydra 8 (COMEX): 534 m, khí thở có hydro (Wikipedia).
- Tàu ngầm quân sự: thường 250–350 m (Wikipedia).
- Trieste, 23/1/1960, 2 người: cầu thép dày 127 mm, cửa kính ngoài nứt sau 9.000 m (Wikipedia). "Hơn một gang tay trẻ con" là cách nói cho dễ hình dung.
- Đáy Challenger: ~10.900 m, 1.127 bar, tức khoảng 1,1 tấn trên 1 cm² (cỡ một móng tay, tự tính).
- Túi ni lông ở 10.898 m, robot Nhật (JAMSTEC) chụp năm 1998 (Guinness).
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
