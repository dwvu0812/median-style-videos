# Short 64 — "Lốc xoáy tới, có nên mở cửa sổ?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 33,47 giây.

Nhà hai tầng cắt ngang. Có một chỗ nhảy thời gian, trên hình ghi "tháng sau".

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Lốc xoáy lao thẳng tới nhà anh… | 0,25 s | 4,31 s |
| 2. Nhưng mở cửa chẳng cứu được nhà,… | 4,36 s | 7,39 s |
| 3. Anh sợ bị gió cuốn đi. Mà… | 7,44 s | 10,58 s |
| 4. Là đồ vật. Mái tôn, ván gỗ,… | 10,63 s | 14,72 s |
| 5. Anh hoảng quá, chạy ra nấp dưới… | 14,78 s | 20,03 s |
| 6. Hết đường, anh lăn xuống mương, nằm… | 20,08 s | 24,85 s |
| 7. Tháng sau, còi báo lốc lại hú.… | 24,90 s | 32,42 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/64-loc-xoay-short/script.txt videos/64-loc-xoay-short/audio/ videos/64-loc-xoay-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/64-loc-xoay-short/animation.html videos/64-loc-xoay-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **lao** 0,62 · **mở** 3,12 · **chẳng** 4,90 · **vào** 6,47 · **bị** 7,77 · **đồ** 10,78 · **như** 13,65 · **gầm** 16,34 · **nằm** 21,82 · **tầng** 27,44 · **phòng** 28,49 · **che** 29,40.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
wind 0,02 · squeak 3,12 · gust 6,47 · whoosh 10,78 · stab 13,65 · gust 16,34 · steps 27,44 · ting 29,40 · thud 21,82 · siren 25,10 · rewind 32,57

Giọng xong khoảng 31,57 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Lốc xoáy tới, có nên mở cửa sổ?". Bình luận ghim: "Hồi nhỏ bạn có nghe dặn mở cửa sổ khi có lốc không?"
- Mỗi ngày 1 Short.

## Nguồn
- NWS, "Severe weather myths": mở cửa sổ không làm cân bằng áp suất, nhà hỏng là do gió. AccuWeather: mở cửa còn cho gió và mảnh vỡ vào nhà.
- USDA Forest Service: vật bay gây phần lớn cái chết và thương tích. NWS: không trốn dưới gầm cầu vượt; vào phòng trong cùng, tầng thấp nhất; ở ngoài trời thì nằm xuống mương, che đầu.

## Chỗ chưa chắc
- Lời khuyên lấy từ cơ quan khí tượng Mỹ (NWS). Nằm xuống mương là cách cuối, khi không còn nhà để trốn.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "lốc xoáy": 6 Short mới trên 20 nghìn view, cao nhất 440 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
