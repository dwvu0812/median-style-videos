# Short 49 — "Nhốt kín một năm, cái gì hết trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: nhốt, hỏng, sửa, ở tiếp, lại hỏng. Dài 41,2 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 41,2 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nhốt mình trong hầm kín một năm.… | 0,25 s | 3,0 s |
| 2. Không phải đồ ăn. Mới hai ngày,… | 3,04 s | 7,1 s |
| 3. Thì trồng cây. Ban ngày ổn. Nhưng… | 7,11 s | 11,2 s |
| 4. Thì nuôi tảo, bật đèn suốt. Tám… | 11,21 s | 15,1 s |
| 5. Rồi hết nước. Thì lọc lại nước… | 15,05 s | 19,6 s |
| 6. Không thấy Mặt Trời, bạn đếm ngày… | 19,56 s | 25,2 s |
| 7. Rồi người ta làm thật. Tám người,… | 25,15 s | 31,4 s |
| 8. Đứa sống khỏe nhất trong đó, là… | 31,35 s | 34,0 s |
| 9. Mà nhìn lại đi. Trái Đất cũng… | 34,02 s | 39,0 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/49-mot-nam-trong-ham-kin-short/script.txt videos/49-mot-nam-trong-ham-kin-short/audio/ videos/49-mot-nam-trong-ham-kin-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
hơi thở của chính mình 5,2 · trồng cây 7,3 · tối 9,4 (tắt đèn) · nuôi tảo 11,4 · hết nước 15,2 · nước tiểu 16,4 · **cà phê** 18,4 (cú cười 1) · đếm ngày 20,8 · thiếu gần một tháng 23,5 · làm thật 25,7 · ôxy tụt 29,0 · bơm thêm 29,8 · **con gián** 32,9 (cú cười 2, nghỉ một nhịp trước chữ này) · nhìn lại đi 34,2 (đổi giọng, chậm lại) · **chẳng có ai bơm thêm** 37,5 (đọc nhỏ và chậm).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
cửa hầm đóng "cụp" 0,2 · thở nặng nề 4,7 · cây hiện "bụp" 7,1 · **tắt đèn "tách"** 9,1 · tảo sủi bọt 11,4 · nước nhỏ giọt cuối 15,5 · xả nước 16,4 · húp cà phê 18,4 · phấn gạch tường 20,8 · "hả?" 23,5 · 8 người hiện "bụp" 25,4 · thở khò khè 29,0 · xe tải tới 29,4 · xì ôxy 29,8 · **gián cử tạ, kèn oai** 32,5 · vù ra vũ trụ 34,2 · "ting" vòm kính 35,0 · **im lặng** 37,5.

Giọng xong ~39,0 s, hình còn ~2,2 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói con gián, không nói Trái Đất. Gợi ý: "Nhốt kín một năm: cái gì hết trước?"
- Video liên quan: Để trống, hoặc Short 48 nếu đã đăng.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Biosphere 2: 8 người, 1991–1993. Ôxy từ 20,9% xuống 14,5% trong 16 tháng, phải bơm thêm. Gián và kiến sống rất khỏe (Wikipedia).
- BIOS-3 (Liên Xô): khoảng 8 m² tảo Chlorella cho một người (Wikipedia).
- Trạm vũ trụ lọc lại được 98% nước (NASA).
- Michel Siffre, 1962: đếm thiếu khoảng 25 ngày. Các nguồn khớp về số ngày lệch, nhưng khác nhau về ngày ra hang.
- "Mới hai ngày đã ngộp" là tự ước lượng: phòng kín 10 m³, CO₂ lên ~5% sau khoảng 40 giờ. Phòng khác cỡ thì số khác.
- **Đừng làm theo:** tự nhốt trong chỗ kín có thể chết ngạt.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
