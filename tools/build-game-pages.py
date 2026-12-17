#!/usr/bin/env python3
"""Build the per-game store pages for the SENSICODE99 games hub.

Pattern: games.json (one data file, repo root) + _template/game-page.html
(one template) -> one static store page per game at <slug>/index.html.
The game itself lives untouched at <slug>/play.html (the previous
<slug>/index.html, byte-identical); the store page's PLAY button swaps
it into a full-frame in-page player.

To add a game: add its entry to games.json, drop the game file at
<slug>/play.html, re-run this script, push the results.

Usage: python3 tools/build-game-pages.py [repo-root]
"""
import json, os, sys, html

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')

def esc(s):
    return html.escape(s, quote=True)

def main():
    with open(os.path.join(ROOT, 'games.json'), encoding='utf-8') as f:
        games = json.load(f)
    with open(os.path.join(ROOT, '_template', 'game-page.html'), encoding='utf-8') as f:
        tpl = f.read()
    for g in games:
        desk = '\n'.join('          <li>%s</li>' % esc(x) for x in g['controls']['desktop']) \
            or '          <li>See the in-game help.</li>'
        mob_items = g['controls']['mobile'] or ['Touch controls are built in — they appear on screen when you play on a phone.']
        mob = '\n'.join('          <li>%s</li>' % esc(x) for x in mob_items)
        badges = ''.join('<span class="badge">%s</span>' % esc(b) for b in g['badges'])
        page = (tpl.replace('{{TITLE_UPPER}}', esc(g['title'].upper()))
                   .replace('{{TITLE}}', esc(g['title']))
                   .replace('{{SLUG}}', g['slug'])
                   .replace('{{DESCRIPTION}}', esc(g['description']))
                   .replace('{{ART}}', g['art'])
                   .replace('{{BADGES}}', badges)
                   .replace('{{CONTROLS_DESKTOP}}', desk)
                   .replace('{{CONTROLS_MOBILE}}', mob))
        out = os.path.join(ROOT, g['slug'], 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with open(out, 'w', encoding='utf-8') as f:
            f.write(page)
        print('built', out)
    print('done:', len(games), 'game pages')

if __name__ == '__main__':
    main()
