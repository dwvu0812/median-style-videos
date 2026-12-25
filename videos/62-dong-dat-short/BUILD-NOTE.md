# Short 62 — "Động đất: chạy ra cửa hay chui gầm bàn?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 33,53 giây.

Một căn phòng rung. Cái bàn trượt mất ở nửa sau, tô phở đổ.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Động đất! Anh Lem đang ăn phở,… | 0,25 s | 3,39 s |
| 2. Anh nhớ lời ông nội: cứ đứng… | 3,44 s | 9,24 s |
| 3. Anh quay vào. Thứ gì sẽ đánh… | 9,29 s | 11,62 s |
| 4. Một chậu cây rơi trúng đầu. Anh… | 11,67 s | 18,20 s |
| 5. Nằm dưới sàn, anh mới thấy cái… | 18,25 s | 23,18 s |
| 6. Rung mạnh quá, cái bàn trượt đi… | 23,23 s | 27,50 s |
| 7. Rồi tất cả im lặng. Anh mới… | 27,55 s | 32,49 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/62-dong-dat-short/script.txt videos/62-dong-dat-short/audio/ videos/62-dong-dat-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/62-dong-dat-short/animation.html videos/62-dong-dat-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **Động** 0,25 · **lao** 2,36 · **lời** 6,21 · **đang** 8,19 · **đánh** 10,60 · **rơi** 12,22 · **ngã** 13,76 · **gạch** 16,58 · **cúi** 20,43 · **chui** 21,08 · **bám** 21,91 · **ôm** 25,42 · **mới** 28,86.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
rumble 0,02 · steps 2,36 · crack 8,19 · smash 12,22 · thud 13,76 · crash 16,58 · whoosh 20,43 · whoosh 21,08 · ting 21,91 · ting 28,86 · rewind 32,64

Giọng xong khoảng 31,64 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Động đất: chạy ra cửa hay chui gầm bàn?". Bình luận ghim: "Nhà bạn có cái bàn nào chui vừa không?"
- Mỗi ngày 1 Short.

## Nguồn
- USGS, Scientific American: đứng ở khung cửa là lời khuyên cũ, từ ảnh nhà đất nện sập chỉ còn khung cửa. ShakeOut: khung cửa nhà hiện nay không chắc hơn chỗ khác.
- Thành phố Kirkland (Mỹ): bị thương chủ yếu do đồ vật rơi trúng và do cố đi, cố chạy lúc đất rung. CDC: đừng chạy ra ngoài khi đang rung. ShakeOut: cúi, che, bám (Drop, Cover, Hold On).

## Chỗ chưa chắc
- Lời khuyên cúi, che, bám là cho nhà xây chắc. Nhà quá yếu có thể khác; video không nói tới.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "động đất": 3 Short mới trên 20 nghìn view, cao nhất 1 triệu. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
