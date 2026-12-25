# Short 61 — "Biển rút cạn, vì sao phải chạy?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 32,53 giây.

Bãi biển cắt ngang. Cuối video đợt sóng thứ hai tới, cả xóm đã ở trên đồi.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Sáng sớm, biển bỗng rút cạn. Anh… | 0,25 s | 4,15 s |
| 2. Anh đâu biết, đó là lời báo… | 4,20 s | 7,65 s |
| 3. Ngoài khơi, nó nhanh như máy bay.… | 7,70 s | 14,14 s |
| 4. Anh ôm cá bỏ chạy. Kịp không?… | 14,19 s | 16,18 s |
| 5. Không. Nước tràn tới, cứ dâng mãi,… | 16,23 s | 19,95 s |
| 6. May sao, nó xô anh vào chân… | 20,00 s | 25,62 s |
| 7. Một lúc sau, biển lại rút. Có… | 25,67 s | 31,48 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/61-song-than-short/script.txt videos/61-song-than-short/audio/ videos/61-song-than-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/61-song-than-short/animation.html videos/61-song-than-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **rút** 1,29 · **chạy** 2,92 · **lời** 5,33 · **máy** 8,94 · **bốn** 11,39 · **cao** 13,09 · **bỏ** 14,67 · **tràn** 16,92 · **cả** 18,77 · **leo** 22,76 · **giữ** 28,87 · **còn** 29,85.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
water 0,10 · pop 2,92 · sting 5,33 · jet 8,94 · wave 13,09 · wave 16,72 · crash 18,77 · steps 22,76 · ting 28,87 · wave 29,85 · rewind 31,63

Giọng xong khoảng 30,63 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Biển rút cạn, vì sao phải chạy?". Bình luận ghim: "Thấy biển tự nhiên rút cạn, bạn làm gì đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn
- NOAA/NWS: ngoài biển sâu sóng thần nhanh hơn 500 dặm/giờ (~800 km/h), cỡ máy bay; vào nước nông còn khoảng 20–30 dặm/giờ (32–48 km/h) và cao lên.
- National Geographic: năm 2004 nhiều người chết vì ra bãi xem biển rút. NWS: chạy lên chỗ cao hoặc vào sâu trong đất liền; lên tầng cao chỉ là cách cuối khi không kịp.
- "Sóng sau có thể to hơn sóng đầu": kiến thức phổ biến của NOAA, hôm 25/12 tra chưa thấy đúng câu này.

## Chỗ chưa chắc
- "Sóng sau có thể to hơn sóng đầu" là lời cảnh báo quen thuộc của ngành khí tượng, nhưng hôm 25/12 tra chưa thấy đúng câu này trên trang NOAA. Trong truyện chỉ kể đợt sau của anh Lem to hơn.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "sóng thần": 4 Short mới trên 20 nghìn view, cao nhất 1,7 triệu. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
