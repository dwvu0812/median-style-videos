# Short 96 — "Nguyên tử toàn chỗ trống, sao bạn không đi xuyên tường được?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 67,27 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: bước tới thì cộp → nguyên tử trống nhưng điện đẩy nhau → lao nhanh thì bị đẩy mạnh hơn → hạt nhỏ là sóng, chui qua vách được → thử mãi sẽ qua → số hạt quá nhiều, thử tới hết tuổi vũ trụ cũng chưa trúng.
- Người nhỏ để lo: mèo con kẹt sau tường, bé gái cầm sách.
- **Hết giả ở 39,92 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Mèo con kêu sau bức tường nhà… | 0,25 s | 8,74 s |
| 2. Sách nói đúng. Nếu hạt nhân nguyên… | 8,79 s | 19,90 s |
| 3. Thế nên bạn lùi lại, lấy đà,… | 19,95 s | 28,36 s |
| 4. Thế nên bạn tìm đường khác. Ở… | 28,41 s | 39,52 s |
| 5. Giờ thì ổn cả rồi. Một hạt… | 39,57 s | 44,34 s |
| 6. Cho đến khi bạn đếm. Số hạt… | 44,38 s | 53,69 s |
| 7. Bạn đi gọi thợ khoá.… | 53,74 s | 55,15 s |
| 8. Mèo con chạy ra, nằm sưởi trong… | 55,20 s | 66,36 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/96-di-xuyen-tuong-short/script.txt videos/96-di-xuyen-tuong-short/audio/ videos/96-di-xuyen-tuong-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/96-di-xuyen-tuong-short/animation.html videos/96-di-xuyen-tuong-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **sau** 0,77 · **gần** 4,71 · **bước** 7,39 · **hạt** 10,93 · **ngoài** 13,46 · **đẩy** 17,46 · **lao** 21,71 · **ôm** 25,07 · **bị** 27,50 · **một** 32,63 · **chui** 35,50 · **ghi** 37,88 · **ổn** 39,92 · **cũng** 43,18 · **đếm** 45,08 · **số** 46,87 · **chưa** 52,40 · **gọi** 54,07 · **chui** 60,92 · **chưa** 64,34.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · kitten-meow 0,77 · lock-rattle 2,00 · page-flip 4,71 · footsteps 7,39 · bonk 8,01 · pop 10,93 · whirr 13,46 · magnet-repel 17,46 · run-steps 21,71 · crash-bonk 22,27 · ouch-squeak 25,07 · ting 27,50 · shimmer 32,63 · blip 35,50 · camera-click 37,88 · calm-chord 39,92 · bonk-fast 43,18 · counter-ticks 45,08 · twinkle 46,87 · low-hit 52,40 · lock-click 54,07 · kitten-meow 55,55 · warm-swell 60,92 · soft-piano 64,34 · rewind 66,36

Giọng xong khoảng 65,36 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nguyên tử toàn chỗ trống, sao bạn không đi xuyên tường được?".
- Bình luận ghim: "Hồi nhỏ bạn có thử đi xuyên tường không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Vật lý phổ thông và đại cương: hạt nhân nhỏ hơn nguyên tử khoảng 100.000 lần (hạt đậu giữa sân bóng); vật rắn không xuyên qua nhau vì electron đẩy nhau và nguyên lý loại trừ Pauli; hiệu ứng đường hầm lượng tử là có thật. Bộ nhớ flash ghi và xoá bằng cách cho electron chui hầm qua lớp cách điện (Fowler–Nordheim). Phản ứng nhiệt hạch trong lõi Mặt Trời (khoảng 15 triệu độ) cần hiệu ứng đường hầm mới xảy ra (Gamow 1928). Cơ thể người có khoảng 7 × 10²⁷ nguyên tử, nhiều hơn ước tính số sao trong vũ trụ nhìn thấy (10²²–10²⁴).

## Chỗ chưa chắc
- Vật rắn không xuyên nhau vì hai thứ: lực đẩy điện và nguyên lý loại trừ Pauli. Lời chỉ nói "điện cùng loại thì đẩy nhau" cho gọn.
- Xác suất cả người chui hầm qua tường: không có con số chuẩn, chỉ biết nhỏ tới mức coi như không. Lời nói "chưa trúng một lần", không nêu số.
- "Thẻ nhớ ghi hình bằng cách đó": đúng cho bộ nhớ flash (electron chui qua lớp cách điện).
- "Mỗi giây có vô số hạt": trong lõi Mặt Trời khoảng 10³⁸ phản ứng mỗi giây, đều cần hiệu ứng đường hầm.
- Chữ "electron" viết nguyên trong lời; nghe lại xem máy đọc có đúng không.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "đi xuyên qua tường" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 539K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
