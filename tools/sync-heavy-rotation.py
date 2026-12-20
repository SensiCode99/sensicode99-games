#!/usr/bin/env python3
"""Sync the Heavy Rotation playlist data into this repo.

The canonical file lives in the SensiDose repo (heavy-rotation.js at
its root), generated there from the master catalog by
gen-heavy-rotation.js. The hub's SensiDose entry card consumes a
byte-identical copy at this repo's root — never hand-edit the copy;
change the picks upstream and re-run this script.

Usage:
    python3 tools/sync-heavy-rotation.py [source]

`source` is a local path or URL for the canonical file. With no
argument it fetches the file from the SensiDose repo's main branch.
"""
import pathlib
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEST = ROOT / "heavy-rotation.js"
DEFAULT_URL = "https://raw.githubusercontent.com/SensiCode99/sensidose/main/heavy-rotation.js"


def main() -> int:
    source = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_URL
    if source.startswith("http://") or source.startswith("https://"):
        with urllib.request.urlopen(source) as resp:
            data = resp.read()
    else:
        data = pathlib.Path(source).read_bytes()
    text = data.decode("utf-8")
    if "SENSIDOSE_HEAVY_ROTATION" not in text:
        print("refusing to sync: source does not look like heavy-rotation.js", file=sys.stderr)
        return 1
    DEST.write_bytes(data)
    print(f"synced {DEST} ({len(data)} bytes) from {source}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
