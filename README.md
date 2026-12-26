# Median-Style Videos — Workflow làm video giải thích hoạt hình phong cách Median

**Từ 2026-12-10: tập trung kênh YouTube tiếng Việt.** Nền đen, một vật thể ở giữa, chuyển động gắn với từng chữ của lời thoại. Giọng đọc làm bằng Muse; animation, âm thanh, xuất video, kiểm tra làm bằng pipeline v4.

> English: a reusable workflow for Median-style animated explainers, now focused on a Vietnamese YouTube channel. Videos 01–08 are kept as examples.

## Quy trình chuẩn (pipeline v4) — làm video mới

Chi tiết từng bước: [WORKFLOW.md Phần I](WORKFLOW.md).

```bash
# 1. chủ đề + câu frame 1 + tiêu đề + 3 thumbnail TRƯỚC kịch bản
python3 tools/youtube-packaging/yt-package/title.py --title "…" --thumb "…"
# 2. kịch bản: videos/NN-ten/script.txt (1 dòng = 1 nhịp, [cue]từ, số viết ra chữ)
# 3. giọng Muse
python3 scripts/voice_muse.py export videos/NN-ten/script.txt            # -> lines.txt để đọc bằng Muse
#    lưu audio/vo-01.mp3, vo-02.mp3, … rồi:
.venv/bin/python scripts/voice_muse.py import videos/NN-ten/script.txt videos/NN-ten/audio/ videos/NN-ten/build/
# 4. animation.html dùng template/engine.js + template/kit.js (mẫu: videos/08 Short, videos/07 dài)
# 5. kiểm tra trước khi xuất
.venv/bin/python scripts/check_frame1.py videos/NN-ten/animation.html
.venv/bin/python scripts/check_hook.py videos/NN-ten/animation.html --payoff "…"
# 6. âm thanh
.venv/bin/python scripts/render_frames.py videos/NN-ten/animation.html x --dump-sfx videos/NN-ten/build/sfx.json
.venv/bin/python scripts/mix_cinematic.py videos/NN-ten/build/
# 7. xuất + đo
.venv/bin/python scripts/render_frames.py videos/NN-ten/animation.html videos/NN-ten/final.mp4 --audio videos/NN-ten/build/mix.wav
.venv/bin/python scripts/measure_framediff.py videos/NN-ten/final.mp4
# 8. phụ đề + publish pack
python3 scripts/make_srt.py videos/NN-ten/build/timing.json videos/NN-ten/captions.srt
```

## Video đã làm bằng workflow này

| # | Chủ đề | Thời lượng (sau tăng tốc) | Reel |
|---|--------|---------------------------|------|
| 01 | RAG hoạt động như thế nào? | 48 giây | [facebook.com/reel/1797776648004105](https://facebook.com/reel/1797776648004105/) (bản 60s) · [bản nhanh 48s](https://facebook.com/reel/2332818500907222/) |
| 02 | Embedding là gì? | 55 giây | [facebook.com/reel/1142893768252712](https://facebook.com/reel/1142893768252712/) |
| 03 | Why GPS Would Fail in 2 Minutes Without Einstein (tiếng Anh) | 12:45 (bản cuối v2.5, 1.0x) | [YouTube](https://youtu.be/bqZfkYy7t8M) — xem [videos/03-gps/](videos/03-gps/) (kèm thumbnail + publish pack) |
| 04 | Why 23 People Is Enough — The Birthday Paradox (tiếng Anh) | 10:28 (bản cuối v1.1, 1.0x) | [YouTube](https://youtu.be/nV5hiMjqB9M) — xem [videos/04-birthday/](videos/04-birthday/) (kèm thumbnail + publish pack + 3 Shorts) |
| 05 | One Digit Caught Him — Benford's Law (Short dọc, tiếng Anh) | 58 giây | chưa đăng — xem [videos/05-benford/](videos/05-benford/), **video đầu tiên làm bằng pipeline v4** |
| 06 | One Digit Caught a $1.9 Million Thief — Benford's Law (bản dài, tiếng Anh) | 7:18 | chưa đăng — xem [videos/06-benford-long/](videos/06-benford-long/) (thumbnail + phụ đề + publish pack), pipeline v4, giọng nam trầm |
| 07 | The Planes That Never Came Back — Survivorship Bias (bản dài, tiếng Anh) | 5:38 | chưa đăng — xem [videos/07-missing-holes-long/](videos/07-missing-holes-long/) (3 thumbnail cho Test & Compare, phụ đề, publish pack), dùng `template/kit.js` |
| 08 | These Bullet Holes Are Lying to You (Short dọc, tiếng Anh) | 35 giây | chưa đăng — xem [videos/08-missing-holes-short/](videos/08-missing-holes-short/), cặp với 07 |
| 09 | Ông Tôi Hút Thuốc Vẫn Sống 90 Tuổi - Thuốc Lá Có Hại Không? (kênh Lemora, tiếng Việt) | ~4:45 (nháp) | đang làm — hình xong, chờ giọng Muse — [videos/09-hut-thuoc-song-90/](videos/09-hut-thuoc-song-90/) |
| 10–12 | 3 Short đi kèm 09: hút thuốc 90 tuổi · hội chứng khoán toàn người lãi · xe Cub 50 năm | ~35 giây mỗi cái | đang làm — hình xong, chờ giọng Muse — [10](videos/10-hut-thuoc-short/) · [11](videos/11-chung-khoan-short/) · [12](videos/12-xe-cub-short/) |
| 13–16 | Sạc Qua Đêm 8 Tiếng - Pin Điện Thoại Có Chai Không? + 3 Short | ~4:50 (nháp) | để dành tuần sau — hình video dài xong, 3 Short mới có kịch bản — [13](videos/13-sac-qua-dem/) |
| 17–20 | Vì Sao Làn Bên Kia Luôn Nhanh Hơn? 3 Lý Do Không Phải Xui + 3 Short | ~4:05 (nháp) | đã đăng 11/12 — [17](videos/17-lan-ben-kia/) · [18](videos/18-lan-ben-kia-short/) · [19](videos/19-sieu-thi-short/) · [20](videos/20-bi-vuot-short/) |
| 21 | Short: Mua Vietlott mọi kỳ, chờ 52 nghìn năm | ~31 giây (nháp, sau 1.25x) | ngày mai — hình xong, chờ giọng Muse — [21](videos/21-vietlott-short/) |
| 30 | Short (style riêng, WebGL): Con lắc này sắp vỡ tung | ~31 giây (nháp, sau 1.25x) | đã đăng 16/12 — [30](videos/30-con-lac-short/) |
| 31 | Short (style riêng, WebGL): Nhảy vào hố xuyên Trái Đất, bạn rơi đi đâu? | ~34 giây (nháp, sau 1.25x) | đã đăng 17/12 — 13k views, 73% ở lại — [31](videos/31-ho-xuyen-trai-dat-short/) |
| 34 | Short (style riêng, WebGL): Ném mạnh cỡ nào thì bóng bay hết vòng Trái Đất? | ~36 giây (nháp, sau 1.25x) | hình đã duyệt, chờ Muse làm âm thanh (số 33 giữ cho hố đen) — [34](videos/34-nem-bong-vong-trai-dat-short/) |
| 38 | Short (style riêng, "hỏng rồi sửa"): Đào xuyên Trái Đất, bạn kẹt ở đâu trước? | ~75 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [38](videos/38-dao-xuyen-trai-dat-short/) |
| 40 | Short (style riêng, "hỏng rồi sửa"): Lặn tới đáy biển, bạn kẹt ở đâu trước? | ~48 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [40](videos/40-lan-toi-day-bien-short/) |
| 41 | Short (style riêng, "hỏng rồi sửa"): Mở tủ lạnh cho mát, có được không? | ~47 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [41](videos/41-mo-tu-lanh-short/) |
| 42 | Short (style riêng, "hỏng rồi sửa"): Xây nhà cao mãi, cái gì hỏng trước? | ~49 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [42](videos/42-xay-nha-cao-short/) |
| 43 | Short (style riêng, "hỏng rồi sửa"): Nấu cơm trên Everest, có chín nổi không? | ~51 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [43](videos/43-nau-com-everest-short/) |
| 44 | Short (style riêng, "hỏng rồi sửa"): Rau muống trên sao Hỏa, chết vì gì trước? | ~43 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [44](videos/44-rau-muong-sao-hoa-short/) |
| 45 | Short (style riêng, "hỏng rồi sửa"): Bay tới Mặt Trời, chết ở đâu trước? | ~41 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [45](videos/45-bay-toi-mat-troi-short/) |
| 46 | Short (style riêng, "hỏng rồi sửa"): Thang bộ lên Mặt Trăng, bỏ cuộc ở đâu trước? | ~42 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [46](videos/46-thang-bo-len-mat-trang-short/) |
| 47 | Short (style riêng, "hỏng rồi sửa"): Bơi qua Thái Bình Dương, chìm ở đâu trước? | ~39 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [47](videos/47-boi-qua-thai-binh-duong-short/) |
| 48 | Short (style riêng, "hỏng rồi sửa"): Xây nhà trong núi lửa, cái gì hỏng trước? | ~39 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [48](videos/48-nha-trong-nui-lua-short/) |
| 49 | Short (style riêng, "hỏng rồi sửa"): Nhốt kín một năm, cái gì hết trước? | ~41 giây (nháp, 1.0x) | hình đã duyệt, chờ Muse làm âm thanh — [49](videos/49-mot-nam-trong-ham-kin-short/) |
| 50 | Short (style riêng, "gửi cho ai"): Đêm nay, trên má bạn có một buổi hẹn hò | ~36 giây (nháp, 1.0x) | chủ nhân cho gửi luôn, chờ Muse làm âm thanh — [50](videos/50-ve-tren-mat-short/) |
| 51 | Short (style riêng, "gửi cho ai"): Sao muỗi chỉ đốt mình bạn? | ~35 giây (nháp, 1.0x) | chủ nhân cho gửi luôn, chờ Muse làm âm thanh — [51](videos/51-muoi-dot-ban-short/) |
| 52 | Short (style riêng, "gửi cho ai"): Thử xem hết mà không ngáp | ~34 giây (nháp, 1.0x) | chủ nhân cho gửi luôn, chờ Muse làm âm thanh — [52](videos/52-dung-ngap-short/) |
| 53 | Short (style riêng, "gửi cho ai"): Một phần của bạn vẫn sống trong người mẹ | ~37 giây (nháp, 1.0x) | chủ nhân cho gửi luôn, chờ Muse làm âm thanh — [53](videos/53-te-bao-trong-me-short/) |
| 54 | Short (style riêng, "gửi cho ai"): Thứ gì vừa chui vào mũi bạn? | ~36 giây (nháp, 1.0x) | chủ nhân cho gửi luôn, chờ Muse làm âm thanh — [54](videos/54-xi-hoi-short/) |
| 55 | Short (hình 3D, bàn tay thật): Vì sao ngâm nước tay lại nhăn? | ~28 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [55](videos/55-ngon-tay-nhan-short/) |
| 56 | Short (2D như 38, chủ đề đã đo): Sụt vào cát lún, thứ gì giết bạn? | ~35 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [56](videos/56-cat-lun-short/) |
| 57 | Short (loạt anh nón lá gặp nạn, 2D): Thang máy đứt cáp, nhảy lên có sống? | ~32 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [57](videos/57-thang-may-dut-cap-short/) |
| 58 | Short (loạt anh nón lá gặp nạn, 2D): Cá mập bơi vòng quanh, thứ gì cứu bạn? | ~30 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [58](videos/58-ca-map-short/) |
| 59 | Short (loạt anh nón lá gặp nạn, 2D): Bị rắn độc cắn, thứ gì giết bạn? | ~30 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [59](videos/59-ran-can-short/) |
| 60 | Short (loạt anh nón lá gặp nạn, 2D): Rơi xuống biển băng, thứ gì giết bạn? | ~31 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [60](videos/60-bien-lanh-short/) |
| 61 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Biển rút cạn, vì sao phải chạy? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [61](videos/61-song-than-short/) |
| 62 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Động đất: chạy ra cửa hay chui gầm bàn? | ~34 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [62](videos/62-dong-dat-short/) |
| 63 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Nhà cháy giữa đêm, thứ gì giết bạn? | ~35 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [63](videos/63-chay-nha-short/) |
| 64 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Lốc xoáy tới, có nên mở cửa sổ? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [64](videos/64-loc-xoay-short/) |
| 65 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Lở tuyết chôn sống, bạn còn mấy phút? | ~34 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [65](videos/65-lo-tuyet-short/) |
| 66 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Chó dại cắn, bạn còn bao lâu? | ~35 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [66](videos/66-cho-dai-short/) |
| 67 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Cá sấu lao tới, chạy zíc zắc hay chạy thẳng? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [67](videos/67-ca-sau-short/) |
| 68 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Dù không bung, bạn còn cơ hội nào? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [68](videos/68-nhay-du-short/) |
| 69 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Bé bằng con kiến, thứ gì giết bạn trước? | ~36 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [69](videos/69-be-bang-kien-short/) |
| 70 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Ngửi thấy mùi gas, đừng làm gì đầu tiên? | ~32 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [70](videos/70-ro-gas-short/) |
| 71 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Chọc trúng tổ ong, chạy đi đâu? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [71](videos/71-ong-vo-ve-short/) |
| 72 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Gặp gấu nâu, leo cây hay chạy? | ~33 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [72](videos/72-gau-nau-short/) |
| 73 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Ngã giữa đàn piranha, còn lại gì? | ~35 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [73](videos/73-ca-piranha-short/) |
| 74 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Lạc trong rừng, cứ đi thẳng à? | ~36 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [74](videos/74-lac-rung-short/) |
| 75 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Đỉa bám chân, xát muối hay hơ lửa? | ~37 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [75](videos/75-dia-cam-short/) |
| 76 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Gặp khủng long bạo chúa, đứng im hay chạy? | ~35 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [76](videos/76-khung-long-short/) |
| 77 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Người nhà méo miệng, làm gì đầu tiên? | ~37 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [77](videos/77-dot-quy-short/) |
| 78 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Chân trời loé sáng, có nên ra cửa sổ? | ~34 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [78](videos/78-bom-hat-nhan-short/) |
| 79 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Tàu lượn kẹt ngược, có nên tự leo xuống? | ~37 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [79](videos/79-tau-luon-short/) |
| 80 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Lạc đảo hoang, uống nước biển được không? | ~38 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [80](videos/80-dao-hoang-short/) |
| 81 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Kẹt thang máy, có nên cạy cửa trèo ra? | ~39 giây (nháp, 1.0x) | chủ nhân bảo giao thẳng, chờ Muse làm âm thanh — [81](videos/81-ket-thang-may-short/) |
| 82 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Vách máy bay bật tung, có bị hút ra ngoài? | ~39 giây (nháp, 1.0x) | chủ nhân bảo giao thẳng, chờ Muse làm âm thanh — [82](videos/82-vach-may-bay-short/) |
| 83 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Bị trăn quấn, có nên gồng tay bung ra? | ~39 giây (nháp, 1.0x) | chủ nhân bảo giao thẳng, chờ Muse làm âm thanh — [83](videos/83-tran-quan-short/) |
| 84 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Rơi vào hố đen, chuyện gì xảy ra với bạn? | ~39 giây (nháp, 1.0x) | chủ nhân bảo giao thẳng, chờ Muse làm âm thanh — [84](videos/84-ho-den-short/) |
| 85 | Short (loạt anh Lem gặp nạn, 2D, có truyện): Hóc xương cá, nuốt cục cơm được không? | ~38 giây (nháp, 1.0x) | chủ nhân bảo giao thẳng, chờ Muse làm âm thanh — [85](videos/85-hoc-xuong-ca-short/) |
| 86 | Short (THỬ khuôn kể chuyện mới: kể bằng "bạn", 5 lần hỏng nối nhau, hết giả): Bay gần bằng tốc độ ánh sáng, bạn về nhà lúc nào? | ~65 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [86](videos/86-bay-gan-anh-sang-short/) |
| 87 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Bay bằng bóng bay, bạn lên được bao cao? | ~61 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [87](videos/87-bay-bang-bong-bay-short/) |
| 88 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Rơi vào sao Mộc, bao giờ bạn chạm đất? | ~66 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [88](videos/88-roi-vao-sao-moc-short/) |
| 89 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Bắt được một tia sét, nhà bạn sáng được bao lâu? | ~61 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [89](videos/89-bat-tia-set-short/) |
| 90 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Sống trên Mặt Trăng: một đêm dài bao lâu? | ~57 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [90](videos/90-ngu-tren-mat-trang-short/) |
| 91 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nếu tàng hình được, bạn sẽ nhìn thấy gì? | ~56 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [91](videos/91-nguoi-tang-hinh-short/) |
| 92 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nhảy khỏi trạm vũ trụ, bao lâu thì bạn tới đất? | ~63 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [92](videos/92-nhay-tu-tram-vu-tru-short/) |
| 93 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Hồi sinh voi ma mút, con gì sẽ ra đời? | ~66 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [93](videos/93-voi-ma-mut-short/) |
| 94 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Thang máy lên vũ trụ: vì sao chưa ai xây? | ~65 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [94](videos/94-thang-may-vu-tru-short/) |
| 95 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nếu Trái Đất ngừng quay, một ngày dài bao lâu? | ~62 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [95](videos/95-trai-dat-ngung-quay-short/) |
| 96 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nguyên tử toàn chỗ trống, sao bạn không đi xuyên tường được? | ~67 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [96](videos/96-di-xuyen-tuong-short/) |
| 97 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Tơ nhện bền hơn thép, sao không ai dệt áo? | ~65 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [97](videos/97-to-nhen-short/) |
| 98 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Con người có thể bất tử được không? | ~66 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [98](videos/98-bat-tu-short/) |
| 99 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nếu bạn cao bằng toà nhà, bạn có đứng nổi không? | ~64 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [99](videos/99-nguoi-khong-lo-short/) |
| 100 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Một thìa sao neutron nặng bằng cái gì? | ~61 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [100](videos/100-sao-neutron-short/) |
| 101 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Lạnh nhất là âm 273 độ. Thế nóng nhất là bao nhiêu? | ~63 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [101](videos/101-nong-nhat-short/) |
| 102 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Không có tên lửa, làm sao bạn biết Trái Đất tròn? | ~63 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [102](videos/102-trai-dat-tron-short/) |
| 103 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Máy bay hết xăng giữa trời có rơi như hòn đá không? | ~67 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [103](videos/103-may-bay-het-xang-short/) |
| 104 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Thiên thạch lao tới Trái Đất, bạn chặn nó bằng gì? | ~69 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [104](videos/104-chan-thien-thach-short/) |
| 105 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nếu chạy nhanh như Flash, bạn có tới nơi nguyên vẹn? | ~59 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [105](videos/105-chay-nhanh-nhu-flash-short/) |
| 106 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Hét thật to thì tiếng có đi nhanh hơn không? | ~68 giây (nháp, 1.0x) | chủ nhân đã duyệt hình, chờ Muse làm âm thanh — [106](videos/106-toc-do-am-thanh-short/) |
| 107 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Gọi cho người ngoài hành tinh, bao giờ họ trả lời? | ~65 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [107](videos/107-nguoi-ngoai-hanh-tinh-short/) |
| 108 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Megalodon còn trốn dưới đáy biển không? | ~62 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [108](videos/108-megalodon-short/) |
| 109 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Bạn có bắt được một ngôi sao băng không? | ~66 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [109](videos/109-sao-bang-short/) |
| 110 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Nam châm mạnh nhất thế giới hút được gì? | ~70 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [110](videos/110-nam-cham-manh-nhat-short/) |
| 111 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Đuổi theo tàu Voyager, bao giờ bạn bắt kịp? | ~69 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [111](videos/111-duoi-theo-voyager-short/) |
| 112 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Sao máy bay không bay thẳng lên vũ trụ? | ~68 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [112](videos/112-may-bay-len-vu-tru-short/) |
| 113 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Bịt miệng núi lửa lại thì nó có hết phun không? | ~68 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [113](videos/113-bit-nui-lua-short/) |
| 114 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Sao chim đậu dây điện không bị giật? | ~67 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [114](videos/114-chim-dau-day-dien-short/) |
| 115 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Khi Mặt Trời chết, Trái Đất chạy đi đâu? | ~67 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [115](videos/115-mat-troi-chet-short/) |
| 116 | Short (khuôn kể chuyện mới, kể bằng "bạn"): Đi bộ một vòng quanh Trái Đất mất bao lâu? | ~68 giây (nháp, 1.0x) | chủ nhân đã duyệt, chờ Muse làm âm thanh — [116](videos/116-di-bo-quanh-trai-dat-short/) |

## Cách cũ (v3, ghi màn hình — chỉ để tham khảo video 01–04)

```bash
# 0. Chuẩn bị: ffmpeg, python3, playwright + chromium, tts CLI
python3 -m playwright install chromium

# 1. Viết kịch bản + storyboard (xem WORKFLOW.md bước 1)
#    -> videos/03-ten-chu-de/kich-ban-storyboard.md, lines.txt (1 câu thoại / dòng)

# 2. Dựng animation từ template (xem WORKFLOW.md bước 2)
cp template/player.html videos/03-ten-chu-de/animation.html
#    ... vẽ 9 cảnh SVG, điền scenes[] với nhịp đo được ở bước 3 ...

# 3. Lồng tiếng, đo nhịp từng câu (video ngắn tiếng Việt: giọng A speed 90; video dài tiếng Anh: giọng B Quivering Oak speed 80, xem WORKFLOW.md §4)
python3 scripts/render_voice.py videos/03-ten-chu-de/lines.txt videos/03-ten-chu-de/audio/
#    -> vo-01.mp3 ... + JSON nhịp (starts, durations, total)

# 4. Trộn giọng + SFX + nhạc nền
python3 scripts/mix_audio.py videos/03-ten-chu-de/audio/ videos/03-ten-chu-de/mix.json assets/sfx/ videos/03-ten-chu-de/audio-full.mp3

# 5. Xuất video 1080p (ghi màn hình trình duyệt + mux tiếng)
python3 scripts/export_video.py videos/03-ten-chu-de/animation.html <TOTAL> videos/03-ten-chu-de/audio-full.mp3 videos/03-ten-chu-de/video-1080p.mp4

# 6. Tăng tốc 1.25x — CHỈ cho video ngắn tiếng Việt (60s -> ~48s, hình + tiếng vẫn khớp). Video dài tiếng Anh KHÔNG tăng tốc (1.0x, xem WORKFLOW.md §7)
bash scripts/speedup.sh videos/03-ten-chu-de/video-1080p.mp4 videos/03-ten-chu-de/video-1080p-fast.mp4

# 7. Đăng Reel lên page Bug 5h Chiều (xem WORKFLOW.md bước 7)
```

> Video dài tiếng Anh (video 03, 04) làm cùng 7 bước nhưng khác ở: kịch bản ~1.200–1.500 từ / 38 câu / 8 chương (WORKFLOW.md §2b), giọng B Quivering Oak speed 80 ở 1.0x, xuất hình theo thời gian thực 10–20 phút, và **không đăng Facebook** — deliverable là MP4 + thumbnail + publish pack cho YouTube (+ 2–3 Shorts cắt từ video dài, xem WORKFLOW.md §8).

**Chi tiết từng bước, bảng phong cách Median, và các lỗi đã gặp: xem [WORKFLOW.md](WORKFLOW.md).**

## Cấu trúc repo

```
├── README.md                 <- bạn đang đọc
├── WORKFLOW.md               <- Phần I: quy trình chuẩn · Phần II: luật chi tiết + bài học
├── template/
│   ├── engine.js             <- v4: hình = hàm của thời gian, cue theo từng chữ
│   ├── kit.js                <- v4: chữ, chương, pop, SFX, phụ đề từng chữ, camera (dùng chung)
│   └── player.html           <- cách cũ v3
├── scripts/
│   ├── voice_muse.py         <- v4: lines.txt cho Muse -> ghép audio + thời gian từng chữ
│   ├── render_voice.py       <- gọi Muse CLI `tts` (nếu có)
│   ├── render_frames.py      <- v4: xuất từng khung hình, ảnh kiểm tra, SFX
│   ├── mix_cinematic.py      <- v4: giọng + SFX + nhạc, −14 LUFS
│   ├── check_frame1.py       <- cửa 1: frame 1 / thumbnail (đọc được tiếng Việt)
│   ├── check_hook.py         <- cửa 2: lời hứa ≤5 s, ≥6 sự kiện / 60 s
│   ├── measure_framediff.py  <- đo nhịp đổi hình
│   ├── make_srt.py           <- phụ đề YouTube
│   └── voice_kokoro.py, mix_audio.py, export_video.py, speedup.sh   <- cách cũ / tiếng Anh
├── tools/youtube-packaging/  <- chấm tiêu đề + thumbnail (đã vá cho tiếng Việt), retention, chapters
├── assets/sfx/
└── videos/                   <- 01–02 tiếng Việt (v3), 03–08 tiếng Anh (03–04 v3, 05–08 v4)
```

Mỗi video v4 gồm: `script.txt`, `animation.html`, `build/` (timing, mix), video mp4,
thumbnail(s), `captions.srt`, `youtube-publish-pack.md`, `BUILD-NOTE.md`.

## Phong cách Median — tóm tắt 5 dòng

Nền đen #000, không gradient, không 3D. Một vật thể ở giữa, khoảng trống lớn.
Chữ toán serif trắng cỡ lớn + tiêu đề sans đậm. Chỉ 2 màu nhấn có ý nghĩa:
xanh periwinkle #7E9BFF (điểm được chọn), xanh mint #6FCF97 (câu hỏi).
Chuyển động: blur-in chậm 1.8s, vẽ đường 2.5s, hình mọc ra — 1 yếu tố mỗi lần, tối đa
2 thứ chuyển động cùng lúc, nhịp 5–10 giây / 1 hình. Chuyển cảnh dissolve 0.45s, blur chỉ ở cảnh đi, không cắt cứng. Đồng hồ cảnh chạy bằng `performance.now()` (xem WORKFLOW.md §3).

## License

MIT — dùng tự do, ghi nguồn là được.
