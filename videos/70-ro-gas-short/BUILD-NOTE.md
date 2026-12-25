# Short 70 — "Ngửi thấy mùi gas, đừng làm gì đầu tiên?" (ghi chú cho Muse)

Chủ nhân cho commit để Muse lồng tiếng ngày 25/12. **Chủ nhân CHƯA xem hình bản này**: ghép tiếng xong gửi chủ nhân xem trước khi đăng.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 32,27 giây.

Bếp ban đêm. Hai lần nổ chỉ là tưởng tượng, thu lại thành bong bóng suy nghĩ.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Nửa đêm, nhà anh Lem sặc mùi… | 0,25 s | 4,78 s |
| 2. Khoan! Trong công tắc có một tia… | 4,83 s | 9,00 s |
| 3. Anh rụt tay lại, nhìn sang cái… | 9,05 s | 12,60 s |
| 4. Vậy đống gas đó đang nằm ở… | 12,65 s | 14,50 s |
| 5. Ngay dưới chân anh. Gas bình nặng… | 14,55 s | 20,59 s |
| 6. Nên anh cứ để tối, lần theo… | 20,64 s | 25,52 s |
| 7. Ra hẳn ngoài đường, anh mới gọi… | 25,57 s | 31,20 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/70-ro-gas-short/script.txt videos/70-ro-gas-short/audio/ videos/70-ro-gas-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/70-ro-gas-short/animation.html videos/70-ro-gas-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **sặc** 1,40 · **bật** 3,56 · **tia** 6,25 · **nổ** 7,99 · **cũng** 11,72 · **nằm** 13,54 · **nặng** 15,97 · **chảy** 17,16 · **đọng** 19,18 · **cứ** 20,99 · **khoá** 23,44 · **mở** 24,44 · **hẳn** 25,72 · **một** 27,14.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
hiss 0,02 · steps 3,56 · spark 6,25 · boom 7,94 · boom 11,67 · drone 15,97 · hiss 17,16 · squeak 23,44 · door 24,44 · phone 27,14 · rewind 31,35

Giọng xong khoảng 30,35 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Ngửi thấy mùi gas, đừng làm gì đầu tiên?". Bình luận ghim: "Nhà bạn để bình gas ở đâu?"
- Mỗi ngày 1 Short.

## Nguồn
- Công an TP.HCM (Tuổi Trẻ): không bật tắt công tắc, quạt, thiết bị điện vì có thể sinh tia lửa; khoá van bình chỉ khi tới được an toàn; mở cửa; ra ngoài rồi gọi 114.
- HSE và Calor (Anh): gas bình (propan, butan) nặng hơn không khí khoảng 1,5 tới 2 lần, đọng ở chỗ thấp và có thể nằm đó rất lâu.

## Chỗ chưa chắc
- Có nơi khuyên không mở cửa sổ mà ra ngoài ngay. Video theo hướng dẫn của Công an TP.HCM: khoá van khi tới được an toàn, mở cửa, ra ngoài, gọi 114.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "rò rỉ gas": chỉ 1 Short mới trên 20 nghìn view (130 nghìn). Chủ đề yếu nhất trong 10 tập. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
