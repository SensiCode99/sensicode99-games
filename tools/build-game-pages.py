#!/usr/bin/env python3
"""Build the SENSICODE99 games hub from the one catalog: games.json.

games.json (one data file, repo root) is the single source of truth for
the whole slate. This script renders every surface that lists games:

  games.json + _template/game-page.html
      -> one static store page per game at <slug>/index.html
         (the game itself lives untouched at <slug>/play.html; the store
         page's PLAY button swaps it into a full-frame in-page player)
  games.json + _template/library-page.html
      -> library.html, the full catalog on one page (every game)
  games.json -> the card grid inside index.html, regenerated between
      the <!-- CATALOG:START --> / <!-- CATALOG:END --> markers (the
      rest of the homepage is hand-maintained and left byte-identical)

Each entry's "accent" is that game's signature colour: the store page
exposes it as the --accent CSS variable (and the page carries
data-game="<slug>"), so per-game theming never needs structural edits.

To add a game: add its entry to games.json, drop the game file at
<slug>/play.html, re-run this script, push the results.

Usage: python3 tools/build-game-pages.py [repo-root]
"""
import json, os, re, sys, html

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')

# Flagships lead every page's more-games carousel; the rest follow in
# games.json order.
POPULAR = ['wooly-the-bull', 'survivor-valley', 'sea-snake']

def esc(s):
    return html.escape(s, quote=True)

def hook_of(desc):
    """One-line card hook: whole sentences up to ~45 chars, capped ~105."""
    parts = re.split(r'(?<=[.!?])\s+', desc.strip())
    hook = parts[0]
    i = 1
    while len(hook) < 45 and i < len(parts):
        hook = hook + ' ' + parts[i]
        i += 1
    if len(hook) > 105:
        hook = hook[:102].rsplit(' ', 1)[0].rstrip('—–-,; ') + '…'
    return hook

def carousel_for(games, current_slug):
    """Cards for every OTHER game: popular first, then games.json order.
    Each card links to that game's store page (/<slug>/), where its own
    in-page PLAY button starts the game — same pattern as the homepage."""
    by_slug = {g['slug']: g for g in games}
    ordered = [by_slug[s] for s in POPULAR if s in by_slug]
    ordered += [g for g in games if g['slug'] not in POPULAR]
    cards = []
    for g in ordered:
        if g['slug'] == current_slug:
            continue
        cards.append(
            '        <a class="mg-card" href="../%s/">\n'
            '          <span class="mg-art">%s</span>\n'
            '          <span class="mg-body"><span class="mg-title">%s</span>'
            '<span class="mg-hook">%s</span></span>\n'
            '        </a>'
            % (g['slug'], g['art'], esc(g['title']), esc(hook_of(g['description']))))
    return '\n'.join(cards)

def text(s):
    """Escape for element text (apostrophes stay readable, as on the
    hand-maintained homepage cards)."""
    return html.escape(s, quote=False)

def home_card(g):
    """One homepage grid card, in the homepage's existing markup."""
    badges = ''.join('<span class="badge">%s</span>' % text(b) for b in g['badges'])
    return (
        '    <a class="card" href="%s/">\n'
        '      <div class="card-art" data-art="%s">%s</div>\n'
        '      <h2>%s</h2>\n'
        '      <p class="card-desc">%s</p>\n'
        '      <div class="badges">%s</div>\n'
        '      <p class="stats none" data-game="%s">Not played yet</p>\n'
        '      <p class="gstats" data-gstats="%s" hidden></p>\n'
        '      <div class="top10" data-top10="%s" hidden></div>\n'
        '    </a>'
        % (g['slug'], g['slug'], g['art'], text(g['title']),
           text(g['description']), badges, g['slug'], g['slug'], g['slug']))

def library_card(g):
    """One library card: same art/title/description/badges as the
    homepage card, with the text visible for browsing."""
    badges = ''.join('<span class="badge">%s</span>' % text(b) for b in g['badges'])
    return (
        '    <a class="card" href="%s/">\n'
        '      <div class="card-art" data-art="%s">%s</div>\n'
        '      <div class="card-body">\n'
        '        <h2>%s</h2>\n'
        '        <p class="card-desc">%s</p>\n'
        '        <div class="badges">%s</div>\n'
        '      </div>\n'
        '    </a>'
        % (g['slug'], g['slug'], g['art'], text(g['title']),
           text(g['description']), badges))

def build_library(games):
    path = os.path.join(ROOT, '_template', 'library-page.html')
    with open(path, encoding='utf-8') as f:
        tpl = f.read()
    cards = '\n'.join(library_card(g) for g in games)
    page = (tpl.replace('{{COUNT}}', str(len(games)))
               .replace('{{CARDS}}', cards))
    out = os.path.join(ROOT, 'library.html')
    with open(out, 'w', encoding='utf-8') as f:
        f.write(page)
    print('built', out)

def build_home_grid(games):
    """Regenerate only the catalog grid inside index.html, between the
    CATALOG markers; everything else on the homepage is left as-is."""
    path = os.path.join(ROOT, 'index.html')
    if not os.path.exists(path):
        print('skip home grid: no index.html')
        return
    with open(path, encoding='utf-8') as f:
        page = f.read()
    start, end = '<!-- CATALOG:START -->', '<!-- CATALOG:END -->'
    if start not in page or end not in page:
        print('skip home grid: CATALOG markers not found in index.html')
        return
    cards = '\n'.join(home_card(g) for g in games)
    pre, rest = page.split(start, 1)
    _, post = rest.split(end, 1)
    page = pre + start + '\n' + cards + '\n    ' + end + post
    with open(path, 'w', encoding='utf-8') as f:
        f.write(page)
    print('built home grid in', path)

def main():
    with open(os.path.join(ROOT, 'games.json'), encoding='utf-8') as f:
        games = json.load(f)
    with open(os.path.join(ROOT, '_template', 'game-page.html'), encoding='utf-8') as f:
        tpl = f.read()
    count = str(len(games))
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
                   .replace('{{ACCENT}}', g.get('accent', '#7c5cff'))
                   .replace('{{COUNT}}', count)
                   .replace('{{BADGES}}', badges)
                   .replace('{{CONTROLS_DESKTOP}}', desk)
                   .replace('{{CONTROLS_MOBILE}}', mob)
                   .replace('{{MORE_GAMES}}', carousel_for(games, g['slug'])))
        out = os.path.join(ROOT, g['slug'], 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with open(out, 'w', encoding='utf-8') as f:
            f.write(page)
        print('built', out)
    build_library(games)
    build_home_grid(games)
    print('done:', len(games), 'game pages + library + home grid')

if __name__ == '__main__':
    main()
