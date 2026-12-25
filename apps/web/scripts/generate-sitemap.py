# Writes sitemap.xml for the static (GitHub Pages) build and adds it to robots.txt.
#   python apps/web/scripts/generate-sitemap.py <dist/client folder> <public site URL>
# Every prerendered page is a folder with an index.html; the 404 shell is not a page.
# No <lastmod>: the build has no per-page change date, and a build date would be wrong.
import os, sys
from urllib.parse import quote
from xml.sax.saxutils import escape

if len(sys.argv) != 3 or not sys.argv[2].startswith('https://'):
    sys.exit('usage: generate-sitemap.py <dist/client> <https://site/url/>')
DIST = sys.argv[1]
BASE = sys.argv[2].rstrip('/') + '/'
LIMIT = 50000  # sitemap protocol limit for one file

urls = []
for current, dirs, names in os.walk(DIST):
    dirs.sort()
    if 'index.html' not in names:
        continue
    rel = os.path.relpath(current, DIST).replace(os.sep, '/')
    urls.append(BASE if rel == '.' else BASE + quote(rel) + '/')
urls.sort()
if not urls:
    sys.exit('no prerendered pages found in ' + DIST)
if len(urls) > LIMIT:
    sys.exit('too many pages for one sitemap: %d' % len(urls))

body = ''.join('  <url><loc>%s</loc></url>\n' % escape(u) for u in urls)
with open(os.path.join(DIST, 'sitemap.xml'), 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '</urlset>\n')

robots = os.path.join(DIST, 'robots.txt')
lines = open(robots, encoding='utf-8').read().splitlines() if os.path.isfile(robots) else ['User-agent: *', 'Allow: /']
lines = [l for l in lines if not l.lower().startswith('sitemap:')]
while lines and not lines[-1].strip():
    lines.pop()
with open(robots, 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines) + '\n\nSitemap: ' + BASE + 'sitemap.xml\n')
print('sitemap.xml: %d pages' % len(urls))
