# Short 53 — "Một phần của bạn vẫn sống trong người mẹ" (ghi chú cho Muse)

Chủ nhân cho gửi thẳng (23/12, "làm xong gửi muse luôn"), **chưa xem kỹ từng video**. Có gì lạ thì hỏi lại. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu: chậm, ấm, cảm động. Không có cú cười. Cả video chỉ nên có một giai điệu nhẹ. Làm ra để người xem gửi cho: mẹ, hoặc anh chị em. Dài 36,7 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 36,7 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Có một phần của bạn, vẫn đang… | 0,25 s | 3,2 s |
| 2. Không phải nói cho hay. Có thật.… | 3,19 s | 5,4 s |
| 3. Hồi nằm trong bụng, bạn đâu có… | 5,39 s | 10,4 s |
| 4. Rồi bạn chào đời. Dây rốn cắt… | 10,41 s | 14,5 s |
| 5. Có người mẹ, sinh con đã hai… | 14,51 s | 18,9 s |
| 6. Người ta tìm thấy dấu vết của… | 18,88 s | 23,4 s |
| 7. Ở chuột, khi tim mẹ bị thương,… | 23,37 s | 27,5 s |
| 8. Nên dù bạn đi xa tới đâu,… | 27,50 s | 31,8 s |
| 9. Bao lâu rồi, bạn chưa gọi cho… | 31,77 s | 33,7 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/53-te-bao-trong-me-short/script.txt videos/53-te-bao-trong-me-short/audio/ videos/53-te-bao-trong-me-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
**sống trong người mẹ** 1,8 · Có thật 4,4 · bụng 6,0 · theo dòng máu 8,2 · chào đời 10,8 · cắt rồi 11,8 · **không chịu về** 13,3 · hai mươi bảy năm 15,8 · não mẹ 20,7 · chín mươi bốn tuổi 22,0 · bị thương 24,5 · **tìm tới** 25,8 (nghỉ dài sau câu này) · xa tới đâu 28,2 · **ở nhà với mẹ** 30,4 (nghỉ dài sau câu này) · **gọi cho mẹ** 32,9 (đọc nhỏ, chậm).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
hộp nhạc nhẹ 0,1 · chuông khẽ 1,8 · tim đập trong bụng 6,0 · lấp lánh 8,2 · em bé ê a 10,8 · kéo "tách" 11,8 · "póc" nhỏ 13,3 · đồng hồ nhẹ 14,8 · lấp lánh 20,7 · nứt khẽ 24,5 · **lấp lánh ấm dần** 26,0 · đêm thành phố 28,2 · hộp nhạc trở lại 30,4 · **chuông điện thoại đang gọi** 33,7.

Giọng xong ~33,7 s, hình còn ~3,0 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Gợi ý: "Một phần của bạn vẫn sống trong người mẹ". Bình luận ghim: "Gửi cho mẹ đi, rồi gọi." Hợp nhất là đăng cuối tuần.
- Video liên quan: Để trống.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Bianchi 1996: tìm thấy tế bào của con trai trong máu người mẹ, 27 năm sau khi sinh (Scientific American).
- Chan 2012, PLoS One: DNA nam trong não 37/59 phụ nữ, người lớn tuổi nhất 94 tuổi. Nhiều khả năng từ lúc mang thai, chưa chắc tuyệt đối.
- Chuyện tế bào tìm tới tim bị thương là ở loài gặm nhấm. Ở người chưa chắc, trên hình có ghi.
- Không phải người mẹ nào cũng tìm thấy, nên lời đọc nói "có khi".
- Câu cuối có thể làm buồn người đã mất mẹ. Nếu có bình luận như vậy, trả lời nhẹ nhàng.
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
