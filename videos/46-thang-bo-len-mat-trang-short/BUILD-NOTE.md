# Short 46 — "Thang bộ lên Mặt Trăng, bỏ cuộc ở đâu trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: leo, hỏng, sửa, leo cao hơn, lại hỏng. Dài 41,6 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 41,6 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đi thang bộ lên Mặt Trăng. Bạn… | 0,25 s | 3,1 s |
| 2. Tới tám cây số, thở không nổi.… | 3,15 s | 6,3 s |
| 3. Thì đeo bình ôxy. Tới hai mươi… | 6,32 s | 10,2 s |
| 4. Thì mặc đồ phi hành gia. Leo… | 10,21 s | 15,5 s |
| 5. Thì treo nó từ trên trời xuống.… | 15,47 s | 22,6 s |
| 6. Thì cột dây an toàn. Leo tới… | 22,65 s | 27,5 s |
| 7. Cao hơn nữa, Trái Đất quay văng… | 27,54 s | 32,7 s |
| 8. Cứ vậy, không ăn không ngủ, hơn… | 32,70 s | 36,1 s |
| 9. Tới nơi, Mặt Trăng chạy mất rồi.… | 36,08 s | 39,4 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/46-thang-bo-len-mat-trang-short/script.txt videos/46-thang-bo-len-mat-trang-short/audio/ videos/46-thang-bo-len-mat-trang-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
tám cây số 3,3 · thở không nổi 4,1 · bình ôxy 6,5 · bánh bao 8,5 (người phồng) · đồ phi hành gia 10,4 · **sập!** 12,4 · treo nó từ trên trời 15,6 · trạm vũ trụ 18,2 · **rơi** 20,7 · cột dây 22,8 · lơ lửng thật 25,5 · **văng bạn ra ngoài** 28,9 (cả thế giới lật ngược) · như đi xuống 31,5 · một trăm năm 34,4 · **chạy mất rồi** 36,7 (cú cười) · đứng yên chờ 38,1.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
bước chân 0,5 · vù leo nhanh 3,3 · thở hổn hển 4,1 · xì khí 6,5 · bong bóng phồng 8,5 · kéo khóa 10,4 · **thang nứt** 12,4 · **thang sập ầm** 13,0 · xích thả xuống 15,8 · bíp trạm vũ trụ 18,2 · **rơi vù** 20,7 · dây căng "tưng" 22,9 · chuông nhẹ 25,5 · **vù lật ngược** 28,8 · đồng hồ tích tắc 33,1 · **Mặt Trăng chạy lạch bạch** 36,7 · chạy qua lần nữa 38,1.

Giọng xong ~39,4 s, hình còn ~2,2 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói Mặt Trăng chạy mất. Gợi ý: "Đi thang bộ lên Mặt Trăng: bỏ cuộc ở đâu trước?"
- Video liên quan: Short 42 (Xây nhà cao mãi) nếu đã đăng.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Khoảng 18–19 km: giới hạn Armstrong. Joe Kittinger bị hở găng, tay sưng gấp đôi (Wikipedia). Cả người phồng như bánh bao là vẽ quá lên cho vui.
- Quỹ đạo địa tĩnh ~35.786 km. Cao hơn mức đó, vật gắn với Trái Đất bị kéo ra ngoài (Wikipedia).
- Trạm vũ trụ ~400 km: người trên đó lơ lửng vì trạm đang bay rất nhanh, không phải vì hết trọng lực. Đứng yên trên thang thì rơi.
- "Hơn một trăm năm" là tự tính: 400 m mỗi giờ, không nghỉ, 384.400 km, ra ~110 năm.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
