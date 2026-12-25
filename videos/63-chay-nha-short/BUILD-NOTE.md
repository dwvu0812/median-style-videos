# Short 63 — "Nhà cháy giữa đêm, thứ gì giết bạn?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 35,20 giây.

Phòng ngủ cắt ngang, khói tụ từ trần xuống. Con mèo đi sát sàn dẫn đường.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nửa đêm, nhà anh Lem cháy. Trong… | 0,25 s | 4,17 s |
| 2. Ngoài đời, lửa còn chưa tới giường.… | 4,22 s | 6,33 s |
| 3. Vậy mà anh sắp gục. Vì cái… | 6,38 s | 8,48 s |
| 4. Vì khói. Phần lớn người chết trong… | 8,53 s | 16,39 s |
| 5. Anh khuỵu xuống, và thấy con mèo.… | 16,44 s | 22,04 s |
| 6. Tới cửa, anh sờ thử bằng mu… | 22,09 s | 28,25 s |
| 7. Ra được ngoài, anh đóng cửa lại,… | 28,30 s | 34,15 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/63-chay-nha-short/script.txt videos/63-chay-nha-short/audio/ videos/63-chay-nha-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/63-chay-nha-short/animation.html videos/63-chay-nha-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **nhà** 0,88 · **lao** 2,90 · **chưa** 5,25 · **cái** 7,67 · **khói** 8,68 · **hít** 10,84 · **bốc** 12,92 · **đứng** 14,25 · **bò** 19,48 · **còn** 20,61 · **sờ** 22,89 · **không** 26,31 · **đóng** 29,32 · **một** 31,17.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
alarm 0,05 · fire 0,10 · whoosh 2,90 · ting 5,25 · drone 8,68 · cough 10,84 · cough 14,25 · steps 19,48 · meow 17,54 · sizzle 22,89 · door 29,32 · phone 31,17 · rewind 34,30

Giọng xong khoảng 33,30 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nhà cháy giữa đêm, thứ gì giết bạn?". Bình luận ghim: "Nhà bạn có lối ra thứ hai không?"
- Mỗi ngày 1 Short.

## Nguồn
- Michigan State University Extension dẫn NFPA: phần lớn người chết trong đám cháy là do hít khói, không phải do bỏng.
- Ready.gov: khói nặng và khí độc gom ở trần trước, nên bò sát sàn; sờ cửa trước khi mở, cửa nóng thì đi lối khác; đóng cửa lại để chặn khói và lửa. Số cứu hoả Việt Nam: 114.

## Chỗ chưa chắc
- Câu "phần lớn chết vì hít khói" lấy từ bài của Michigan State University dẫn lại NFPA, không phải từ trang NFPA.
- Con mèo vẫn tỉnh là chi tiết truyện, không phải số liệu.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "cháy nhà khói": 3 Short mới trên 20 nghìn view, cao nhất 1,4 triệu. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
