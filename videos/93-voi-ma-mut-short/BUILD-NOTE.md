# Short 93 — "Hồi sinh voi ma mút, con gì sẽ ra đời?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 65,67 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: xác trong băng nhưng tế bào hỏng → lấy bản thiết kế thì nó vỡ vụn → ghép theo voi châu Á, sửa gen → cần voi mẹ mang thai 22 tháng → voi con ra đời → nó không có đàn và phần lớn vẫn là voi châu Á.
- Người nhỏ để lo: bé trai ôm voi ma mút nhồi bông.
- **Hết giả ở 42,82 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai ôm con voi ma mút… | 0,25 s | 8,48 s |
| 2. Bạn tới vùng băng Siberia, đào được… | 8,54 s | 15,88 s |
| 3. Thế nên bạn chỉ lấy bản thiết… | 15,93 s | 23,74 s |
| 4. Thế nên bạn ghép các mảnh lại,… | 23,79 s | 37,14 s |
| 5. Nhưng phôi thì cần một bà mẹ.… | 37,19 s | 42,42 s |
| 6. Giờ thì ổn cả rồi. Một con… | 42,47 s | 45,65 s |
| 7. Cho đến khi nó đứng ngơ ngác… | 45,70 s | 56,11 s |
| 8. Bạn dắt nó về cho con. Voi… | 56,16 s | 64,75 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/93-voi-ma-mut-short/script.txt videos/93-voi-ma-mut-short/audio/ videos/93-voi-ma-mut-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/93-voi-ma-mut-short/animation.html videos/93-voi-ma-mut-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **con** 0,77 · **khoảng** 5,60 · **mang** 7,26 · **một** 10,19 · **hỏng** 14,98 · **bản** 16,81 · **mảnh** 22,84 · **voi** 27,08 · **lông** 30,08 · **những** 35,65 · **một** 39,41 · **hai** 41,13 · **ổn** 42,82 · **đầy** 44,28 · **đứng** 46,38 · **không** 51,99 · **voi** 55,08 · **mặc** 60,84 · **hơn** 62,97.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · squeak-toy 0,77 · low-wind 5,60 · ting 7,26 · pickaxe-ice 8,59 · ice-crack 10,19 · glass-crack 14,98 · shimmer 16,81 · shatter 22,84 · elephant-trumpet 27,08 · pop 30,08 · pop 30,68 · pop 31,28 · squeak 35,65 · footsteps-heavy 39,41 · calendar-flip 41,13 · calm-chord 42,82 · baby-elephant 44,28 · cold-wind 46,38 · ghost-whoosh 51,99 · soft-thud 55,08 · ting 60,84 · soft-piano 62,97 · rewind 64,75

Giọng xong khoảng 63,76 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Hồi sinh voi ma mút, con gì sẽ ra đời?".
- Bình luận ghim: "Theo bạn, có nên hồi sinh voi ma mút không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Vartanyan và cộng sự (đảo Wrangel): đàn voi ma mút cuối cùng chết khoảng 4.000 năm trước. MIT Technology Review, Scientific American, TechCrunch (4/3/2025): Colossal Biosciences sửa gen chuột theo gen ma mút, tạo 'chuột lông xù'; mục tiêu voi con vào cuối 2028 nhờ voi châu Á mang thai; voi mang thai khoảng 22 tháng; giữa voi và ma mút còn hàng trăm chỗ khác nhau trong DNA (David Gold, UC Davis). Nhân bản cần nhân tế bào còn nguyên; DNA cổ luôn gãy vụn (chung của ngành DNA cổ). Voi con học từ đàn do voi cái đầu đàn dẫn (sinh học voi).

## Chỗ chưa chắc
- Chưa có con voi nào như vậy ra đời. Công ty Colossal nói mục tiêu cuối 2028; nhiều nhà khoa học nghi ngờ mốc này.
- "Mấy chục nghìn năm": xác trong băng thường 10–40 nghìn năm tuổi. Đàn cuối cùng (đảo Wrangel) chết khoảng 4.000 năm trước.
- Năm 2019 nhóm Nhật–Nga thấy nhân tế bào ma mút Yuka còn nhúc nhích trong trứng chuột nhưng không phân chia. Lời nói "hỏng hết" là nói gọn.
- "Phần lớn vẫn là voi châu Á": kế hoạch chỉ sửa vài chục tới vài trăm chỗ trong gen.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "hồi sinh voi ma mút" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 2,6 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
