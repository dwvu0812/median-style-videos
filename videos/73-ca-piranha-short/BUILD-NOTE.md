# Short 73 — "Ngã giữa đàn piranha, còn lại gì?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 34,90 giây.

Lòng sông cắt ngang. Đoạn năm 1913 là màu phim cũ. Cuối video anh Lem ăn cá nướng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem đi câu, ngã tùm xuống… | 0,25 s | 5,11 s |
| 2. Chuyện đó nổi tiếng từ năm một… | 5,16 s | 11,81 s |
| 3. Còn đàn cá này thì no, nó… | 11,86 s | 16,52 s |
| 4. Vì anh đạp trúng ổ trứng. Cá… | 16,57 s | 20,47 s |
| 5. Thứ đáng sợ hơn là nước. Ba… | 20,52 s | 26,54 s |
| 6. Nên anh thôi vùng vẫy, tránh xa… | 26,59 s | 30,04 s |
| 7. Cá cắn anh một miếng. Tối đó,… | 30,09 s | 33,85 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/73-ca-piranha-short/script.txt videos/73-ca-piranha-short/audio/ videos/73-ca-piranha-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/73-ca-piranha-short/animation.html videos/73-ca-piranha-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **đàn** 1,77 · **còn** 4,04 · **một** 6,27 · **bỏ** 8,78 · **né** 13,30 · **cắn** 14,89 · **đạp** 16,90 · **cắn** 18,38 · **nước** 21,38 · **đã** 24,44 · **bơi** 28,79 · **một** 30,59 · **cắn** 32,04.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
splash 0,02 · bubbles 1,77 · crunch 4,04 · projector 6,27 · splash 8,78 · whoosh 13,30 · snap 14,89 · ting 16,90 · snap 18,38 · drone 21,38 · water 28,79 · fire 30,59 · crunch 32,04 · rewind 34,00

Giọng xong khoảng 33,00 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Ngã giữa đàn piranha, còn lại gì?". Bình luận ghim: "Phim nào làm bạn sợ cá piranha nhất?"
- Mỗi ngày 1 Short.

## Nguồn
- Mental Floss, HowStuffWorks: chuyến đi Brazil năm 1913 của cựu tổng thống Mỹ Theodore Roosevelt, dân địa phương chặn sông, bỏ đói cá rồi đẩy một con bò xuống.
- Haddad & Sazima, Wilderness and Environmental Medicine 2003: cá bố mẹ giữ ổ cắn cảnh cáo một miếng; 3 vụ cá ăn xác người đều là người đã chết trước đó (đau tim, đuối nước). Tạp chí Y học Nhiệt đới Brazil 2025: 711 ca trong 10 năm, 82% nhẹ, một vết cắn tròn.

## Chỗ chưa chắc
- Chuyện bỏ đói cá rồi đẩy bò xuống cho Roosevelt xem được kể lại nhiều, không phải thí nghiệm có ghi chép.
- Cá piranha vẫn cắn người thật: 711 ca trong 10 năm ở Brazil, đa số nhẹ. Đừng nói là "hiền".
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "cá piranha": 4 Short mới trên 20 nghìn view, cao nhất 279 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
