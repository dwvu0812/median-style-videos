# Short 30 — "Con lắc này sắp vỡ tung" (ghi chú cho Muse)

Hình và script đã được chủ nhân duyệt (16/12). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.

- **Style riêng, không dùng kit.js:** WebGL, một cú máy, không cắt cảnh. `sim.js` = vật lý, `gl.js` = ánh sáng, `animation.html` = dàn dựng.
- **Khoảng lặng 3,4 giây sau "Cứ chờ đi..." là cố ý.** Con lắc vỡ đúng trong lúc im lặng (0,75 giây sau khi câu 3 dứt). Đừng cắt, đừng chèn lời.
- **Nhập giọng thật bằng `voice_muse.py import` là hình tự khớp** (lúc vỡ, bầu trời, tua ngược, nhập lại). Không sửa giờ bằng tay.
- `window.SFX` có 7 mốc gợi ý cho âm thanh (vỡ = boom lớn nhất). Muse tự do đổi.
- Video dài hơn giọng ~1 giây ở cuối: con lắc về chỗ cũ để lặp. Trộn âm theo `duration` mà `--dump-sfx` ghi ra.
- **Xuất hình bằng GPU.** Trên Mac là mặc định. Trên Linux không có GPU thì rất chậm: dùng `--workers 2`.
- Font Be Vietnam Pro (giấy phép mở OFL) nằm sẵn trong thư mục.

Nguồn: con lắc đôi mô phỏng thật (RK4), hai con cạnh nhau lệch 10⁻⁹ độ · Lorenz 1963, "Deterministic Nonperiodic Flow" ·
giới hạn dự báo ~2 tuần: Zhang và cộng sự 2019, J. Atmos. Sci.

## Cách nhanh: dùng `video-silent.mp4` (đã xuất sẵn trên Mac, không cần xuất lại)

1080×1920, 30 hình/giây, 38,5 giây, tốc độ **1.0x**, chưa có tiếng. Hình đã cố định theo giờ nháp, nên **đặt giọng theo hình**:

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nhìn kỹ con lắc này… | 0,25 s | 4,2 s |
| 2. Thật ra, đây là một nghìn con… | 4,36 s | 11,3 s |
| 3. Cứ chờ đi... | 11,46 s | 12,8 s |
| *(im lặng — con lắc vỡ ở 13,2 s)* | | |
| 4. Không có gì ngẫu nhiên… | 15,88 s | 22,9 s |
| 5. Người ta gọi đó là hỗn loạn… | 23,11 s | 31,8 s |
| 6. Nhưng nếu tua ngược thời gian… | 32,02 s | 38,0 s |

Mốc cho âm thanh: vỡ 13,2 · "hỗn loạn" 24,4 · bầu trời 25,3 · tua ngược 32,6 · nhập làm một 35,8.
Ghép tiếng xong mới tăng tốc **1.25x** (`scripts/speedup.sh`) → khoảng 31 giây.

**Đừng** chạy `voice_muse.py import` nếu dùng file này: phụ đề in sẵn trong hình chạy theo giờ nháp.
Nếu giọng thật lệch phụ đề thấy rõ: chạy `import`, đẩy `build/timing.*` lên git, máy Mac sẽ xuất lại bản khớp từng chữ.
