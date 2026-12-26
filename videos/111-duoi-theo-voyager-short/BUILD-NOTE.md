# Short 111 — "Đuổi theo tàu Voyager, bao giờ bạn bắt kịp?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,57 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: Voyager đi trước gần 50 năm, xa một ngày ánh sáng → chưa tàu nào rời Mặt Trời nhanh hơn nó, vì nó mượn đà hành tinh → chế buồm nắng nhanh gấp đôi thì vẫn mất 50 năm → ngủ suốt chuyến → kịp, nhưng tàu đã tắt, sao kế tiếp còn 40.000 năm → ảnh gửi về, người mở là con trai tóc bạc.
- Người nhỏ để lo: bé trai muốn dán bức vẽ nhà mình lên đĩa vàng.
- **Hết giả ở 41,59 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con trai đọc về tàu Voyager. Nó… | 0,25 s | 10,53 s |
| 2. Nhưng Voyager đã chạy trước bạn gần… | 10,58 s | 18,18 s |
| 3. Thế nên bạn cần con tàu nhanh… | 18,23 s | 28,95 s |
| 4. Thế nên bạn chế một cánh buồm… | 29,00 s | 37,84 s |
| 5. Thế nên bạn ngủ suốt chuyến đi.… | 37,89 s | 43,96 s |
| 6. Nó tối om và im lặng: pin… | 44,01 s | 52,45 s |
| 7. Bạn chụp một tấm ảnh, gửi về… | 52,50 s | 59,52 s |
| 8. Ông ấy nhìn tấm ảnh, thấy bức… | 59,57 s | 67,66 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/111-duoi-theo-voyager-short/script.txt videos/111-duoi-theo-voyager-short/audio/ videos/111-duoi-theo-voyager-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/111-duoi-theo-voyager-short/animation.html videos/111-duoi-theo-voyager-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **tàu** 0,95 · **một** 2,01 · **bức** 6,98 · **lên** 9,65 · **sáu** 13,31 · **trọn** 16,73 · **rời** 21,04 · **mượn** 23,21 · **hơn** 26,65 · **một** 29,70 · **năm** 36,42 · **ngủ** 38,42 · **ổn** 41,59 · **trước** 42,94 · **tối** 44,17 · **phía** 48,45 · **bốn** 50,98 · **gửi** 53,67 · **một** 57,07 · **năm** 65,47 · **cuộc** 66,01.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
room-tone-warm 0,05 · page-turn 0,95 · shimmer-gold 2,01 · ting 5,28 · paper-rustle 6,98 · rocket-launch 9,65 · low-hit 10,83 · whoosh-fast 13,31 · light-zip 16,73 · clock-tick-fast 17,03 · engine-strain 18,57 · sad-trombone-soft 21,04 · swoosh-swing 23,21 · swoosh-swing 24,61 · chime-row 25,61 · low-hit 26,65 · sail-unfurl 29,70 · warm-swell 31,07 · whoosh-up 32,09 · clock-tick-fast 32,88 · bell-hit 36,42 · pod-hiss 38,42 · snore-soft 39,02 · pod-open 40,53 · calm-chord 41,59 · radar-ping 42,94 · silence-drop 44,17 · tape-stick 46,81 · space-wind 48,45 · deep-boom 50,98 · camera-shutter 53,05 · signal-beep 53,67 · clock-tick-fast 55,00 · mail-ding 57,07 · soft-piano 59,82 · room-tone-warm 62,68 · warm-swell 65,47 · rewind 67,66

Giọng xong khoảng 66,66 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Đuổi theo tàu Voyager, bao giờ bạn bắt kịp?".
- Bình luận ghim: "Nếu được gửi một thứ lên Voyager, bạn gửi gì?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
NASA/JPL ('Voyager 1 makes history, reaching one light-day from Earth'), EarthSky, Space.com: ngày 18/11/2026 Voyager 1 cách Trái Đất đúng một ngày ánh sáng (25,9 tỷ km, 173 đơn vị thiên văn), sau 49 năm 2 tháng bay; tốc độ khoảng 61.000 km/giờ; phần lớn máy đo đã tắt. Phóng ngày 5/9/1977, mang Đĩa Vàng (tiếng nói, âm nhạc, 115 hình ảnh). Voyager 1 mượn đà sao Mộc (1979) và sao Thổ (1980); các hành tinh ngoài xếp thuận như thế khoảng 175–176 năm một lần (NASA; TỪ TRÍ NHỚ). Khoảng 40.000 năm nữa nó đi qua cách sao Gliese 445 khoảng 1,6 năm ánh sáng (NASA; TỪ TRÍ NHỚ). Tự tính: Voyager đi trước 49 năm; đuổi nhanh gấp đôi thì mất thêm 49 năm; lúc đó nó cách Trái Đất khoảng hai ngày ánh sáng.

## Chỗ chưa chắc
- "Hơn một trăm bảy mươi năm mới có một lần" (các hành tinh ngoài xếp thuận) và "bốn mươi nghìn năm" tới gần sao Gliese 445 viết từ trí nhớ theo NASA, hôm nay chưa tra lại.
- Buồm nắng nhanh gấp đôi Voyager (khoảng 34 km/giây) chưa ai làm được; mới có đề xuất trên giấy. Ngủ 50 năm cũng là bịa.
- "Pin đã cạn từ lâu": nguồn điện của Voyager yếu dần mỗi năm, dự kiến không đủ chạy máy đo nào sau khoảng đầu những năm 2030. Tới năm 2076 thì chắc chắn đã im.
- "Tín hiệu bay hai ngày" là tự tính: lúc bắt kịp, Voyager đã bay khoảng 98 năm, tức xa khoảng hai ngày ánh sáng.
- "Chưa con tàu nào rời xa Mặt Trời nhanh hơn Voyager": đúng với tốc độ thoát khỏi hệ Mặt Trời (khoảng 17 km/giây). Tàu Parker bay nhanh hơn nhiều nhưng chỉ khi lao sát Mặt Trời.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Nhãn "con trai bạn" chạm góc tấm áp phích.
- Nhãn "50 năm" ở cuối nằm sát chân bàn.
- Cảnh cận tấm ảnh (đầu câu 8) không có người, chỉ có tấm ảnh chuyển động.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "tàu Voyager" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 179K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
