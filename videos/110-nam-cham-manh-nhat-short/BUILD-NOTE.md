# Short 110 — "Nam châm mạnh nhất thế giới hút được gì?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 69,60 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: nam châm tủ lạnh quá yếu → nam châm đất hiếm kẹp tím tay → nam châm điện thì dây nóng đỏ → dây siêu lạnh, mạnh như máy chụp bệnh viện → mạnh tới kỷ lục hơn 45 tesla: hút hết đồ sắt, nhấc cả ếch → chìa khoá bằng đồng thau, không hút được.
- Người nhỏ để lo: bé trai làm rơi chìa khoá xuống giếng.
- **Hết giả ở 37,27 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai làm rơi chìa khoá nhà… | 0,25 s | 7,25 s |
| 2. Thế nên bạn mua nam châm đất… | 7,29 s | 14,53 s |
| 3. Thế nên bạn dùng nam châm điện:… | 14,58 s | 21,53 s |
| 4. Thế nên bạn dùng loại dây làm… | 21,58 s | 30,54 s |
| 5. Bạn làm mạnh hơn nữa, tới mức… | 30,59 s | 39,18 s |
| 6. Xô sắt, cuốc xẻng, cả cái xe… | 39,23 s | 52,36 s |
| 7. Còn chìa khoá vẫn nằm dưới đáy.… | 52,41 s | 58,88 s |
| 8. Bạn tắt máy, thả ếch về giếng,… | 58,93 s | 68,70 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/110-nam-cham-manh-nhat-short/script.txt videos/110-nam-cham-manh-nhat-short/audio/ videos/110-nam-cham-manh-nhat-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/110-nam-cham-manh-nhat-short/animation.html videos/110-nam-cham-manh-nhat-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **chìa** 0,97 · **cục** 2,62 · **yếu** 4,97 · **nam** 7,99 · **kẹp** 11,78 · **nằm** 13,67 · **nam** 15,30 · **nóng** 20,65 · **làm** 22,67 · **hút** 29,16 · **kỷ** 32,11 · **ổn** 37,27 · **lao** 41,17 · **một** 43,21 · **lơ** 47,83 · **vẫn** 52,98 · **đồng** 56,72 · **một** 61,11 · **móc** 67,25.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
yard-birds 0,10 · key-plop-water 0,97 · rope-creak 2,62 · sad-boing 4,97 · metal-ting 7,99 · magnet-snap 11,78 · ouch 11,93 · water-drip 13,67 · switch-click 15,30 · electric-hum 16,89 · electric-hum-rising 17,92 · sizzle 20,65 · freeze-crackle 22,67 · hospital-beep 26,63 · metal-crash 29,16 · power-up 32,11 · winch-lowering 35,50 · calm-chord 37,27 · big-switch-hum 38,15 · bucket-clang 39,23 · metal-clang 39,84 · bike-crash 40,74 · frog-ribbit-float 43,21 · paper-flip 44,56 · ting 47,83 · water-drop 48,87 · water-drip 52,98 · flashlight-click 53,85 · idea-ding 56,72 · power-down 58,98 · frog-plop 59,64 · rope-creak 61,11 · key-jingle 65,07 · soft-piano 67,25 · rewind 68,70

Giọng xong khoảng 67,70 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nam châm mạnh nhất thế giới hút được gì?".
- Bình luận ghim: "Bạn từng dùng nam châm để vớt thứ gì chưa?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Phòng thí nghiệm Từ trường cao Quốc gia Mỹ (MagLab), Nature 2019 (IEEE Spectrum, Physics World): kỷ lục từ trường liên tục 45,5 tesla, bằng cuộn siêu dẫn nhỏ. Cùng nguồn: nam châm tủ lạnh khoảng 0,01 tesla, nam châm đất hiếm nhỏ khoảng 0,2 tesla, máy chụp cộng hưởng từ khoảng 3 tesla. Berry và Geim 1997, 'Of flying frogs and levitrons' (Đại học Nijmegen): con ếch sống lơ lửng trong từ trường khoảng 16 tesla vì nước bị nam châm đẩy rất nhẹ (nghịch từ); giải Ig Nobel 2000. Nam châm siêu dẫn làm lạnh bằng heli lỏng ở khoảng âm 269 độ C. Đồng thau (đồng pha kẽm) không bị nam châm hút; chìa khoá nhà thường làm bằng đồng thau mạ.

## Chỗ chưa chắc
- Kỷ lục 45,5 tesla (2019) là của một cuộn thử nhỏ, lỗ giữa chỉ cỡ đầu ngón tay, và chỉ giữ được trong chốc lát. Nó không hút được xe đạp từ xa. Cảnh đó là bịa cho truyện.
- Con ếch năm 1997 lơ lửng ở khoảng 16 tesla, BÊN TRONG lòng ống nam châm, không phải bay lên khỏi giếng.
- "Gấp mấy nghìn lần nam châm tủ lạnh": tính với nam châm tủ lạnh khoảng 0,01 tesla (45,5 / 0,01 ≈ 4.500). Nguồn khác ghi nam châm tủ lạnh 0,005 tesla.
- Không phải chìa khoá nào cũng bằng đồng thau; có loại bằng thép mạ thì nam châm hút được. Lời nói "chìa khoá nhà làm bằng đồng thau".
- "Hút bay cả ghế sắt" ở máy chụp cộng hưởng từ là tai nạn có thật, từng làm chết người. Hình chỉ vẽ cái ghế.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Các cảnh cận (nam châm điện, bệnh viện, thẻ 1997, giọt nước) chỉ hiện chìa khoá trong một ô tròn nhỏ, không hiện cả giếng.
- Không có bố trong cảnh nam châm điện, bình lạnh và máy kỷ lục.
- Mấy cái đinh ở cảnh nam châm tủ lạnh rất nhỏ.
- Chữ tiêu đề màu trắng trên trời sáng (đọc được, có viền).
- Ở cuối, chìa khoá treo trên móc; bố không cầm nó.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "nam châm mạnh nhất" MẠNH (7 Short mới từ 20 nghìn view, cao nhất 11 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
