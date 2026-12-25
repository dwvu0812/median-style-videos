# Short 90 — "Sống trên Mặt Trăng: một đêm dài bao lâu?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 56,97 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: không có không khí → lều kín thì ban ngày hơn 100 độ → lấp đất lên nóc thì bụi sắc lọt vào → buồng giũ bụi → ngủ ba giấc trời vẫn tối.
- Người nhỏ để lo: bé trai đội mũ phi hành gia nhỏ.
- **Hết giả ở 30,99 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai xin bạn một điều: ngủ… | 0,25 s | 7,18 s |
| 2. Thế nên bạn dựng một căn lều… | 7,23 s | 14,68 s |
| 3. Thế nên bạn lấp đất Mặt Trăng… | 14,73 s | 25,91 s |
| 4. Thế nên bạn làm thêm một buồng… | 25,96 s | 30,59 s |
| 5. Giờ thì ổn cả rồi. Mặt Trời… | 30,64 s | 36,06 s |
| 6. Con ngủ một giấc, dậy: trời vẫn… | 36,11 s | 43,71 s |
| 7. Vì Mặt Trăng quay rất chậm. Một… | 43,76 s | 49,10 s |
| 8. Bạn bế con lên tàu về, trước… | 49,15 s | 56,07 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/90-ngu-tren-mat-trang-short/script.txt videos/90-ngu-tren-mat-trang-short/audio/ videos/90-ngu-tren-mat-trang-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/90-ngu-tren-mat-trang-short/animation.html videos/90-ngu-tren-mat-trang-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 1,79 · **không** 5,56 · **một** 7,95 · **hơn** 13,46 · **lấp** 15,26 · **sắc** 19,94 · **ngứa** 24,38 · **một** 26,86 · **tia** 29,56 · **ổn** 30,99 · **Trái** 34,12 · **trời** 37,56 · **vẫn** 39,21 · **âm** 40,83 · **cạn** 42,83 · **gần** 45,70 · **hai** 47,90 · **ba** 53,11 · **vẫn** 54,22.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
space-hum 0,05 · pop 1,79 · twinkle 3,17 · alarm-soft 5,56 · inflate 7,95 · pump 8,93 · sizzle 13,46 · shovel 15,26 · glass-clink 19,94 · dust 20,94 · sneeze 24,38 · airlock-hiss 26,86 · zap-soft 29,56 · calm-chord 30,99 · wind-down 31,55 · soft-piano 34,12 · snore 36,26 · low-hit 37,56 · snore 38,39 · low-hit 39,21 · ice-crack 40,83 · low-battery 42,83 · whoosh-slow 45,70 · tick-row 47,90 · footsteps 49,30 · ting 53,11 · silence 54,22 · rewind 56,07

Giọng xong khoảng 55,07 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Sống trên Mặt Trăng: một đêm dài bao lâu?".
- Bình luận ghim: "Bạn có dám ngủ một đêm dài hai tuần không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA Apollo Lunar Surface Journal và UCF CLASS: chỗ Apollo 17 đo ban ngày khoảng 137 độ C, ban đêm khoảng âm 170 độ C. NASA (Moon dust): bụi Mặt Trăng sắc, bám, phi hành gia Apollo hít vào bị ngứa mũi, cay mắt, gọi là 'sốt cỏ khô Mặt Trăng'. Một ngày đêm trên Mặt Trăng dài 29,5 ngày Trái Đất, nên đêm dài gần 15 ngày. Lớp đất phủ dày chắn được bức xạ (NASA).

## Chỗ chưa chắc
- Nhiệt độ Mặt Trăng tuỳ chỗ đo: Apollo 15 khoảng 101 và âm 181 độ, Apollo 17 khoảng 137 và âm 170 độ. Lời nói "hơn một trăm độ" và "âm một trăm bảy mươi độ".
- Nguồn không thống nhất phi hành gia nào bị 'sốt cỏ khô Mặt Trăng' (Schmitt hay Cernan), nên lời chỉ nói "các phi hành gia A pô lô".
- "Gần ba mươi ngày" là một ngày đêm trên Mặt Trăng (29,5 ngày). Đêm dài gần 15 ngày, lời làm tròn "hai tuần".
- Chưa ai ở qua một đêm Mặt Trăng; các chuyến Apollo đều đáp vào buổi sáng Mặt Trăng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "sống trên mặt trăng" MẠNH (4 Short mới từ 20 nghìn view, cao nhất 75K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
