# Short 31 — "Nhảy vào hố xuyên Trái Đất, bạn rơi đi đâu?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (16/12, "Hiểu, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Short 30 đã đăng tối 16/12, nên cái này là Short của ngày 17/12 (mỗi ngày 1 Short). Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Dùng `video-silent.mp4` (xuất sẵn trên Mac, không cần xuất lại)

1080×1920, 30 hình/giây, 43,0 giây, tốc độ **1.0x**, chưa có tiếng. Đặt giọng theo bảng (lời đầy đủ ở `lines.txt`):

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đào một cái hố từ Hà Nội… | 0,25 s | 7,2 s |
| 2. Càng rơi, càng nhanh… | 7,40 s | 16,1 s |
| 3. Nhưng bạn không dừng ở giữa… | 16,24 s | 21,7 s |
| 4. Từ đây, Trái Đất kéo ngược bạn lại… | 21,82 s | 26,6 s |
| 5. Và bạn dừng đúng ở miệng hố bên kia… | 26,73 s | 33,4 s |
| 6. Không kịp bám vào mép?… | 33,61 s | 37,6 s |
| 7. Rồi lại sang Chile… | 37,74 s | 41,5 s |

Chữ phải trúng hình nhất: "nhảy xuống" 4,4 · "vọt luôn qua" 20,3 · "dừng" 27,2 · "ba mươi tám phút" 31,8 · "rơi ngược" 35,9.
Cụm nào lệch thì dời cụm đó theo khoảng lặng trong câu, đừng đổi giọng hay tốc độ.

Mốc cho âm thanh (gợi ý, Muse tự do đổi): tia khoan chạy 0–2,9 · xuyên thủng 2,9 · nhảy 4,4 · lao dần nhanh 5,5–16 ·
máy bay 14,2 · lùi máy quay 16,8 · **vọt qua tâm 20,4 (tiếng lớn nhất)** · dừng 27,2 · "38 phút" 31,8 · rơi lại 35,9 · sang Chile 38,3 · về 39,5.

Giọng xong ở ~41 s, hình còn 2 giây để về khung đầu (lặp). Giữ nguyên 43 giây, ghép xong mới tăng tốc **1.25x** (`scripts/speedup.sh`) → ~34,5 giây.

**Đừng** chạy `voice_muse.py import` nếu dùng file này: phụ đề in sẵn theo giờ nháp.
Nếu lệch thấy rõ: chạy `import`, đẩy `build/timing.*` lên git, máy Mac xuất lại bản khớp từng chữ (mất ~1 phút).

## Đăng
Tiêu đề không nói đáp án (Chile, 38 phút). Gợi ý: "Nhảy vào hố xuyên Trái Đất, bạn rơi đi đâu?"

## Nguồn
- Rơi tự do với mật độ thật của Trái Đất (PREM): 38 phút 11 giây — Klotz 2015, "The gravity tunnel in a non-uniform Earth", Am. J. Phys. 83, 231 (arXiv 1308.1342).
- Tốc độ ở tâm ~35.700 km/giờ: tự tính trong `sim.js` (cùng phép tính ra đúng 38 phút 11 giây). Máy bay chở khách ~900 km/giờ → ~40 lần.
- Điểm đối diện Hà Nội: ~21°N 74°T, ngoài biển, cách bờ Chile ~400 km.
- Giả sử hố không có không khí, không nóng, Trái Đất không quay (có ghi trên hình).
