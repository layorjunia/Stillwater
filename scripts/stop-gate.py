#!/usr/bin/env python3
"""Stop gate for the Stillwater rewrite campaign (Jacob, 2026-12-15).

Run with no arguments to print the progress report.
Run with --hook as a Claude Code Stop hook: it reads the hook JSON on stdin and,
while the work below is not finished, answers {"decision":"block", ...} so the
session cannot end.

The work that has to be finished:
  1. Every Bible passage note (2,596) rewritten: its text differs from the
     1.25.39 build AND it has at least NOTE_MIN words.
  2. Every quick Learn lesson that was in the 1.25.39 build rewritten: its text
     differs from then AND it has at least LESSON_MIN words. Titles must not be
     renamed (the lesson id comes from the title and recalls hang on it).
  3. NEW_TARGET brand-new quick lessons (titles that did not exist in 1.25.50),
     each at least LESSON_MIN words.
  4. Once 1 to 3 are done: everything committed and pushed (so the app picks
     it up on its next open).

OFF SWITCH: create the file  build/STOP-HOOK-OFF  in the project folder and the
gate lets the session end (delete the file to turn it back on).
Press Esc in the app to interrupt a session at any time; the gate only stops me
from ending a turn on my own.
"""
import glob
import hashlib
import json
import os
import re
import subprocess
import sys

ROOT = '/Users/jacob/Desktop/LAYOR APPS/Wellness'
BASE_COMMIT = '809eaf2'      # 1.25.39: last build before the notes/lessons rewrite
NEW_BASE_COMMIT = 'a09007e'  # 1.25.50: new lessons are counted from here
NOTE_MIN = 150
LESSON_MIN = 250
NEW_TARGET = 500
OFF_SWITCH = os.path.join(ROOT, 'build', 'STOP-HOOK-OFF')
CACHE = os.path.join(ROOT, 'build', 'gate', 'baseline.json')
LESSON_DIR = 'scripts/learn-src/lessons'


def git(*args):
    return subprocess.run(['git', '-C', ROOT] + list(args), capture_output=True, text=True).stdout


def sha(s):
    return hashlib.sha1(s.encode('utf-8')).hexdigest()


def parse_lessons(text):
    """title -> body text (header lines starting with @ are dropped)."""
    out, cur, body = {}, None, []
    for line in text.split('\n'):
        if line.startswith('# '):
            if cur is not None:
                out[cur] = ' '.join(body)
            cur, body = line[2:].strip(), []
        elif cur is not None and not line.startswith('@') and line.strip():
            body.append(line.strip())
    if cur is not None:
        out[cur] = ' '.join(body)
    return out


def lessons_at(commit):
    d = {}
    for f in git('ls-tree', '-r', '--name-only', commit, LESSON_DIR).split():
        if f.endswith('.md'):
            d.update(parse_lessons(git('show', commit + ':' + f)))
    return d


def lessons_now():
    d = {}
    for f in sorted(glob.glob(os.path.join(ROOT, LESSON_DIR, '*.md'))):
        d.update(parse_lessons(open(f, encoding='utf-8').read()))
    return d


def note_text(v):
    return '\n'.join(v) if isinstance(v, list) else str(v)


def baseline():
    if os.path.exists(CACHE):
        return json.load(open(CACHE))
    notes = {}
    for f in git('ls-tree', '-r', '--name-only', BASE_COMMIT, 'study/sem/notes').split():
        if not f.endswith('.json') or f.endswith('index.json'):
            continue
        raw = git('show', BASE_COMMIT + ':' + f)
        if not raw:
            continue
        notes[os.path.basename(f)[:-5]] = {k: sha(note_text(v)) for k, v in json.loads(raw).items()}
    lessons = {t: sha(b) for t, b in lessons_at(BASE_COMMIT).items()}
    newbase = sorted(lessons_at(NEW_BASE_COMMIT))
    data = {'notes': notes, 'lessons': lessons, 'newbase': newbase}
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    json.dump(data, open(CACHE, 'w'))
    return data


def status():
    base = baseline()
    # ---- notes
    notes_total = notes_done = 0
    per_book = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'study/sem/notes/*.json'))):
        if f.endswith('index.json'):
            continue
        book = os.path.basename(f)[:-5]
        cur = json.load(open(f, encoding='utf-8'))
        b = base['notes'].get(book, {})
        left = 0
        for k, v in cur.items():
            t = note_text(v)
            notes_total += 1
            ok = b.get(k) != sha(t) and len(re.sub(r'[#\n]', ' ', t).split()) >= NOTE_MIN
            if ok:
                notes_done += 1
            else:
                left += 1
        if left:
            per_book[book] = left
    # ---- lessons
    cur = lessons_now()
    to_rewrite = [t for t in base['lessons']]
    removed = [t for t in to_rewrite if t not in cur]
    live = [t for t in to_rewrite if t in cur]
    rewritten = sum(1 for t in live if sha(cur[t]) != base['lessons'][t] and len(cur[t].split()) >= LESSON_MIN)
    newbase = set(base['newbase'])
    new_ok = sum(1 for t, b in cur.items() if t not in newbase and len(b.split()) >= LESSON_MIN)
    return {
        'notes_total': notes_total, 'notes_done': notes_done, 'per_book': per_book,
        'lessons_total': len(live), 'lessons_done': rewritten, 'lessons_removed': len(removed),
        'new_done': new_ok, 'new_target': NEW_TARGET,
    }


def released():
    """True when no content change is waiting to be committed and pushed."""
    dirty = [l for l in git('status', '--porcelain', '--', 'study', 'learn', 'scripts/notes-src',
                            LESSON_DIR, 'Stillwater.html', 'version.json').splitlines()
             if not l.endswith('.pending')]
    ahead = git('rev-list', '--count', 'origin/main..HEAD').strip()
    return (not dirty) and ahead == '0', dirty, ahead


def report(s):
    lines = [
        'Bible notes rewritten: %d of %d' % (s['notes_done'], s['notes_total']),
        'Old quick lessons rewritten to %d+ words: %d of %d (removed %d)' % (
            LESSON_MIN, s['lessons_done'], s['lessons_total'], s['lessons_removed']),
        'New quick lessons written: %d of %d' % (s['new_done'], s['new_target']),
    ]
    if s['per_book']:
        top = sorted(s['per_book'].items(), key=lambda kv: -kv[1])[:8]
        lines.append('Notes still to do, by book: ' + ', '.join('%s %d' % kv for kv in top))
    return lines


def finished(s):
    return (s['notes_done'] >= s['notes_total'] and s['lessons_done'] >= s['lessons_total']
            and s['new_done'] >= s['new_target'])


def main():
    hook = '--hook' in sys.argv
    if hook:
        try:
            payload = json.load(sys.stdin)
        except Exception:
            payload = {}
        cwd = payload.get('cwd') or os.getcwd()
        if not os.path.realpath(cwd).startswith(os.path.realpath(ROOT)):
            return 0                       # another project: do nothing
        if os.path.exists(OFF_SWITCH):
            return 0                       # Jacob turned the gate off
    try:
        s = status()
        if finished(s):
            ok, dirty, ahead = released()
            if ok:
                if not hook:
                    print('\n'.join(report(s)) + '\nAll done and pushed.')
                return 0
            msg = ('Stillwater stop gate: the counts are met, but changes are not committed and pushed yet '
                   '(uncommitted: %d, unpushed commits: %s). Cut the release and push it (do NOT run '
                   'ios-app/update.sh), then finish.' % (len(dirty), ahead or '?'))
        else:
            msg = ('Stillwater stop gate: NOT FINISHED, keep working, do not stop to report. '
                   + ' | '.join(report(s)) + '. '
                   'Jacob demanded (2026-12-15): rewrite every Bible note and every short quick lesson, and '
                   'write %d more lessons. Work directly (no agents, no Workflow), search-verify facts, hedge '
                   'what is unconfirmed, keep lesson titles unchanged, release in tranches (push only, never '
                   'run ios-app/update.sh: the app updates itself the next time he opens it). '
                   'Progress report: python3 -I scripts/stop-gate.py. Off switch (Jacob only): create build/STOP-HOOK-OFF.'
                   % NEW_TARGET)
    except Exception as e:                  # a bug in this script must never trap the session
        if hook:
            print(json.dumps({'systemMessage': 'stop-gate.py failed (%s); letting the session end.' % e}))
            return 0
        raise
    if hook:
        print(json.dumps({'decision': 'block', 'reason': msg}))
        return 0
    print('\n'.join(report(s)))
    print('NOT FINISHED' if not finished(s) else msg)
    return 1


if __name__ == '__main__':
    sys.exit(main())
