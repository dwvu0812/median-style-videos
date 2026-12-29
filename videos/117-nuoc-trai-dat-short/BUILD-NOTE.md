# 117 — Gom hết nước trên Trái Đất lại thì to cỡ nào? (Short, khuôn kể chuyện mới)

Làm lại 27/12 sau khi chủ nhân chê bản đầu (khuôn cũ của video 22) "xấu, không giống các video gần nhất".
Khuôn mới giống 116: `kit-world.js` + `kit-gapnan.js`, anh Lem ("bạn") và con gái, nền 2D màu, câu hỏi con gái, chuỗi "Nhưng… Thế nên…", "ổn cả rồi" giả rồi mới lật, câu cuối nối về câu đầu.

**Chuỗi:** con gái xoay địa cầu, hỏi → bạn đoán "cỡ Mặt Trăng", xách xô → xô 10 lít → bể bơi 2,5 triệu lít → cần ~550 nghìn tỷ bể → biển (~97% nước) → không xô nào bê nổi → bay lên vũ trụ cho nước tự dồn → "ổn cả rồi": quả cầu ~1.400 km, chưa bằng nửa Mặt Trăng → con hỏi "nước con uống được đâu?" → nước ngọt ~270 km, sông+hồ ~56 km → mỗi tối hai bố con đi khoá vòi nước.

**Số liệu (USGS Water Science School, nhớ từ trí nhớ — CẦN TRA LẠI TRƯỚC KHI ĐĂNG):** tổng nước ~1.386.000.000 km³ → quả cầu ~1.385 km; nước ngọt lỏng (gồm nước ngầm) ~10,6 triệu km³ → ~273 km; sông và hồ → ~56 km; đại dương ~96,5%. Mặt Trăng 3.474 km. Bể bơi thi đấu 2.500 m³ = 2,5 triệu lít; 1,386e21 lít / 2,5e6 ≈ 5,5e14 bể.
Tỉ lệ trong hình không đúng (có ghi chú "hình minh hoạ").

**Trạng thái:** script + animation + draft timing (70,6 s, giọng ước lượng). CHƯA có giọng Muse/VieNeu, mix, video mp4, check_hook, make_srt.
Việc còn lại: đọc `lines.txt` bằng Muse → `audio/vo-NN.mp3` → `.venv/bin/python scripts/voice_muse.py import videos/117-nuoc-trai-dat-short/script.txt videos/117-nuoc-trai-dat-short/audio/ videos/117-nuoc-trai-dat-short/build/` → mix → `render_frames.py`.
SFX tên lạ trong animation (`globe-spin`, `sea-waves`, `space-hum`, `sad-trombone-soft`, `room-tone`) có thể chưa có trong bộ mix; đổi sang tên đã có (`whoosh`, `wave`, `drone`, `gasp`, `wind`) nếu bước mix báo thiếu.
