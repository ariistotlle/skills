#!/usr/bin/env bash
# Render a fly-camera film to MP4.
# usage: render.sh <film-folder> <out.mp4> [fps=60] [WxH css viewport=540x960] [dpr=2]
# 540x960 at dpr 2 = 1080x1920 (9:16). For 16:9 use 960x540. For 1:1 use 540x540.
set -euo pipefail
DIR="$(cd "$1" && pwd)"; OUT="$2"; FPS="${3:-60}"; SIZE="${4:-540x960}"; DPR="${5:-2}"
HERE="$(cd "$(dirname "$0")" && pwd)"
FC="$HERE/../../frame-capture/scripts"          # sibling workflow in 3d-pack
PORT=$(( 8200 + RANDOM % 600 ))
python3 "$FC/serve.py" "$DIR" --port "$PORT" >/dev/null 2>&1 & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
# duration comes from the page (sum of holds + travels + fade)
SECS=$(python3 - "$PORT" "$SIZE" <<'EOF'
import sys, asyncio
from playwright.async_api import async_playwright
async def m():
    w, h = map(int, sys.argv[2].split("x"))
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = await b.new_page(viewport={"width": w, "height": h})
        await pg.goto(f"http://127.0.0.1:{sys.argv[1]}/?t=0")
        await pg.wait_for_function("window.__ready === true", timeout=60000)
        print(await pg.evaluate("window.__duration")); await b.close()
asyncio.run(m())
EOF
)
echo "duration ${SECS}s"
python3 "$FC/record.py" "http://127.0.0.1:$PORT/" "$OUT" --seconds "$SECS" --fps "$FPS" \
  --size "$SIZE" --dpr "$DPR" --ready "window.__ready === true" --preset veryfast
