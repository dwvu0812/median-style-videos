# Short 97 — "Tơ nhện bền hơn thép, sao không ai dệt áo?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 64,57 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: nuôi chung thì nhện ăn thịt nhau → nuôi riêng, kéo tay thì 1,2 triệu con và 8 năm mới được một tấm áo → cấy gen vào dê thì sợi kéo bằng máy yếu → nhờ con tằm có sẵn vòi kéo sợi → dệt xong, gặp mưa thì áo co rút.
- Người nhỏ để lo: bé trai xin bố dệt áo tơ nhện.
- **Hết giả ở 44,67 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai nhặt được một sợi tơ… | 0,25 s | 10,14 s |
| 2. Nhưng nhện không phải tằm. Nhốt chung… | 10,19 s | 15,55 s |
| 3. Thế nên bạn nuôi riêng mỗi con… | 15,60 s | 23,84 s |
| 4. Thế nên bạn bỏ nhện. Bạn lấy… | 23,89 s | 36,04 s |
| 5. Thế nên bạn nhờ một con vật… | 36,09 s | 44,27 s |
| 6. Giờ thì ổn cả rồi. Bạn dệt… | 44,32 s | 49,10 s |
| 7. Cho đến khi trời đổ mưa. Tơ… | 49,15 s | 55,21 s |
| 8. Bạn cởi vội áo cho con. Giờ… | 55,26 s | 63,67 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/97-to-nhen-short/script.txt videos/97-to-nhen-short/audio/ videos/97-to-nhen-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/97-to-nhen-short/animation.html videos/97-to-nhen-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 1,01 · **hứa** 7,34 · **nuôi** 8,78 · **ăn** 12,26 · **một** 14,30 · **mỗi** 16,54 · **một** 20,34 · **một** 22,56 · **dê** 26,71 · **yếu** 31,68 · **cái** 33,55 · **con** 38,60 · **sợi** 43,21 · **ổn** 44,67 · **vừa** 47,21 · **đổ** 49,87 · **co** 51,33 · **con** 57,22 · **khô** 61,70.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
birds 0,05 · string-pluck 1,01 · page-flip 3,17 · ting 7,34 · glass-tap 8,78 · chomp-fast 12,26 · burp 14,30 · jars-clink 16,54 · reel-whirr 17,94 · counter-ticks 20,34 · shimmer 22,56 · blip 24,55 · goat-bleat 26,71 · milk-squirt 27,91 · machine-hum 29,08 · snap 31,68 · magnify-pop 33,55 · pop 38,60 · blip 40,54 · shimmer 43,21 · calm-chord 44,67 · kid-laugh 47,21 · rain-start 49,87 · stretch-creak 51,33 · squeak 52,80 · cloth-pop 55,51 · toy-squeak 57,22 · ting 58,56 · soft-piano 61,70 · rewind 63,67

Giọng xong khoảng 62,67 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Tơ nhện bền hơn thép, sao không ai dệt áo?".
- Bình luận ghim: "Bạn có dám mặc áo dệt từ tơ nhện không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Bảo tàng V&A (Golden Spider Silk, 2012): tấm áo choàng dệt từ tơ của khoảng 1,2 triệu con nhện vàng Madagascar, làm trong khoảng 8 năm. Nhện ăn thịt nhau khi nuôi chung nên không nuôi kiểu tằm được (lý do chung của ngành). Lazaris và cộng sự, Science 2002 (Nexia Biotechnologies): dê mang gen tơ nhện, sữa có đạm tơ, sợi kéo ra yếu hơn tơ thật (TỪ TRÍ NHỚ, chưa tra lại). Mi và cộng sự, tạp chí Matter 2023 (Đại học Đông Hoa): tằm biến đổi gen nhả sợi tơ nhện nguyên vẹn (TỪ TRÍ NHỚ, chưa tra lại). Hiện tượng siêu co (supercontraction): tơ kéo của nhện gặp độ ẩm trên khoảng 70% thì co lại 40–60% chiều dài nếu không bị giữ (bài tổng quan RSC Advances 2015, arXiv 2021).

## Chỗ chưa chắc
- Chuyện dê (Nexia, 2002) và tằm mang gen nhện (Đại học Đông Hoa, 2023) viết từ trí nhớ, hôm nay CHƯA tra lại được bài gốc. Nếu cần chắc, tra "Lazaris 2002 Science spider silk" và "Mi 2023 Matter spider silk silkworm".
- Tấm áo choàng V&A: nguồn ghi "khoảng 1,2 triệu" hoặc "hơn một triệu" con nhện; thời gian "khoảng 8 năm" (có nguồn tách 4 năm cho tấm khăn trước). Lời nói "hơn một triệu con nhện, tám năm".
- Tơ co 40–60% là số đo trên SỢI tơ kéo tự do, ở độ ẩm trên khoảng 70%. Chưa ai đo một cái áo dệt từ tơ nhện gặp mưa co bao nhiêu. Lời nói "có thể ngắn đi một nửa".
- "Bền hơn thép" là so cùng cân nặng (hoặc cùng độ dày thì ngang thép tốt, nhưng dai hơn nhiều). Lời không nói rõ so kiểu nào.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Cận cảnh vòi kéo sợi của nhện là một khối vàng có sọc, phải đọc nhãn mới hiểu.
- Khung cuối: bé và gấu bông lệch phải khoảng 80 điểm ảnh so với khung đầu.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "tơ nhện" MẠNH (11 Short mới từ 20 nghìn view, cao nhất 1,1 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
