"""Send updated page addresses from sitemap.xml to IndexNow."""
import json, os, re, subprocess, urllib.request

site, key, before = os.environ["SITE"], os.environ["KEY"], os.environ.get("BEFORE", "")
listed = re.findall(r"<loc>(.*?)</loc>", open("sitemap.xml").read())
urls = listed
if before and set(before) != {"0"}:
    diff = subprocess.run(["git", "diff", "--name-only", before, "HEAD"], capture_output=True, text=True)
    if diff.returncode == 0:
        files = diff.stdout.split()
        if f"{key}.txt" not in files:  # the first publish of the key sends every page
            changed = {f"{site}/" + re.sub(r"(^|/)index\.html$", r"\1", f) for f in files if f.endswith(".html")}
            urls = [u for u in listed if u in changed]
if not urls:
    print("No listed pages changed.")
    raise SystemExit
if os.environ.get("DRY_RUN"):
    print(len(urls), urls[:3])
    raise SystemExit
body = json.dumps({"host": site.split("//")[1], "key": key, "keyLocation": f"{site}/{key}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", body, {"Content-Type": "application/json; charset=utf-8"})
with urllib.request.urlopen(req, timeout=30) as r:
    print("Sent", len(urls), "pages. Response:", r.status)
