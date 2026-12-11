#!/usr/bin/env python3
"""Static preview with HTTP Range support, so the embedded video can seek in Safari."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import re

RANGE = re.compile(r"bytes=(\d*)-(\d*)")


class RangeHandler(SimpleHTTPRequestHandler):
    range_length = None

    def send_head(self):
        header = self.headers.get("Range")
        match = RANGE.fullmatch(header.strip()) if header else None
        path = self.translate_path(self.path)
        if not match or os.path.isdir(path):
            self.range_length = None
            return super().send_head()

        size = os.path.getsize(path)
        start_text, end_text = match.groups()
        if start_text:
            start = int(start_text)
            end = int(end_text) if end_text else size - 1
        else:
            start = max(0, size - int(end_text))
            end = size - 1
        if start >= size or start > end:
            self.send_error(416, "Requested Range Not Satisfiable")
            return None

        end = min(end, size - 1)
        handle = open(path, "rb")
        handle.seek(start)
        self.range_length = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.range_length))
        self.end_headers()
        return handle

    def copyfile(self, source, outputfile):
        if self.range_length is None:
            return super().copyfile(source, outputfile)
        remaining = self.range_length
        while remaining:
            chunk = source.read(min(65536, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 4175), RangeHandler).serve_forever()
