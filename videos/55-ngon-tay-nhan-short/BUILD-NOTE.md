# Short 55 — "Vì sao ngâm nước tay lại nhăn?" (ghi chú cho Muse)

Chủ nhân đã xem và duyệt lời + hình ngày 24/12 ("Duyệt, đưa Muse"). Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu mới: hình 3D, bàn tay thật. Thứ ai cũng gặp + điều lạ ít ai biết + cho thấy ngay giây 0. Dài 27,6 giây.
Ghép tiếng xong cho chủ nhân xem trước khi đăng.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc** (WORKFLOW.md, 19/12). Lời đầy đủ ở `lines.txt`.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, 27,6 giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Ngâm nước lâu, ngón tay bạn nhăn… | 0,25 s | 3,1 s |
| 2. Nhiều người nghĩ: da ngấm nước… | 3,10 s | 5,9 s |
| 3. Nhưng người bị đứt dây thần kinh… | 5,98 s | 9,9 s |
| 4. Vậy là chính cơ thể bạn… | 9,98 s | 12,1 s |
| 5. Gặp nước, dây thần kinh ra lệnh… | 12,13 s | 18,5 s |
| 6. Để làm gì? Có lẽ là để bám… | 18,55 s | 22,8 s |
| 7. Giống rãnh trên lốp xe… | 22,80 s | 27,0 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc câu đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/55-ngon-tay-nhan-short/script.txt videos/55-ngon-tay-nhan-short/audio/ videos/55-ngon-tay-nhan-short/build/`
   rồi đẩy `build/timing.*` lên git. Hình 3D cần GPU, nên xuất lại trên máy Mac: `.venv/bin/python scripts/kit3d.py render 55` (vài phút). Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình nhất (giây):
**ngón tay bạn nhăn** 1,1 · tay ông cụ 2,0 · ngấm nước 4,2 (ngón phồng lên) · **đứt dây thần kinh** 6,6 · ngâm mãi 7,9 (hai ngón vẫn trơn) · **làm nó nhăn** 11,0 · ra lệnh 13,4 · co lại 14,9 · xẹp đi 16,1 · lõm xuống 17,1 · bám 19,9 · đỡ tốn sức 21,5 · **lốp xe** 23,4 (cảnh lốp hiện từ đầu câu 7) · thay lốp đi mưa 25,5.

## Mốc cho SFX (gợi ý, Muse tự do đổi)
nước vỗ nhẹ 0 · da co "rột rột" 1,1 · phồng "bụp" 4,2 · **dây đứt "phựt"** 6,6 · tiếng điện chạy 13,4 · mạch máu siết "kít" 14,9 · da lõm 17,1 · ép lên kính ướt 19,9 · **lốp xe trên đường mưa** 22,8 · nước vỗ nhẹ 26,5.

Giọng xong ~26,5 s, hình còn ~1 giây để quay về đúng khung đầu (lặp). Nhạc và tiếng nước nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Vì sao ngâm nước lâu, ngón tay lại nhăn?". Bình luận ghim: "Bạn ngâm bao lâu thì tay nhăn?"
- Mỗi ngày 1 Short.

## Nguồn, và chỗ chưa chắc
- Đứt dây thần kinh thì vùng da đó không nhăn: Wilder-Smith 2004 (doi 10.1007/s10286-004-0172-4), PubMed 907018. Đúng nhất khi đứt hẳn và mới bị. **Không phải cách tự khám bệnh.**
- Mạch máu co lại khi tay nhăn: PubMed 12826076.
- Tay nhăn cầm đồ ướt đỡ tốn lực: Davis 2021 (PMC8294484). Nhưng một nghiên cứu 2014 không thấy khéo tay hơn (PMC3885627). Vì vậy lời nói **"có lẽ"**: đừng bỏ chữ này.
- Lốp xe chỉ là so sánh. Hình không theo tỉ lệ thật.

## Tự làm video 3D tiếp theo
Hình nằm hết trong `scene.js`. Cách làm video: `KIT-3D.md`. Cách **tự dựng vật mới** chưa có trong kho: `TU-DUNG-VAT-3D.md`.
Vật đầu tiên Muse tự dựng: gửi ảnh `turn` cho chủ nhân xem trước khi làm cả video.
