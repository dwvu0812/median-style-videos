# Short 77 — "Người nhà méo miệng, làm gì đầu tiên?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 36,53 giây.

Bữa cơm nhà. Ông nội rớt đũa, cuối video ông gắp thịt bằng đúng bàn tay đó. Đừng dùng nhạc hù doạ.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đang ăn cơm, ông nội anh Lem… | 0,25 s | 6,02 s |
| 2. Anh Lem cầm cây kim lên, rồi… | 6,07 s | 8,45 s |
| 3. Bệnh đâu có nằm ở ngón tay.… | 8,50 s | 11,50 s |
| 4. Thường là một cục máu đông, kẹt… | 11,55 s | 17,68 s |
| 5. Nên anh thử thật nhanh. Ông không… | 17,73 s | 23,72 s |
| 6. Chờ xe, anh không cho ông ăn… | 23,77 s | 30,33 s |
| 7. Ông tới viện kịp. Tháng sau, ông… | 30,38 s | 35,47 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/77-dot-quy-short/script.txt videos/77-dot-quy-short/audio/ videos/77-dot-quy-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/77-dot-quy-short/animation.html videos/77-dot-quy-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **rớt** 1,75 · **méo** 2,95 · **chích** 4,55 · **khựng** 7,58 · **hại** 10,68 · **cục** 12,12 · **chết** 14,77 · **chẳng** 16,41 · **không** 19,12 · **líu** 20,67 · **gọi** 22,49 · **ăn** 25,12 · **mấy** 26,38 · **bốn** 29,04 · **kịp** 30,93 · **miếng** 32,75.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
clatter 0,02 · clatter 1,75 · sting 2,95 · whoosh 4,55 · ting 7,58 · drone 12,12 · heartbeat 14,77 · buzz 16,41 · thud 19,12 · mumble 20,67 · phone 22,49 · buzz 25,12 · clock 26,38 · siren 30,93 · ting 32,75 · rewind 35,62

Giọng xong khoảng 34,62 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Người nhà méo miệng, làm gì đầu tiên?". Bình luận ghim: "Nhà bạn có ai từng bị chưa, lúc đó cả nhà làm gì?"
- Mỗi ngày 1 Short.

## Nguồn
- BV Tâm Anh, VnExpress, Tiền Phong: chích máu đầu ngón tay, cạo gió, cho uống nước chanh là sai, làm mất thời gian; dấu hiệu méo miệng, yếu một tay, nói khó; thuốc tan máu đông dùng trong 4,5 giờ đầu.
- Long Châu, Hello Bacsi, VnExpress: gọi cấp cứu ngay, không cho ăn uống; nằm nghiêng nếu nôn hoặc lơ mơ để khỏi sặc. Phần lớn đột quỵ là do tắc mạch, một phần là do vỡ mạch.

## Chỗ chưa chắc
- Video này không thay lời bác sĩ. Mô tả nên ghi: thấy dấu hiệu thì gọi 115 ngay.
- Một phần đột quỵ là do vỡ mạch, không phải cục máu đông. Lời có chữ "thường là".
- Mốc 4,5 giờ lấy từ bệnh viện và báo, chưa tìm được trang chính thức của Bộ Y tế. Có người vẫn được cứu bằng cách khác sau mốc này.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "đột quỵ": 3 Short mới trên 20 nghìn view, cao nhất 115 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
