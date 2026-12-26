# Short 113 — "Bịt miệng núi lửa lại thì nó có hết phun không?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,20 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: đổ xi măng bịt miệng núi thì khí dồn lên, nút nứt → khoan lỗ xả khí thì trào ra như mở chai nước ngọt vừa lắc → thôi đụng vào núi, thả bom cho dòng đá rẽ hướng: không ăn thua (Hawaii 1935) → bơm nước biển làm nguội mặt trước (Iceland 1973): dừng → tro và khí nóng tràn xuống, không tường nào chặn.
- Người nhỏ để lo: bé gái ôm con mèo, nhà dưới chân núi.
- **Hết giả ở 44,12 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Ngọn núi sau làng bắt đầu nhả… | 0,25 s | 8,54 s |
| 2. Nhưng núi lửa phun vì bên dưới… | 8,59 s | 16,86 s |
| 3. Thế nên bạn làm ngược lại: khoan… | 16,91 s | 24,54 s |
| 4. Thế nên bạn thôi đụng vào ngọn… | 24,59 s | 34,57 s |
| 5. Thế nên bạn dùng nước. Năm một… | 34,62 s | 43,73 s |
| 6. Giờ thì ổn cả rồi. Dòng đá… | 43,77 s | 48,85 s |
| 7. Cho đến khi trời tối sầm giữa… | 48,90 s | 57,48 s |
| 8. Bạn bế con, ôm mèo, lên xe… | 57,53 s | 67,30 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/113-bit-nui-lua-short/script.txt videos/113-bit-nui-lua-short/audio/ videos/113-bit-nui-lua-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/113-bit-nui-lua-short/animation.html videos/113-bit-nui-lua-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **bắt** 0,99 · **bịt** 4,32 · **hứa** 5,69 · **đổ** 7,29 · **khí** 10,03 · **bắt** 15,80 · **khoan** 18,27 · **mở** 21,41 · **trào** 23,29 · **dòng** 26,87 · **thả** 28,77 · **vẫn** 32,92 · **nước** 35,34 · **nguội** 40,74 · **ổn** 44,12 · **dừng** 45,23 · **tối** 49,62 · **tro** 53,43 · **lên** 58,92 · **biết** 64,67 · **thật** 65,67.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
village-day-birds 0,10 · low-rumble 0,99 · child-ask 4,32 · ting 5,69 · truck-engine 6,04 · cement-pour 7,29 · whoosh 8,59 · bubbles-deep 10,03 · bottle-shake-fizz 11,60 · pressure-rising 12,80 · stone-crack 15,80 · drill-rock 18,27 · gas-hiss 20,18 · bottle-open-fizz 21,91 · big-blast 23,29 · lava-crackle 24,74 · low-rumble 26,87 · prop-plane-pass 28,77 · bomb-hit 29,67 · bomb-hit 30,07 · bomb-hit 30,47 · sad-trombone-soft 32,92 · water-hose-spray 35,34 · steam-hiss 35,64 · rock-cool-crackle 40,74 · calm-chord 44,12 · cat-meow 47,30 · deep-rumble-dark 49,62 · avalanche-roar 53,43 · low-hit 56,17 · running-steps 57,58 · car-door-engine-start 58,92 · car-drive-away 59,37 · soft-piano 64,67 · ding 65,67 · rewind 67,30

Giọng xong khoảng 66,30 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bịt miệng núi lửa lại thì nó có hết phun không?".
- Bình luận ghim: "Nhà bạn ở gần núi lửa thì bạn làm gì đầu tiên?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Cục Địa chất Mỹ (USGS, Open-File Report 97-724): núi lửa Eldfell trên đảo Heimaey, Iceland, phun từ tháng 1/1973; người dân bơm nước biển lên mặt trước dòng dung nham trong nhiều tháng, tạo một vách đá nguội, giữ được cảng; khoảng một phần ba thị trấn vẫn bị vùi. USGS Volcano Watch và Cục Công viên Quốc gia Mỹ: ngày 27/12/1935 máy bay quân đội thả bom lên dòng dung nham của núi Mauna Loa (Hawaii) đang chảy về phía Hilo; dòng chảy yếu dần và dừng khoảng sáu ngày sau; USGS nói không rõ bom có tác dụng gì, nhiều nhà địa chất nghi ngờ. Núi lửa phun do khí hoà tan trong đá nóng chảy nở ra khi áp suất giảm (ví dụ chai nước ngọt là của USGS). Dòng tro và khí nóng (dòng mạt vụn núi lửa) chạy hàng trăm km/giờ (USGS; TỪ TRÍ NHỚ).

## Chỗ chưa chắc
- Chưa ai thử đổ xi măng bịt miệng núi lửa hay khoan xả khí một ngọn núi sắp phun. Hai bước đầu là suy luận từ cách núi lửa phun (khí nở ra khi áp suất giảm).
- Hawaii 1935: dòng đá yếu dần và dừng khoảng sáu ngày sau khi thả bom. Người đề xuất cho là thành công; Cục Địa chất Mỹ nói không rõ, nhiều nhà địa chất nghi ngờ. Lời nói "vẫn chảy tiếp gần một tuần".
- Iceland 1973: bơm nước khoảng 5 tháng, giữ được cảng, nhưng khoảng một phần ba thị trấn vẫn bị vùi. Lời chỉ nói phần thành công.
- Không phải núi lửa nào cũng có dòng tro và khí nóng; loại phun êm như ở Hawaii thì chủ yếu là dòng đá chảy.
- "Nhanh hơn ô tô": dòng tro nóng chạy hàng trăm km/giờ, viết từ trí nhớ theo Cục Địa chất Mỹ.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Mảng đá trào ra ở sườn núi là một hình màu cam phẳng.
- Dòng đá trên đất bằng vẽ nhỏ so với người.
- Ở hình cuối, làng bị đám mây xám che một phần.
- Đám mây tro tới rất sát bố trước khi xe chạy.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "núi lửa phun trào" MẠNH (3 Short mới từ 20 nghìn view, cao nhất 534K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
