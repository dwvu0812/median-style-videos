# Short 101 — "Lạnh nhất là âm 273 độ. Thế nóng nhất là bao nhiêu?" (ghi chú cho Muse)

**Chủ nhân đã xem hình và duyệt (25/12): "Duyệt, đưa Muse".** Muse lồng tiếng được.
Khuôn kể chuyện mới, giống tập 86–96. Muse làm toàn bộ âm thanh: giọng, SFX, nhạc. Kiểu hình: 2D. Dài 62,60 giây.

## Khuôn (đo ở `INSIGHT-2026-12-25-ke-chuyen.md`)
- Lời kể bằng **"bạn"**. Người trong hình vẫn là anh Lem (nón lá, áo đỏ), lời không gọi tên.
- Chuỗi hỏng nối nhau, lần sau do cách sửa lần trước gây ra: bếp ga gần 2.000 độ → mặt Mặt Trời 5.500 độ, nhưng tia sét nóng gấp 5 → tâm Mặt Trời 15 triệu độ, ghi vào vở → sao nổ 100 tỷ độ, phải viết lại → nóng nhất từng đo lại ở dưới đất: hơn 5.000 tỷ độ.
- Người nhỏ để lo: bé gái đang học bài nhiệt độ.
- **Hết giả ở 23,17 s** ("Giờ thì ổn cả rồi"), sau đó mới tới cú lật.
- Câu cuối trả lời câu đầu. Khung cuối nối về khung đầu.
- Không có khung "TRONG PHIM", không có dấu "?" giữa màn hình: `GAPNAN({ film0: 1e9, ask: false })`. Không sửa file nào trong `template/`.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt` (8 câu). Giọng kể chậm, ấm. Câu "Giờ thì ổn cả rồi" đọc nhẹ nhõm như đã xong, rồi dừng một nhịp. Câu cuối đọc chậm nhất.
Số đã viết thành chữ. Chữ nước ngoài (Galileo, Flash, Canada, neutron) viết nguyên để phụ đề trên hình đúng chính tả. Nếu máy đọc sai thì sửa cách viết trong bản đưa cho máy đọc, ĐỪNG sửa `script.txt` (phụ đề lấy từ đó).

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Con gái học tới bài nhiệt độ,… | 0,25 s | 10,03 s |
| 2. Nhưng thế đã là gì. Bạn bay… | 10,08 s | 17,12 s |
| 3. Thế nên bạn chui xuống tâm Mặt… | 17,17 s | 22,77 s |
| 4. Giờ thì ổn cả rồi. Bạn ghi… | 22,82 s | 26,96 s |
| 5. Cho đến khi một ngôi sao lớn… | 27,01 s | 34,31 s |
| 6. Nhưng nơi nóng nhất mà loài người… | 34,36 s | 47,55 s |
| 7. Nó chỉ có trong một cái chớp… | 47,60 s | 52,72 s |
| 8. Bạn về, viết cho con dòng cuối.… | 52,77 s | 61,69 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/101-nong-nhat-short/script.txt videos/101-nong-nhat-short/audio/ videos/101-nong-nhat-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/101-nong-nhat-short/animation.html videos/101-nong-nhat-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.
Nếu giọng thật dài hơn 80 giây thì báo chủ nhân trước, đừng tự cắt lời.

Chữ phải trúng hình (giây): **âm** 2,77 · **đi** 7,21 · **bếp** 8,17 · **mặt** 11,73 · **tia** 15,17 · **tâm** 18,11 · **dính** 21,13 · **ổn** 23,17 · **tâm** 25,78 · **nổ** 28,25 · **một** 29,89 · **viết** 33,41 · **dưới** 37,83 · **đâm** 43,57 · **năm** 46,32 · **một** 48,30 · **chạm** 56,30 · **con** 59,69.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
room-tone 0,05 · ice-crack 2,77 · question-blip 4,71 · whoosh-up 7,21 · gas-click-whoosh 8,17 · ding 8,67 · rocket-whoosh 11,18 · fire-roar 11,73 · ding 12,33 · rain 14,02 · thunder-crack 15,17 · ding 15,62 · dive-whoosh 17,32 · deep-hum 18,11 · ding 18,80 · fuse-sparkle 21,13 · calm-chord 23,17 · pencil-write 25,78 · low-rumble 27,16 · big-explosion 28,25 · ding 30,18 · pencil-strike 32,61 · pencil-write 33,41 · whoosh-down 36,12 · machine-hum 37,83 · beam-spin-up 41,57 · particle-smash 43,57 · ding-big 46,62 · blip 48,30 · relief-sigh 50,47 · footsteps 53,02 · pencil-write 54,70 · rising-shimmer 56,30 · soft-piano 59,69 · rewind 61,69

Giọng xong khoảng 60,69 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Lạnh nhất là âm 273 độ. Thế nóng nhất là bao nhiêu?".
- Bình luận ghim: "Bạn đoán xem còn chỗ nào nóng hơn nữa không?"
- Mỗi ngày 1 Short.

## Nguồn và phép tính
Guinness World Records, CERN/ALICE (13/8/2012): máy gia tốc LHC (vòng 27 km, dưới biên giới Pháp – Thuỵ Sĩ) cho hạt nhân chì va nhau, tạo nhiệt độ hơn 5 nghìn tỷ độ, có thể tới 5,5 nghìn tỷ; số đo còn sai số lớn. NASA: mặt Mặt Trời khoảng 5.500 độ C, tâm khoảng 15 triệu độ; NOAA: kênh sét khoảng 30.000 độ, gấp 5 lần mặt Mặt Trời. Tâm vụ nổ siêu tân tinh khoảng 100 tỷ độ (sách thiên văn đại cương, TỪ TRÍ NHỚ). Lửa bếp ga khoảng 1.900–2.000 độ C. Độ không tuyệt đối: âm 273,15 độ C.

## Chỗ chưa chắc
- Số của CERN năm 2012 là "hơn 5 nghìn tỷ, có thể tới 5,5 nghìn tỷ"; chính nhóm đo nói sai số còn lớn. Lời nói "hơn năm nghìn tỷ độ".
- "Một trăm tỷ độ" ở tâm sao nổ viết từ sách đại cương, hôm nay chưa tra lại.
- Lời nói "nóng thì chưa ai chạm tới trần". Lý thuyết có nêu một mức trần (nhiệt độ Planck, khoảng 10 mũ 32 độ) nhưng chưa ai kiểm chứng. Lời không nói "không có trần".
- Lúc vũ trụ mới sinh còn nóng hơn nữa. Lời chỉ nói "nơi nóng nhất loài người từng đo được".
- Độ C và độ K lệch nhau 273; ở mức triệu độ trở lên thì coi như bằng.
- Hình minh hoạ, không theo tỉ lệ. Câu chuyện là bịa; con số thì có nguồn hoặc tự tính như ghi ở trên.
- Khuôn kể chuyện mới chưa có số view nào của Lemora chứng minh.

## Lỗi hình còn lại (đã soi từng giây, chưa sửa)
- Tên các mốc cũ trên nhiệt kế bên phải nhỏ (khoảng 30 điểm ảnh).
- Ngôi nhà ở cảnh sét nhỏ so với anh Lem.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "nhiệt độ nóng nhất" MẠNH (5 Short mới từ 20 nghìn view, cao nhất 278K). Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.
