# Short 41 — "Mở tủ lạnh cho mát, có được không?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: mở tủ lạnh, hỏng, sửa mãi thì ra cái máy lạnh. Dài 47,5 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 47,5 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Trời nóng, mở tủ lạnh cho mát… | 0,25 s | 3,3 s |
| 2. Đứng trước tủ thì mát thật. Nhưng… | 3,32 s | 7,3 s |
| 3. Vì tủ lạnh không làm ra cái… | 7,28 s | 13,3 s |
| 4. Thì đục tường, cho cái lưng ra… | 13,27 s | 19,7 s |
| 5. Thì gắn cái ống, dẫn nước ra.… | 19,68 s | 24,6 s |
| 6. Thì treo nó lên cao, cho hơi… | 24,59 s | 29,7 s |
| 7. Thì cắt làm hai. Nửa ồn để… | 29,72 s | 33,5 s |
| 8. Khoan. Nhìn lại đi. Đây là cái… | 33,47 s | 36,7 s |
| 9. Nên bật máy lạnh, thật ra là… | 36,72 s | 42,4 s |
| 10. Vậy hơi nóng đi đâu? Ra chỗ… | 42,39 s | 45,2 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/41-mo-tu-lanh-short/script.txt videos/41-mo-tu-lanh-short/audio/ videos/41-mo-tu-lanh-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
nóng hơn 5,9 · quăng ra sau lưng 10,3 · đục tường 13,4 (tường vỡ) · nhỏ đầy sàn 16,6 (trượt chân) · chìm xuống đất 22,1 · ầm ầm 27,5 · cắt làm hai 29,9 · **cái máy lạnh nhà bạn** 35,1 (cú bất ngờ 1) · **cả căn phòng** 38,4 (phòng hóa tủ lạnh) · hộp cơm nguội 40,2 · chỗ người đang đứng 43,7.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
mở cửa tủ 0,7 · hơi lạnh phà 3,6 · nóng xèo 5,9 · máy chạy ù ù 7,8 · **tường vỡ** 13,5 · nước nhỏ, trượt chân 16,6 · gắn ống 20,3 · hơi lạnh chìm 22,1 · treo lên "cạch" 25,4 · **ầm ầm** 27,5 · cắt đôi 30,2 · **"ting" máy lạnh** 35,1 · vù lùi ra xa 38,4 · bụp 40,2 · vù sang ngoài đường 42,9.

Giọng xong ~45,2 s, hình còn ~2,3 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói "máy lạnh". Gợi ý: "Mở tủ lạnh cho mát phòng, có được không?"
- Video liên quan: Short 26 (chờ nguội rồi cất tủ lạnh) nếu đã đăng, không thì bỏ trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Mở tủ lạnh làm phòng nóng hơn: nhiệt hút trong tủ và điện của máy đều xả ra lưng tủ, vẫn ở trong phòng (ĐH Illinois, ĐH Sydney).
- Máy lạnh là cùng loại máy: dàn lạnh trong nhà, dàn nóng ngoài trời. Hơi nước đọng trên dàn lạnh nên phải có ống dẫn.
- Các số độ trên màn hình (34, 36, 28, 25) chỉ để minh họa. Hình có ghi.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
