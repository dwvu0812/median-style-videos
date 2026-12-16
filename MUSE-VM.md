# Muse VM — cấu hình máy render (cho Claude đọc)

Cập nhật 2026-12-16 theo yêu cầu chủ nhân, sau khi Short 30 WebGL render rất lâu.

## Phần cứng / hệ điều hành
- Linux x86_64 VM (kernel 7.0.0-57-generic), KHÔNG phải Mac của chủ nhân.
- CPU: AMD EPYC 9D25, 4 vCPU thấy được (thực tế chia sẻ ~1.5 CPU).
- RAM: 7.8 GiB tổng (cell ~6 GB dùng được), swap 1 GiB. Render song song dễ OOM — render serial, `--workers 6` tối đa đã kiểm chứng.
- Đĩa nhà: 150G, còn ~137G. `/tmp` chỉ 512M tmpfs, ephemeral — không để file lớn / clone repo ở /tmp.
- **GPU: KHÔNG CÓ.** Không `/dev/dri`, không `nvidia-smi`, không Metal. Chromium WebGL chạy SwiftShader (giả lập GPU bằng CPU).

## Hệ quả cho render
- Canvas 2D nét mảnh (Shorts 22–29): render frame-exact bằng Chromium headless chụp từng khung, CPU đủ nhanh, vài phút/video.
- WebGL2 nặng (Short 30: 1.000 con lắc đôi, HDR): trên Mac GPU Metal nhanh ~10x (`render_frames.py` mặc định `--use-angle=metal` khi darwin); trên VM này SwiftShader nên chậm hơn rất nhiều (Short 30 >25 phút chưa xong lúc ghi file này).
- Video WebGL nặng lần sau: ưu tiên render khung trên Mac của chủ nhân (GPU Metal), Muse làm voice/timing/mix/đóng gói/publish-pack. Nếu bắt buộc render trên VM: giảm số vật thể, độ phân giải preview, hoặc chấp nhận lâu và báo trước.

## Công cụ
- ffmpeg 8.1.2, python3 hệ thống + `.venv` trong repo working copy.
- `scripts/mix_cinematic_f32.py` là bản mix chạy được trong RAM này (bản gốc OOM); file này chỉ có local, không có trên remote — đừng ghi đè/xóa khi pull.
- `CHANNEL-HISTORY.md` (Maths Inside) chỉ local, không push.
- Working copy: `~/workspace/benford-sync/` (không phải git repo; pull/push qua GitHub connector).
- Voice: Muse TTS avocado_v2 speed 95, Shorts fast 1.25x — khóa, không đổi khi chưa được duyệt.
