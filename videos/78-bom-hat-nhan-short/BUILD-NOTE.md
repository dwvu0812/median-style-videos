# Short 78 — "Chân trời loé sáng, có nên ra cửa sổ?" (ghi chú cho Muse)

**Chủ nhân đã duyệt lời và hình ngày 25/12.** Muse lồng tiếng được.
Loạt "anh Lem gặp nạn" (nón lá, áo đỏ). Từ tập 61 mỗi tập là một mạch truyện, luật ở WORKFLOW.md, mục "Kể chuyện cho Short". Muse làm toàn bộ âm thanh: giọng, SFX, nhạc.
Kiểu hình: 2D. Dài 34,40 giây.

Nhà cắt ngang, có quần áo phơi ngoài sân. Từ giây 9 tới tiếng nổ nên gần như im hẳn, rồi nổ thật to. Không nhắc nước nào hay cuộc chiến nào.

## Giọng
VieNeu-TTS giọng mặc định, tốc độ tự nhiên **1.0x, KHÔNG tăng tốc**. Lời đầy đủ ở `lines.txt`. Đọc như kể chuyện cho bạn nghe: chậm lại trước câu cuối.

## Dùng `video-silent.mp4`

1080×1920, 30 hình/giây, chưa có tiếng. Giờ trong hình là **ước lượng (300 tiếng/phút), chưa đo theo giọng thật**.

| Câu | Bắt đầu đọc | Phải xong trước |
|---|---|---|
| 1. Anh Lem đang phơi đồ, chân trời… | 0,25 s | 4,63 s |
| 2. Đó là bom hạt nhân, ở rất… | 4,68 s | 10,30 s |
| 3. Im phăng phắc. Vậy là thoát rồi… | 10,36 s | 12,53 s |
| 4. Chưa. Ánh sáng tới trước, sóng nổ… | 12,58 s | 19,29 s |
| 5. Ầm! Kính vỡ tung, ngay chỗ anh… | 19,34 s | 22,04 s |
| 6. Rồi bụi phóng xạ sắp rơi xuống… | 22,09 s | 27,85 s |
| 7. Anh ở yên đó một ngày một… | 27,90 s | 33,34 s |

**Đo giọng trước, rồi chọn 1 trong 2:**
1. Mọi câu vừa khung ở trên, và chữ khớp hình → ghép thẳng vào `video-silent.mp4`. Mỗi câu đặt đúng giờ "Bắt đầu đọc", đừng nối liền các câu.
2. Có câu không vừa, hoặc đọc xong sớm quá 1 giây, hoặc chữ lệch hình thấy rõ → **đừng ép tốc độ giọng**. Chạy:
   `.venv/bin/python scripts/voice_muse.py import videos/78-bom-hat-nhan-short/script.txt videos/78-bom-hat-nhan-short/audio/ videos/78-bom-hat-nhan-short/build/`
   rồi xuất lại: `.venv/bin/python scripts/render_frames.py videos/78-bom-hat-nhan-short/animation.html videos/78-bom-hat-nhan-short/video-silent.mp4 --grain 0`. Hình và phụ đề tự chạy theo giọng.

Đừng vừa chạy `import` vừa dùng file mp4 cũ: phụ đề in sẵn theo giờ ước lượng.

Chữ phải trúng hình (giây): **loé** 2,01 · **cửa** 3,60 · **mù** 7,62 · **chẳng** 8,99 · **thoát** 11,53 · **sóng** 14,10 · **ba** 15,41 · **nằm** 16,76 · **Ầm** 19,34 · **vừa** 21,14 · **như** 23,38 · **mười** 24,55 · **giữa** 25,75 · **một** 28,53 · **bỏ** 31,86.

## Mốc cho SFX (gợi ý lấy từ trang hình, tên tiếng Anh là loại tiếng; Muse tự do đổi)
hum 0,02 · flash 2,01 · steps 3,60 · sting 7,62 · silence 8,99 · drone 14,10 · thud 16,76 · explosion 19,34 · glass 19,44 · wind 23,38 · clock 24,55 · door 25,75 · clock 28,53 · ting 31,86 · rewind 33,49

Giọng xong khoảng 32,49 s, hình còn khoảng 1,91 giây để nối về khung đầu (lặp). Nhạc nên nối được từ cuối về đầu.

## Nhạc: phải sạch bản quyền
Chỉ dùng nhạc không bị claim (vd. YouTube Audio Library). Sau khi tải lên, xem mục kiểm tra bản quyền trước khi công khai.

## Đăng
- Tiêu đề, đừng nói đáp án: "Chân trời loé sáng, có nên ra cửa sổ?". Bình luận ghim: "Chỗ nào trong nhà bạn xa cửa sổ nhất?"
- Mỗi ngày 1 Short.

## Nguồn
- CDC (Nuclear Blast FAQ): nhìn thẳng vào vụ nổ có thể mù tạm thời hoặc bỏng võng mạc; nằm sấp, chờ sóng nổ qua. Tài liệu ứng phó của Mỹ: ở xa thì sóng nổ có thể tới sau 30 giây hoặc hơn.
- Ready.gov, FEMA: có khoảng 10 phút trở lên trước khi bụi phóng xạ rơi; vào nhà gạch hoặc bê tông, chỗ giữa nhà hoặc tầng hầm, xa cửa sổ; ở trong 24 giờ, trừ khi được báo khác. Phóng xạ của bụi giảm nhanh trong ngày đầu.

## Chỗ chưa chắc
- Sóng nổ tới sau bao lâu là tuỳ khoảng cách. "Ba mươi giây" chỉ đúng khi ở xa, nên lời có chữ "có khi".
- Lời khuyên lấy từ CDC và FEMA của Mỹ.
- Hình minh hoạ, không theo tỉ lệ. Anh Lem và câu chuyện là bịa; lời khuyên và con số thì có nguồn.

## Vì sao chọn chủ đề này
Đo ngày 25/12 bằng `python3 scripts/topic_demand.py`: "bom hạt nhân nổ": 4 Short mới trên 20 nghìn view, cao nhất 502 nghìn. Chủ đề nóng chỉ tăng cơ hội, không bảo đảm.

Trang dựng hình dùng `template/engine.js`, `template/kit-world.js`, `template/kit-gapnan.js`.
