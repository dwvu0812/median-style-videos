# Short 38 — "Đào xuyên Trái Đất, bạn kẹt ở đâu trước?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (23/12, "Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu mới "hỏng rồi sửa": đào, hỏng, sửa, đào sâu hơn, lại hỏng. Dài hơn các Short trước (~75 giây).
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 74,9 giây, chưa có tiếng. Giờ trong hình là **ước lượng (215 tiếng/phút), chưa đo theo VieNeu**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đào một cái hố xuyên Trái Đất… | 0,25 s | 4,1 s |
| 2. Mới ba mét, đất sập. | 4,21 s | 6,2 s |
| 3. Thì đặt ống bê tông… | 6,30 s | 11,7 s |
| 4. Thì hút nước ra… | 11,86 s | 16,4 s |
| 5. Thì thổi gió xuống… | 16,56 s | 22,7 s |
| 6. Muốn sâu nữa, phải có máy… | 22,82 s | 30,1 s |
| 7. Đây là chỗ sâu nhất có người làm việc… | 30,21 s | 36,0 s |
| 8. Liên Xô đã khoan thật… | 36,16 s | 46,7 s |
| 9. Mười hai cây số đó là tới đâu rồi?… | 46,88 s | 52,9 s |
| 10. Cứ cho là có mũi khoan… | 53,04 s | 63,7 s |
| 11. Nên tới giờ, loài người… | 63,89 s | 68,2 s |
| 12. Nhưng nếu có cái hố đó thật… | 68,35 s | 72,5 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên → ghép thẳng vào `video-silent.mp4`.
2. Có câu không vừa, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy `scripts/voice_muse.py import`, đẩy `build/timing.*` lên git. Máy Mac xuất lại hình theo giờ thật (~3 phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất:
"sập" 5,4 · "nước tràn vào" 10,7 · "hết khí" 15,0 (đèn tắt) · "sáu mươi sáu độ" 26,6 · "bơm nước đá" 28,1 · "mũi khoan" 34,5 ·
"mười hai cây số" 39,3 · "hố tự khép lại" 45,2 · **"là tới đâu rồi" 48,1 (máy quay lùi ra xa)** · "quả táo" 49,3 → "chưa thủng vỏ" 51,3 · "sắt lỏng" 58,4 · "tự lấp lại" 60,7 · "một phần nghìn" 66,2 · "nhảy vào" 70,3.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
vù lao xuống 1,0 · đất sập 4,5 · ống bê tông rơi 7,4 · nước phun 9,6 · máy bơm 12,5 · đèn tắt 15,0 · gió 17,2 · xuống nhanh 23,0 · nóng xèo 26,4 · đá lạnh rơi 28,5 ·
tời kéo người lên 33,5 · khoan 34,5 → 39,5 (dừng hẳn) · đá khép lại 44,8 · **vù lùi ra xa 47,7 (to nhất)** · táo hiện 49,5 · lao vào vỏ táo 51,3 · khoan 54,7 · sắt lỏng bắn 58,4 · sôi, dâng 60,7 · "ting" 66,2 · hố mở xuyên 68,9 · hòn đá rơi 70,5.

Giọng xong ~72,3 s, hình còn ~2,6 giây để quay về khung đầu (lặp).

## Nhạc: phải sạch bản quyền
Short dài **hơn 1 phút** mà dính Content ID thì YouTube chặn toàn cầu. Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề không nói đáp án (12 km, sắt lỏng). Gợi ý: "Đào xuyên Trái Đất: bạn kẹt ở đâu trước?"
- Video liên quan: gắn **Short 31** ("Nhảy vào hố xuyên Trái Đất, bạn rơi đi đâu?"). Câu cuối của 38 hỏi đúng câu đó.

## Nguồn
- Giếng đào tay sâu nhất: Woodingdean, Anh, 390 m, 1858–1862 (Wikipedia).
- Mỏ vàng Mponeng, Nam Phi: ~4 km, đá 66 °C, làm mát bằng nước đá (Wikipedia).
- Lỗ khoan Kola, Liên Xô: bắt đầu 24/5/1970, tới 12.262 m năm 1989 (Wikipedia).
- 180 °C: con số hay gặp ở bài phổ thông; Wikipedia gắn 180 °C với nhánh 11.882 m, năm 1992.
- Đá dẻo ra, rút mũi khoan thì hố khép lại: Wikipedia và bài phổ thông. Nguồn yếu hơn các số trên.
- Lõi ngoài là sắt lỏng (lẫn niken), bắt đầu ở ~2.890 km. Lời đọc làm tròn "hai nghìn chín trăm".
- Quả táo 8 cm: 12,262 / 12.742 × 80 mm ≈ 0,08 mm, mỏng hơn vỏ táo (tự tính, vỏ lấy ~0,3 mm). Quãng đường: 12,262 / 12.742 ≈ 1/1.039.
- 3 m, 10 m, 100 m (sập, nước, hết khí): minh họa, tùy chỗ đào. Hình có ghi "không theo tỉ lệ".
