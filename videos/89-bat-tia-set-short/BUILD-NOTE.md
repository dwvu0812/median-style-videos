# Short 89 — "Bắt được một tia sét, nhà bạn sáng được bao lâu?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 60,90 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: dựng cột thì sét hiếm khi trúng → chờ được thì dây chảy → dây to + tụ điện thì phần lớn sức đã thành chớp và sấm → hứng phần còn lại → tính ra chỉ đủ 1–2 tháng.
- Người nhỏ để lo: bà ngoại, tóc búi bạc.
- **Hết giả ở 35,06 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Apollo, Siberia, electron, nano) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nhà bà ngoại lại mất điện. Ngoài… | 0,25 s | 8,00 s |
| 2. Bạn dựng một cột sắt thật cao.… | 8,05 s | 15,99 s |
| 3. Thế nên bạn chờ. Rồi sét đánh… | 16,04 s | 24,43 s |
| 4. Thế nên bạn thay dây to bằng… | 24,48 s | 33,27 s |
| 5. Bạn hứng được phần còn lại. Giờ… | 33,32 s | 37,52 s |
| 6. Cho đến khi bạn ngồi tính. Một… | 37,57 s | 46,61 s |
| 7. Trong khi đó, nắng rơi xuống mái… | 46,66 s | 52,57 s |
| 8. Sét mạnh thật, bà ạ. Nhưng nó… | 52,62 s | 59,99 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/89-bat-tia-set-short/script.txt videos/89-bat-tia-set-short/audio/ videos/89-bat-tia-set-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/89-bat-tia-set-short/animation.html videos/89-bat-tia-set-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **mất** 0,97 · **sáng** 2,69 · **một** 7,12 · **một** 8,42 · **chừng** 14,52 · **chờ** 16,56 · **chưa** 19,59 · **gấp** 21,22 · **chảy** 23,29 · **một** 26,70 · **ánh** 30,41 · **phần** 33,89 · **ổn** 35,06 · **sáng** 36,52 · **ngồi** 38,27 · **hai** 41,92 · **một** 43,82 · **mái** 48,08 · **mười** 50,58 · **ngày** 57,34 · **nhè** 58,37.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
rain 0,05 · power-off 0,97 · thunder 2,69 · ting 7,12 · clang 8,42 · thunder-far 9,99 · thunder 14,52 · clock-tick 16,56 · thunder-crack 17,37 · whoosh-slow 19,59 · sizzle 21,22 · drip 23,29 · thud 26,70 · thunder-roll 30,41 · electric-hum 33,89 · calm-chord 35,06 · switch-on 36,52 · chalk 38,27 · ting 41,92 · chalk 43,82 · power-off 44,99 · birds 48,08 · pop 50,58 · soft-piano 57,34 · silence 58,37 · rewind 59,99

Giọng xong khoảng 58,99 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Bắt được một tia sét, nhà bạn sáng được bao lâu?".
- Bình luận ghim: "Nhà bạn mỗi tháng dùng bao nhiêu số điện?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
National Geographic (trích NOAA): một tia sét mang khoảng 1 tỷ jun, dao động 0,1–30 tỷ; 1 tỷ jun ≈ 278 kWh. NOAA/NWS: kênh sét nóng khoảng 30.000 độ, gấp 5 lần mặt Mặt Trời; toà Empire State (381 m) trúng sét khoảng 25 lần mỗi năm. ScienceAlert: năng lượng xả trong vài phần triệu giây, không lưới điện nào hứng nổi. Tự tính: mái 30 m², nắng Việt Nam khoảng 4,6 kWh/m²/ngày, pin hiệu suất 20% → khoảng 27 kWh/ngày → 10 ngày ≈ 1 tia sét.

## Chỗ chưa chắc
- Năng lượng một tia sét dao động rất rộng: 0,1 tới 30 tỷ jun. Lời dùng mức 1 tỷ jun ≈ 280 số điện và nói "cỡ vừa".
- "Nhà bà dùng một hai tháng" giả định 150–250 số mỗi tháng.
- "Mười ngày nắng" là tự tính cho mái 30 m², nắng 4,6 kWh/m²/ngày, pin hiệu suất 20%. Mái nhỏ hơn hoặc trời mây thì lâu hơn.
- "Chưa tới một phần nghìn giây" là cho một cú phóng chính; cả tia sét có thể gồm vài cú, kéo dài vài phần mười giây.
- Dựng cột hứng sét rất nguy hiểm. Mô tả nên ghi: đừng thử.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "năng lượng tia sét" MẠNH (4 Short mới từ 20 nghìn view, cao nhất 343K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
