#!/usr/bin/env python3
"""Chủ đề này có đang "chạy" trên YouTube Shorts không? Hỏi TRƯỚC khi dựng video.

  python3 scripts/topic_demand.py "lặn xuống đáy biển sâu nhất" "bơi qua thái bình dương"

Với mỗi chủ đề: tìm trên YouTube, chỉ đếm Short đăng trong ~2 tháng gần đây.
  moi>=20K : số Short mới đạt từ 20 nghìn view (kênh nhỏ cũng lên được = chủ đề đang chạy)
  max_moi  : Short mới cao nhất
  max_cu   : Short cũ cao nhất (chủ đề từng lên, chưa chắc còn lên)
Đọc: moi>=20K từ 2 trở lên = MẠNH. 1 = VỪA. 0 = YẾU, đừng dựng.
Đã thử 24/12/2026: "đào xuyên trái đất" MẠNH (kênh mình 28K và 32K), "bơi qua thái bình dương" YẾU.
Không gửi gì riêng tư: chỉ mở trang tìm kiếm công khai."""
import concurrent.futures as cf, re, subprocess, sys, urllib.parse

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
UNIT = {"thousand": 1e3, "million": 1e6, "billion": 1e9}


def look(q):
    h = subprocess.run(["curl", "-s", "-m", "30", "-A", UA, "-H", "Accept-Language: en-US", "https://www.youtube.com/results?hl=en&gl=VN&search_query=" + urllib.parse.quote(q + " shorts")], capture_output=True, text=True).stdout
    new, old = [], []
    for t, n, u, age in set(re.findall(r'"accessibilityText":"([^"]+?), ([\d.,]+) ?(thousand|million|billion)? views?, ([^"]+?) ago - play Short"', h)):
        v = float(n.replace(",", "")) * UNIT.get(u, 1); fresh = bool(re.search(r"second|minute|hour|day|week|^1 month", age))
        (new if fresh else old).append((v, t, age))
    return q, sorted(new, reverse=True), sorted(old, reverse=True)


def k(v): return f"{v / 1e6:.1f}M" if v >= 1e6 else f"{v / 1e3:.0f}K" if v >= 1e3 else f"{v:.0f}"


if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    with cf.ThreadPoolExecutor(4) as e: rows = list(e.map(look, sys.argv[1:]))
    for q, new, old in sorted(rows, key=lambda r: -sum(v >= 2e4 for v, *_ in r[1])):
        hot = sum(v >= 2e4 for v, *_ in new); verdict = "MẠNH" if hot >= 2 else "VỪA" if hot == 1 else "YẾU" if new or old else "KHÔNG ĐỌC ĐƯỢC"
        print(f"{verdict:5} moi>=20K={hot}  max_moi={k(new[0][0]) if new else '-':>6}  max_cu={k(old[0][0]) if old else '-':>6}  {q}")
        for v, t, age in new[:2]: print(f"        {k(v):>6}  {age:>9}  {t[:70]}")
