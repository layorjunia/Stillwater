#!/usr/bin/env python3 -I
"""Build the seminary notes that sit on the day's Bible passages, into study/sem/notes/.

    python3 -I scripts/build-notes.py

Sources: scripts/notes-src/*.md, written by hand.

    @book GEN                     the book these passages are in (the page's own codes)

    # 4:16-26                     a passage EXACTLY as the study plan cuts it (study/les/GEN/4.json): chapter:first-last
    ## Where we are               short headings, then prose; "- " lines make a list
    Paragraph...

A note is study notes, not a retelling: the text's own language, manuscript differences, background with its source, how it has been read and by
whom, and the arguments on each side. Check every outside claim against a source before writing it.

A note marked with a line `@clean` under its @book is also held to the rule that it never quotes or retells the passage (a quotation may
not carry more than a quarter of a paragraph), never names what scholars or churches disagree about, and never opens a section on a bare pronoun.

Checks, each fatal: the passage is one the plan really has; 30 to 1100 words; American spelling; BC and AD; no em or en dashes; no markup;
every Bible reference is a real verse. Quotations of four words or more that are not word for word in the Bible text are listed.
A passage whose note shipped may not disappear (unless run with --allow-drop). Output: study/sem/notes/<BOOK>.json
{"chapter:first": [blocks]} and study/sem/notes/index.json {book: {"chapter:first": minutes}}. These are fetched like the Seminary lessons,
so SEM_REV in the page must go up whenever they change.
"""
import glob, importlib.util, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(HERE, 'notes-src')
OUT = os.path.join(ROOT, 'study', 'sem', 'notes')
LES = os.path.join(ROOT, 'study', 'les')

sys.dont_write_bytecode = True   # no __pycache__ left among the scripts
_spec = importlib.util.spec_from_file_location('sem', os.path.join(HERE, 'build-seminary.py'))
sem = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sem)


def plan(code, ch):
    path = os.path.join(LES, code, '%d.json' % ch)
    if not os.path.exists(path):
        return []
    with open(path, encoding='utf-8') as f:
        return [(x['v'][0], x['v'][1]) for x in json.load(f)]


def parse(path):
    code, notes, cur, clean = None, [], None, False
    with open(path, encoding='utf-8') as f:
        lines = f.read().split('\n')
    for n, raw in enumerate(lines, 1):
        line = raw.rstrip()
        if line.startswith('# '):
            m = re.fullmatch(r'# (\d+):(\d+)-(\d+)', line)
            if not m:
                raise SystemExit('%s:%d a passage title is "# chapter:first-last", got %r' % (path, n, line))
            cur = {'ch': int(m.group(1)), 'v1': int(m.group(2)), 'v2': int(m.group(3)), 'body': [], 'line': n, 'clean': clean, 'file': os.path.basename(path)}
            notes.append(cur)
        elif line.startswith('@book') and cur is None:
            code = line.split()[1]
        elif line.startswith('@clean') and cur is None:
            clean = True
        elif cur is not None:
            cur['body'].append(line)
        elif line.strip():
            raise SystemExit('%s:%d text before the first passage' % (path, n))
    for N in notes:
        blocks, para = [], []

        def flush():
            nonlocal para
            if para:
                blocks.append('\n'.join(para) if para[0].startswith('- ') else ' '.join(x.strip() for x in para))
                para = []
        for line in N['body']:
            if not line.strip():
                flush()
            elif line.startswith('## '):
                flush(); blocks.append(line)
            elif line.startswith('- '):
                if para and not para[0].startswith('- '):
                    flush()
                para.append(line)
            else:
                if para and para[0].startswith('- '):
                    flush()
                para.append(line)
        flush()
        N['blocks'] = blocks
    return code, notes


def lint(code, N):
    bad = []
    if (N['v1'], N['v2']) not in plan(code, N['ch']):
        bad.append('not a passage of the plan: %s %d has %s' % (code, N['ch'], ', '.join('%d-%d' % p for p in plan(code, N['ch'])) or 'nothing'))
    words = sum(len(b.split()) for b in N['blocks'] if not b.startswith('## '))
    if not 30 <= words <= 1100:   # no padding floor: a short note that says something beats a long one that quotes the verses back
        bad.append('%d words (30 to 1100)' % words)
    for b in N['blocks']:
        if not b.startswith(('## ', '- ')) and not b.rstrip().endswith(('.', '?', '!', '"', ':')):
            bad.append('paragraph does not end a sentence: ...%s' % b[-30:])
        if b.startswith('## ') and not 2 <= len(b) - 3 <= 40:
            bad.append('heading length: %s' % b)
    if N['clean']:
        for b in N['blocks']:
            if b.startswith('## '): continue
            w = len(b.split()); q = sum(len(x.split()) for x in re.findall(r'"([^"]*)"', b))
            if q > max(6, 0.25 * w):
                bad.append('quotes the verses back (%d of %d words in quotation marks): %s...' % (q, w, b[:50]))
            if re.search(r'\b(scholars?|commentators?|interpreters?|critics|Christians (?:differ|disagree))\b', b, re.I):
                bad.append('names what scholars or churches disagree about: %s...' % b[:50])
            if re.match(r'(?:He|She|They|It|This|That|These|Those|His|Her|Their|Its)\b', b) and N['blocks'].index(b) > 0 and N['blocks'][N['blocks'].index(b) - 1].startswith('## '):
                bad.append('a section opens with a pronoun that has nothing before it: %s...' % b[:50])
    text = ' '.join(N['blocks'])
    if re.search(r'\b(?:BCE|CE|B\.C\.E\.|C\.E\.)\b', text): bad.append('BCE/CE: write BC and AD')
    m = sem.BRITISH.search(re.sub(r'\bTyre\b', '', re.sub(r'burnt offerings?', '', text, flags=re.I)))
    if m: bad.append('British spelling: %s' % m.group(0))
    if '—' in text or '–' in text or ' -- ' in text: bad.append('dash')
    if re.search(r'[*_]{2}|`|\[\w[^\]]*\]\(', text): bad.append('markup')
    for m in sem.REF_RE.finditer(text):
        why = sem.check_ref(sem.NAME2CODE[m.group(1)], int(m.group(2)), int(m.group(3) or 0), int(m.group(4) or 0))
        if why: bad.append('reference %s: %s' % (m.group(0), why))
    return bad, words


def main():
    allow_drop = '--allow-drop' in sys.argv
    errors, books, index, warn, seen = [], {}, {}, [], set()
    for path in sorted(glob.glob(os.path.join(SRC, '*.md'))):
        code, notes = parse(path)
        if code not in sem.CODES:
            errors.append('%s: @book %r is not a book code' % (os.path.basename(path), code)); continue
        for N in notes:
            bad, words = lint(code, N)
            key = '%d:%d' % (N['ch'], N['v1'])
            if (code, key) in seen: bad.append('passage written twice')
            seen.add((code, key))
            errors += ['%s:%d %s %s: %s' % (N['file'], N['line'], code, key, b) for b in bad]
            books.setdefault(code, {})[key] = N['blocks']
            index.setdefault(code, {})[key] = max(1, math.ceil(words / 150))
            for q, near in sem.quotes_not_in_bible({'blocks': N['blocks']}):
                warn.append('%s %s %s: "%s"%s' % (N['file'], code, key, q, ('\n        BSB %s: %s' % near) if near else '  (no near verse)'))
    prev = os.path.join(OUT, 'index.json')
    if os.path.exists(prev) and not allow_drop:
        with open(prev, encoding='utf-8') as f:
            old = json.load(f)
        gone = ['%s %s' % (c, k) for c, m in old.items() for k in m if (c, k) not in seen]
        if gone: errors.append('notes shipped before are missing: %s' % ', '.join(gone[:10]))
    if errors:
        print('\n'.join(errors[:60])); print('\n%d problem(s); nothing written.' % len(errors)); sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    for code, m in books.items():
        with open(os.path.join(OUT, code + '.json'), 'w', encoding='utf-8') as f:
            json.dump(m, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False, separators=(',', ':'))
    print('%d passage notes: %s' % (len(seen), ', '.join('%s %d' % (c, len(m)) for c, m in books.items())))
    if warn:
        print('\nQuoted words not found in the Bible text:'); print('\n'.join('  ' + w for w in warn))


if __name__ == '__main__':
    main()
