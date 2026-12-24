# Short 59 — "Bị rắn độc cắn, thứ gì giết bạn?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Loạt "anh nón lá gặp nạn" (tập đầu là Short 56 cát lún): cùng một nhân vật, gặp nguy ngay giây 0, có cái kết. Giữ cùng một kiểu giọng và nhạc cho cả loạt.
Kiểu hình: 2D, cùng bộ với Short 38 và 56. Dài 30,33 giây. Ghép tiếng xong cho chủ nhân xem trước khi đăng.

Đường làng, nhìn ngang. Giây 0: rắn đang cắn vào chân. Chấm tím = nọc, bò từ chân lên tim. Cuối video rắn quay lại cắn: nối về giây 0.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Một con rắn độc vừa cắn vào… | 0,25 s | 5,22 s |
| 2. Ngoài đời, nọc đã ngấm sâu vào… | 5,27 s | 12,33 s |
| 3. Vậy sao mỗi năm vẫn hơn tám… | 12,38 s | 14,96 s |
| 4. Vì mất thời gian. Họ chạy đi… | 15,01 s | 20,26 s |
| 5. Cách đúng: nằm yên. Tháo nhẫn và… | 20,31 s | 25,21 s |
| 6. Rồi tới ngay bệnh viện. Ở đó… | 25,26 s | 28,87 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/59-ran-can-short/script.txt videos/59-ran-can-short/audio/ videos/59-ran-can-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/59-ran-can-short/animation.html videos/59-ran-can-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng. Hình 2D nên máy không có GPU vẫn xuất được, chỉ chậm hơn.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **cắn** 1,12 · **rạch** 3,19 · **ngấm** 6,27 · **mất** 8,86 · **garô** 9,88 · **chết** 14,23 · **thời** 15,34 · **chạy** 16,16 · **cử** 18,34 · **nằm** 20,98 · **nhẫn** 21,81 · **Nẹp** 23,79 · **bệnh** 25,80 · **huyết** 26,91.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
hiss 0,02 · bite 0,05 · slash 2,99 · slurp 3,79 · rewind 5,15 · wobble 6,27 · drip 8,86 · creak 9,88 · thud 14,23 · tick 15,34 · steps 16,16 · heartbeat 18,34 · whoosh 20,98 · ting 21,81 · clack 23,79 · siren 25,41 · ting 26,91 · hiss 30,02

Giọng xong khoảng 28,62 s, hình còn khoảng 1,71 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bị rắn độc cắn, thứ gì giết bạn?". Bình luận ghim: "Ở quê bạn, người ta hay làm gì khi bị rắn cắn?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- WHO, "Snakebite envenoming": mỗi năm 81.410 đến 137.880 người chết. Lời nói "hơn tám mươi nghìn".
- Sơ cứu theo WHO: rời xa con rắn, tháo đồ chật quanh chỗ bị cắn, bất động người và chi, tới cơ sở y tế ngay; không garô động mạch chặt; tránh cách chữa dân gian.
- CDC/NIOSH: không rạch, không hút nọc, không garô. Mayo Clinic: giữ yên để nọc lan chậm hơn.
- Video này không thay lời bác sĩ: hình có ghi dòng đó. Mô tả video nên ghi số cấp cứu 115.
- Hình minh hoạ, không theo tỉ lệ.

## Vì sao chọn chủ đề này
Đo ngày 24/12 bằng `python3 scripts/topic_demand.py`: "rắn cắn": kênh khác 572 nghìn view sau 8 ngày, 364 nghìn sau 1 tháng.
Vì sao làm thành loạt có nhân vật: xem `research/2026-12-24-kenh-short-viet-trieu-view.json` (44 kênh Short Việt lớn: nhóm trên 100 nghìn view đều có mặt người hoặc nhân vật, và làm theo loạt).

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js`.
