#!/usr/bin/env python
"""按站点实际用字，把 Noto Serif SC（400 / 700 / 900）子集化到 public/fonts/。

用法：
    python scripts/build-fonts.py

依赖：
    pip install fonttools brotli

逻辑：
    1. 扫描 src/ 下所有 .ts / .astro / .css / .md / .mdx / .json 文件，收集出现过的字符；
    2. 并上 ASCII 与常用中文标点，作为安全集合；
    3. 分别对 400 / 700 / 900 三个字重的完整简体中文字体做子集化，输出 woff2。
新增词条后如果引入了从未出现过的汉字，重新运行一次即可。
"""
from __future__ import annotations

import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
FONT_DIR = ROOT / "node_modules" / "@fontsource" / "noto-serif-sc" / "files"
OUT_DIR = ROOT / "public" / "fonts"
WEIGHTS = (400, 700, 900)
SUFFIXES = {".ts", ".astro", ".css", ".md", ".mdx", ".json"}

PUNCTUATION = (
    "　、。·ˉˇ¨〃々—～‖…‘’“”〔〕〈〉《》「」『』〖〗【】±×÷∶∧∨∑∏∪∩∈∷√⊥∥∠⌒⊙∫∮≡≌≈∽∝≠≮≯≤≥∞∵∴♂♀°′″℃"
    "＄¤￠￡‰§№☆★○●◎◇◆□■△▲※→←↑↓〓：；，！？（）【】《》—…·×÷−≤≥→←↑↓●○◆◇■□▲△★☆✓✗↻▾⌘"
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
)


def collect_chars() -> set[str]:
    chars: set[str] = set(PUNCTUATION)
    for path in SRC.rglob("*"):
        if path.is_file() and path.suffix in SUFFIXES:
            chars |= set(path.read_text(encoding="utf-8"))
    # 去掉控制字符与零宽字符
    return {c for c in chars if c >= " " and c not in "​﻿"}


def main() -> int:
    chars = collect_chars()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    chars_file = OUT_DIR / "_chars.txt"
    chars_file.write_text("".join(sorted(chars)), encoding="utf-8")
    print(f"collected {len(chars)} unique characters")

    try:
        for weight in WEIGHTS:
            src = FONT_DIR / f"noto-serif-sc-chinese-simplified-{weight}-normal.woff2"
            dst = OUT_DIR / f"noto-serif-sc-{weight}.woff2"
            if not src.exists():
                print(f"missing source font: {src}", file=sys.stderr)
                return 1
            subprocess.run(
                [
                    sys.executable,
                    "-m",
                    "fontTools.subset",
                    str(src),
                    f"--text-file={chars_file}",
                    f"--output-file={dst}",
                    "--flavor=woff2",
                    "--layout-features=*",
                    "--no-hinting",
                    "--desubroutinize",
                ],
                check=True,
            )
            print(f"  {dst.relative_to(ROOT)}  {dst.stat().st_size / 1024:.0f} KB")
    finally:
        chars_file.unlink(missing_ok=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
