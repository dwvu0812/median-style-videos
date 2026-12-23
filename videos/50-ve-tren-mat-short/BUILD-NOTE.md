# Short 50 — "Đêm nay, trên má bạn có một buổi hẹn hò" (ghi chú cho Muse)

Chủ nhân cho gửi thẳng (23/12, "làm xong gửi muse luôn"), **chưa xem kỹ từng video**. Có gì lạ thì hỏi lại. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu: chuyện tình của một con ve dài 0,3 mm. Dễ thương, không rùng rợn. Làm ra để người xem gửi cho: đứa bạn thân ("trên mặt mày có con này"). Dài 36,0 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 36,0 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đêm nay, trên má bạn sẽ có… | 0,25 s | 4,2 s |
| 2. Đây là anh Ve. Nhà anh là… | 4,23 s | 9,3 s |
| 3. Ban ngày anh trốn trong nhà, ăn… | 9,34 s | 12,2 s |
| 4. Tối đến, da bạn tiết ra chất… | 12,19 s | 17,0 s |
| 5. Anh bò đi tìm người yêu. Một… | 16,97 s | 21,8 s |
| 6. Và họ gặp nhau, ngay trước cửa… | 21,76 s | 24,3 s |
| 7. Rửa mặt có hết không? Không. Gần… | 24,26 s | 29,3 s |
| 8. Nên tối nay, nhắn cho đứa bạn… | 29,29 s | 33,7 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/50-ve-tren-mat-short/script.txt videos/50-ve-tren-mat-short/audio/ videos/50-ve-tren-mat-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
má bạn 1,1 · **buổi hẹn hò** 1,9 · anh Ve 4,6 (nhảy lên khỏi lỗ) · lỗ chân lông 5,8 · mi li mét 8,3 · trốn trong nhà 9,9 · gây buồn ngủ 13,7 · tỉnh hẳn 16,0 · bò đi 17,1 · cái mũi 20,3 · **gặp nhau** 22,1 (tim bay, nghỉ dài sau câu này) · Không 25,4 · cũng có 26,8 · chẳng hại gì 28,1 · cả nhà ngủ ngon 31,5 · **trên mặt nó ấy** 32,8 (cú cười, đọc tỉnh bơ).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
ngáy nhẹ 0,1 · tim đập 1,9 · vù phóng to 2,8 · **anh Ve "bụp"** 4,3 · "ting" 8,3 · trượt xuống lỗ 9,7 · húp dầu 10,9 · chuông xuống dần 13,7 · "boing" tỉnh giấc 16,0 · rón rén bước 17,1 · đồng hồ điểm nửa đêm 20,3 · **"chụt", nhạc tình** 22,1 · nước rửa mặt 24,6 · cả đám giật mình 27,1 · "ting" 28,1 · gửi tin nhắn 31,1 · tin nhắn tới 31,9 · **gửi ảnh** 32,7.

Giọng xong ~33,7 s, hình còn ~2,3 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề đừng nói "con ve". Gợi ý: "Đêm nay, trên má bạn có một buổi hẹn hò". Bình luận ghim: "Gắn tên đứa cần biết chuyện này."
- Video liên quan: Để trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Con ve này là Demodex, dài khoảng 0,3 mm (ĐH Bangor). Bò 8–16 mm mỗi giờ, chủ yếu ban đêm (Wikipedia; có bài ghi "cm", nhiều khả năng là ghi nhầm).
- Gặp nhau ở cửa nang lông (MicrobeWiki). Dùng melatonin da người tiết ra lúc chập tối (ĐH Reading/Bangor, 2022).
- "19/19": một nghiên cứu nhỏ, cả 19 người trên 18 tuổi được thử đều có DNA của ve (PLoS One 2014). Vì mẫu nhỏ nên lời đọc nói "gần như".
- Đa số vô hại (Bệnh viện Tâm Anh). Ai bị ngứa, đỏ da thì nên đi khám.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
