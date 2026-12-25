# Short 76 — "Gặp khủng long bạo chúa, đứng im hay chạy?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 35,27 giây.

Trước cửa nhà, chạy, rồi khe đá. Tiếng bước chân nặng là chính.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem mở cửa, gặp ngay khủng… | 0,25 s | 5,09 s |
| 2. Nên anh đứng im. Nhưng hai mắt… | 5,14 s | 10,54 s |
| 3. Anh co giò chạy. Nó to bằng… | 10,60 s | 13,95 s |
| 4. Nó không chạy nổi. Nặng thế, chạy… | 14,00 s | 20,19 s |
| 5. Anh chạy được một lúc thì hụt… | 20,24 s | 23,60 s |
| 6. Nên anh quẹo gấp, chui tọt vào… | 23,65 s | 28,03 s |
| 7. Nó bỏ đi. Anh thở phào, rồi… | 28,08 s | 34,23 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/76-khung-long-short/script.txt videos/76-khung-long-short/audio/ videos/76-khung-long-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/76-khung-long-short/animation.html videos/76-khung-long-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **khủng** 1,58 · **đứng** 3,49 · **nhìn** 6,84 · **cúi** 9,25 · **đuổi** 12,88 · **gãy** 16,02 · **mười** 18,61 · **hụt** 21,33 · **ngay** 22,50 · **quẹo** 24,00 · **khe** 25,20 · **thò** 26,93 · **quay** 29,82 · **chạy** 32,71.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
rumble 0,02 · roar 1,48 · heartbeat 3,49 · ting 6,84 · sniff 9,25 · steps 12,88 · crack 16,02 · thud 18,61 · thud 22,50 · thud 23,20 · whoosh 24,00 · thud 26,93 · chirp 29,82 · chirp 32,71 · rewind 34,38

Giọng xong khoảng 33,38 s, hình còn khoảng 1,88 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Gặp khủng long bạo chúa, đứng im hay chạy?". Bình luận ghim: "Bạn sẽ đứng im hay chạy?"
- Mỗi ngày 1 Short.

## Nguồn
- Sellers và cộng sự, PeerJ 2017 (Đại học Manchester): chạy thì xương chân T. rex dễ gãy, nên nó chỉ đi bộ, khoảng 5 mét/giây (~18 km/h); có bài báo ghi tới 27 km/h.
- Stevens, Journal of Vertebrate Paleontology 2006 (Science News, Mental Floss): vùng nhìn bằng hai mắt của T. rex rộng hơn diều hâu; đứng im không giấu được. The Conversation 2021 (dấu chân hoá thạch), AMNH "The Young and the Fast": con non nhẹ hơn, nhiều khả năng nhanh nhẹn hơn con lớn.

## Chỗ chưa chắc
- Tốc độ 18 km/h là một nghiên cứu năm 2017; nơi khác ghi tới 27 km/h. Giới khoa học còn tranh cãi.
- Chui khe đá để trốn là suy ra từ cỡ con vật, không ai thử được.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "khủng long đuổi": 12 Short mới trên 20 nghìn view, cao nhất 326 nghìn, nhưng nhiều cái là hoạt hình và câu đố nên số này chỉ gần đúng. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
