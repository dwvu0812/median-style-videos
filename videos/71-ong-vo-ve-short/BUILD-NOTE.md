# Short 71 — "Chọc trúng tổ ong, chạy đi đâu?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 33,03 giây.

Vườn xoài, hồ nước cắt ngang, trong nhà, bệnh viện, rồi về lại vườn. Trái xoài là mạch truyện.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem hái xoài, chọc trúng tổ… | 0,25 s | 4,85 s |
| 2. Nhưng ong chờ ngay trên mặt nước.… | 4,90 s | 8,74 s |
| 3. Anh vung tay đập. Sao ong càng… | 8,79 s | 11,36 s |
| 4. Vì con bị đập toả ra mùi… | 11,41 s | 17,14 s |
| 5. Nên anh thôi đập. Anh kéo áo… | 17,19 s | 21,59 s |
| 6. Đếm lại, hơn ba mươi nốt. Nhiều… | 21,64 s | 27,59 s |
| 7. Anh khoẻ rồi. Trái xoài vẫn còn… | 27,64 s | 31,99 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/71-ong-vo-ve-short/script.txt videos/71-ong-vo-ve-short/audio/ videos/71-ong-vo-ve-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/71-ong-vo-ve-short/animation.html videos/71-ong-vo-ve-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **tổ** 1,67 · **nhảy** 3,60 · **chờ** 5,29 · **ngoi** 6,86 · **đốt** 7,84 · **càng** 10,14 · **mùi** 12,39 · **đốt** 15,85 · **kéo** 18,37 · **chạy** 19,32 · **đóng** 20,52 · **ba** 22,45 · **hỏng** 24,32 · **đi** 26,32 · **khoẻ** 27,82 · **để** 30,34.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
buzz 0,02 · crack 1,67 · splash 3,50 · zap 7,84 · buzz 10,14 · whoosh 12,39 · zap 15,85 · steps 19,32 · door 20,52 · ting 22,45 · drone 24,32 · siren 26,32 · buzz 30,34 · rewind 32,14

Giọng xong khoảng 31,14 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Chọc trúng tổ ong, chạy đi đâu?". Bình luận ghim: "Bạn từng bị ong đốt chưa, mấy nốt?"
- Mỗi ngày 1 Short.

## Nguồn
- IFLScience, UVM, Sở Y tế bang Washington (doh.wa.gov): bị ong đuổi thì chạy, che mặt, vào nhà đóng cửa; đừng đập, đừng nhảy xuống nước vì ong có thể chờ phía trên.
- Bệnh viện Nhi Trung ương (qua VietNamNet): người lớn trên 30 nốt, trẻ em trên 10 nốt là nặng. MSD Manual, Vinmec, BV Tâm Anh: nhiều nốt có thể gây tiêu cơ vân, suy thận, có khi vài ngày sau mới lộ.

## Chỗ chưa chắc
- Mốc 30 nốt (người lớn) và 10 nốt (trẻ em) là lời bác sĩ Bệnh viện Nhi Trung ương qua báo, không phải lằn ranh cứng. Người dị ứng thì một nốt cũng nguy hiểm; video không nói tới, mô tả nên ghi.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "ong vò vẽ đốt": 5 Short mới trên 20 nghìn view, cao nhất 606 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
