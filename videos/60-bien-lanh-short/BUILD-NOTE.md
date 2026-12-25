# Short 60 — "Rơi xuống biển băng, thứ gì giết bạn?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Loạt "anh nón lá gặp nạn" (tập đầu là Short 56 cát lún): cùng một nhân vật, gặp nguy ngay giây 0, có cái kết. Giữ cùng một kiểu giọng và nhạc cho cả loạt.
Kiểu hình: 2D, cùng bộ với Short 38 và 56. Dài 30,70 giây. Ghép tiếng xong cho chủ nhân xem trước khi đăng.

Biển đêm, tàu đang chìm phía sau. Giây 0: anh ta vừa chạm nước. Thanh trên cùng là quy tắc 1-10-1. Cuối video sóng hất anh ta khỏi tấm cửa: nối về giây 0.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Tàu chìm. Bạn rơi xuống biển âm… | 0,25 s | 5,46 s |
| 2. Ngoài đời, lạnh tới mức tim ngừng… | 5,51 s | 10,35 s |
| 3. Phút đầu tiên: sốc lạnh. Bạn há… | 10,40 s | 16,19 s |
| 4. Mười phút tiếp theo: tay chân tê… | 16,24 s | 19,75 s |
| 5. Cách đúng: phút đầu đừng bơi. Ngửa… | 19,80 s | 24,40 s |
| 6. Rồi dùng mười phút đó, trèo lên… | 24,45 s | 29,45 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/60-bien-lanh-short/script.txt videos/60-bien-lanh-short/audio/ videos/60-bien-lanh-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/60-bien-lanh-short/animation.html videos/60-bien-lanh-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng. Hình 2D nên máy không có GPU vẫn xuất được, chỉ chậm hơn.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **rơi** 1,07 · **chết** 4,53 · **khoảng** 7,66 · **Phút** 10,40 · **há** 12,07 · **nước** 15,12 · **Mười** 16,24 · **tê** 17,68 · **đừng** 20,85 · **chậm** 23,50 · **trèo** 25,64 · **nhiều** 27,73.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
scream 0,02 · splash 0,30 · creak 1,20 · freeze 4,33 · rewind 5,39 · ting 7,66 · sting 10,40 · gasp 12,07 · gulp 15,02 · ting 16,24 · crackle 17,68 · whoosh 20,85 · breath 23,50 · knock 25,64 · ting 27,73 · wave 29,30

Giọng xong khoảng 29,20 s, hình còn khoảng 1,50 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Rơi xuống biển băng, thứ gì giết bạn?". Bình luận ghim: "Bạn nín thở được bao lâu trong nước lạnh?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- G. Giesbrecht (Đại học Manitoba), nguyên tắc 1-10-1 (Canadian Safe Boating Council): 1 phút sốc lạnh, khoảng 10 phút còn cử động có ích, khoảng 1 giờ mới bất tỉnh vì hạ thân nhiệt. Là số ước chừng.
- M. Tipton (Đại học Portsmouth), Times Higher Education 2002: nạn nhân Titanic phần lớn gục vì sốc lạnh. Nước đêm đó khoảng âm 2 độ C.
- "Ngửa ra thả nổi trước khi bơi": đã tra 25/12, đúng theo RNLI (cứu hộ biển Anh), chiến dịch Float to Live: đừng bơi ngay, sốc lạnh qua đi trong chưa đầy một phút, ngửa đầu, thở đều, rồi mới gọi cứu hoặc bơi. rnli.org/float
- Hình minh hoạ, không theo tỉ lệ.

## Vì sao chọn chủ đề này
Đo ngày 24/12 bằng `python3 scripts/topic_demand.py`: "rơi xuống nước lạnh Titanic": kênh khác 157 nghìn view sau 10 ngày, 82 nghìn sau 2 tuần.
Vì sao làm thành loạt có nhân vật: xem `research/2026-12-24-kenh-short-viet-trieu-view.json` (44 kênh Short Việt lớn: nhóm trên 100 nghìn view đều có mặt người hoặc nhân vật, và làm theo loạt).

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js`.
