#!/usr/bin/env bash
# Submit every URL in the live sitemap to IndexNow (Bing, Yandex, etc.).
set -euo pipefail

HOST="notparth.com"
KEY="13dfdaa330cfd0098f2eee02776278a8"
SITEMAP="https://${HOST}/sitemap.xml"

payload=$(curl -fsSL "$SITEMAP" | python3 -c '
import json, re, sys
urls = re.findall(r"<loc>\s*(.*?)\s*</loc>", sys.stdin.read())
if not urls:
    sys.exit("no <loc> entries found in sitemap")
print(json.dumps({
    "host": sys.argv[1],
    "key": sys.argv[2],
    "keyLocation": f"https://{sys.argv[1]}/{sys.argv[2]}.txt",
    "urlList": urls,
}))
' "$HOST" "$KEY")

echo "submitting $(printf '%s' "$payload" | python3 -c 'import json,sys; print(len(json.load(sys.stdin)["urlList"]))') urls"
code=$(curl -s -o /dev/null -w '%{http_code}' -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  --data "$payload")
echo "HTTP $code"
