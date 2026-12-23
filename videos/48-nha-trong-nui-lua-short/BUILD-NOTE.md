# Short 48 — "Xây nhà trong núi lửa, cái gì hỏng trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: xây, hỏng, sửa, xây lại, lại hỏng. Dài 38,6 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 38,6 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Xây nhà trong miệng núi lửa. Cái… | 0,25 s | 2,9 s |
| 2. Nhà gỗ, cháy trong vài giây. Dung… | 2,89 s | 6,3 s |
| 3. Thì xây bằng thép. Không cháy, nhưng… | 6,25 s | 9,5 s |
| 4. Thì xây bằng gạch lót lò luyện… | 9,49 s | 15,4 s |
| 5. Nhưng trong nhà nóng như lò bánh… | 15,43 s | 19,4 s |
| 6. Mát rồi thì ngộp. Núi lửa thở… | 19,36 s | 24,0 s |
| 7. Yên được mấy bữa, hồ dung nham… | 23,98 s | 28,1 s |
| 8. Thì treo nhà lên bằng dây. Rồi… | 28,11 s | 30,8 s |
| 9. Thôi, kiếm cái núi lửa tắt rồi… | 30,79 s | 34,9 s |
| 10. Dân ở đó trồng gì? Tỏi.… | 34,88 s | 36,4 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/48-nha-trong-nui-lua-short/script.txt videos/48-nha-trong-nui-lua-short/audio/ videos/48-nha-trong-nui-lua-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
cháy 3,5 · thép 6,4 · mềm nhũn 8,2 · gạch lót lò 10,0 · **nhà nổi luôn** 12,9 · lò bánh mì 16,0 · cách nhiệt 17,4 · khí độc 19,9 · bịt kín 22,0 · tụt mất tiêu 25,5 · treo nhà 28,3 · **phun!** 29,8 (to nhất) · tắt rồi 31,6 · Lý Sơn 33,1 · **Tỏi** 36,0 (cú cười, đọc tỉnh bơ, nghỉ một nhịp trước chữ này).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
dung nham lụp bụp 0,8 · **lửa bùng** 3,4 · la oai oái 4,3 · nhà thép "keng" 6,4 · mềm xìu trượt xuống 7,8 · nhà gạch "thịch" 10,0 · nổi "boing" 12,7 · "ting" bánh chín 16,0 · kéo khóa bọc nhà 17,4 · máy lạnh thổi 17,9 · ho sặc 19,9 · cửa đóng "cụp" 22,0 · **nước rút ồng ộc** 25,5 · dây kéo cọt kẹt 28,3 · **nổ ầm** 29,8 · rơi vù 31,1 · chạm đất "thịch" 31,6 · chim hót 32,2 · **tỏi mọc "bụp"** 36,0.

Giọng xong ~36,4 s, hình còn ~2,2 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói tỏi, không nói Lý Sơn. Gợi ý: "Xây nhà trong miệng núi lửa: cái gì hỏng trước?"
- Video liên quan: Short 44 (Rau muống trên sao Hỏa) nếu đã đăng: câu cuối "Tỏi" nối với "Tỏi đâu?" của 44. Nên đăng 48 sau 44.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Dung nham bazan ~1.100–1.200 °C. Gạch chịu lửa chịu tới ~1.580–1.780 °C. Thép yếu hẳn khi nóng (Wikipedia).
- Hồ dung nham Halemaʻumaʻu (Kilauea, Hawaii) rút cạn năm 2018 (Wikipedia).
- Lý Sơn: đảo núi lửa đã tắt, khoảng 10 miệng, nổi tiếng về tỏi (Wikipedia).
- "Dung nham đặc gần gấp ba nước" là kiến thức chung, chưa mở được trang nguồn.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
