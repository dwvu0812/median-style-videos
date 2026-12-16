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
