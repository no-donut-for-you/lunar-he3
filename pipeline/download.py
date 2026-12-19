"""Resumable downloads into data/raw/<source>/ with a size check against the server."""
import subprocess
from .config import RAW
from .sources import SOURCES


def remote_size(url):
    """Content-Length after redirects (curl, so the system certificate store is used)."""
    head = subprocess.run(["curl", "-sSIL", "--retry", "3", url], check=True,
                          capture_output=True, text=True).stdout.lower()
    sizes = [int(line.split(":", 1)[1]) for line in head.splitlines() if line.startswith("content-length:")]
    return sizes[-1] if sizes else -1


def fetch(url, dest):
    size = remote_size(url)
    if dest.exists() and dest.stat().st_size == size:
        return dest
    dest.parent.mkdir(parents=True, exist_ok=True)
    print(f"download {url} ({size / 1e6:.1f} MB)", flush=True)
    subprocess.run(["curl", "-sSfL", "--retry", "5", "-C", "-", "-o", str(dest), url], check=True)
    if dest.stat().st_size != size:
        raise RuntimeError(f"size mismatch for {dest}")
    return dest


def path_of(source, url):
    return RAW / source / url.rsplit("/", 1)[1]


def run(names=None):
    for name, src in SOURCES.items():
        if names and name not in names:
            continue
        for url in src["files"]:
            fetch(url, path_of(name, url))
