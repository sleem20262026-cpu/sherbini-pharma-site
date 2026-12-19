"""يضيف الصور والفيديوهات لكل صفحات الأدوية في مجلد drugs.
تشغيله أكتر من مرة آمن: بيحدّث الجزء بتاعه بس ومش بيكرره.
شغّله تاني بعد أي تشغيل لـ upgrade_seo_pages.py"""
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
rows = {int(r[0]): r for r in json.loads((HERE / "data.json").read_text(encoding="utf-8"))}
ing = json.loads((HERE / "kb.min.json").read_text(encoding="utf-8"))["ing"]

OLD = re.compile(r"<!--shm-->.*?<!--/shm-->", re.S)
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
        "reg": row[7], "form": row[5], "name": row[1], "ing": row[3],
        "cls": [ing[k]["k"] for k in keys],
        "ings": [ing[k]["ar"] or k for k in keys],
    }, ensure_ascii=False)
    block = (f'<!--shm--><div id="shm-root" data-m="{html.escape(data)}"></div>'
             '<script src="../media.js" defer></script><!--/shm-->')
    head, _, tail = text.rpartition("</body>")
    new = head + block + "</body>" + tail
    if new != old:
        with page.open("w", encoding="utf-8", newline="") as f:
            f.write(new)
    done += 1
print(f"MEDIA_READY pages={done} skipped={skipped}")
