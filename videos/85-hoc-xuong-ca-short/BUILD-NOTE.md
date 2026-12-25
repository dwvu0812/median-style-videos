# Short 85 — "Hóc xương cá, nuốt cục cơm được không?" (ghi chú cho Muse)

**Chủ nhân bảo làm xong thì đưa Muse luôn (25/12).** Muse lồng tiếng được. Chủ nhân chưa xem hình trước khi giao, nên nếu chủ nhân đòi sửa thì sửa theo.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 38,03 giây.

Bữa cơm nhà. Hình trên khung phim ghi "NHIỀU NGƯỜI LÀM" thay cho "TRONG PHIM". Đừng chê bà nội hay cô hàng xóm, giọng kể vui thôi.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Đang ăn cá kho, anh Lem bỗng… | 0,25 s | 5,72 s |
| 2. Anh nuốt một cục. Còn đau. Nuốt… | 5,77 s | 11,34 s |
| 3. Cả xóm giúp một tay rồi. Sao… | 11,39 s | 14,38 s |
| 4. Vì nó đang cắm vào thịt. Cục… | 14,43 s | 22,12 s |
| 5. Nên anh thôi nuốt, thôi móc họng,… | 22,17 s | 26,90 s |
| 6. Bác sĩ rọi đèn, đưa kẹp vào,… | 26,95 s | 32,81 s |
| 7. Tối đó, bà nội lại dọn cá… | 32,86 s | 36,99 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/85-hoc-xuong-ca-short/script.txt videos/85-hoc-xuong-ca-short/audio/ videos/85-hoc-xuong-ca-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/85-hoc-xuong-ca-short/animation.html videos/85-hoc-xuong-ca-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **đau** 1,75 · **nuốt** 4,32 · **đau** 8,22 · **vuốt** 10,12 · **không** 13,29 · **cắm** 14,93 · **ấn** 17,68 · **thủng** 19,00 · **màng** 21,22 · **thôi** 22,52 · **đi** 24,04 · **rọi** 27,28 · **gắp** 28,71 · **bằng** 31,71 · **cá** 34,14 · **ăn** 35,49.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
cough 0,02 · sting 1,75 · gulp 4,32 · sting 8,22 · slide 10,12 · stab 14,93 · squish 17,68 · sting 19,00 · heartbeat 21,22 · ting 22,52 · engine 24,04 · click 27,28 · pop 28,71 · ting 31,71 · clatter 34,14 · crack 35,49 · rewind 37,14

Giọng xong khoảng 36,14 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Hóc xương cá, nuốt cục cơm được không?". Bình luận ghim: "Nhà bạn hay chữa hóc xương bằng mẹo gì?"
- Mỗi ngày 1 Short.

## Nguồn
- VietnamPlus, Đại biểu Nhân dân, BV Tâm Anh, BV Thống Nhất, BV Nhân dân 115: nuốt cơm, nuốt vỏ cam, vuốt cổ, móc họng có thể làm xương đâm sâu hơn, thủng thực quản; nên tới bệnh viện sớm, tốt nhất trong 2 giờ đầu.
- Bệnh viện Bạch Mai (bachmai.gov.vn, 2023): có ca xương cá đâm thủng thực quản và màng tim.

## Chỗ chưa chắc
- Bác sĩ nói xương nhỏ thì nuốt cơm đôi khi cũng trôi. Vì vậy lời chỉ nói "có khi còn ấn nó sâu thêm".
- Mốc hai giờ là lời khuyên của bác sĩ qua báo, không phải lằn ranh cứng.
- Khó thở, tím tái là chuyện khác: gọi 115 ngay. Video không nói câu này, mô tả nên ghi.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "hóc xương cá": 3 Short mới trên 20 nghìn view, cao nhất 70 nghìn. Yếu nhất trong 5 tập về view, nhưng là chuyện nhà nào cũng gặp nên dễ gửi cho người thân. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
