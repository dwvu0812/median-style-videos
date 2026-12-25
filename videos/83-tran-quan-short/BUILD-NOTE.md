# Short 83 — "Bị trăn quấn, có nên gồng tay bung ra?" (ghi chú cho Muse)

**Chủ nhân bảo làm xong thì đưa Muse luôn (25/12).** Muse lồng tiếng được. Chủ nhân chưa xem hình trước khi giao, nên nếu chủ nhân đòi sửa thì sửa theo.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 38,60 giây.

Bờ ao, bốn con vịt đứng xem từ đầu. Đoạn Kenya là bóng đen lúc hoàng hôn.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trăn quấn chặt lấy anh Lem,… | 0,25 s | 5,59 s |
| 2. Nhưng anh càng gồng, nó càng siết.… | 5,64 s | 11,11 s |
| 3. Ai cũng tưởng nó làm mình ngạt… | 11,16 s | 14,93 s |
| 4. Máu. Bị siết mạnh quá, tim đẩy… | 14,98 s | 21,42 s |
| 5. Nên anh thôi gồng, chèn tay che… | 21,47 s | 27,33 s |
| 6. Ở Kenya, từng có người bị trăn… | 27,38 s | 33,13 s |
| 7. Anh Lem cũng thoát rồi. Còn đàn… | 33,18 s | 37,55 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/83-tran-quan-short/script.txt videos/83-tran-quan-short/audio/ videos/83-tran-quan-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/83-tran-quan-short/animation.html videos/83-tran-quan-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **quấn** 0,62 · **gồng** 4,34 · **càng** 6,86 · **nhịp** 8,25 · **chặn** 13,92 · **Máu** 14,98 · **đẩy** 16,61 · **sáu** 19,20 · **che** 22,86 · **gỡ** 25,28 · **kéo** 28,93 · **cắn** 30,06 · **sống** 32,41 · **đứng** 35,36.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
hiss 0,02 · squeeze 0,62 · whoosh 4,34 · squeeze 6,86 · heartbeat 8,25 · drone 14,98 · heartbeat 16,61 · clock 19,20 · shout 22,86 · slide 25,28 · creak 28,93 · bite 30,06 · cheer 32,41 · quack 35,36 · rewind 37,70

Giọng xong khoảng 36,70 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bị trăn quấn, có nên gồng tay bung ra?". Bình luận ghim: "Nhà bạn có ai từng gặp trăn chưa?"
- Mỗi ngày 1 Short.

## Nguồn
- Boback và cộng sự, Journal of Experimental Biology 2015 (National Geographic, Science News): trăn giết mồi bằng cách chặn máu chứ không phải làm ngạt; ở chuột, huyết áp tụt còn một nửa trong 6 giây. Boback và cộng sự, Biology Letters 2012: trăn cảm được nhịp tim con mồi để biết lúc nào ngừng siết.
- Lính cứu hoả Malaysia (Syok) và các hướng dẫn gỡ trăn: che cổ, kêu người, gỡ từ đuôi lên. NZ Herald, Dawn, NPR 2009: Ben Nyaumbe ở Kenya bị trăn quấn kéo lên cây, cắn vào đuôi nó, gọi điện thoại kêu cứu và sống.

## Chỗ chưa chắc
- Hai nghiên cứu làm với trăn Nam Mỹ (boa) và chuột, không phải với người. Lời có nói "người ta thử trên chuột".
- Vụ Kenya 2009: báo ghi lệch nhau, có nơi nói một tiếng, có nơi nói ba tiếng. Lời không nói bao lâu.
- Cắn đuôi là chuyện của một người sống sót, không phải cách được khuyên. Cách được khuyên là che cổ, kêu người, gỡ từ đuôi.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "trăn khổng lồ nuốt người": 3 Short mới trên 20 nghìn view, cao nhất 1,1 triệu; "trăn siết": 3 cái, cao nhất 145 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
