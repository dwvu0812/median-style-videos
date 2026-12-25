# Short 67 — "Cá sấu lao tới, chạy zíc zắc hay chạy thẳng?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 33,00 giây.

Bờ sông cắt ngang, có bảng "CÁ SẤU, lùi 5 mét" từ đầu video. Đôi dép là mạch truyện.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Cá sấu lao lên từ mép nước!… | 0,25 s | 3,96 s |
| 2. Nhưng zíc zắc chỉ làm anh chậm… | 4,01 s | 11,15 s |
| 3. Khổ nỗi, anh rớt đôi dép. Anh… | 11,20 s | 15,14 s |
| 4. Nó nấp dưới nước đục, ngay sát… | 15,19 s | 18,81 s |
| 5. Tấm bảng sau lưng ghi rõ: đứng… | 18,86 s | 22,20 s |
| 6. Muộn rồi, nó cắn vào chân! Anh… | 22,25 s | 27,00 s |
| 7. Nó nhả ra, anh chạy thẳng, xa… | 27,05 s | 31,96 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/67-ca-sau-short/script.txt videos/67-ca-sau-short/audio/ videos/67-ca-sau-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/67-ca-sau-short/animation.html videos/67-ca-sau-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **lao** 0,58 · **chạy** 2,88 · **chậm** 5,10 · **mười** 6,90 · **đuối** 8,56 · **chạy** 9,56 · **đâu** 14,31 · **nấp** 15,34 · **ngay** 16,36 · **cách** 20,41 · **giả** 24,27 · **đánh** 25,10 · **chạy** 27,98.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
splash 0,02 · snap 0,48 · steps 2,88 · whoosh 9,56 · water 15,34 · ting 20,41 · snap 22,25 · punch 25,10 · steps 27,98 · rewind 32,11

Giọng xong khoảng 31,11 s, hình còn khoảng 1,89 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Cá sấu lao tới, chạy zíc zắc hay chạy thẳng?". Bình luận ghim: "Bạn có quay lại lấy dép không?"
- Mỗi ngày 1 Short.

## Nguồn
- Live Science (chuyên gia cá sấu): chạy zíc zắc là chuyện bịa, hãy chạy thẳng ra xa. HowStuffWorks, Australian Geographic: trên cạn chỉ chạy nhanh được quãng ngắn, khoảng 10 dặm/giờ (~16 km/h).
- Bang Queensland (Úc): đứng cách mép nước ít nhất 5 mét; cá sấu có thể tấn công ngay ở mép nước, cả khi đang lặn. UF/IFAS, Live Science: bị cắn thì chống trả, đánh vào mõm, chọc mắt, đừng giả chết.

## Chỗ chưa chắc
- Tốc độ 16 km/h là số gần đúng, các nguồn nói khoảng 9,5 tới 10 dặm/giờ.
- Lời khuyên đánh mõm, chọc mắt lấy từ chuyên gia nói với báo (chủ yếu về cá sấu mõm ngắn ở Mỹ).
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "cá sấu tấn công": 3 Short mới trên 20 nghìn view, cao nhất 127 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
