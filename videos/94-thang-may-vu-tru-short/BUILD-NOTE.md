# Short 94 — "Thang máy lên vũ trụ: vì sao chưa ai xây?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 65,23 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: xây tháp thì chân tháp không gánh nổi → treo dây từ trạm 36.000 km → dây thép tự đứt → cần ống nano các bon + đối trọng → trên giấy thì xong → sợi dài nhất mới nửa mét.
- Người nhỏ để lo: bà nội 80 tuổi, tim yếu.
- **Hết giả ở 38,25 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Bà nội tám mươi tuổi chỉ ước… | 0,25 s | 8,06 s |
| 2. Bạn xây một cái tháp. Nhưng tháp… | 8,11 s | 16,06 s |
| 3. Thế nên bạn làm ngược lại: treo… | 16,11 s | 25,88 s |
| 4. Nhưng sợi dây phải tự gánh sức… | 25,93 s | 34,58 s |
| 5. Bạn kéo dây ra xa thêm, buộc… | 34,63 s | 42,27 s |
| 6. Cho đến khi bạn đi mua dây.… | 42,32 s | 49,15 s |
| 7. Thế là bạn đưa bà lên một… | 49,20 s | 57,19 s |
| 8. Bà nhìn rất lâu. Cái thang máy… | 57,24 s | 64,33 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/94-thang-may-vu-tru-short/script.txt videos/94-thang-may-vu-tru-short/audio/ videos/94-thang-may-vu-tru-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/94-thang-may-vu-tru-short/animation.html videos/94-thang-may-vu-tru-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **một** 1,49 · **tên** 4,80 · **một** 6,28 · **một** 8,46 · **chưa** 12,87 · **một** 14,83 · **treo** 17,48 · **ba** 20,43 · **đứng** 24,43 · **gánh** 26,84 · **tự** 29,63 · **nhẹ** 31,46 · **một** 36,13 · **ổn** 38,25 · **khoảng** 41,03 · **mua** 43,17 · **khoảng** 46,33 · **một** 50,20 · **ba** 53,41 · **cong** 55,87 · **không** 61,98 · **vũ** 62,73.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
evening-birds 0,05 · soft-chime 1,49 · rocket-roar 4,80 · ting 6,28 · bricks 8,46 · creak 12,87 · whoosh-up 14,83 · rope-drop 17,48 · pop 20,43 · click 24,43 · strain 26,84 · cable-snap 29,63 · shimmer 31,46 · thud 36,13 · calm-chord 38,25 · lift-hum 41,03 · shop-bell 43,17 · sad-trombone-soft 46,33 · gas-hiss 50,20 · wind-thin 53,41 · wonder-pad 55,87 · soft-piano 61,98 · rewind 64,33

Giọng xong khoảng 63,33 s, hình còn khoảng 1,90 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Thang máy lên vũ trụ: vì sao chưa ai xây?".
- Bình luận ghim: "Nếu có thang máy lên vũ trụ, bạn có đi không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
IEEE Spectrum ('How to build a space elevator from scratch'): dây thép, Kevlar hay ống nano các bon tốt nhất hiện nay đều tự đứt; ống nano các bon dài nhất dựng lên chưa tới đầu gối đứa trẻ (kỷ lục khoảng nửa mét, Đại học Thanh Hoa 2013); buồng thang leo khoảng một tuần. NASA: quỹ đạo địa tĩnh cao 35.786 km; ranh giới vũ trụ quy ước 100 km. Burj Khalifa cao 828 m. Chiều dài tự đứt của thép khoảng 20–30 km (số phổ thông, chưa tra sách vật liệu). Khí cầu tầng bình lưu chở người lên khoảng 30 km (các chuyến bay thử của World View, Space Perspective).

## Chỗ chưa chắc
- Kỷ lục ống nano các bon "khoảng nửa mét" là theo Đại học Thanh Hoa 2013 và cách tả của IEEE; có thể đã có sợi dài hơn mà chưa tra được.
- "Dây thép dài vài chục cây số là tự đứt": số phổ thông 20–30 km, CHƯA tra sách vật liệu.
- "Khoảng một tuần" tuỳ tốc độ buồng thang (200 km/giờ thì mất 7,5 ngày tới 36.000 km).
- Khí cầu chở khách lên 30 km mới bay thử, chưa chở khách đều; người 80 tuổi tim yếu có đi được không thì chưa ai nói. Đây là truyện.
- Ở 30 km chưa phải vũ trụ (ranh giới quy ước 100 km); lời nói rõ "không cần lên tới vũ trụ".
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "thang máy vũ trụ" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 48K; Short cũ 1,5 triệu). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
