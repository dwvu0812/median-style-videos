# Short 47 — "Bơi qua Thái Bình Dương, chìm ở đâu trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: bơi, hỏng, sửa, bơi tiếp, lại hỏng. Dài 39,4 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 39,4 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bơi từ Việt Nam sang Mỹ. Bạn… | 0,25 s | 3,1 s |
| 2. Mới vài tiếng đã khát. Uống nước… | 3,10 s | 6,4 s |
| 3. Thì cho thuyền chở nước đi theo.… | 6,43 s | 10,7 s |
| 4. Thì mặc đồ lặn dày. Ấm rồi,… | 10,69 s | 13,7 s |
| 5. Thì đeo vòng điện, cá mập khó… | 13,69 s | 19,7 s |
| 6. Tối lên thuyền ngủ. Sáng dậy, sóng… | 19,66 s | 23,0 s |
| 7. Thì bơi theo dòng nước chảy. Có… | 23,03 s | 29,7 s |
| 8. Vậy ai đi xa ở đây mà… | 29,69 s | 32,5 s |
| 9. Năm chín hai, một thùng đồ chơi… | 32,51 s | 37,2 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/47-boi-qua-thai-binh-duong-short/script.txt videos/47-boi-qua-thai-binh-duong-short/audio/ videos/47-boi-qua-thai-binh-duong-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
đã khát 3,8 · nước biển 5,1 · thuyền 6,6 · hơi ấm 8,6 · đồ lặn 10,9 · cá mập 12,6 · vòng điện 13,9 · đói 16,5 · gấp mấy lần 18,1 · lên thuyền ngủ 19,8 · đẩy bạn lùi 21,7 · dòng nước 23,2 · làm thật 24,8 · một phần ba đường 26,6 · **gió xé** 27,8 · **Vịt nhựa** 31,5 (cú bất ngờ, nghỉ một nhịp trước chữ này) · thùng đồ chơi 34,1 · **Alaska** 36,2.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
bơi bì bõm 0,3 · thở khát 3,8 · ực nước biển 5,1 · ực nước ngọt 7,0 · run lập cập 8,6 · kéo khóa 10,9 · nhạc cá mập, tiếng trầm 12,3 · **điện giật** 13,9 · cá mập chuồn 14,6 · bụng réo 16,5 · nhai nhồm nhoàm 17,3 · ngáy 19,8 · trượt lùi 21,5 · vù nước chảy 23,2 · "ting" 1/3 26,6 · **sấm** 27,8 · **buồm rách** 28,0 · **vịt "chít"** 31,5 · **thùng rơi ùm** 34,2 · vịt "chít" 36,2.

Giọng xong ~37,2 s, hình còn ~2,2 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói vịt. Gợi ý: "Bơi từ Việt Nam sang Mỹ: chìm ở đâu trước?"
- Video liên quan: Short 40 (Lặn tới đáy biển) nếu đã đăng.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Ben Lecomte rời Nhật 5/6/2018, bơi khoảng 8 giờ mỗi ngày, đặt mức ăn ~8.000 kcal mỗi ngày. Dừng sau ~1.500 hải lý vì rách buồm chính (Wikipedia, AP).
- Vòng điện đuổi cá mập: ông dùng thiết bị điện từ trong chuyến Đại Tây Dương 1998, không phải chuyến 2018.
- Vịt nhựa: 28.800 món đồ chơi rơi xuống biển 10/1/1992, tới gần Sitka (Alaska) từ 16/11/1992 (Wikipedia).
- "Gấp 4 người thường": so với ~2.000 kcal một ngày, tự tính.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
