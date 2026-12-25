#!/usr/bin/env python3
"""Reads alhikmahinstitute.org and writes data/site.json for the web app.

Same rules as the iPhone app (WebsiteEventParser.swift): faculty from /faculty/ plus each
teacher's own page, program flyers, New Building progress, and the More pages word for word.
One request at a time with a short pause, because the site rate-limits.
Run by GitHub Actions on a schedule; keeps the last good copy if the site can't be read.
"""
import html as htmllib
import json
import os
import re
import sys
import time
import urllib.request

BASE = "https://www.alhikmahinstitute.org/"
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "site.json")
UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AlHikmahWebApp/1.0"

# Ahmed's choices (same as the app): hide Mawlana Abdul Basit; Mawlana Hafeezullah by hand until the site lists him.
HIDDEN_FACULTY = ["abdul basit", "abdul-basit"]
MANUAL_FACULTY = [{"id": "hafeezullah", "name": "Mawlana Hafeezullah", "role": "Faculty",
                   "summary": "Soon to be updated", "bio": "Soon to be updated", "photo": None}]

PROGRAMS = [
    {"id": "alimiyyah", "slug": "about-the-program", "title": "Alimiyyah Program"},
    {"id": "furqan", "slug": "the-furqan-program", "title": "The Furqan Program"},
    {"id": "intensive", "slug": "the-hikmah-intensive", "title": "The Hikmah Intensive",
     "skip": ["history-repeat", "historyrepeat", "retreat", "intensivehistory"],
     "poster": "https://www.alhikmahinstitute.org/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-14-at-14.30.20.jpeg"},
    {"id": "saturday", "slug": "saturday-class", "title": "Adult Saturday Classes"},
]

# Pages shown inside the app under More (website wording, refreshed on every run).
PAGES = ["mission", "community-events", "al-hikmah-sisterhood", "islamic-school", "about-the-program",
         "curriculum", "tuition-aids", "the-hikmah-intensive", "the-furqan-program", "summer-intensive",
         "saturday-class", "writing-blog", "q-a-ifta", "contact-us", "new-building-al-hikmah"]

BROKEN_FACULTY = ["/atiq-ullah", "/zubair-kahir"]
JUNK_IMG = ["logo", "icon", "emoji", "avatar", "gravatar", "favicon", "placeholder", "pixel", "spacer",
            "blank", ".svg", ".gif", "data:image"]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = r.read().decode("utf-8", "replace")
    time.sleep(0.5)
    return data


def lines(h):
    s = re.sub(r"<(script|style)[\s\S]*?</\1>", "", h, flags=re.I)
    s = re.sub(r"<a[^>]*elementor-button[\s\S]*?</a>", "", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"<br\s*/?>|</(p|h\d|div|li|figcaption)>", "\n", s, flags=re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = htmllib.unescape(s)
    junk = {"Days", "Hours", "Minutes", "Seconds", "Day", "Hour", "Minute", "Second"}
    return [l.strip() for l in s.split("\n") if l.strip() and l.strip() not in junk]


def plain(h):
    return " ".join(lines(h))


def attr(name, tag):
    m = re.search(r'\s' + re.escape(name) + r'="([^"]*)"', tag)
    return m.group(1) if m else None


def images(h):
    out, seen = [], set()
    for tag in re.findall(r"<img\b[^>]*>", h):
        src = attr("data-src", tag) or attr("src", tag)
        if not src:
            continue
        w, hh = attr("width", tag), attr("height", tag)
        if (w and w.isdigit() and int(w) < 200) or (hh and hh.isdigit() and int(hh) < 200):
            continue
        if any(j in src.lower() for j in JUNK_IMG):
            continue
        chosen = src
        srcset = attr("data-srcset", tag) or attr("srcset", tag)
        if srcset:
            opts = []
            for item in srcset.split(","):
                p = item.split()
                if len(p) == 2 and p[1].endswith("w") and p[1][:-1].isdigit():
                    opts.append((int(p[1][:-1]), p[0]))
            if opts:
                chosen = max(opts)[1]
        chosen = htmllib.unescape(chosen)
        key = re.sub(r"-scaled(?=\.\w+$)", "", re.sub(r"-\d+x\d+(?=\.\w+$)", "", chosen.rsplit("/", 1)[-1]))
        if key not in seen:
            seen.add(key)
            out.append(chosen)
    return out


def article(h):
    """Main content of a page: the Elementor page body, else the Divi <article id="post-...">."""
    i = h.find('data-elementor-type="wp-page"')
    if i >= 0:
        ends = [k for k in (h.find('data-elementor-type="footer"', i), h.find("<footer", i), h.find("</main>", i)) if k > i]
        i = h.find(">", i) + 1
        return h[i:min(ends)] if ends else h[i:]
    i = h.find('<article id="post-')
    if i < 0:
        i = h.find("<article")
    j = h.find("</article>", i)
    return h[i:j] if i >= 0 and j > i else h


# ---------- faculty ----------

def faculty():
    page = get(BASE + "faculty/")
    main = page
    k = page.find("Our Team")
    if k >= 0:
        main = page[k + 8:]
    k = main.find("et-l--footer")
    if k >= 0:
        main = main[:k]
    members = []
    for chunk in main.split('class="et_pb_column ')[1:]:
        if "et_pb_image" not in chunk:
            continue
        m = re.search(r'et_pb_text_inner">\s*<p>([\s\S]*?)</p>', chunk)
        if not m:
            continue
        name = plain(m.group(1))
        if not name:
            continue
        role = next((plain(x) for x in re.findall(r"<h4[^>]*>([\s\S]*?)</h4>", chunk) if plain(x)), "")
        sm = re.search(r'et_pb_promo_description">([\s\S]*?)</div>\s*</div>', chunk)
        summary = "\n\n".join(lines(sm.group(1))) if sm else ""
        pm = re.search(r'<img[^>]*\ssrc="([^"]+)"', chunk)
        photo = htmllib.unescape(pm.group(1)) if pm else None
        lm = re.search(r'class="et_pb_button[^"]*"\s+href="([^"]+)"', chunk)
        profile = htmllib.unescape(lm.group(1)) if lm else None
        if profile and any(b in profile for b in BROKEN_FACULTY):
            profile = None
        fid = profile.rstrip("/").rsplit("/", 1)[-1] if profile else name.lower().replace(" ", "-")
        if any(x in name.lower() or x in fid for x in HIDDEN_FACULTY):
            continue
        members.append({"id": fid, "name": name, "role": role, "summary": summary, "photo": photo,
                        "profile": profile, "bio": None})
    for mem in members:
        if mem["profile"]:
            try:
                ph = article(get(mem["profile"]))
                blocks = ["\n\n".join(lines(b)) for b in
                          re.findall(r'et_pb_promo_description">([\s\S]*?)</div>\s*</div>', ph)]
                blocks = [b for b in blocks if b]
                if blocks:
                    mem["bio"] = "\n\n".join(blocks)
            except Exception as e:  # keep the short text
                print("bio failed", mem["name"], e, file=sys.stderr)
    names = {m["name"].lower() for m in members}
    for manual in MANUAL_FACULTY:
        if not any("hafeez" in n for n in names):
            members.append(dict(manual))
    return members


# ---------- programs + building ----------

def wp_page(slug):
    data = json.loads(get(BASE + "wp-json/wp/v2/pages?slug=" + slug))
    return data[0] if data else None


def programs():
    out = []
    for d in PROGRAMS:
        p = wp_page(d["slug"])
        img, link = d.get("poster"), BASE + d["slug"] + "/"
        if p:
            link = p.get("link", link)
            if not img:
                img = next((u for u in images(p["content"]["rendered"])
                            if not any(s in u.lower().rsplit("/", 1)[-1] for s in d.get("skip", []))), None)
        out.append({"id": d["id"], "title": d["title"], "image": img, "link": link})
    return out


def building():
    p = wp_page("new-building-al-hikmah")
    text = plain(p["content"]["rendered"]) if p else ""
    m = re.search(r"\$\s?([\d,]+)\s+of\s+\$\s?([\d,]+)", text)
    if not m:
        return None
    return {"raised": int(m.group(1).replace(",", "")), "goal": int(m.group(2).replace(",", ""))}


# ---------- More pages ----------

def blocks_from(h):
    """Website page -> simple blocks: heading, text (with links kept), image, button."""
    h = re.sub(r"<(script|style|noscript|form|iframe)[\s\S]*?</\1>", "", h, flags=re.I)
    tokens = re.split(r'(<h[1-4][^>]*>[\s\S]*?</h[1-4]>|<img\b[^>]*>|<a[^>]*class="[^"]*button[^"]*"[^>]*>[\s\S]*?</a>|<li[^>]*>[\s\S]*?</li>|<p[^>]*>[\s\S]*?</p>)', h)
    out = []

    def inline(x):
        x = re.sub(r"<br\s*/?>", "\n", x)
        x = re.sub(r'<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)</a>',
                   lambda m: "[[" + htmllib.unescape(m.group(1)) + "|" + plain(m.group(2)) + "]]", x)
        x = re.sub(r"<[^>]+>", "", x)
        x = htmllib.unescape(re.sub(r"[ \t\r\f\v]+", " ", x))
        return "\n".join(l.strip() for l in x.split("\n") if l.strip())

    for t in tokens:
        if not t or not t.strip():
            continue
        if re.match(r"<h[1-4]", t):
            lvl = int(t[2])
            txt = plain(t)
            if txt:
                out.append({"t": "h", "l": lvl, "x": txt})
        elif t.startswith("<img"):
            im = images(t)
            if im:
                out.append({"t": "img", "src": im[0], "alt": htmllib.unescape(attr("alt", t) or "")})
        elif t.startswith("<a"):
            href = attr("href", t)
            txt = plain(t)
            if href and txt:
                out.append({"t": "btn", "href": htmllib.unescape(href), "x": txt})
        elif t.startswith("<li"):
            txt = inline(t)
            if txt:
                out.append({"t": "li", "x": txt})
        elif t.startswith("<p"):
            txt = inline(t)
            if txt:
                out.append({"t": "p", "x": txt})
        else:
            # loose text inside divs (page builders)
            for l in lines(t):
                if len(l) > 1:
                    out.append({"t": "p", "x": l})
    # Drop the page-banner breadcrumb ("Home > ...") and repeated neighbours.
    clean, prev = [], None
    for b in out:
        x = b.get("x", "")
        if x.startswith("Home >") or x == "Home" and b["t"] != "btn":
            continue
        key = (b["t"], x, b.get("src"))
        if key == prev:
            continue
        prev = key
        clean.append(b)
    return clean


def site_pages():
    pages = {}
    for slug in PAGES:
        try:
            h = get(BASE + slug + "/")
            tm = re.search(r"<title>([\s\S]*?)</title>", h)
            title = plain(tm.group(1)).split(" - ")[0].split(" | ")[0] if tm else slug
            pages[slug] = {"title": title, "url": BASE + slug + "/", "blocks": blocks_from(article(h))}
        except Exception as e:
            print("page failed", slug, e, file=sys.stderr)
    return pages


def main():
    try:
        old = json.load(open(OUT))
    except Exception:
        old = {}
    new = dict(old)
    for key, fn in [("faculty", faculty), ("programs", programs), ("building", building), ("pages", site_pages)]:
        try:
            val = fn()
            if val:
                if key == "pages":
                    merged = dict(old.get("pages", {}))
                    merged.update(val)
                    val = merged
                new[key] = val
        except Exception as e:
            print(key, "failed, keeping last copy:", e, file=sys.stderr)
    new["checked"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(new, f, ensure_ascii=False, indent=1)
    print("faculty", len(new.get("faculty", [])), "programs", len(new.get("programs", [])),
          "pages", len(new.get("pages", {})), "building", new.get("building"))


if __name__ == "__main__":
    main()
