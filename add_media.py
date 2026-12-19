"""يضيف الصور والفيديوهات لكل صفحات الأدوية في مجلد drugs.
تشغيله أكتر من مرة آمن: بيحدّث الجزء بتاعه بس ومش بيكرره.
شغّله تاني بعد أي تشغيل لـ upgrade_seo_pages.py"""
import html
import json
import re
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = "https://sleem20262026-cpu.github.io/sherbini-pharma-site/"
rows = {int(r[0]): r for r in json.loads((HERE / "data.json").read_text(encoding="utf-8"))}
kb = json.loads((HERE / "kb.min.json").read_text(encoding="utf-8"))
ing, classes = kb["ing"], kb["classes"]

OLD = re.compile(r"<!--shm-->.*?<!--/shm-->", re.S)


def usage(keys):
    """الاستخدام والتنبيهات المكتوبة في kb.min.json لكل مادة فعالة."""
    out = []
    for k in keys:
        e, c = ing[k], classes.get(ing[k]["k"], ["", "", ""])
        use, warn = e["u"] or c[1], " ".join(x for x in (c[2], e["w"]) if x)
        lines = [f"<p><b>{label}:</b> {html.escape(text)}</p>"
                 for label, text in (("الفئة", c[0]), ("الاستخدام", use), ("تنبيهات", warn)) if text]
        if lines:
            out.append(f"<h3>{html.escape(e['ar'] or k)} ({html.escape(k)})</h3>" + "".join(lines))
    if not out:
        return ""
    return ('<!--shm--><section style="margin-top:24px"><h2>الاستخدام والتنبيهات</h2>' + "".join(out)
            + '<p style="font-size:.9em;color:#666">ملخص عام للمادة الفعالة. الجرعة والمدة يحددها الطبيب أو الصيدلي.</p></section><!--/shm-->')


def share_tags(row, page):
    title = html.escape(f"{row[1]} ({row[2] or row[1]})")
    desc = html.escape(f"السعر والبدائل والاستخدام وصور العبوة. المادة الفعالة: {row[3]}")
    tags = [("og:type", "article"), ("og:site_name", "الشربيني فارما"), ("og:title", title),
            ("og:description", desc), ("og:url", f"{BASE}drugs/{page.name}"),
            ("og:image", BASE + "share.png"), ("og:image:width", "1200"), ("og:image:height", "630")]
    return ("<!--shm-->" + "".join(f'<meta property="{p}" content="{v}">' for p, v in tags)
            + '<meta name="twitter:card" content="summary_large_image"><!--/shm-->')


done = skipped = 0
for page in (HERE / "drugs").glob("*.html"):
    m = re.search(r"-(\d+)\.html$", page.name)
    row = rows.get(int(m.group(1))) if m else None
    with page.open(encoding="utf-8", newline="") as f:
        old = f.read()
    text = OLD.sub("", old)
    if row is None or "</body>" not in text:
        skipped += 1
        continue
    keys = [k for k in row[9] if k in ing]
    data = json.dumps({
        "ar": row[2],
        "reg": row[7], "form": row[5], "name": row[1], "ing": row[3],
        "cls": [ing[k]["k"] for k in keys],
        "ings": [ing[k]["ar"] or k for k in keys],
    }, ensure_ascii=False)
    block = (f'<!--shm--><div id="shm-root" data-m="{html.escape(data)}"></div>'
             '<script src="../media.js" defer></script><!--/shm-->')
    head, _, tail = text.rpartition("</body>")
    new = head + block + "</body>" + tail
    new = new.replace("</table>", "</table>" + usage(keys), 1)
    new = new.replace("</head>", share_tags(row, page) + "</head>", 1)
    if new != old:
        with page.open("w", encoding="utf-8", newline="") as f:
            f.write(new)
    done += 1
sitemap = HERE / "sitemap.xml"
sitemap.write_text(re.sub(r"<lastmod>.*?</lastmod>", f"<lastmod>{date.today()}</lastmod>",
                          sitemap.read_text(encoding="utf-8")), encoding="utf-8")
print(f"MEDIA_READY pages={done} skipped={skipped}")
