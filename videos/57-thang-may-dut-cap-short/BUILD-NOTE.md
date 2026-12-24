# Short 57 — "Thang máy đứt cáp, nhảy lên có sống?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Loạt "anh nón lá gặp nạn" (tập đầu là Short 56 cát lún): cùng một nhân vật, gặp nguy ngay giây 0, có cái kết. Giữ cùng một kiểu giọng và nhạc cho cả loạt.
Kiểu hình: 2D, cùng bộ với Short 38 và 56. Dài 31,50 giây. Ghép tiếng xong cho chủ nhân xem trước khi đăng.

Cắt dọc giếng thang. Giây 0: cáp đã đứt, buồng đang rơi. Cuối video có hình "xem lại" tua về giây 0 (phanh KHÔNG hỏng, đó chỉ là tua lại).

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Thang máy đứt cáp. Bạn đang rơi.… | 0,25 s | 4,81 s |
| 2. Ngoài đời, rơi mười lăm tầng, bạn… | 4,86 s | 11,39 s |
| 3. Nhảy sớm một chút, còn đập đầu… | 11,44 s | 13,89 s |
| 4. Đỡ hơn là nằm ngửa ra sàn,… | 13,94 s | 17,30 s |
| 5. Nhưng thứ cứu bạn không phải cú… | 17,35 s | 19,39 s |
| 6. Thang máy treo bằng nhiều sợi cáp.… | 19,44 s | 23,04 s |
| 7. Đứt hết thì sao? Một cái phanh… | 23,09 s | 27,12 s |
| 8. Việc của bạn: bấm chuông, và chờ.… | 27,18 s | 30,15 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/57-thang-may-dut-cap-short/script.txt videos/57-thang-may-dut-cap-short/audio/ videos/57-thang-may-dut-cap-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/57-thang-may-dut-cap-short/animation.html videos/57-thang-may-dut-cap-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng. Hình 2D nên máy không có GPU vẫn xuất được, chỉ chậm hơn.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **đứt** 0,64 · **nhảy** 3,16 · **một** 7,12 · **một** 10,16 · **đập** 12,64 · **nằm** 14,42 · **dàn** 15,88 · **không** 18,09 · **nhiều** 20,22 · **Một** 21,07 · **Một** 24,07 · **kẹp** 24,79 · **đứng** 26,23 · **bấm** 28,00.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
snap 0,05 · wind 0,10 · boing 3,16 · thud 3,46 · rewind 4,74 · wind 6,72 · boing 10,16 · bonk 12,64 · whoosh 14,42 · wobble 18,09 · rewind 19,32 · ting 20,22 · snap 21,02 · snap 23,39 · screech 24,79 · clank 26,23 · bell 28,00 · rewind 30,40

Giọng xong khoảng 29,90 s, hình còn khoảng 1,60 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Thang máy đứt cáp, nhảy lên có sống?". Bình luận ghim: "Bạn sẽ nhảy, hay nằm xuống?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- C. Baird, West Texas A&M, "Science Questions with Surprising Answers" (2012): rơi 165 feet (~50 m, khoảng 15 tầng), nhảy đúng lúc chỉ giảm từ 72 xuống 65 dặm/giờ = 116 → 105 km/h.
- ScienceAlert: nhảy sớm thì đập đầu vào trần. NPR/Radiolab (2010): nên nằm xuống sàn. Lời nói "đỡ hơn", không nói "sẽ sống".
- HowStuffWorks: thang máy thường có 4 đến 8 sợi cáp, một sợi cũng giữ được buồng. KONE nói giống vậy, nhưng KONE là hãng bán thang máy.
- Elevator World: bộ khống chế tốc độ kích phanh an toàn, phanh kẹp vào ray.
- Hình minh hoạ, không theo tỉ lệ.

## Vì sao chọn chủ đề này
Đo ngày 24/12 bằng `python3 scripts/topic_demand.py`: "thang máy đứt cáp": kênh khác 190 nghìn view sau 7 ngày, 132 nghìn sau 2 tuần.
Vì sao làm thành loạt có nhân vật: xem `research/2026-12-24-kenh-short-viet-trieu-view.json` (44 kênh Short Việt lớn: nhóm trên 100 nghìn view đều có mặt người hoặc nhân vật, và làm theo loạt).

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js`.
