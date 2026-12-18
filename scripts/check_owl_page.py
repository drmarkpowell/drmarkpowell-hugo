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


ALPHABETS = ["Aurebesh", "Celestial", "Droid", "Ancestral", "Cosmic", "Helix", "Relic"]
FAQ = [
    "Is it free?", "Which alphabets can it read?", "Does it work offline?", "What about my photos?",
    "Is there an Android version?", "Why is there a small OWL mark on shared pictures?",
]
SUPPORT = "xeno@decodewithowl.com"


def check_content(html: str, label: str) -> None:
    text = re.sub(r"<[^>]+>", " ", html)
    for name in ALPHABETS:
        check(name in text, f"{label}: alphabet {name} missing")
    for q in FAQ:
        check(q in text, f"{label}: FAQ '{q}' missing")
    for price in ["$4.99", "$14.99", "$39.99"]:
        check(price in text, f"{label}: price {price} missing")
    check("US prices" in text, f"{label}: prices not labelled US")


def main() -> int:
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "beta"
        build(out)
        html = page(out)
        check_common(out, html, "beta")
        check_content(html, "beta")
        check("Join the iPhone beta" in html, "beta: join button missing")
        check(f"mailto:{SUPPORT}?subject=OWL%20beta" in html, "beta: mailto fallback missing")
        check("Download on the App Store" not in html, "beta: store badge shown in beta mode")

        launch = Path(tmp) / "launch"
        build(launch, {"HUGO_OWL_MODE": "launch"})
        lhtml = page(launch)
        check_common(launch, lhtml, "launch")
        check("Download on the App Store" in lhtml, "launch: App Store badge missing")
        check("Get it on Google Play" in lhtml, "launch: Google Play button missing")
        check("Join the iPhone beta" not in lhtml, "launch: beta button still shown")
    if failures:
        print("FAIL")
        for f in failures:
            print(" -", f)
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
