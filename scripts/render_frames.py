#!/usr/bin/env python3
"""Frame-exact export for engine.js animations (pipeline v4).

Replaces scripts/export_video.py (realtime screen recording). Instead of
recording a live page, we step time: renderAt(i/fps) -> screenshot -> ffmpeg.
No click offset, no clock drift, no dropped frames, any fps, and N browser
workers render slices in parallel (faster than realtime).

  # full video, muxed with the mix
  .venv/bin/python scripts/render_frames.py videos/NN/animation.html out.mp4 --audio videos/NN/build/mix.wav
  # quick look at a slice, low fps
  .venv/bin/python scripts/render_frames.py videos/NN/animation.html /tmp/slice.mp4 --from 20 --to 30 --fps 15
  # stills for review (PNG per time)
  .venv/bin/python scripts/render_frames.py videos/NN/animation.html outdir/ --stills 0,3.5,12
"""
import argparse, asyncio, json, os, subprocess, sys, tempfile, shutil
from playwright.async_api import async_playwright


async def open_page(browser, url, w, h):
    page = await browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
    await page.goto(url)
    await page.wait_for_function("window.ENGINE_READY === true", timeout=180000)
    await page.evaluate("document.fonts.ready")
    return page


async def render_slice(browser, url, w, h, frames, fps, out_path, grain):
    page = await open_page(browser, url, w, h)
    vf = f"noise=alls={grain}:allf=t" if grain else "null"
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(fps), "-i", "-",
         "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", out_path],
        stdin=subprocess.PIPE)
    for i in frames:
        await page.evaluate("t => renderAt(t)", i / fps)
        ff.stdin.write(await page.screenshot(type="jpeg", quality=95, timeout=180000))
    ff.stdin.close(); ff.wait()
    await page.close()


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html"); ap.add_argument("out")
    ap.add_argument("--audio"); ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--w", type=int, default=1080); ap.add_argument("--h", type=int, default=1920)
    ap.add_argument("--from", dest="t0", type=float, default=0.0)
    ap.add_argument("--to", dest="t1", type=float)
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--grain", type=int, default=2, help="film grain strength (0 = off)")
    ap.add_argument("--stills", help="comma list of times -> PNGs in out dir")
    ap.add_argument("--dump-sfx", help="write the page's window.SFX event list to this JSON and exit")
    ap.add_argument("--cpu", action="store_true", help="do not use the graphics card (default on a Mac: GPU through Metal, ~10x faster for WebGL pages)")
    a = ap.parse_args()
    url = "file://" + os.path.abspath(a.html) + "?render=1"

    async with async_playwright() as p:
        exe = os.environ.get("CHROMIUM_PATH")
        if not exe:  # fall back to any cached Playwright headless shell (version-agnostic)
            import glob
            c = sorted(glob.glob(os.path.expanduser("~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell"))
                       + glob.glob(os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell")))
            exe = c[-1] if c else None
        gpu = ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] if sys.platform == "darwin" and not a.cpu else []
        browser = await p.chromium.launch(executable_path=exe,
                                          args=["--force-color-profile=srgb", "--font-render-hinting=none"] + gpu)
        if a.dump_sfx:
            page = await open_page(browser, url, a.w, a.h)
            data = await page.evaluate("({sfx: window.SFX || [], duration: E.duration, cues: E.T.cues})")
            json.dump(data, open(a.dump_sfx, "w"), indent=1)
            print(f"{len(data['sfx'])} sfx events ->", a.dump_sfx); await browser.close(); return
        if a.stills:
            os.makedirs(a.out, exist_ok=True)
            page = await open_page(browser, url, a.w, a.h)
            for s in a.stills.split(","):
                t = float(s)
                await page.evaluate("t => renderAt(t)", t)
                await page.screenshot(path=os.path.join(a.out, f"t{t:06.2f}.png"))
            print("stills ->", a.out); await browser.close(); return

        page = await open_page(browser, url, a.w, a.h)
        dur = await page.evaluate("E.duration"); await page.close()
        t1 = a.t1 if a.t1 is not None else dur
        f0, f1 = int(round(a.t0 * a.fps)), int(round(t1 * a.fps))
        frames = list(range(f0, f1))
        n = max(1, min(a.workers, len(frames) // 30 or 1))
        size = (len(frames) + n - 1) // n
        tmp = tempfile.mkdtemp(prefix="render_")
        parts = [os.path.join(tmp, f"part{k:02d}.mp4") for k in range(n)]
        print(f"rendering {len(frames)} frames @ {a.fps}fps ({a.t0:.2f}-{t1:.2f}s) with {n} workers")
        await asyncio.gather(*[
            render_slice(browser, url, a.w, a.h, frames[k * size:(k + 1) * size], a.fps, parts[k], a.grain)
            for k in range(n)])
        await browser.close()

    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{q}'\n" for q in parts))
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst]
    if a.audio:
        cmd += ["-ss", str(a.t0), "-t", str(t1 - a.t0), "-i", a.audio, "-map", "0:v", "-map", "1:a",
                "-c:a", "aac", "-b:a", "192k", "-shortest"]
    cmd += ["-c:v", "copy", "-movflags", "+faststart", a.out]
    subprocess.run(cmd, check=True)
    shutil.rmtree(tmp)
    print("->", a.out)


if __name__ == "__main__":
    asyncio.run(main())
