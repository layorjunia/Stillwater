#!/bin/bash
# Re-sign Stillwater with a fresh signing file and put the newest version on Jacob's iPhone, without losing anything.
#
#   1. back up the phone's data (stops here if it cannot: nothing is changed without a backup)
#   2. ask Apple for a new one-year signing file
#   3. bundle the current web app and build it
#   4. check the build is the SAME app (so it installs over the top and keeps the data), then install. Never uninstalls.
#   5. back up again and compare, item by item
#   6. write the date into "! HOW TO UPDATE.txt" at the top of the folder
#
# The phone must be awake or on the same Wi-Fi as this Mac, or plugged in.
set -u
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
IOS="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(cd "$IOS/.." && pwd)"
CORE_ID="4CEFC94E-E22D-5C9A-B14A-DDC94AE4E8C9"      # the phone, as devicectl names it
HW_ID="00008150-000548D13EDB401C"                    # the phone, as xcodebuild names it
BUNDLE="com.illuminatedrones.stillwater"
TEAM="B4U26FR445"
STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$ROOT/build/logs" "$ROOT/build/DerivedData" "$ROOT/build/signing" "$ROOT/backups"
LOG="$ROOT/build/logs/update-$STAMP.log"
NOTE="$ROOT/! HOW TO UPDATE.txt"

say()  { printf '\n\033[1m%s\033[0m\n' "$1"; echo "== $1" >>"$LOG"; }
pause() { if [ -t 0 ]; then printf '\nPress any key to close. '; read -r -n 1 -s; echo; fi; }
stop() { printf '\n\033[1;31mStopped: %s\033[0m\n%s\nDetails: %s\n' "$1" "${2:-Nothing on the phone was changed.}" "$LOG"; pause; exit 1; }
snapshot() {   # $1 = folder
  mkdir -p "$1"
  xcrun devicectl device copy from --device "$CORE_ID" --domain-type appDataContainer --domain-identifier "$BUNDLE" \
      --source "Library/WebKit/WebsiteData" --destination "$1" 2>&1 | tee -a "$LOG" | grep -q "File received"
}

for tool in node npm python3 xcodebuild xcrun; do command -v "$tool" >/dev/null || stop "$tool is not installed on this Mac."; done

say "1/6  Backing up the phone's Stillwater data"
BEFORE="$ROOT/backups/device-snapshot-$STAMP"
snapshot "$BEFORE" || stop "could not back up the phone. Wake it, unlock it, and put it on the same Wi-Fi as this Mac (or plug it in), then run this again."
python3 "$ROOT/scripts/extract-snapshot.py" "$BEFORE" | tee -a "$LOG" | grep "stored data" || stop "the backup has no Stillwater data in it, so I will not install over it."

say "2/6  Getting a new signing file from Apple"
rm -f "$ROOT/build/signing/signing.json"
python3 -I "$IOS/scripts/signing.py" renew 2>&1 | tee -a "$LOG"     # a new certificate only when under 180 days remain
python3 -I "$IOS/scripts/signing.py" profiles "$ROOT/build/signing" 2>&1 | tee -a "$LOG"
[ -f "$ROOT/build/signing/signing.json" ] || stop "Apple did not give a new signing file."
echo "If a box appears saying codesign wants to use a key, enter your Mac password and click Always Allow."
get() { python3 -I -c "import json,sys; d=json.load(open('$ROOT/build/signing/signing.json')); print(eval(sys.argv[1]))" "$1"; }
IDENTITY="$(get "d['identity']")"
APP_PROFILE="$(get "d['profiles']['App']['name']")"; APP_UUID="$(get "d['profiles']['App']['uuid']")"
WIDGET_PROFILE="$(get "d['profiles']['StillwaterWidget']['name']")"
GOOD_UNTIL="$(get "d['good_until'][:10]")"
CERT_UNTIL="$(get "d['certificate_until'][:10]")"

say "3/6  Building the newest version"
VERSION="$(sed -n 's/.*const APP_VERSION = "\([0-9.]*\)".*/\1/p' "$ROOT/Stillwater.html" | head -1)"
( cd "$IOS" && npm run sync ) >>"$LOG" 2>&1 || stop "bundling the web app failed."
( cd "$IOS/ios/App" && xcodebuild -project App.xcodeproj -scheme App -configuration Debug -destination "id=$HW_ID" \
    -derivedDataPath "$ROOT/build/DerivedData" \
    CODE_SIGN_STYLE=Manual DEVELOPMENT_TEAM="$TEAM" CODE_SIGN_IDENTITY="$IDENTITY" \
    'PROVISIONING_PROFILE_SPECIFIER=$(SW_PROFILE_$(TARGET_NAME))' \
    SW_PROFILE_App="$APP_PROFILE" SW_PROFILE_StillwaterWidget="$WIDGET_PROFILE" build ) >>"$LOG" 2>&1 || stop "the build failed."
APP="$ROOT/build/DerivedData/Build/Products/Debug-iphoneos/App.app"

say "4/6  Checking the build, then installing over the app on the phone"
codesign --verify --deep --strict "$APP" >>"$LOG" 2>&1 || stop "the build is not signed properly."
codesign -d --entitlements - --xml "$APP" 2>/dev/null | plutil -extract application-identifier raw -o - - 2>/dev/null | grep -qx "$TEAM.$BUNDLE" \
  || stop "this build has a different app identity, and installing it could lose the data. Not installing."
security cms -D -i "$APP/embedded.mobileprovision" 2>/dev/null | grep -q "$APP_UUID" || stop "the build does not carry the new signing file."
codesign -d --entitlements - --xml "$APP/PlugIns/StillwaterWidget.appex" 2>/dev/null | grep -q "group.com.illuminatedrones.stillwater" \
  || stop "the widget was built without its App Group."
grep -q "const APP_VERSION = \"$VERSION\"" "$APP/public/app.html" || stop "the build does not hold version $VERSION."
install() { xcrun devicectl device install app --device "$CORE_ID" "$APP" 2>&1 | tee -a "$LOG" | grep -qE "App installed|installationURL"; }
install || { echo "trying once more"; sleep 3; install; } || stop "the install did not finish." "The app already on the phone is still there. Wake the phone and run this again."
echo "installed version $VERSION"

say "5/6  Comparing your data with the backup"
AFTER="$ROOT/backups/device-snapshot-$STAMP-after"
snapshot "$AFTER" || stop "installed, but I could not read the phone back to compare." "Your backup from a moment ago is in $BEFORE"
python3 -I "$IOS/scripts/compare-data.py" "$BEFORE" "$AFTER" | tee -a "$LOG"
[ "${PIPESTATUS[0]}" -eq 0 ] || stop "something in the stored data is different." "DO NOT DELETE THE APP. Your data from before is safe in $BEFORE"

say "6/6  Opening the app and writing the note"
xcrun devicectl device process launch --device "$CORE_ID" "$BUNDLE" >>"$LOG" 2>&1 && OPENED="and opened it" || OPENED="(open it on the phone once; it was locked)"
python3 -I - "$NOTE" "$ROOT" "$VERSION" "$GOOD_UNTIL" "$CERT_UNTIL" <<'PY'
import sys, datetime
note, root, version, good, cert = sys.argv[1:6]
day = lambda iso: datetime.date.fromisoformat(iso).strftime('%B %-d, %Y')
left = (datetime.date.fromisoformat(cert) - datetime.date.today()).days
text = ('TO RE-SIGN AND UPDATE STILLWATER ON YOUR IPHONE: double-click "! Update Stillwater.command" in this folder.\n\n'
        'Or paste this into Terminal:\n\n    bash "%s/ios-app/update.sh"\n\n'
        'Last done: %s, version %s.\nThe app on your phone opens until %s. Run this again before then.\n'
        % (root, datetime.datetime.now().strftime('%B %-d, %Y at %-I:%M %p'), version, day(good)))
if left < 180:
    text += '\nThe signing certificate runs out on %s; renewing it did not work last time. Ask Claude before then.\n' % day(cert)
open(note, 'w', encoding='utf-8').write(text)
PY
printf '\n\033[1;32mDone. Version %s is installed %s.\nIt opens until %s.\033[0m\n' "$VERSION" "$OPENED" "$GOOD_UNTIL"
echo "If the phone says the app is not trusted: unplug the cable and let it reconnect over Wi-Fi."
pause
