#!/bin/sh
# Publishes the Zoor app at /lift-log/. Its own repo is private, so GitHub Pages
# can't serve it from there. Copies only the web app's files (no iPhone app, no
# notes) from the main branch of ../lift-log on GitHub. Then commit and push.
set -e
cd "$(dirname "$0")"
git -C ../lift-log fetch -q origin main
rm -rf lift-log
mkdir lift-log
git -C ../lift-log archive origin/main index.html sw.js manifest.json fonts alt-icons icon-180.png icon-192.png icon-512.png | tar x -C lift-log
echo "Copied Zoor from lift-log $(git -C ../lift-log log -1 --format='%h %s' origin/main)"
