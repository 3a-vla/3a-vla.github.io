"""Read this site's public Flag Counter totals without generating a tracking hit."""
import argparse
import html
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

COUNTER = "NEb2"
SOURCE = f"https://s05.flagcounter.com/countries/{COUNTER}/"


def text(fragment):
    return " ".join(html.unescape(re.sub(r"<[^>]*>", " ", fragment)).split())


def parse_country_page(document, counter=COUNTER):
    summary = re.search(r"Countries\s+(\d+)\s*-\s*(\d+)\s+of\s+(\d+)", text(document))
    if not summary:
        raise ValueError("Country table is missing; keeping the last valid snapshot")
    first, last, total = map(int, summary.groups())
    if not 0 <= total <= 300 or not 0 <= last <= total:
        raise ValueError("Invalid country-table range")
    rows = []
    for match in re.finditer(r"<tr\b[^>]*>((?:(?!<tr\b).)*?)</tr>", document, re.I | re.S):
        row = match.group(1)
        code = re.search(r"\bflag-([a-z]{2})-png\b", row, re.I)
        if not code:
            continue
        cells = re.findall(r"<td\b[^>]*>(.*?)</td>", row, re.I | re.S)
        if len(cells) < 5:
            raise ValueError("Incomplete country row")
        name, count = text(cells[3]), text(cells[4])
        if not name or not re.fullmatch(r"\d{1,3}(?:,\d{3})*|\d+", count):
            raise ValueError("Missing or invalid visitor count")
        rows.append({"code": code.group(1).upper(), "name": name, "visits": int(count.replace(",", ""))})
    expected = max(0, last - first + 1) if total else 0
    if len(rows) != expected or len({row["code"] for row in rows}) != len(rows):
        raise ValueError("Country rows are incomplete or duplicated")
    pages = sorted({int(n) for n in re.findall(r"/countries/" + re.escape(counter) + r"/(\d+)\?", document)})
    if any(page < 2 or page > 20 for page in pages):
        raise ValueError("Unexpected pagination")
    return rows, total, pages


def fetch(url):
    request = Request(url, headers={"User-Agent": "3A-VLA visitor dashboard (public aggregate statistics)", "Accept": "text/html"})
    with urlopen(request, timeout=30) as response:
        return response.read().decode(response.headers.get_content_charset() or "utf-8", errors="replace")


def collect():
    countries, total, pages = parse_country_page(fetch(SOURCE))
    for page in pages:
        rows, page_total, _ = parse_country_page(fetch(f"{SOURCE}{page}?"))
        if page_total != total:
            raise ValueError("Country list changed during refresh; try again next run")
        countries.extend(rows)
    if len(countries) != total or len({row["code"] for row in countries}) != total:
        raise ValueError("Incomplete country list; keeping the last valid snapshot")
    return {"counter": COUNTER, "source": SOURCE, "updated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"), "countries": sorted(countries, key=lambda row: (-row["visits"], row["name"]))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    data = collect()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(data['countries'])} country totals from {SOURCE}")


if __name__ == "__main__":
    main()
