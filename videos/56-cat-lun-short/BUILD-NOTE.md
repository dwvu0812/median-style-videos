# Short 56 — "Sụt vào cát lún, thứ gì giết bạn?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Bản thử 2 điều rút ra từ 41 kênh khoa học nhỏ tiếng Việt: chủ đề đang chạy, và nhân vật có mặt gặp nguy ngay giây 0.
Kiểu hình: 2D, cùng bộ và cùng nhân vật nón lá với Short 38. Dài 34,6 giây. Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 34,6 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bạn sụt chân vào cát lún. Trong… | 0,25 s | 3,76 s |
| 2. Ngoài đời, tới ngang eo là dừng.… | 3,81 s | 9,54 s |
| 3. Vậy sao vẫn có người chết?… | 9,59 s | 11,16 s |
| 4. Vì họ giãy. Giãy một cái, cát… | 11,21 s | 16,46 s |
| 5. Lúc này, muốn rút nhanh một bàn… | 16,51 s | 20,46 s |
| 6. Bạn kẹt ở đó. Rồi nước triều… | 20,51 s | 23,22 s |
| 7. Cách thoát: ngả người ra sau, như… | 23,27 s | 30,06 s |
| 8. Rồi trườn vào bờ. Chậm, nhưng sống.… | 30,11 s | 33,13 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/56-cat-lun-short/script.txt videos/56-cat-lun-short/audio/ videos/56-cat-lun-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/56-cat-lun-short/animation.html videos/56-cat-lun-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng. Hình 2D nên máy không có GPU vẫn xuất được, chỉ chậm hơn.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
**sụt** 0,42 (đất rung, tụt xuống) · **chìm nghỉm** 2,82 (cảnh phim, chỉ còn cái nón) · ngang eo 4,66 · đặc gần gấp đôi 6,01 (hai khối 2 kg và 1 kg) · nổi 7,66 (cái phao) · **người chết** 10,27 (dấu hỏi) · giãy 11,52 · loãng ra 12,99 (tụt sâu thêm) · **nén chặt** 14,97 · **nhấc một chiếc ô tô** 19,06 · **nước triều lên** 21,60 (trời tối, nước tới miệng; nghỉ một nhịp sau câu này) · ngả người 23,96 · lắc nhẹ chân 26,18 · nổi dần lên 29,00 · trườn 30,28 · **sống** 31,80 (đứng dậy, giơ tay).

## Mốc cho SFX (gợi ý, Muse tự do đổi)
bùn "ọp" 0,05 · **sụt "phụp"** 0,42 · bong bóng "ục ục" 2,82 · tua băng ngược 3,66 · "ting" 4,66 · phao "boing" 7,66 · nhạc nghi ngờ 10,27 · vùng vẫy bùn 11,52 · tụt "ọp" 13,49 · **cát siết "rắc"** 14,97 · xích sắt, ô tô hạ xuống 18,56 · **sóng dâng** 21,30 · thở ra, nhạc dịu lại 23,96 · nước róc rách 26,18 · "póc" 29,00 · "ting" vui 31,80 · bước chân rồi "phụp" 34,2 (anh ta lại sụt xuống, nối về đầu).

Giọng xong ~32,3 s, hình còn ~2,3 giây: nhân vật đi lại vào hố, quay về đúng khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Sụt vào cát lún: thứ gì giết bạn?". Bình luận ghim: "Bạn sẽ giãy hay đứng im?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- Khaldoun, Eiser, Wegdam, Bonn: "Liquefaction of quicksand under stress", Nature 437, 635 (2005), doi 10.1038/437635a. Người không chìm hẳn được vì nổi; càng cử động cát càng loãng nên lún sâu thêm; sau đó cát đặc quánh lại.
- "Lực nhấc một chiếc ô tô" là lời ông Bonn nói với Nature News (28/9/2005), cho việc rút **nhanh** một bàn chân. Vì vậy lời có chữ "nhanh": đừng bỏ.
- "Đặc gần gấp đôi": cát lún khoảng 2 kg mỗi lít, người khoảng 1 kg mỗi lít.
- Nước triều là nguyên nhân hay gặp khi có người chết vì kẹt trong cát lún ở bãi biển. Không phải chỗ cát lún nào cũng có triều.
- Hình cắt ngang, không theo tỉ lệ. Cái phao, hai khối vuông, chiếc ô tô chỉ là hình minh hoạ.

## Vì sao chọn chủ đề này
Trước khi dựng, đo bằng `python3 scripts/topic_demand.py "nếu bạn rơi vào cát lún"`: tuần này kênh nhỏ khác được 165 nghìn view sau 3 ngày. Số của 41 kênh nhỏ: `research/2026-12-24-41-kenh-nho-tieng-viet.json`.

Trang dựng hình dùng `template/engine.js` và `template/kit-world.js`.
