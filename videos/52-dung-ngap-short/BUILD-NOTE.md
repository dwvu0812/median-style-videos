# Short 52 — "Thử xem hết mà không ngáp" (ghi chú cho Muse)

Chủ nhân cho gửi thẳng (23/12, "làm xong gửi muse luôn"), **chưa xem kỹ từng video**. Có gì lạ thì hỏi lại. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu: một lời thách. Đồng hồ chạy suốt video. Làm ra để người xem gửi cho: cả nhóm bạn ("mày chịu nổi không"). Dài 33,8 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 33,8 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Thử xem hết video này mà không… | 0,25 s | 2,4 s |
| 2. Dễ thôi. Đầu tiên là con mèo.… | 2,41 s | 5,2 s |
| 3. Tới em bé.… | 5,20 s | 7,0 s |
| 4. Giờ tới ông này. Ngáp một cái… | 6,96 s | 11,0 s |
| 5. Hàm bạn hơi cưng cứng rồi, đúng… | 10,96 s | 13,4 s |
| 6. Bình thường thôi. Cỡ một nửa số… | 13,38 s | 19,6 s |
| 7. Còn vì sao lây, khoa học vẫn… | 19,55 s | 22,1 s |
| 8. Mà không cần nhìn đâu. Nghe chữ… | 22,08 s | 25,0 s |
| 9. Ngáp.… | 25,02 s | 26,2 s |
| 10. Ngáp.… | 26,20 s | 27,6 s |
| 11. Còn nhịn được tới đây, bạn thắng.… | 27,57 s | 31,5 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/52-dung-ngap-short/script.txt videos/52-dung-ngap-short/audio/ videos/52-dung-ngap-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
**không ngáp** 1,3 · con mèo 3,6 · em bé 5,4 · ông này 7,3 · **rõ to** 8,5 · cưng cứng 11,5 · một nửa 14,4 · nhanh hơn 16,6 · lây từ chủ 18,0 · chưa chắc 21,1 · chữ ngáp 23,5 · **Ngáp** 25,0 (đọc chậm, thở dài ra như đang ngáp) · **Ngáp** 26,2 (chậm hơn nữa) · **bạn thắng** 28,8 (tươi lên hẳn) · chịu nổi mấy giây 30,5.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
đồng hồ tích tắc nhẹ, chạy suốt 0,1 · **mèo ngáp** 3,0 · **em bé ngáp** 5,3 · **đàn ông ngáp to** 7,5 · "bíp" quay phim 10,9 · căng hàm 11,5 · cả đám ngáp 14,1 · **chó ngáp** 17,7 · ông giáo sư ngáp 20,8 · tắt hết tiếng 22,0 · ngáp khẽ 25,0 · ngáp dài 26,2 · **kèn thắng, pháo giấy** 27,6 · đứa bạn ngáp 30,6.

Giọng xong ~31,5 s, hình còn ~2,3 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề là lời thách. Gợi ý: "Thử xem hết mà không ngáp". Bình luận ghim: "Bạn ngáp ở giây thứ mấy?"
- Video liên quan: Để trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Khoảng 45–60% người ngáp theo khi thấy người khác ngáp. Lời đọc nói tròn "cỡ một nửa".
- Norscia & Palagi: 109 người. Người nhà thường ngáp theo trong một phút, người lạ mất 2–3 phút. Có nhà khoa học cho rằng ta chỉ để ý người thân nhiều hơn.
- Chó: 72% số chó ngáp theo người (2008). Các nghiên cứu sau không giống nhau hết.
- Vì sao ngáp lây: chưa rõ, lời đọc cũng nói vậy.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
