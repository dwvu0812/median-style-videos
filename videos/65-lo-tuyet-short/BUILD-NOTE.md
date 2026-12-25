# Short 65 — "Lở tuyết chôn sống, bạn còn mấy phút?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 34,10 giây.

Tuyết cắt ngang. Đoạn cuối cần căng: im dần, chỉ còn tiếng thở, rồi bàn tay chạm.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Lở tuyết! Anh Lem bị cuốn đi,… | 0,25 s | 4,91 s |
| 2. Ngoài đời, tuyết sắp dừng, anh chỉ… | 4,96 s | 10,52 s |
| 3. Rồi tuyết cứng lại như đá. Anh… | 10,57 s | 13,45 s |
| 4. Lạnh thế này, anh sẽ chết cóng… | 13,50 s | 15,65 s |
| 5. Không kịp cóng. Anh sẽ hết khí… | 15,71 s | 20,48 s |
| 6. Ở trên, anh Sơn đang đào. Trong… | 20,53 s | 27,57 s |
| 7. Anh Lem thở thật chậm. Phút thứ… | 27,62 s | 33,06 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/65-lo-tuyet-short/script.txt videos/65-lo-tuyet-short/audio/ videos/65-lo-tuyet-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/65-lo-tuyet-short/animation.html videos/65-lo-tuyet-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **cuốn** 1,40 · **chôn** 2,21 · **tự** 3,88 · **che** 8,03 · **với** 9,44 · **cứng** 10,96 · **không** 12,11 · **chết** 14,65 · **hết** 16,90 · **mười** 22,36 · **ba** 25,36 · **thở** 27,97 · **một** 30,68.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
rumble 0,02 · crash 1,30 · thud 2,21 · dig 3,88 · freeze 10,96 · creak 12,11 · drone 16,90 · ting 22,36 · sting 25,36 · pop 8,03 · pop 9,44 · breath 27,97 · dig 30,68 · rewind 33,21

Giọng xong khoảng 32,21 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Lở tuyết chôn sống, bạn còn mấy phút?". Bình luận ghim: "Bị chôn như vậy, bạn sẽ nghĩ tới ai đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn
- Đường cong sống sót (Falk và cộng sự, Nature 1994; số liệu Thuỵ Sĩ): trong 18 phút đầu trên 91% còn sống, tới 35 phút còn khoảng 34%, phần lớn do ngạt thở.
- Avalanche.org: khi tuyết chậm lại, một tay giữ khoảng trống trước miệng, tay kia với lên mặt tuyết; tuyết dừng rất nhanh, đừng đợi giây cuối. HowStuffWorks: tuyết vừa dừng là cứng lại.

## Chỗ chưa chắc
- Số 18 phút / 35 phút là số liệu cũ của Thuỵ Sĩ. Nghiên cứu mới hơn cho con số hơi khác.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "lở tuyết": 5 Short mới trên 20 nghìn view, cao nhất 174 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
