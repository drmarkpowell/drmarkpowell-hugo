#!/usr/bin/env python3
"""Build the site to a temp dir and check the OWL landing page. Exit 1 on any failure.

Usage: python3 -I scripts/check_owl_page.py
"""
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SECTIONS = ["hero", "app", "how", "alphabets", "write", "library", "privacy", "plus", "faq", "get"]
BANNED = [
    "Star Wars", "Marvel", "Disney", "Lucasfilm", "Kree", "Wakanda", "Wakandan", "Krakoa", "Krakoan",
    "X-Men", "Cerebro", "Xavier", "Mutant", "Indiana Jones", "Forbidden Eye", "Xandar", "Xandarian",
    "Nova Corps", "Guardians of the Galaxy", "Rewind", "Vibranium", "Black Panther", "Nsibidi",
    "Galaxy's Edge", "Nebula", "Quasar", "Aether",
]
failures: list[str] = []


def check(ok: bool, message: str) -> None:
    if not ok:
        failures.append(message)


def build(out: Path, env_extra: dict[str, str] | None = None) -> None:
    env = {**os.environ, **(env_extra or {})}
    result = subprocess.run(
        ["hugo", "--minify", "-d", str(out), "--cleanDestinationDir"],
        cwd=ROOT, env=env, capture_output=True, text=True,
    )
    if result.returncode != 0:
        print(result.stdout + result.stderr)
        sys.exit(1)


def page(out: Path) -> str:
    return (out / "apps/owl/index.html").read_text(encoding="utf-8")


def check_common(out: Path, html: str, label: str) -> None:
    check((out / "apps/owl/privacy/index.html").exists(), f"{label}: privacy page missing")
    check((out / "apps/owl/terms/index.html").exists(), f"{label}: terms page missing")
    check(re.search(r'href="?/apps/owl/privacy/?[">\s]', html) is not None, f"{label}: no privacy link")
    check(re.search(r'href="?/apps/owl/terms/?[">\s]', html) is not None, f"{label}: no terms link")
    check(re.search(r"<title>[^<]*OWL", html) is not None, f"{label}: title lacks OWL")
    for s in SECTIONS:
        check(re.search(rf'id="?{s}"?[ >]', html) is not None, f"{label}: section #{s} missing")
    check(re.search(r'<script[^>]+src="?https?:', html) is None, f"{label}: third-party script")
    check(re.search(r'<link(?![^>]*rel="?canonical)[^>]+href="?https?:', html) is None, f"{label}: third-party link tag")
    check(re.search(r'href=(?:""|"#"|\'#\'|#)(?=[\s>])', html) is None, f"{label}: empty href")
    text = re.sub(r"<[^>]+>", " ", html)
    for word in BANNED:
        check(re.search(rf"\b{re.escape(word)}\b", text, re.I) is None, f"{label}: banned word '{word}'")


def main() -> int:
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "beta"
        build(out)
        check_common(out, page(out), "beta")
    if failures:
        print("FAIL")
        for f in failures:
            print(" -", f)
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
