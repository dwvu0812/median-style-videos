# Short 95 — "Nếu Trái Đất ngừng quay, một ngày dài bao lâu?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 62,47 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: phanh gấp thì mọi thứ văng về phía đông → phanh từ từ thì nước biển dồn về hai cực → dọn nhà lên dải đất mới → Mặt Trời đứng yên, con chơi thật lâu → một ngày dài đúng một năm.
- Người nhỏ để lo: bé gái áo vàng, nơ đỏ.
- **Hết giả ở 34,89 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Trời sắp tối, con gái vẫn muốn… | 0,25 s | 8,80 s |
| 2. Trái Đất dừng. Nhưng mọi thứ trên… | 8,86 s | 18,22 s |
| 3. Thế nên bạn làm lại. Lần này… | 18,27 s | 23,04 s |
| 4. Nhưng Trái Đất vốn phình ra ở… | 23,09 s | 32,31 s |
| 5. Thế nên bạn dọn cả nhà lên… | 32,36 s | 38,61 s |
| 6. Lâu quá. Một tuần sau, trời vẫn… | 38,66 s | 49,30 s |
| 7. Bên nắng, đất nóng rẫy. Bên đêm,… | 49,35 s | 53,73 s |
| 8. Còn điều con xin thì Trái Đất… | 53,78 s | 61,57 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/95-trai-dat-ngung-quay-short/script.txt videos/95-trai-dat-ngung-quay-short/audio/ videos/95-trai-dat-ngung-quay-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/95-trai-dat-ngung-quay-short/animation.html videos/95-trai-dat-ngung-quay-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **muốn** 1,60 · **cái** 7,28 · **kéo** 8,10 · **gần** 12,84 · **văng** 16,95 · **thật** 20,16 · **phình** 23,86 · **chảy** 28,45 · **một** 30,50 · **vùng** 33,56 · **ổn** 34,89 · **thật** 37,61 · **vẫn** 40,31 · **đi** 44,25 · **một** 46,53 · **nóng** 50,18 · **đóng** 51,79 · **nhả** 52,81 · **hai** 58,55 · **chờ** 59,94.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
evening-birds 0,05 · ball-bounce 1,60 · metal-creak 7,28 · brake-screech 8,10 · whoosh 12,84 · rumble 14,80 · crash 16,95 · slow-creak 20,16 · stretch 23,86 · water-rush 28,45 · ting 30,50 · cart-wheels 33,56 · calm-chord 34,89 · ball-bounce 37,61 · cicadas 40,31 · whoosh-soft 44,25 · low-hit 46,53 · sizzle 50,18 · ice-crack 51,79 · lever-clunk 52,81 · tick 58,55 · soft-piano 59,94 · rewind 61,57

Giọng xong khoảng 60,57 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Nếu Trái Đất ngừng quay, một ngày dài bao lâu?".
- Bình luận ghim: "Nếu ngày dài thêm một giờ, bạn dùng giờ đó làm gì?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Esri, Witold Fraczek ('If the Earth Stood Still', ArcUser 2010): hết quay, nước biển dồn về hai cực, lộ ra một dải lục địa quanh xích đạo. NASA: ở xích đạo mặt đất quay khoảng 1.670 km/giờ. WorldAtlas, Gizmodo: không tự quay mà vẫn đi quanh Mặt Trời thì một ngày dài một năm, sáu tháng sáng, sáu tháng tối. NASA: lực triều của Mặt Trăng làm ngày dài thêm khoảng 1,7–1,8 phần nghìn giây mỗi thế kỷ.

## Chỗ chưa chắc
- Bản đồ "nước dồn về hai cực" là mô hình máy tính của Esri (2010), không phải dự báo.
- "Một ngày dài một năm" đúng khi Trái Đất không tự quay so với các sao mà vẫn đi quanh Mặt Trời.
- Tốc độ quay 1.670 km/giờ là ở xích đạo; ở Việt Nam khoảng 1.500–1.650 km/giờ.
- Ngày dài thêm 1,7–1,8 phần nghìn giây mỗi thế kỷ là mức trung bình dài hạn; từng năm lên xuống thất thường.
- Không có cái phanh nào như vậy; đây là thí nghiệm tưởng tượng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "trái đất ngừng quay" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 29K; Short cũ 1,9 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
