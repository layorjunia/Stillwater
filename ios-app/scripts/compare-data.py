#!/usr/bin/env python3 -I
"""Prove nothing was lost between two snapshots of the phone. Prints counts only, never anything written.

    python3 -I ios-app/scripts/compare-data.py <before-folder> <after-folder>

Exit 0 when every stored item from before is still there afterwards.
"""
import json, os, sqlite3, sys

def load(root):
    for dp, _, fs in os.walk(root):
        if 'localstorage.sqlite3' in fs:
            con = sqlite3.connect('file:' + os.path.join(dp, 'localstorage.sqlite3') + '?mode=ro', uri=True)
            out = {}
            for k, v in con.execute('select key, value from ItemTable'):
                if not k.startswith('stillwater'): continue
                if isinstance(v, bytes):
                    try: v = v.decode('utf-16-le')
                    except UnicodeDecodeError: v = v.decode('utf-8', 'replace')
                out[k] = v
            return out
    sys.exit('no stored data under ' + root)

def items(v):
    """Every identifiable thing inside a stored value, as paths: list ids, day keys, read marks."""
    found = set()
    def walk(x, path):
        if isinstance(x, dict):
            for k, y in x.items():
                found.add(path + '/' + str(k)); walk(y, path + '/' + str(k))
        elif isinstance(x, list):
            for i, y in enumerate(x):
                key = str(y.get('id')) if isinstance(y, dict) and y.get('id') else str(i)
                found.add(path + '/' + key); walk(y, path + '/' + key)
    try: walk(json.loads(v), '')
    except Exception: found.add('/raw')
    return found

before, after = load(sys.argv[1]), load(sys.argv[2])
lost = 0
# the stores that hold what was written or achieved; safety copies and logs may legitimately be rewritten
for key in ('stillwater_v4', 'stillwater_study_v1', 'stillwater_learn_v1', 'stillwater_seminary_v1', 'stillwater_wal_letter'):
    if key not in before: continue
    if key not in after: print('LOST  the whole of ' + key); lost += 1; continue
    if before[key] == after[key]: print('same  %-24s identical, byte for byte' % key); continue
    gone = items(before[key]) - items(after[key])
    if key == 'stillwater_v4':
        deleted = set((json.loads(after[key]).get('deleted') or {}))          # something he deleted himself is not a loss
        gone = {g for g in gone if not any(part in deleted for part in g.split('/'))}
    if gone: print('LOST  %s: %d items missing' % (key, len(gone))); lost += 1
    else: print('same  %-24s everything from before is still there' % key)
if 'stillwater_v4' in after:
    d = json.loads(after['stillwater_v4'])
    print('      now: %d journals, %d days, %d check-ins, %d letters' % tuple(len(d.get(k) or []) for k in ('journals', 'daily', 'checkins', 'letters')))
sys.exit(1 if lost else 0)
