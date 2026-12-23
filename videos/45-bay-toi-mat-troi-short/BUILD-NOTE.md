# Short 45 — "Bay tới Mặt Trời, chết ở đâu trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: bay, hỏng, sửa, tới gần hơn, lại hỏng. Dài 41,0 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 41,0 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bay tới Mặt Trời. Bạn sẽ chết… | 0,25 s | 2,8 s |
| 2. Phóng thẳng tới. Trượt! Vì Trái Đất… | 2,78 s | 8,5 s |
| 3. Thì bay sát Sao Kim, nhờ nó… | 8,47 s | 12,8 s |
| 4. Tới gần thì nắng gắt quá, vỏ… | 12,75 s | 15,6 s |
| 5. Thì che bằng tấm khiên than. Mặt… | 15,55 s | 20,3 s |
| 6. Nhưng tấm pin thò ra ngoài, nóng… | 20,27 s | 24,8 s |
| 7. Vậy là chui được vào vành lửa,… | 24,81 s | 30,5 s |
| 8. Tàu thật đã tới đây rồi, còn… | 30,54 s | 33,6 s |
| 9. Đi tiếp? Bề mặt năm nghìn rưỡi… | 33,59 s | 37,4 s |
| 10. Hay là, đi ban đêm?… | 37,38 s | 38,8 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/45-bay-toi-mat-troi-short/script.txt videos/45-bay-toi-mat-troi-short/audio/ videos/45-bay-toi-mat-troi-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
Trượt! 3,7 · chạy ngang 6,9 · Sao Kim 8,6 · bảy lần 11,1 · chảy ra 14,1 · khiên than 15,7 · mặt sau mát 18,9 · tấm pin 21,7 · gập nó vào 22,7 · vành lửa 25,7 · loãng 27,7 · sáu triệu cây số 32,2 · **bốc thành hơi** 35,6 (nghỉ một chút sau câu này) · **đi ban đêm** 38,0 (cú cười, đọc tỉnh bơ).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
phóng tàu 3,0 · vù văng ngang 3,7 · vù quanh Sao Kim 9,0 · "ting" lần 7 12,1 · **vỏ tàu xèo chảy** 14,1 · khiên "keng" 15,9 · pin xèo 21,7 · gập "cạch" 22,9 · nước chạy 23,5 · **lửa ầm** 25,7 · bụp kính lúp 27,9 · **bụp thành hơi** 35,7 · dế kêu, Mặt Trời ngáy 38,0.

Giọng xong ~38,8 s, hình còn ~2,2 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói "đi ban đêm". Gợi ý: "Bay tới Mặt Trời: bạn chết ở đâu trước?"
- Video liên quan: Short 39 (hạt ánh sáng Mặt Trời) nếu đã đăng.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Tàu Parker: 7 lần bay qua Sao Kim để bớt tốc độ ngang (NASA).
- Khiên dày 11,4 cm, mặt nắng ~1.370 °C, phía sau ~29 °C, gần nhất 6,16 triệu km ngày 24/12/2024 (Wikipedia). Lời đọc nói tròn "một nghìn bốn trăm độ".
- Vành lửa hơn 1 triệu độ và rất loãng, bề mặt ~5.500 °C, nhôm chảy ở 660 °C: kiến thức chung, chưa mở được trang nguồn.
- Tàu Parker không có người. Người trong hình là để vui.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
