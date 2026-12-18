# Short 34 — "Ném mạnh cỡ nào thì bóng bay hết vòng Trái Đất?" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (18/12, "Hiểu, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Cùng công thức Short 31 (INSIGHT-2026-12-18.md). Số 33 đang giữ cho Short hố đen của Muse; Short nào đăng trước do chủ nhân chọn (mỗi ngày 1 Short).
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Dùng `video-silent.mp4` (xuất sẵn trên Mac bằng GPU, không cần xuất lại)

1080×1920, 30 hình/giây, 44,8 giây, tốc độ **1.0x**, chưa có tiếng. Đặt giọng theo bảng (lời đầy đủ ở `lines.txt`):

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đứng ở Hà Nội, ném một quả bóng… | 0,25 s | 7,1 s |
| 2. Ném nhẹ, bóng rơi gần chân… | 7,25 s | 13,7 s |
| 3. Bí mật là: Trái Đất tròn… | 13,81 s | 20,1 s |
| 4. Mà mỗi giây, bóng cũng rơi đúng năm mét… | 20,23 s | 28,8 s |
| 5. Tức là hai mươi tám nghìn cây số một giờ… | 28,93 s | 34,2 s |
| 6. Bóng bay qua Thái Bình Dương… | 34,33 s | 38,9 s |
| 7. Tám mươi tư phút sau… Bốp! | 39,00 s | 43,3 s |

Chữ phải trúng hình nhất (hình làm đúng lúc đó):
"rơi gần chân" 8,4 (cú ném đầu) · "mạnh hơn" 9,8 · "xa hơn" 10,9 · "đi thẳng tám cây số" 16,8 · "cong xuống" 18,4 ·
"rơi đúng năm mét" 21,9 · "mười lần" 32,2 · "Thái Bình Dương" 35,2 · "gần Chile" 36,7 · "châu Phi" 37,8 · **"Bốp!" 42,54 = lúc bóng trúng gáy**.
Cụm nào lệch thì dời cụm đó theo khoảng lặng trong câu, đừng đổi giọng hay tốc độ.

Mốc cho âm thanh (gợi ý, Muse tự do đổi): máy quay lao xuống 1,7–7 · 7 cú ném 8,3 / 9,8 / 10,3 / 10,9 / 11,4 / 11,9 / 12,3 (nhỏ → to dần) ·
kẻ đường 8 km 16,8 · "cong xuống" 18,4 · ném vòng quanh 21,8 · bay vòng 26,3 → 41 · đạn súng 32,2 · Thái Bình Dương 35,2 · Chile 36,7 · châu Phi 37,8 ·
bóng lao tới 42,0 · **BỐP 42,54 (tiếng lớn nhất, kiểu hoạt hình)**.

Giọng xong ~43,1 s, hình còn ~1,7 giây để lùi về khung đầu (lặp). Giữ nguyên 44,8 giây, ghép xong mới tăng tốc **1.25x** (`scripts/speedup.sh`) → ~35,9 giây.

**Đừng** chạy `voice_muse.py import` nếu dùng file này: phụ đề in sẵn theo giờ nháp.
Nếu lệch thấy rõ: chạy `import`, đẩy `build/timing.*` lên git, máy Mac xuất lại bản khớp từng chữ (~1 phút).

## Đăng
Tiêu đề không nói đáp án (28.000 km/giờ, 84 phút). Gợi ý: "Ném mạnh cỡ nào thì bóng bay hết vòng Trái Đất?"
Shares vẫn = 0 ở 29–31: thử câu kêu gọi trong caption, ví dụ "Gửi cho đứa ném bóng xa nhất lớp bạn."

## Nguồn
- Khẩu pháo của Newton: tốc độ bay vòng sát mặt đất v = √(g·R) = 7,91 km/s ≈ 28.500 km/giờ; một vòng 2πR/v = 84,4 phút (tự tính trong `sim.js`, trọng lực GM/r², RK4).
- Trong 1 giây: bóng rơi g/2 = 4,91 m, bay 7,91 km; mặt đất cong xuống d²/2R = 4,91 m (tự tính). "8 km → 5 m" là làm tròn.
- 7 cú ném có thật trong `sim.js`: 6 m/s → 5 m; 60 m/s → 370 m; 600 m/s → 37 km; 2,5 km/s → 670 km; 5 km/s → 3.200 km; 7 km/s → 8.900 km; 7,85 km/s → 15.800 km.
- Đạn súng trường ~700–950 m/s (AK ~715 m/s) ≈ 2.600–3.400 km/giờ → "gần mười lần".
- Giả sử không có không khí, không có núi (có ghi trên hình). Hình "8 km / 5 m" phóng to cho dễ nhìn (có ghi). Cú "bốp" là đùa: ở tốc độ đó thật sự rất nguy hiểm.
