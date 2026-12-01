#!/usr/bin/env python3 -I
"""Fresh signing for Stillwater, with Apple's App Store Connect API. No Xcode account and no extra Python packages.

    python3 -I ios-app/scripts/signing.py status             what Apple and this Mac have (changes nothing)
    python3 -I ios-app/scripts/signing.py profiles <folder>  new development profiles for the app and the widget

A development build stops opening when EITHER its profile or its certificate expires. Each run therefore makes
a new one-year profile and signs with whichever certificate on this Mac lasts longest.
It never revokes or creates a certificate (revoking one would stop other apps opening).
"""
import base64, hashlib, json, os, plistlib, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))

def settings():                          # ios-app/signing.env, kept on this Mac only (not in the public repository)
    out = {}
    path = os.path.join(HERE, '..', 'signing.env')
    if os.path.exists(path):
        for line in open(path):
            k, _, v = line.strip().partition('=')
            if v and not k.startswith('#'): out[k] = v
    out.update({k: os.environ[k] for k in ('ASC_KEY_ID', 'ASC_ISSUER_ID') if os.environ.get(k)})
    if not out.get('ASC_KEY_ID') or not out.get('ASC_ISSUER_ID'): sys.exit('ios-app/signing.env must set ASC_KEY_ID and ASC_ISSUER_ID')
    return out

KEY_ID = settings()['ASC_KEY_ID']
ISSUER = settings()['ASC_ISSUER_ID']
KEY_FILE = os.path.expanduser('~/.appstoreconnect/private_keys/AuthKey_%s.p8' % KEY_ID)
PHONE_UDID = '00008150-000548D13EDB401C'
TARGETS = {'App': 'com.illuminatedrones.stillwater', 'StillwaterWidget': 'com.illuminatedrones.stillwater.StillwaterWidget'}
PREFIX = 'Stillwater Dev'

def b64u(b): return base64.urlsafe_b64encode(b).rstrip(b'=')

def der_to_raw(sig):
    """openssl writes an ECDSA signature as DER; the token wants the two numbers side by side."""
    i = 2 if sig[1] < 0x80 else 2 + (sig[1] & 0x7f)
    out = b''
    for _ in range(2):
        n = sig[i + 1]; v = sig[i + 2:i + 2 + n]; i += 2 + n
        out += v.lstrip(b'\0').rjust(32, b'\0')
    return out

def token():
    if not os.path.exists(KEY_FILE): sys.exit('missing ' + KEY_FILE)
    now = int(time.time())
    msg = b64u(json.dumps({'alg': 'ES256', 'kid': KEY_ID, 'typ': 'JWT'}).encode()) + b'.' + \
          b64u(json.dumps({'iss': ISSUER, 'iat': now, 'exp': now + 900, 'aud': 'appstoreconnect-v1'}).encode())
    p = subprocess.run(['openssl', 'dgst', '-sha256', '-sign', KEY_FILE], input=msg, capture_output=True)
    if p.returncode: sys.exit('could not sign the request: ' + p.stderr.decode()[:200])
    return (msg + b'.' + b64u(der_to_raw(p.stdout))).decode()

def api(path, method='GET', body=None):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, method=method,
                                 data=None if body is None else json.dumps(body).encode(),
                                 headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    try:
        raw = urllib.request.urlopen(req, timeout=60).read()
        return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        sys.exit('Apple said no: %s %s -> %s %s' % (method, path, e.code, e.read()[:500].decode(errors='replace')))
    except urllib.error.URLError as e:
        sys.exit('could not reach Apple (is this Mac online?): %s' % e.reason)

def when(iso): return datetime.fromisoformat(iso.replace('Z', '+00:00'))

def certificates():
    """Development certificates Apple knows AND this Mac holds the private key for, longest-lasting first."""
    ids = subprocess.run(['security', 'find-identity', '-v', '-p', 'codesigning'], capture_output=True, text=True).stdout
    here = set(re.findall(r'\b([0-9A-F]{40})\b "(?:Apple Development|iPhone Developer)', ids))
    out = []
    for c in api('/v1/certificates?limit=200')['data']:
        a = c['attributes']
        if a['certificateType'] not in ('DEVELOPMENT', 'IOS_DEVELOPMENT'): continue
        sha = hashlib.sha1(base64.b64decode(a['certificateContent'])).hexdigest().upper()
        if sha in here and when(a['expirationDate']) > datetime.now(timezone.utc):
            out.append({'id': c['id'], 'sha1': sha, 'name': a.get('displayName') or a.get('name'), 'until': when(a['expirationDate'])})
    return sorted(out, key=lambda c: c['until'], reverse=True)

def bundle_ids():
    found = {}
    for target, ident in TARGETS.items():
        rows = api('/v1/bundleIds?limit=200&filter[identifier]=' + urllib.parse.quote(ident))['data']
        match = [r for r in rows if r['attributes']['identifier'] == ident]
        if not match: sys.exit('Apple has no app ID %s' % ident)
        caps = api('/v1/bundleIds/%s/bundleIdCapabilities' % match[0]['id'])['data']
        found[target] = {'id': match[0]['id'], 'caps': sorted(c['attributes']['capabilityType'] for c in caps)}
    return found

def devices():
    rows = api('/v1/devices?limit=200')['data']
    ok = [d for d in rows if d['attributes']['status'] == 'ENABLED' and d['attributes']['platform'] == 'IOS']
    if not any(d['attributes']['udid'].upper() == PHONE_UDID for d in ok): sys.exit('this phone is not registered with Apple')
    return ok

def decode(profile_bytes):
    return plistlib.loads(subprocess.run(['security', 'cms', '-D', '-i', '/dev/stdin'], input=profile_bytes, capture_output=True, check=True).stdout)

def status():
    for c in certificates(): print('certificate  %s  good until %s  %s' % (c['sha1'][:8], c['until'].date(), c['name']))
    for t, b in bundle_ids().items(): print('app ID       %-17s %s' % (t, ', '.join(b['caps']) or 'no capabilities'))
    print('devices      %d registered, the phone among them' % len(devices()))
    mine = [p for p in api('/v1/profiles?limit=200')['data'] if p['attributes']['name'].startswith(PREFIX)]
    print('profiles     %d made by this script so far' % len(mine))

def profiles(folder):
    certs = certificates()
    if not certs: sys.exit('no usable Apple Development certificate on this Mac: open Xcode, Settings, Accounts, Manage Certificates, +')
    cert, ids, devs = certs[0], bundle_ids(), devices()
    os.makedirs(folder, exist_ok=True)
    cache = os.path.expanduser('~/Library/Developer/Xcode/UserData/Provisioning Profiles')     # where Xcode looks; the Mac requires it there
    os.makedirs(cache, exist_ok=True)
    stamp = datetime.now().strftime('%Y-%m-%d %H%M%S')
    result = {'identity': cert['sha1'], 'certificate_until': cert['until'].isoformat(), 'profiles': {}}
    until = cert['until']
    for target in TARGETS:
        name = '%s %s %s' % (PREFIX, 'Widget' if target != 'App' else 'App', stamp)
        r = api('/v1/profiles', 'POST', {'data': {'type': 'profiles',
            'attributes': {'name': name, 'profileType': 'IOS_APP_DEVELOPMENT'},
            'relationships': {'bundleId': {'data': {'type': 'bundleIds', 'id': ids[target]['id']}},
                              'certificates': {'data': [{'type': 'certificates', 'id': cert['id']}]},
                              'devices': {'data': [{'type': 'devices', 'id': d['id']} for d in devs]}}}})
        content = base64.b64decode(r['data']['attributes']['profileContent'])
        p = decode(content)
        if 'APP_GROUPS' in ids[target]['caps'] and 'group.com.illuminatedrones.stillwater' not in p['Entitlements'].get('com.apple.security.application-groups', []):
            sys.exit('the new profile for %s is missing the App Group the widget needs' % target)
        for d in (folder, cache):
            with open(os.path.join(d, p['UUID'] + '.mobileprovision'), 'wb') as f: f.write(content)
        result['profiles'][target] = {'name': p['Name'], 'uuid': p['UUID'], 'until': p['ExpirationDate'].replace(tzinfo=timezone.utc).isoformat()}
        until = min(until, p['ExpirationDate'].replace(tzinfo=timezone.utc))
        print('new signing file for %-17s good until %s' % (target, p['ExpirationDate'].date()))
    result['good_until'] = until.isoformat()
    with open(os.path.join(folder, 'signing.json'), 'w') as f: json.dump(result, f, indent=1)
    print('certificate %s good until %s, so this build opens until %s' % (cert['sha1'][:8], cert['until'].date(), until.date()))

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'status': status()
    elif len(sys.argv) > 2 and sys.argv[1] == 'profiles': profiles(sys.argv[2])
    else: sys.exit(__doc__)
