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
SECTIONS = ["hero", "app", "how", "translate", "alphabets", "write", "library", "memories", "privacy", "plus", "faq", "get"]
# The keyboard is described in words: it has no clip yet.
CLIPS = ["android-scan", "photo-scan", "translate", "alphabet-menu", "compose-typing", "library-scene",
         "memories-map", "memories-show", "memories-keep"]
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


def png_or_jpeg_size(path: Path) -> tuple[int, int] | None:
    """Width and height of a JPEG or PNG, or None."""
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return int.from_bytes(data[16:20], "big"), int.from_bytes(data[20:24], "big")
    if data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(data):
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
                return int.from_bytes(data[i + 7:i + 9], "big"), int.from_bytes(data[i + 5:i + 7], "big")
            i += 2 + int.from_bytes(data[i + 2:i + 4], "big")
    return None


def check_privacy(out: Path, html: str, label: str) -> None:
    """The page advertises translation on both platforms, so the policy and the summary must cover both."""
    policy = (out / "apps/owl/privacy/index.html").read_text(encoding="utf-8")
    for platform in ("Translation on Android", "Translation on iPhone and iPad"):
        check(platform in policy, f"{label}: privacy policy does not cover '{platform}'")
    check("translation languages on Android" not in html, f"{label}: page says only Android downloads languages")


def beta_links() -> dict[str, str]:
    """The TestFlight and Play beta addresses in data/owl.yaml (empty when not set)."""
    data = (ROOT / "data/owl.yaml").read_text(encoding="utf-8")
    return {key: (re.search(rf'^\s+{key}: *"([^"]*)"', data, re.M) or [None, ""])[1] for key in ("testflight", "play_beta")}


def check_media(out: Path, html: str, label: str) -> None:
    """Every clip and poster the page names exists; videos stay under 1.5 MB; the social card is right."""
    for attr in ("data-webm", "data-mp4", "data-poster"):
        for ref in re.findall(rf'{attr}="?(/[^"\s>]+)', html):
            check((out / ref.lstrip("/")).exists(), f"{label}: {attr} file missing: {ref}")
    named = re.findall(r'data-clip="?([a-z-]+)', html)
    for clip in CLIPS:
        check(clip in named, f"{label}: no {clip} clip on the page")
    for clip in named:
        for ext in ("webm", "mp4"):
            f = out / f"images/owl/clips/{clip}.{ext}"
            check(f.exists(), f"{label}: clip file missing: {f.name}")
            if f.exists():
                check(f.stat().st_size <= 1_500_000, f"{label}: {f.name} is over 1.5 MB")
    for tag in ("og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:image"):
        check(re.search(rf'(?:property|name)="?{tag}"?', html) is not None, f"{label}: {tag} missing")
    check('content=summary_large_image' in html or 'content="summary_large_image"' in html, f"{label}: twitter card type")
    og = out / "images/owl/og.jpg"
    check(og.exists(), f"{label}: og.jpg missing")
    if og.exists():
        check(png_or_jpeg_size(og) == (1200, 630), f"{label}: og.jpg is {png_or_jpeg_size(og)}, need 1200x630")


def check_quality(out: Path, html: str, label: str) -> None:
    """Accessibility basics and the first-view weight budget."""
    check(len(re.findall(r"<h1[ >]", html)) == 1, f"{label}: need exactly one h1")
    levels = [int(m) for m in re.findall(r"<h([1-6])[ >]", html)]
    for prev, cur in zip(levels, levels[1:]):
        check(cur <= prev + 1, f"{label}: heading level jumps from h{prev} to h{cur}")
    for img in re.findall(r"<img\b[^>]*>", html):
        check(re.search(r"\balt(?:=|\s|>|/)", img) is not None, f"{label}: img without alt: {img[:80]}")
    for video in re.findall(r"<video\b[^>]*>", html):
        check("poster" in video, f"{label}: video without poster")
    # First view: the HTML, stylesheet, script and the hero's font (Cinzel) must stay under 1 MB.
    total = len(html.encode())
    for ref in re.findall(r'(?:href|src)="?(/(?:css|js)/[^"\s>]+)', html):
        f = out / ref.lstrip("/")
        total += f.stat().st_size if f.exists() else 0
    total += (out / "fonts/owl/owl-cinzel.woff2").stat().st_size
    check(total < 1_000_000, f"{label}: first view is {total} bytes (budget 1,000,000)")
    # Reduce Motion must be handled in CSS.
    css = "".join(p.read_text() for p in (out / "css").glob("owl-landing*.css"))
    check("prefers-reduced-motion" in css, f"{label}: no reduced-motion CSS")


def main() -> int:
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "beta"
        build(out)
        html = page(out)
        check_common(out, html, "beta")
        check_content(html, "beta")
        check_quality(out, html, "beta")
        check_media(out, html, "beta")
        check_privacy(out, html, "beta")
        check("Join the iPhone beta" in html, "beta: join button missing")
        for name, url in beta_links().items():
            if url:
                check(url in html, f"beta: {name} link missing")
            else:
                check(f"mailto:{SUPPORT}?subject=OWL%20beta" in html, f"beta: mailto fallback for {name} missing")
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
