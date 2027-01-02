#!/usr/bin/env python3
"""
Automated Google Drive Portfolio Sync
Strictly mirrors the contents of Google Drive folder:
  https://drive.google.com/drive/folders/1S-HNJfc6mxK-4bwI6tG53bGju-ycYtrB?usp=drive_link

Zero API key or OAuth credentials required (reads public embeddedfolderview).
- Keeps curated bilingual metadata for existing file IDs.
- Auto-adds any newly uploaded video/photo file with thumbnail & Drive preview.
- Auto-removes any file no longer present in the Drive folder.
"""

from __future__ import annotations

import datetime as dt
import html
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

FOLDER_ID = "1S-HNJfc6mxK-4bwI6tG53bGju-ycYtrB"
FOLDER_URL = f"https://drive.google.com/drive/folders/{FOLDER_ID}?usp=drive_link"
EMBED_URL = f"https://drive.google.com/embeddedfolderview?id={FOLDER_ID}#list"

ROOT = Path(__file__).resolve().parent.parent
CURATED_PATH = ROOT / "assets" / "data" / "curated-metadata.json"
MANIFEST_PATH = ROOT / "assets" / "data" / "drive-projects.json"
JS_OUT_PATH = ROOT / "assets" / "js" / "projects-data.js"
THUMBS_DIR = ROOT / "assets" / "images" / "thumbs"

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic"}
VIDEO_EXTS = {".mp4", ".mov", ".m4v", ".webm", ".avi", ".mkv"}


def fetch_drive_entries(folder_id: str) -> list[dict[str, str]]:
    url = f"https://drive.google.com/embeddedfolderview?id={folder_id}#list"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
            "Accept-Language": "en-US,en;q=0.9,ar;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        body = resp.read().decode("utf-8", errors="replace")

    matches = re.findall(
        r'id="entry-([A-Za-z0-9_-]+)".*?<div class="flip-entry-title">([^<]+)</div>',
        body,
        re.S,
    )
    seen = set()
    entries: list[dict[str, str]] = []
    for fid, raw_name in matches:
        if fid in seen:
            continue
        seen.add(fid)
        name = html.unescape(raw_name).strip()
        if not name:
            continue
        entries.append({"driveId": fid, "fileName": name})
    return entries


def slugify_id(drive_id: str) -> str:
    return f"drive-{drive_id[:10].lower()}"


def infer_media_type(file_name: str) -> str:
    ext = Path(file_name.strip()).suffix.lower()
    if ext in IMAGE_EXTS:
        return "image"
    return "video"


def clean_display_title(file_name: str) -> str:
    stem = Path(file_name.strip()).stem
    cleaned = re.sub(r"[_\s]+", " ", stem).strip(" -.")
    return cleaned or file_name.strip()


def auto_categorize(file_name: str, media_type: str) -> tuple[str, list[str]]:
    low = file_name.lower()
    if media_type == "image":
        return "photography", ["photography"]
    if any(k in low for k in ("اعلان", "إعلان", "ad", "commercial", "هايبر", "مطعم", "بيتزا", "مشاوي", "الالفي")):
        return "advertisements", ["advertisements", "video-editing"]
    if any(k in low for k in ("opening", "promo", "ترويج", "المركز العلمي", "فيلا", "فرع", "itqan", "stream")):
        return "promotional", ["promotional", "video-editing"]
    if any(k in low for k in ("تصميم", "design", "logo", "brand", "زهره", "برانشز", "avera")):
        return "graphic-design", ["graphic-design", "social-media"]
    if any(k in low for k in ("reel", "تحدي", "هاشتاج", "جيماوي", "القطعه", "social")):
        return "social-media", ["social-media", "video-editing"]
    return "video-editing", ["video-editing", "photography"]


def download_thumbnail(drive_id: str, dest: Path) -> bool:
    if dest.exists() and dest.stat().st_size > 2500:
        return True
    url = f"https://drive.google.com/thumbnail?id={drive_id}&sz=w800"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = resp.read()
        if len(data) > 2000:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            return True
    except Exception as exc:
        print(f"  [warn] Could not download thumbnail for {drive_id}: {exc}", file=sys.stderr)
    return False


def main() -> int:
    THUMBS_DIR.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)

    curated: dict[str, dict] = {}
    if CURATED_PATH.exists():
        curated = json.loads(CURATED_PATH.read_text(encoding="utf-8"))

    print(f"Fetching live Drive folder contents: {FOLDER_URL}")
    live_entries = fetch_drive_entries(FOLDER_ID)
    if not live_entries:
        print("ERROR: Drive returned 0 entries; aborting so live catalog is not wiped.", file=sys.stderr)
        return 1

    print(f"Live entries found: {len(live_entries)}")

    synced_items: list[dict] = []
    added_count = 0

    for entry in live_entries:
        fid = entry["driveId"]
        fname = entry["fileName"]
        media_type = infer_media_type(fname)

        if fid in curated:
            item = dict(curated[fid])
            item["driveId"] = fid
            item["fileName"] = fname
            item["mediaType"] = item.get("mediaType", media_type)
            item["driveUrl"] = f"https://drive.google.com/file/d/{fid}/view"
            # Verify local thumbnail exists; otherwise fall back to Drive live thumbnail
            thumb_rel = item.get("thumb", "")
            thumb_abs = ROOT / thumb_rel if thumb_rel else None
            if not thumb_abs or not thumb_abs.exists():
                dl_path = THUMBS_DIR / f"{fid}.jpg"
                if download_thumbnail(fid, dl_path):
                    item["thumb"] = f"assets/images/thumbs/{fid}.jpg"
                else:
                    item["thumb"] = f"https://drive.google.com/thumbnail?id={fid}&sz=w800"
        else:
            added_count += 1
            title_clean = clean_display_title(fname)
            cat, tags = auto_categorize(fname, media_type)
            dl_path = THUMBS_DIR / f"{fid}.jpg"
            if download_thumbnail(fid, dl_path):
                thumb_path = f"assets/images/thumbs/{fid}.jpg"
            else:
                thumb_path = f"https://drive.google.com/thumbnail?id={fid}&sz=w800"

            is_img = media_type == "image"
            item = {
                "id": slugify_id(fid),
                "driveId": fid,
                "fileName": fname,
                "mediaType": media_type,
                "driveUrl": f"https://drive.google.com/file/d/{fid}/view",
                "thumb": thumb_path,
                "aspect": "portrait",
                "duration": "PHOTO" if is_img else "HD",
                "resolution": "IMAGE" if is_img else "Drive HD",
                "featured": False,
                "category": cat,
                "tags": tags,
                "title": {
                    "ar": title_clean,
                    "en": title_clean,
                },
                "client": {
                    "ar": "مضاف تلقائياً من Google Drive",
                    "en": "Auto-Synced from Google Drive",
                },
                "description": {
                    "ar": "عمل مضاف حديثاً ومتزامن تلقائياً من مجلد الأعمال الرسمي على Google Drive.",
                    "en": "Newly uploaded creative work automatically synced from the official Google Drive portfolio folder.",
                },
                "contribution": {
                    "ar": "تصوير فوتوغرافي • إنتاج بصري" if is_img else "تصوير ومونتاج فيديو • إنتاج إبداعي",
                    "en": "Photography • Visual Production" if is_img else "Filming & Video Editing • Creative Production",
                },
            }
            print(f"  [+new] Auto-added from Drive: {fname} ({fid})")

        synced_items.append(item)

    # Sort: featured items first, then preserve natural curated/Drive order
    synced_items.sort(key=lambda x: (0 if x.get("featured") else 1))

    # Preserve lastSyncedAt if item list hasn't changed to avoid noisy no-op git commits
    prev_ids = []
    prev_synced_at = None
    if MANIFEST_PATH.exists():
        try:
            prev_data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
            prev_ids = [(x.get("driveId"), x.get("fileName")) for x in prev_data.get("items", [])]
            prev_synced_at = prev_data.get("lastSyncedAt")
        except Exception:
            pass

    curr_ids = [(x.get("driveId"), x.get("fileName")) for x in synced_items]
    changed = (prev_ids != curr_ids) or (not MANIFEST_PATH.exists()) or (not JS_OUT_PATH.exists())
    removed_count = max(0, len({i[0] for i in prev_ids} - {i[0] for i in curr_ids}))

    timestamp = (
        dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        if changed or not prev_synced_at
        else prev_synced_at
    )

    manifest = {
        "folderId": FOLDER_ID,
        "folderUrl": FOLDER_URL,
        "lastSyncedAt": timestamp,
        "count": len(synced_items),
        "items": synced_items,
    }

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    js_content = (
        "// AUTO-GENERATED BY scripts/sync_drive.py — DO NOT EDIT MANUALLY\n"
        f"// Source Google Drive Folder: {FOLDER_URL}\n"
        f"// Last Synced (UTC): {timestamp} | Total Items: {len(synced_items)}\n\n"
        f"window.DRIVE_SOURCE = {json.dumps({'folderId': FOLDER_ID, 'folderUrl': FOLDER_URL, 'lastSyncedAt': timestamp, 'count': len(synced_items)}, ensure_ascii=False)};\n"
        f"window.PORTFOLIO_PROJECTS = {json.dumps(synced_items, ensure_ascii=False, indent=2)};\n"
    )
    JS_OUT_PATH.write_text(js_content, encoding="utf-8")

    print(
        f"Sync complete: {len(synced_items)} total items | "
        f"+{added_count} added | -{removed_count} removed | changed={changed}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
