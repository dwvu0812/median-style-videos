# Short 54 — "Thứ gì vừa chui vào mũi bạn?" (ghi chú cho Muse)

Chủ nhân cho gửi thẳng (23/12, "làm xong gửi muse luôn"), **chưa xem kỹ từng video**. Có gì lạ thì hỏi lại. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu: chuyện xì hơi, kể nghiêm túc cho buồn cười. Làm ra để người xem gửi cho: đứa cùng phòng. Dài 36,3 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 36,3 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Có người vừa xì hơi. Bạn ngửi… | 0,25 s | 4,3 s |
| 2. Muốn ngửi thấy mùi, thì hạt của… | 4,28 s | 9,6 s |
| 3. Bình tĩnh. Hơn chín mươi chín phần… | 9,57 s | 14,8 s |
| 4. Thế có dính gì theo không? Một… | 14,82 s | 18,2 s |
| 5. Ông nhờ người xì hơi vào đĩa… | 18,17 s | 24,3 s |
| 6. Vậy ra, cái quần là khẩu trang.… | 24,34 s | 26,6 s |
| 7. Mà ai cũng xì, chừng mười lăm… | 26,57 s | 30,5 s |
| 8. Nên đứa ngồi cạnh bạn mà nói:… | 30,51 s | 33,8 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/54-xi-hoi-short/script.txt videos/54-xi-hoi-short/audio/ videos/54-xi-hoi-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
**xì hơi** 0,8 · ngửi thấy 1,6 · chui vào mũi 2,9 · chạm vào mũi 6,2 · **chỗ đó** 7,5 · **vào đây** 8,5 (cú cười 1) · không mùi 11,7 · một phần trăm 13,3 · dính gì theo 15,1 · thử thật 17,2 · đĩa nuôi vi khuẩn 19,2 · mọc lên 21,9 · không có gì 23,2 · **khẩu trang** 25,5 (cú cười 2) · mười lăm lần 27,7 · **người bạn thích** 29,2 (nghỉ một nhịp trước chữ này) · đâu phải tao 32,0 (đổi giọng, chối) · **nói dối** 33,2 (mũi dài ra).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
**"bủm"** 0,8 · ọe 1,6 · vù phóng to 2,6 · sủi bọt 5,6 · "boing" 7,5 · **hít một hơi** 8,5 · "póc póc" 10,5 · nhạc kẻ xấu 13,0 · nhão nhoẹt 15,1 · "ting" 16,5 · **"bủm"** 19,2 · sủi bọt 21,9 · lấp lánh 23,2 · đeo khẩu trang "phập" 25,3 · "bủm bủm bủm" 26,9 · nhạc tình 28,6 · **"bủm" bé xíu** 29,6 · ho khan 32,0 · **mũi kéo dài "kéttt"** 33,0.

Giọng xong ~33,8 s, hình còn ~2,5 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề đừng nói rõ đáp án. Gợi ý: "Ngửi thấy mùi rắm: thứ gì vừa vào mũi bạn?". Bình luận ghim: "Gắn tên thủ phạm."
- Video liên quan: Để trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Mùi thối do chất có lưu huỳnh, chưa tới 1% lượng khí (RTÉ Brainstorm). Trung bình ~15 lần mỗi ngày, có nguồn ghi 13–23.
- Đĩa vi khuẩn: Karl Kruszelnicki và Luke Tennent (Úc), kể trong tạp chí BMJ 12/2001. Thử một người, làm cho vui, không phải nghiên cứu chặt chẽ.
- Vi khuẩn mọc lên là loại có sẵn ở ruột và da, không gây hại.
- "Người bạn thích" là nói đùa: ai cũng xì hơi.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
