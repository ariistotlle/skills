#!/usr/bin/env python3
"""Shoot stills of a served three.js page at exact timestamps, headless, and report page errors.

usage: stills.py URL OUT_PREFIX WxH [DPR] -- T1 T2 ...
  python3 stills.py http://127.0.0.1:8000/ /tmp/shot 960x540 2 -- 0 2.5 6
  -> /tmp/shot_00.00.png, /tmp/shot_02.50.png, /tmp/shot_06.00.png

The page must set window.__ready = true after its first frame and expose
window.__recordFrame(seconds) to draw the frame for a given time (the starter does both).
Serve the folder first; file:// pages cannot load ES modules.
"""
import sys
from playwright.sync_api import sync_playwright


def main():
    if "--" not in sys.argv or len(sys.argv) < 6:
        sys.exit(__doc__)
    split = sys.argv.index("--")
    url, prefix, size = sys.argv[1:4]
    dpr = float(sys.argv[4]) if split > 4 else 1.0
    times = [float(t) for t in sys.argv[split + 1:]]
    w, h = (int(v) for v in size.lower().split("x"))
    problems = []
    with sync_playwright() as p:
        # SwiftShader flags keep WebGL working on machines with no GPU; harmless where there is one.
        browser = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=dpr)
        page.on("pageerror", lambda e: problems.append(f"page error: {e}"))
        page.on("console", lambda m: problems.append(f"console {m.type}: {m.text}")
                if m.type == "error" else None)
        page.on("requestfailed", lambda r: problems.append(f"request failed: {r.url}"))
        page.goto(url)
        page.wait_for_function("window.__ready === true", timeout=120000)
        for t in times:
            page.evaluate(f"window.__recordFrame({t})")
            path = f"{prefix}_{t:05.2f}.png"
            page.screenshot(path=path)
            print("wrote", path)
        browser.close()
    if problems:
        print("PROBLEMS:")
        for line in dict.fromkeys(problems):
            print(" ", line)
        sys.exit(1)
    print("no page errors")


if __name__ == "__main__":
    main()
