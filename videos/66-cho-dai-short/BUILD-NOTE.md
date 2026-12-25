# Short 66 — "Chó dại cắn, bạn còn bao lâu?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 34,97 giây.

Hai người cùng bị cắn: anh Bình (áo xanh) không đi tiêm và mất; anh Lem đi tiêm và sống. Trên hình ghi "cùng hôm đó", "mấy tháng sau".

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con chó lạ cắn anh Bình, rồi… | 0,25 s | 6,04 s |
| 2. Nhưng đó là chó dại. Virus đang… | 6,09 s | 11,80 s |
| 3. Rồi một sáng, anh Bình sợ ly… | 11,85 s | 17,19 s |
| 4. Còn anh Lem? Ngay hôm bị cắn,… | 17,24 s | 21,59 s |
| 5. Nên anh rửa vết cắn bằng xà… | 21,64 s | 25,66 s |
| 6. Rồi đi tiêm phòng ngay. Không đắp… | 25,71 s | 29,02 s |
| 7. Vắc xin của anh tới trước virus.… | 29,07 s | 33,93 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/66-cho-dai-short/script.txt videos/66-cho-dai-short/audio/ videos/66-cho-dai-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/66-cho-dai-short/animation.html videos/66-cho-dai-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **cắn** 0,75 · **dán** 4,08 · **bò** 7,66 · **chẳng** 9,84 · **sợ** 13,05 · **muộn** 15,09 · **không** 15,92 · **còn** 19,59 · **rửa** 21,99 · **mười** 24,56 · **tiêm** 26,04 · **không** 27,75 · **tới** 29,77 · **uống** 31,86.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
growl 0,02 · bite 0,75 · pop 4,08 · drone 7,66 · calendar 9,84 · sting 13,05 · heart 15,92 · ting 19,59 · water 21,99 · clock 24,56 · pop 26,04 · whoosh 29,77 · rewind 34,08

Giọng xong khoảng 33,08 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Chó dại cắn, bạn còn bao lâu?". Bình luận ghim: "Bạn từng bị chó cắn chưa, lúc đó bạn làm gì?"
- Mỗi ngày 1 Short.

## Nguồn
- WHO: ủ bệnh thường 2–3 tháng, có thể từ 1 tuần tới 1 năm; đã có triệu chứng (sợ nước, sợ gió) thì gần như 100% tử vong; mỗi năm khoảng 59.000 người chết.
- WHO: rửa vết thương ngay bằng xà phòng và nước ít nhất 15 phút, rồi tiêm phòng. Merck Manual: virus đi theo dây thần kinh lên não.

## Chỗ chưa chắc
- Video này không thay lời bác sĩ: hình có ghi dòng đó. Mô tả nên ghi: bị chó mèo cắn thì đi cơ sở y tế ngay.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "chó dại cắn": 5 Short mới trên 20 nghìn view, cao nhất 985 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
