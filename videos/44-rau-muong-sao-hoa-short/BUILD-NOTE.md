# Short 44 — "Rau muống trên sao Hỏa, chết vì gì trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: trồng, chết, sửa, lại chết vì chuyện khác. Dài 43,0 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 43,0 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Trồng rau muống trên sao Hỏa. Nó… | 0,25 s | 3,2 s |
| 2. Cắm xuống, tưới nước. Nước sôi lên,… | 3,21 s | 9,5 s |
| 3. Thì úp cái nhà kính, bơm không… | 9,48 s | 14,0 s |
| 4. Thì bật lò sưởi. Ấm rồi, gieo… | 14,02 s | 19,1 s |
| 5. Thì rửa đất cho sạch. Hết độc… | 19,12 s | 23,9 s |
| 6. Thì bón phân. Phân của ai? Ở… | 23,90 s | 27,2 s |
| 7. Nảy mầm rồi! Mà ốm nhách. Nắng… | 27,18 s | 31,0 s |
| 8. Thì thắp thêm đèn. Lên rồi! Xanh… | 30,99 s | 35,4 s |
| 9. Nhưng muốn no một ngày, bạn phải… | 35,41 s | 39,6 s |
| 10. Mà khoan. Tỏi đâu?… | 39,59 s | 40,9 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/44-rau-muong-sao-hoa-short/script.txt videos/44-rau-muong-sao-hoa-short/audio/ videos/44-rau-muong-sao-hoa-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
sôi lên 4,8 · đóng băng 5,6 · úp cái nhà kính 9,7 · lạnh 11,9 · Chờ mãi 16,3 (ngủ gật) · có độc 18,2 · trơ như cát 21,5 · bón phân 24,1 · **có mình bạn thôi** 25,8 (cú cười 1, nghỉ một chút trước câu này) · Nảy mầm rồi 27,2 · ốm nhách 28,1 · Xanh um 32,6 · mười ký 37,1 · **Tỏi đâu?** 40,2 (cú cười 2, đọc tỉnh bơ).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
gió sao Hỏa 0,3 · tưới nước 3,9 · **nước sôi** 4,8 · **đóng băng rắc** 5,6 · nhà kính úp xuống 9,7 · bơm khí xì 10,1 · run lập cập 11,9 · bật lò "tách" 14,2 · ngáy 16,5 · tiếng báo độc 18,2 · xịt nước 19,3 · cát rơi 21,5 · nhà tiêu hiện ra 24,1 · **"tủm"** 26,0 · nảy mầm "bụp" 27,2 · xìu xuống 28,5 · bật đèn "tách" 31,2 · reo mừng 32,6 · đống rau rơi xuống 37,1 · nhai rau ráu 38,5 · **khựng lại** 40,1.

Giọng xong ~40,9 s, hình còn ~2,1 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói phân, không nói tỏi. Gợi ý: "Trồng rau muống trên sao Hỏa: chết vì cái gì trước?"
- Video liên quan: Short 42 (Xây nhà cao mãi) nếu đã đăng.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Sao Hỏa: áp suất ~0,6% Trái Đất, trung bình khoảng −60 °C, nắng 43%, đất có ~0,6% perclorat (Wikipedia).
- Đất giả sao Hỏa có perclorat: hạt không nảy mầm (nghiên cứu 2021). Đây là đất giả, không phải đất lấy từ sao Hỏa về.
- "Mười ký": lấy rau muống ~19–20 kcal/100 g (bảng ghi nguồn USDA) và 2.000 kcal một ngày. Bảng của Philippines cho số cao hơn (28–39 kcal), khi đó chỉ cần khoảng 5–7 ký.
- **Đừng làm theo:** phân người tươi bón rau có thể gây bệnh. Đây là chuyện vui. Nếu có người hỏi, trả lời là phải ủ kỹ trước.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
