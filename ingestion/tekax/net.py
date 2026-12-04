from __future__ import annotations

import hashlib
import io
import urllib.request
from dataclasses import dataclass
from urllib.parse import quote, urlparse

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/140.0 Safari/537.36 tekaxchg-collector"
)
MAX_BYTES = 15 * 1024 * 1024

# Only these hosts are ever fetched, whatever a page links to.
ALLOWED_HOSTS = {
    "www.ebl.com.bd",
    "ebl.com.bd",
    "www.citybankplc.com",
    "citybankplc.com",
    "www.bracbank.com",
    "bracbank.com",
    "brackweb.s3.ap-southeast-1.amazonaws.com",
    "www.mutualtrustbank.com",
    "www.primebank.com.bd",
    "www.ucb.com.bd",
}


@dataclass
class Fetched:
    url: str
    body: bytes
    content_type: str

    @property
    def sha256(self) -> str:
        return hashlib.sha256(self.body).hexdigest()

    def text(self) -> str:
        return self.body.decode("utf-8", errors="replace")


def check_url(url: str) -> None:
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.hostname not in ALLOWED_HOSTS:
        raise ValueError(f"refusing to fetch {url!r}: not an allowed https host")


def fetch(url: str, timeout: float = 45) -> Fetched:
    check_url(url)
    # Some banks publish file names with spaces; encode them, keep everything else.
    url = quote(url, safe=":/?&=%#+,;@!$'()*~")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:  # noqa: S310 (host allow-listed)
        check_url(resp.geturl())
        body = resp.read(MAX_BYTES + 1)
        if len(body) > MAX_BYTES:
            raise ValueError(f"{url}: response larger than {MAX_BYTES} bytes")
        return Fetched(url=resp.geturl(), body=body, content_type=resp.headers.get("Content-Type", ""))


def pdf_text(body: bytes) -> str:
    """Text of every page of a PDF, joined by newlines."""
    import pdfplumber

    if not body.startswith(b"%PDF"):
        raise ValueError("not a PDF")
    with pdfplumber.open(io.BytesIO(body)) as pdf:
        return "\n".join((page.extract_text() or "") for page in pdf.pages)
