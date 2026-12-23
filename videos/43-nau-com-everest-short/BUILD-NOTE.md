# Short 43 — "Nấu cơm trên Everest, có chín nổi không?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: bật bếp, hỏng, sửa, lại hỏng, tới khi cơm chín. Dài 50,8 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 50,8 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nấu nồi cơm trên đỉnh Everest. Có… | 0,25 s | 2,9 s |
| 2. Bật bếp ga mini. Không cháy! Lạnh… | 2,93 s | 7,7 s |
| 3. Thì đổi ga leo núi. Có lửa… | 7,73 s | 14,1 s |
| 4. Thì quây tấm chắn gió. Xong tới… | 14,12 s | 19,6 s |
| 5. Thì xúc thêm, xúc thêm nữa. Rồi!… | 19,64 s | 24,6 s |
| 6. Vì trên cao, không khí đè nhẹ,… | 24,60 s | 29,2 s |
| 7. Vậy đun lửa to hơn? Vô ích.… | 29,18 s | 33,5 s |
| 8. Thì khóa chặt cái nắp, nhốt hơi… | 33,51 s | 40,3 s |
| 9. Mà nếu bưng nồi lên cao nữa,… | 40,31 s | 45,1 s |
| 10. Bằng đúng người bạn. Lúc đó, thứ… | 45,07 s | 48,7 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/43-nau-com-everest-short/script.txt videos/43-nau-com-everest-short/audio/ videos/43-nau-com-everest-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
Không cháy 3,9 · yếu xìu 9,9 · thổi tắt 12,8 · nước đâu 15,7 · còn chút xíu 18,5 · sôi sùng sục 21,9 · **vẫn sượng** 23,5 · bảy mươi độ 27,6 · đun lửa to hơn 29,4 (lửa bùng) · khóa chặt cái nắp 33,7 · chín! 38,3 (nắp bay lên) · ba mươi bảy độ 43,7 · **nước bọt trên lưỡi bạn** 47,4 (cú bất ngờ, đọc chậm).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
gió núi 0,3 · **"tạch! tạch!"** 3,3 · tịt ngòi 3,9 · lửa cháy 7,9 · **gió thổi tắt** 12,8 · dựng tấm chắn 14,6 · xúc tuyết 17,1 · nước nhỏ giọt 18,5 · xúc tuyết 20,1 · nước sôi 21,9 · cắn gạo sượng 23,6 · **lửa bùng** 29,4 · khóa nắp "cạch" 34,0 · **hơi xì** 35,9 · "ting" cơm chín 38,3 · vù bay lên 40,5 · nước sôi 43,6 · bọt lụp bụp 47,4.

Giọng xong ~48,7 s, hình còn ~2,1 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói nước bọt. Gợi ý: "Nấu cơm trên đỉnh Everest: có chín nổi không?"
- Video liên quan: Short 25 (cơm nguội qua đêm) nếu đã đăng, không thì bỏ trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Ga butan sôi ở −0,5 °C, lạnh hơn thì không bay hơi được (MSR, AMC Outdoors, Backpacking Light). Bình ga leo núi là loại pha isobutan và propan.
- Áp suất trên đỉnh khoảng 1/3 mực nước biển, nên ôxy cũng còn khoảng 1/3. Nước sôi ở khoảng 68–71 °C (Wikipedia, IFLScience).
- Nồi áp suất: "hơn một trăm độ". Số 108° trên màn hình là tự tính: 0,34 atm bên ngoài + 1 atm của nồi. Nồi khác nhau thì số khác nhau.
- Giới hạn Armstrong ~19 km: nước sôi ở 37 °C. Nước bọt sôi được, máu trong mạch thì không (Wikipedia).
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
