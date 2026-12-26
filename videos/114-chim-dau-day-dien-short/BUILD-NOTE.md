# Short 114 — "Sao chim đậu dây điện không bị giật?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 66,73 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: định trèo thang lấy diều → đứng thang chạm đất thì điện có lối qua người → găng rửa bát không chịu nổi 22.000 vôn → sào tre ẩm vẫn dẫn điện → làm như chim, xuống từ trực thăng, chỉ chạm một dây → ngồi được trên dây nhưng không xuống được.
- Người nhỏ để lo: bé trai có con diều mắc dây điện.
- **Hết giả ở 43,87 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Diều của con trai mắc lên dây… | 0,25 s | 8,55 s |
| 2. Con chim không sao vì hai chân… | 8,60 s | 17,02 s |
| 3. Còn bạn đứng trên thang, thang chạm… | 17,07 s | 25,06 s |
| 4. Nhưng dây ngoài đường mang điện hai… | 25,11 s | 34,57 s |
| 5. Thế nên bạn làm y như chim:… | 34,62 s | 43,47 s |
| 6. Giờ thì ổn cả rồi. Bạn ngồi… | 43,52 s | 47,72 s |
| 7. Rồi bạn nhìn xuống. Xuống bằng cách… | 47,77 s | 56,55 s |
| 8. May là bạn mới chỉ nghĩ, chưa… | 56,59 s | 65,82 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/114-chim-dau-day-dien-short/script.txt videos/114-chim-dau-day-dien-short/audio/ videos/114-chim-dau-day-dien-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/114-chim-dau-day-dien-short/animation.html videos/114-chim-dau-day-dien-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **mắc** 0,99 · **đậu** 3,17 · **dựng** 5,93 · **cùng** 10,41 · **lối** 12,70 · **đất** 18,72 · **xuyên** 21,89 · **găng** 23,66 · **hai** 26,33 · **đánh** 30,21 · **cây** 31,80 · **trực** 37,52 · **bộ** 41,91 · **ổn** 43,87 · **con** 46,72 · **xuống** 48,31 · **cột** 50,62 · **bay** 54,65 · **điện** 59,62 · **hai** 63,82 · **cùng** 64,17.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
street-day-birds 0,10 · kite-flap 0,99 · birds-chirp 3,17 · ladder-clack 5,93 · think-pop 7,67 · whoosh-soft 8,55 · ting 10,41 · electric-hum 12,70 · soft-thud 15,22 · ladder-creak 18,72 · electric-zap 21,89 · rubber-glove-snap 23,66 · big-hum-rise 26,33 · big-hit 27,55 · electric-zap 30,21 · bamboo-knock 31,80 · electric-zap 33,17 · helicopter-approach 36,91 · soft-land 39,31 · shimmer 41,91 · calm-chord 43,87 · pop 46,72 · wind-high 48,31 · warning-buzz 50,62 · warning-buzz 51,45 · electric-crackle 53,49 · birds-fly-off 54,65 · think-pop-reverse 56,55 · ladder-down 58,77 · phone-dial 59,62 · truck-arrive 60,02 · lift-hum 61,22 · pop 62,52 · soft-piano 63,82 · ding 64,17 · rewind 65,82

Giọng xong khoảng 64,82 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Sao chim đậu dây điện không bị giật?".
- Bình luận ghim: "Diều mắc dây điện thì gọi ai? (Gọi điện lực, đừng tự gỡ.)"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Vật lý phổ thông: dòng điện chỉ chạy qua vật khi hai đầu vật có điện áp khác nhau; chim đậu hai chân trên cùng một dây nên gần như không có chênh lệch. Wikipedia 'Live-line working', OSHA 1910.269, Hubbell Power Systems: thợ làm việc tay trần trên đường dây đang có điện mặc bộ áo dẫn điện (lồng Faraday), được nối vào dây để cùng điện áp với dây, có thể tiếp cận bằng trực thăng; chính các nguồn này so sánh với con chim đậu trên dây. Lưới điện trung thế ở Việt Nam: 22 kV (22.000 vôn); điện trong nhà 220 vôn. Ngành điện Việt Nam nhiều lần cảnh báo không thả diều, không tự gỡ diều gần đường dây.

## Chỗ chưa chắc
- TẬP NÀY LÀ CHUYỆN AN TOÀN. Mô tả và bình luận ghim nên ghi rõ: diều mắc dây điện thì KHÔNG tự gỡ, gọi điện lực. Số tổng đài mỗi vùng khác nhau, Muse kiểm trước khi ghi số.
- Toàn bộ đoạn trèo, đeo găng, dùng sào, xuống từ trực thăng là "bạn" NGHĨ, chưa làm. Lời có câu "May là bạn mới chỉ nghĩ, chưa trèo". Hình vẽ đoạn này trong khung suy nghĩ.
- 22.000 vôn là điện trung thế phổ biến ở Việt Nam; dây trong ngõ có thể là 220/380 vôn, dây truyền tải lớn tới 110.000–500.000 vôn. Loại nào cũng nguy hiểm.
- Chim to (cò, đại bàng) vẫn bị giật chết khi sải cánh chạm hai dây. Lời nói "không bao giờ chạm vào hai thứ cùng lúc" là nói về chim nhỏ.
- Ở điện rất cao, không cần chạm: tới gần là điện phóng qua không khí. Lời không nói chi tiết này.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Xe điện lực bị mép phải cắt khi đỗ.
- Nhãn "chỉ chạm đúng 1 sợi dây" gần chạm đuôi diều; nhãn "bạn thì không" nằm sát con diều.
- Găng rửa bát chỉ là hai bàn tay vàng nhỏ.
- Ở cảnh cuối, bố, con, thợ điện và xe dồn về nửa phải.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "vì sao chim đậu dây điện không bị giật" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 47K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
