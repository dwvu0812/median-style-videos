# Short 69 — "Bé bằng con kiến, thứ gì giết bạn trước?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 35,60 giây.

Mặt bàn, rơi xuống sàn, rồi kẹt trong giọt nước. Con ruồi cứu anh Lem.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem vừa bé bằng con kiến.… | 0,25 s | 4,13 s |
| 2. Chạy tới mép bàn, anh trượt chân.… | 4,18 s | 8,82 s |
| 3. Thế mà rơi xuống, anh chẳng sao.… | 8,88 s | 13,54 s |
| 4. Anh cười: giờ còn gì giết được… | 13,59 s | 15,81 s |
| 5. Một giọt nước. Người thường tắm xong,… | 15,86 s | 24,27 s |
| 6. May sao, một con ruồi khát nước… | 24,32 s | 29,27 s |
| 7. Anh hiểu ra. Từ đó, khát tới… | 29,32 s | 34,56 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/69-be-bang-kien-short/script.txt videos/69-be-bang-kien-short/audio/ videos/69-be-bang-kien-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/69-be-bang-kien-short/animation.html videos/69-be-bang-kien-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **bé** 0,77 · **chạy** 2,84 · **trượt** 5,36 · **toà** 7,38 · **chẳng** 10,05 · **đỡ** 11,90 · **giết** 14,74 · **giọt** 16,03 · **nửa** 18,73 · **gấp** 20,93 · **dính** 22,32 · **đứng** 26,66 · **đứng** 31,91.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
scream 0,02 · shrink 0,77 · steps 2,84 · slip 5,36 · wind 7,38 · pop 9,75 · whoosh 11,90 · splash 16,13 · sting 20,93 · bubble 22,32 · buzz 24,52 · slurp 27,06 · slurp 31,91 · rewind 34,71

Giọng xong khoảng 33,71 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bé bằng con kiến, thứ gì giết bạn trước?". Bình luận ghim: "Bé bằng con kiến, bạn sẽ đi đâu đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn
- J.B.S. Haldane, "On Being the Right Size" (1926): vật nhỏ rơi từ rất cao vẫn an toàn nhờ sức cản không khí; người tắm xong mang lớp nước nặng khoảng 1 pound (~nửa cân);
- chuột ướt mang nước nặng bằng chính nó, ruồi ướt mang nước nặng gấp nhiều lần nó; côn trùng dính nước dễ chết đuối, nên nhiều con uống từ xa bằng vòi dài.
- Tự tính: bàn 75 cm so với người cao 5 mm là 150 lần chiều cao, với người 1,7 m là 255 m, cỡ toà nhà 80 tầng (3,2 m mỗi tầng).

## Chỗ chưa chắc
- Bài gốc năm 1926 nói về chuột và ruồi; đem áp cho người thu nhỏ là suy ra, không phải thí nghiệm.
- "Tám mươi tầng" là Claude tự tính: bàn 75 cm, người cao 5 mm.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "thu nhỏ bằng con kiến": 3 Short mới trên 20 nghìn view, cao nhất 155 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
