#!/usr/bin/env python
"""把本机 DST 安装目录里的 data/databundles/scripts.zip 解包到 game-scripts/scripts/。

用法：
    python scripts/extract-scripts.py
    python scripts/extract-scripts.py "D:/Program Files/Steam/steamapps/common/Don't Starve Together"

解包结果目录已在 .gitignore 中忽略，只用于本地检索与核对源码行号。
"""
from __future__ import annotations

import pathlib
import sys
import time
import zipfile

DEFAULT_DST = pathlib.Path("D:/Program Files/Steam/steamapps/common/Don't Starve Together")
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "game-scripts"


def main() -> int:
    dst = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DST
    bundle = dst / "data" / "databundles" / "scripts.zip"
    version_file = dst / "version.txt"
    if not bundle.exists():
        print(f"找不到 {bundle}，请把 DST 安装目录作为参数传入。", file=sys.stderr)
        return 1
    version = version_file.read_text(encoding="utf-8").strip() if version_file.exists() else "unknown"
    t0 = time.time()
    with zipfile.ZipFile(bundle) as zf:
        names = zf.namelist()
        zf.extractall(OUT_DIR)
    lua_count = sum(1 for n in names if n.endswith(".lua"))
    print(f"DST version : {version}")
    print(f"entries     : {len(names)} ({lua_count} lua files)")
    print(f"extracted to: {OUT_DIR / 'scripts'}")
    print(f"elapsed     : {time.time() - t0:.1f}s")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
