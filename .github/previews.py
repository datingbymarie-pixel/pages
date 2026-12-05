#!/usr/bin/env python3
"""Link previews for Marie Pages.

WhatsApp, Instagram, iMessage... do not run JavaScript: they read the page's
<meta> tags. The site draws pages with JavaScript, so this script writes one
real file per published page (<slug>/index.html) with its title, description
and share picture (<slug>/share.jpg, 1200x630), plus a copy of the page so it
opens at once. Run from the root of the site (dist). Needs Pillow.
"""
import hashlib, html, io, json, os, re, shutil, sys, time, urllib.request

ROOT = os.getcwd()
SITE = "https://datingbymarie.com/"
RESERVED = {"learn", "index.html", "404.html", "CNAME", ".github", ".git", "assets"}
MANIFEST = os.path.join(ROOT, "previews.json")


def get(url, timeout=60):
    req = urllib.request.Request(url, headers={"User-Agent": "MariePagesPreviews/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def plain(md):
    t = re.sub(r"\[\[([^|\]]*)\|[^\]]*\]\]", r"\1", md or "")
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"[*_#>`]+", "", t)
    return re.sub(r"\s+", " ", t).strip()


def describe(page):
    if (page.get("description") or "").strip():
        return page["description"].strip()
    for b in page.get("blocks", []):
        if b.get("type") in ("text", "heading") and b.get("text"):
            t = plain(b["text"])
            if t and t != plain(page.get("title", "")):
                return t[:200]
    return ""


def share_src(page):
    if page.get("shareImage"):
        return page["shareImage"]
    for b in page.get("blocks", []):
        if b.get("type") == "image" and b.get("src"):
            return b["src"]
    return ""


def make_jpg(data):
    from PIL import Image, ImageOps
    im = Image.open(io.BytesIO(data))
    im = ImageOps.exif_transpose(im).convert("RGB")
    im = ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
    out = io.BytesIO()
    im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    return out.getvalue()


def main():
    base = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    m = re.search(r"https://script\.google\.com/macros/s/[\w-]+/exec", base)
    if not m or "<!--MP_META-->" not in base:
        sys.exit("index.html has no API link or no MP_META marker")
    d = json.loads(get(m.group(0) + "?list=1"))
    if not d.get("ok"):
        sys.exit("API did not answer")
    try:
        man = json.load(open(MANIFEST))
    except Exception:
        man = {}
    old = man.get("pages", {})
    new, changed = {}, False

    for item in d["pages"]:
        slug, page = str(item["slug"]).strip().lower(), item["page"]
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", slug) or slug in RESERVED:
            continue
        folder = os.path.join(ROOT, slug)
        os.makedirs(folder, exist_ok=True)
        entry = {"img": share_src(page), "imgv": ""}
        jpg = os.path.join(folder, "share.jpg")
        prev = old.get(slug, {})
        if entry["img"]:
            if prev.get("img") == entry["img"] and os.path.exists(jpg) and prev.get("imgv"):
                entry["imgv"] = prev["imgv"]
            else:
                try:
                    data = make_jpg(get(entry["img"]))
                    open(jpg, "wb").write(data)
                    entry["imgv"] = hashlib.sha1(data).hexdigest()[:8]
                except Exception as e:
                    print("picture failed for", slug, e)
                    entry = {"img": "", "imgv": ""}
        if not entry["imgv"] and os.path.exists(jpg):
            os.remove(jpg)

        title = (page.get("title") or "Dating by Marie").strip()
        desc = describe(page)
        url = SITE + slug
        e = lambda s: html.escape(s, quote=True)
        meta = [
            '<link rel="canonical" href="%s">' % e(url),
            '<meta property="og:type" content="website">',
            '<meta property="og:site_name" content="Dating by Marie">',
            '<meta property="og:url" content="%s">' % e(url),
            '<meta property="og:title" content="%s">' % e(title),
            '<meta property="og:description" content="%s">' % e(desc),
            '<meta name="twitter:card" content="%s">' % ("summary_large_image" if entry["imgv"] else "summary"),
            '<meta name="twitter:title" content="%s">' % e(title),
            '<meta name="twitter:description" content="%s">' % e(desc),
        ]
        if entry["imgv"]:
            img = "%s%s/share.jpg?v=%s" % (SITE, slug, entry["imgv"])
            meta += [
                '<meta property="og:image" content="%s">' % e(img),
                '<meta property="og:image:secure_url" content="%s">' % e(img),
                '<meta property="og:image:type" content="image/jpeg">',
                '<meta property="og:image:width" content="1200">',
                '<meta property="og:image:height" content="630">',
                '<meta property="og:image:alt" content="%s">' % e(title),
                '<meta name="twitter:image" content="%s">' % e(img),
            ]
        pre = json.dumps({"slug": slug, "page": page}, ensure_ascii=False, separators=(",", ":"))
        pre = pre.replace("</", "<\\/").replace("<!--", "<\\!--")
        meta.append("<script>window.MP_PRELOAD=%s;</script>" % pre)

        out = base.replace("<title>Dating by Marie</title>", "<title>%s</title>" % e(title), 1)
        out = out.replace('<meta name="description" content="">', '<meta name="description" content="%s">' % e(desc), 1)
        out = out.replace("<!--MP_META-->", "\n".join(meta), 1)
        f = os.path.join(folder, "index.html")
        if not os.path.exists(f) or open(f, encoding="utf-8").read() != out:
            open(f, "w", encoding="utf-8").write(out)
            changed = True
            print("updated", slug)
        new[slug] = entry

    for slug in old:
        if slug not in new and slug not in RESERVED and os.path.isdir(os.path.join(ROOT, slug)):
            shutil.rmtree(os.path.join(ROOT, slug))
            changed = True
            print("removed", slug)

    month = time.strftime("%Y-%m")   # one small change a month keeps GitHub's timer from switching off
    if new != old or man.get("checked") != month:
        json.dump({"pages": new, "checked": month}, open(MANIFEST, "w"), indent=1, sort_keys=True)
        changed = True
    print("changed" if changed else "nothing to change")


if __name__ == "__main__":
    main()
