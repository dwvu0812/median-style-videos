# Short 42 — "Xây nhà cao mãi, cái gì hỏng trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu "hỏng rồi sửa" như Short 38: xây cao, hỏng, sửa, cao hơn, lại hỏng chỗ khác. Dài 49,3 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 49,3 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút, lấy theo bản ghép Short 38), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Xây nhà cao mãi, cao mãi. Cái… | 0,25 s | 3,2 s |
| 2. Xây bằng gạch. Mười sáu tầng, chân… | 3,23 s | 7,8 s |
| 3. Thì dựng khung thép, tường chỉ để… | 7,80 s | 12,5 s |
| 4. Thì gắn thang máy. Cao nữa, gió… | 12,54 s | 17,6 s |
| 5. Thì treo một quả cầu sáu trăm… | 17,62 s | 22,5 s |
| 6. Cao nữa. Năm trăm mét, dây cáp… | 22,47 s | 27,0 s |
| 7. Thì đổi sang dây sợi carbon, nhẹ… | 26,96 s | 32,0 s |
| 8. Còn muốn cao nữa? Thì chân phải… | 32,02 s | 37,0 s |
| 9. Mà núi cũng có giới hạn. Trên… | 36,99 s | 42,7 s |
| 10. Muốn cao hơn, phải đổi hành tinh.… | 42,66 s | 47,2 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `.venv/bin/python scripts/voice_muse.py import videos/42-xay-nha-cao-short/script.txt videos/42-xay-nha-cao-short/audio/ videos/42-xay-nha-cao-short/build/`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
dày gần hai mét 5,5 · khung thép 8,0 (gạch rơi) · ai leo nổi 10,9 · gió đẩy 14,2 · say như say sóng 16,3 ("Ọe") · quả cầu 17,8 · kéo chính nó 25,3 · cao hơn một cây số 30,1 · chân phải rộng ra 33,2 · **Thành quả núi rồi** 35,5 (cú bất ngờ) · tự lún xuống 40,6 · đổi hành tinh 43,7 · hơn hai mươi cây số 46,0.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
gõ gạch 0,5 · chật chội, ép 5,5 · khung thép "keng" 8,0 · vù lên cao 8,6 · bước chân, thở 10,9 · "ding" thang máy 12,8 · **gió hú** 14,2 · ọe 16,3 · quả cầu nặng xuống 18,1 · vù đung đưa 21,2 · dây cáp cọt kẹt 23,6 · nặng xuống 25,3 · vù thang máy 27,4 · **vù lùi ra xa** 32,8 · ầm ầm thành núi 35,5 · **đất lún** 40,6 · vù sang sao Hỏa 43,7 · "ting" 46,0.

Giọng xong ~47,2 s, hình còn ~2,1 giây để quay về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Giữ tổng thời lượng **dưới 60 giây**: Short dài hơn 1 phút mà dính Content ID thì YouTube chặn toàn cầu. Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói quả núi. Gợi ý: "Xây nhà cao mãi: cái gì hỏng trước?"
- Video liên quan: Short 44 (Rau muống trên sao Hỏa) nếu đã đăng: câu cuối của 42 dừng đúng ở sao Hỏa.
- Mỗi ngày 1 Short. Đừng đăng cả 5 cùng lúc.

## Nguồn
- Monadnock (Chicago, 1891): 16 tầng gạch, tường chân 6 feet, tức khoảng 1,8 m (Wikipedia).
- Taipei 101: cao 508 m, quả cầu chống lắc 660 tấn (Wikipedia).
- Dây thép thang máy tới khoảng 500 m. Dây sợi carbon (KONE UltraRope) đi xa hơn (KONE).
- Jeddah Tower, Ả Rập Xê Út: thiết kế hơn 1.000 m, đang xây (Wikipedia).
- Núi trên Trái Đất cao cỡ 8–10 km là gần hết mức: ước lượng thô của MIT (~10 km) và ĐH Canterbury (~8 km). Vì vậy lời đọc nói "chừng".
- Olympus Mons, sao Hỏa: ~21,9 km (Wikipedia).
- Hình không theo tỉ lệ thật.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js` (không phải `kit.js`, đó là bộ cũ).
