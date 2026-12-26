# Short 116 — "Đi bộ một vòng quanh Trái Đất mất bao lâu?" (ghi chú cho Muse)

**Chủ nhân đã duyệt (26/12): "Duyệt, đưa Muse".** Muse lồng tiếng được. Chủ nhân duyệt trước khi xem video; Claude đã soi từng giây của bản render (xem "Lỗi hình còn lại").
Khuôn kể chuyện mới, giống tập 86–106. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 68,43 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: tính đi không nghỉ thì chưa đầy 1 năm → phải ăn ngủ, thành gần 4 năm → đi nhanh hơn thì mòn giày (người thật: 21 đôi) → kéo theo xe giày thì gặp biển, 7 phần 10 là nước → lỡ sinh nhật con → ra Nam Cực bước 10 bước quanh cọc → con bảo ăn gian → mỗi chiều 3 km, khoảng 36 năm.
- Người nhỏ để lo: bé gái với quả địa cầu, chờ bố về sinh nhật.
- **Hết giả ở 49,04 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (megalodon, Voyager, tesla, Hawaii, Iceland) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái xoay quả địa cầu: đi… | 0,25 s | 11,03 s |
| 2. Nhưng người thì phải ngủ, phải ăn.… | 11,08 s | 17,01 s |
| 3. Thế nên bạn đi nhanh hơn. Nhưng… | 17,06 s | 23,97 s |
| 4. Thế nên bạn kéo theo một xe… | 24,02 s | 32,72 s |
| 5. Sinh nhật con qua mất rồi. Bạn… | 32,77 s | 39,66 s |
| 6. Càng gần cực, vòng tròn quanh Trái… | 39,71 s | 48,64 s |
| 7. Giờ thì ổn cả rồi. Bạn về… | 48,69 s | 55,46 s |
| 8. Con nói đúng. Nên từ hôm ấy,… | 55,51 s | 67,52 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/116-di-bo-quanh-trai-dat-short/script.txt videos/116-di-bo-quanh-trai-dat-short/audio/ videos/116-di-bo-quanh-trai-dat-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/116-di-bo-quanh-trai-dat-short/animation.html videos/116-di-bo-quanh-trai-dat-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **quả** 0,80 · **bốn** 4,93 · **chưa** 6,87 · **lên** 10,11 · **ngủ** 11,88 · **ba** 14,26 · **gần** 15,95 · **mòn** 18,82 · **hai** 22,72 · **một** 24,92 · **biển** 26,70 · **lên** 29,99 · **hơn** 31,67 · **qua** 33,34 · **bản** 35,51 · **to** 38,78 · **nhỏ** 41,71 · **Nam** 43,21 · **mười** 45,87 · **mọi** 47,59 · **ổn** 49,04 · **khoanh** 53,45 · **mỗi** 57,27 · **khoảng** 63,30 · **đi** 65,89.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
room-tone 0,05 · globe-spin 0,80 · calc-beeps 3,46 · ding 4,93 · ding 6,87 · footsteps 10,11 · night-crickets 11,88 · snore 12,38 · ding 14,26 · calendar-flip 15,95 · fast-steps 17,11 · rip 18,82 · shoe-pile 22,72 · cart-wheels 24,92 · sea-waves 26,70 · plane-pass 29,99 · ding 31,67 · sad-blow 33,34 · paper-rustle 35,51 · idea-ting 38,78 · whoosh-down 41,71 · wind-cold 43,21 · snow-steps 45,87 · sparkle 47,59 · calm-chord 49,04 · buzzer 53,45 · park-birds 57,27 · footsteps-two 57,47 · ding-big 63,30 · soft-piano 65,89 · rewind 67,52

Giọng xong khoảng 66,52 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Đi bộ một vòng quanh Trái Đất mất bao lâu?".
- Bình luận ghim: "Mỗi ngày bạn đi bộ được mấy cây số?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Guinness World Records, Wikipedia, History.com: Dave Kunst (Mỹ) đi bộ vòng quanh thế giới từ 20/6/1970 tới 5/10/1974, thật sự bước khoảng 14.450 dặm (khoảng 23.250 km), qua biển bằng máy bay, mòn 21 đôi giày (có nguồn ghi 22); Guinness ghi là chuyến đi bộ vòng quanh thế giới đầu tiên được xác nhận (có tài liệu nêu một người đi từ 1894–1898). Chu vi Trái Đất ở xích đạo: 40.075 km; khoảng 71% bề mặt là nước. Tự tính: 40.000 / 5 = 8.000 giờ ≈ 333 ngày; 40.000 / 30 km mỗi ngày ≈ 1.333 ngày ≈ 3,65 năm; 40.000 / 3 km mỗi ngày ≈ 13.333 ngày ≈ 36,5 năm. Ở điểm cực Nam mọi kinh tuyến gặp nhau, nên đi một vòng nhỏ quanh cọc mốc là đi qua mọi kinh tuyến.

## Chỗ chưa chắc
- Dave Kunst (1970–1974): nguồn ghi 21 hoặc 22 đôi giày. Guinness ghi ông là người đầu tiên được xác nhận; có tài liệu nêu một người đi từ 1894 tới 1898. Lời nói "người đầu tiên".
- Mười bước quanh cọc ở điểm cực Nam là đi qua mọi KINH TUYẾN. "Mọi múi giờ" là cách nói quen tai; trạm ở Nam Cực thật ra dùng một giờ chung.
- "Chưa đầy một năm" (333 ngày), "gần bốn năm" (3,65 năm), "khoảng ba mươi sáu năm" (36,5 năm) đều là tự tính với vòng 40.000 km.
- Không ai đi bộ được trọn 40.000 km liền mạch vì biển. Con số 36 năm là tổng quãng đường đi trong công viên, không phải đi vòng thật.
- "Hơn bốn năm": Kunst đi 4 năm 3 tháng, thật sự bước khoảng 23.250 km.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Phụ đề trên nền băng trắng hơi nhạt.
- Quả địa cầu trên bàn nhìn từ trên, còn quả ở cảnh điểm cực nhìn từ dưới.
- Một cột đèn công viên đi qua sau lưng con gái.
- Khung cuối là công viên, không phải căn phòng; nối vòng nhờ hiệu ứng "xem lại".

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "đi bộ quanh trái đất" MẠNH (2 Short mới từ 20 nghìn view, cao nhất 318K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
