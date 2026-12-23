#!/usr/bin/env python3
"""Bộ đồ 3D của Lemora. Hướng dẫn đầy đủ: KIT-3D.md

  .venv/bin/python scripts/kit3d.py new 56-ten-video-short   # tạo thư mục video mới từ mẫu
  .venv/bin/python scripts/kit3d.py check 56                 # soi lỗi trong script.txt + scene.js
  .venv/bin/python scripts/kit3d.py look 56                  # chụp ảnh các mốc -> build/look.png (máy yếu vẫn chạy)
  .venv/bin/python scripts/kit3d.py look 56 --at 0,1.5,3     # chụp đúng các giây này
  .venv/bin/python scripts/kit3d.py render 56                # xuất video-silent.mp4 (cần Mac có GPU)
  .venv/bin/python scripts/kit3d.py render 56 --to 5         # chỉ xuất 5 giây đầu -> thu.mp4

Tự dựng vật mới (bài dạy: TU-DUNG-VAT-3D.md)
  .venv/bin/python scripts/kit3d.py object banana            # tạo template/kit3d/objects/banana.js từ mẫu
  .venv/bin/python scripts/kit3d.py turn banana              # chụp vật từ 8 phía -> template/kit3d/objects/banana.png
  .venv/bin/python scripts/kit3d.py turn banana --set open=1 # chụp khi nút open = 1
"""
import argparse, glob, json, os, re, shutil, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KIT = os.path.join(ROOT, "template", "kit3d"); MAC = sys.platform == "darwin"


def die(msg): print("LỖI: " + msg); sys.exit(1)


def folder(n):
    n = n.rstrip("/").split("/")[-1]; hits = [d for d in glob.glob(os.path.join(ROOT, "videos", n + "*")) if os.path.isdir(d) and re.match(re.escape(n) + r"(-|$)", os.path.basename(d))]
    if len(hits) != 1: die(f'tìm thấy {len(hits)} thư mục cho "{n}" trong videos/. Ghi rõ tên hơn.')
    if not os.path.exists(os.path.join(hits[0], "scene.js")): die(f"{os.path.relpath(hits[0], ROOT)} không có scene.js, nên không phải video của bộ đồ 3D.")
    return hits[0]


def timing(d):
    """draft timing from script.txt; real timing (made by voice_muse.py import) is never overwritten"""
    b, s, j = os.path.join(d, "build"), os.path.join(d, "script.txt"), os.path.join(d, "build", "timing.json")
    if os.path.exists(j) and '"draft"' not in open(j, encoding="utf-8").read(400): 
        if os.path.getmtime(s) > os.path.getmtime(j): print("CHÚ Ý: script.txt mới hơn giọng thật. Nếu đã đổi lời, tạo giọng lại rồi chạy voice_muse.py import.")
        return
    os.makedirs(b, exist_ok=True); r = subprocess.run([sys.executable, os.path.join(ROOT, "scripts", "voice_muse.py"), "draft", s, b, "300"], capture_output=True, text=True)
    if r.returncode: die("script.txt có lỗi:\n" + (r.stderr or r.stdout)[-600:])


def browser(pw):
    exe = os.environ.get("CHROMIUM_PATH") or next(iter(sorted(glob.glob(os.path.expanduser("~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell")) + glob.glob(os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell")), reverse=True)), None)
    return pw.chromium.launch(executable_path=exe, args=["--force-color-profile=srgb"] + (["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] if MAC and not os.environ.get("KIT3D_CPU") else ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]))


def session(d, scale, shots=None, out=None):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = browser(pw); pg = b.new_page(viewport={"width": 540, "height": 960}); js = []
        pg.on("pageerror", lambda e: js.append(str(e)[:400])); pg.goto("file://" + os.path.join(d, "animation.html") + f"?render=1&aa=1&s={scale}")
        try: pg.wait_for_function("window.ENGINE_READY === true", timeout=120000)
        except Exception: b.close(); die("trang không mở được. " + (" | ".join(js) or "Không rõ lý do.") + "\nThường là scene.js thiếu dấu phẩy, dấu ngoặc hoặc dấu nháy.")
        info = pg.evaluate("({e: KIT3D_ERRORS, w: KIT3D_WARNINGS, d: E.duration, b: E.B, c: E.T.cues})"); info["e"] = list(dict.fromkeys(info["e"] + js))
        if shots:
            pg.evaluate("document.getElementById('stage').style.transform='scale(.5)'")
            for i, t in enumerate(shots(info)): pg.evaluate("t => renderAt(t)", t); pg.screenshot(path=os.path.join(out, f"{i:03d}.png"), timeout=180000)
        b.close(); return info


def report(d, i):
    print(f"{os.path.basename(d)}: dài {i['d']:.2f} s"); [print(f"  beat{k + 1}  {b['start']:.2f}–{b['end']:.2f} s  {b['text']}") for k, b in enumerate(i["b"])]
    print("  mốc trong lời: " + (", ".join(f"{k}={v:.2f}" for k, v in i["c"].items()) or "chưa có"))
    [print("LỖI: " + e) for e in i["e"]]; [print("CHÚ Ý: " + w) for w in i["w"]]; print(f"=> {len(i['e'])} lỗi, {len(i['w'])} chú ý" + ("" if i["e"] else ". Dùng được."))
    return not i["e"]


def turn(a):
    """photograph one object from 8 sides, no script needed"""
    from playwright.sync_api import sync_playwright
    n, knobs = a.video, {k.strip(): float(v) for k, v in (x.split("=") for x in a.set.split(",") if x)}
    if not os.path.exists(os.path.join(KIT, "objects", n + ".js")): die(f"chưa có vật {n}. Tạo bằng: kit3d.py object {n}")
    top = os.path.join(ROOT, "videos", f".kit3d-turn-{os.getpid()}"); os.makedirs(os.path.join(top, "build")); shots = [(20, 12), (0, 5), (65, 12), (110, 12), (180, 12), (-65, 12), (20, 50), (-20, 3)]
    try:
        shutil.copy(os.path.join(KIT, "animation.html"), top); open(os.path.join(top, "build", "timing.js"), "w").write('window.TIMING={"total":9,"beats":[{"i":0,"start":0,"end":9,"text":"."}],"words":[],"cues":{}};')
        with sync_playwright() as pw:
            b = browser(pw); js = []; scene = {"title": [" "], "titleUntil": 0.01, "object": n, "start": {**knobs}, "steps": [{"at": i + 0.01, "take": 0, "camera": {"to": n, "turn": t, "tilt": k}} for i, (t, k) in enumerate(shots)]}
            open(os.path.join(top, "scene.js"), "w").write("window.SCENE=" + json.dumps(scene)); pg = b.new_page(viewport={"width": 540, "height": 960}); pg.on("pageerror", lambda e: js.append(str(e)[:500])); pg.goto("file://" + os.path.join(top, "animation.html") + f"?render=1&aa=1&s={0.5 if MAC and not os.environ.get('KIT3D_CPU') else 0.3}&zoom={a.zoom}")
            try: pg.wait_for_function("window.ENGINE_READY === true", timeout=120000)
            except Exception: js.append("trang không mở được: file .js của vật thiếu dấu phẩy, ngoặc hoặc dấu `")
            errs = js + (pg.evaluate("window.KIT3D_ERRORS || []"))
            if errs: b.close(); print("\n".join("LỖI: " + e for e in dict.fromkeys(errs))); sys.exit(1)
            pg.evaluate("document.getElementById('stage').style.transform='scale(.5)';document.getElementById('svg').style.display='none'")
            for i in range(len(shots)): pg.evaluate("t => renderAt(t)", i + 0.5); pg.screenshot(path=os.path.join(top, f"{i:03d}.png"), timeout=180000)
            b.close()
        out = os.path.join(KIT, "objects", n + ".png"); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(top, "%03d.png"), "-vf", "crop=iw:iw*1.35,scale=440:-1,tile=4x2:padding=6", "-frames:v", "1", out], check=True)
        print("8 phía: chéo phải · thẳng mặt · phải · sau-phải · sau lưng · trái · nhìn từ trên · chéo trái sát đất\n-> " + os.path.relpath(out, ROOT))
    finally: shutil.rmtree(top, ignore_errors=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("cmd", choices=["new", "check", "look", "render", "object", "turn"]); ap.add_argument("video"); ap.add_argument("--at"); ap.add_argument("--to", type=float); ap.add_argument("--from", dest="t0", type=float, default=0.0); ap.add_argument("--set", default="", help="nút=số, cách nhau bằng dấu phẩy"); ap.add_argument("--zoom", type=float, default=1.0, help="2 = lại gần gấp đôi"); ap.add_argument("--force", action="store_true"); a = ap.parse_args()
    if a.cmd == "new":
        if not re.match(r"^\d+-[a-z0-9-]+$", a.video): die("tên phải như 56-ten-video-short: số, gạch ngang, chữ thường không dấu.")
        d = os.path.join(ROOT, "videos", a.video)
        if os.path.exists(d) or glob.glob(os.path.join(ROOT, "videos", a.video.split("-")[0] + "-*")): die(f"số {a.video.split('-')[0]} đã có trong videos/. Chọn số khác.")
        os.makedirs(d); [shutil.copy(os.path.join(KIT, x), os.path.join(d, y)) for x, y in (("animation.html", "animation.html"), ("example-scene.js", "scene.js"), ("example-script.txt", "script.txt"))]
        print(f"Đã tạo videos/{a.video}/\n1. Viết lời vào script.txt\n2. Viết hình vào scene.js\n3. Chạy: .venv/bin/python scripts/kit3d.py check {a.video.split('-')[0]}"); return
    if a.cmd == "object":
        n, al = a.video, os.path.join(KIT, "objects", "all.js"); f = os.path.join(KIT, "objects", n + ".js")
        if not re.match(r"^[a-z][a-z0-9]*$", n): die("tên vật: chữ thường không dấu, liền nhau, ví dụ banana.")
        if os.path.exists(f): die(f"đã có vật {n}. Chọn tên khác.")
        open(f, "w", encoding="utf-8").write(open(os.path.join(KIT, "example-object.txt"), encoding="utf-8").read().replace("NAME", n)); t = open(al, encoding="utf-8").read(); open(al, "w", encoding="utf-8").write(t.replace("].forEach", f', "{n}"].forEach', 1))
        print(f"Đã tạo {os.path.relpath(f, ROOT)}\nXem nó: .venv/bin/python scripts/kit3d.py turn {n}"); return
    if a.cmd == "turn": turn(a); return
    d = folder(a.video); timing(d); slow = not MAC or bool(os.environ.get("KIT3D_CPU"))
    if a.cmd == "check": sys.exit(0 if report(d, session(d, 0.1)) else 1)
    if a.cmd == "look":
        def times(i):
            if a.at: return [float(x) for x in a.at.split(",")]
            v = [0.0]; [v.extend([b["start"] + 0.55 * (b["end"] - b["start"]), b["end"]]) for b in i["b"] if b["end"] <= i["d"]]; return v
        with tempfile.TemporaryDirectory() as tmp:
            i = session(d, 0.25 if slow else 0.5, times, tmp); ok = report(d, i); n = len(os.listdir(tmp)); c = min(6, n); out = os.path.join(d, "build", "look.png")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(tmp, "%03d.png"), "-vf", f"scale=360:-1,tile={c}x{-(-n // c)}:padding=6", "-frames:v", "1", out], check=True)
        print("ảnh ở giây: " + ", ".join(f"{t:.2f}" for t in times(i)) + "\n-> " + os.path.relpath(out, ROOT) + "  (đọc từ trái qua phải, trên xuống dưới)"); sys.exit(0 if ok else 1)
    if slow and not a.force: die("máy này không có GPU, render sẽ rất lâu. Đẩy git rồi chạy đúng lệnh này trên Mac của chủ nhân.")
    if not report(d, session(d, 0.1)): die("sửa hết lỗi ở trên rồi mới render.")
    part = a.to is not None or a.t0 > 0; out = os.path.join(d, "thu.mp4" if part else "video-silent.mp4")
    cmd = [sys.executable, os.path.join(ROOT, "scripts", "render_frames.py"), os.path.join(d, "animation.html"), out, "--workers", "3", "--grain", "0", "--from", str(a.t0)] + (["--to", str(a.to)] if a.to is not None else [])
    sys.exit(subprocess.run(cmd).returncode)


if __name__ == "__main__": main()
