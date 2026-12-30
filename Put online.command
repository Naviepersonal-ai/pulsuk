#!/bin/zsh -f
# Puts the website on the internet, and brings it up to date later: double-click this file.
# All that happens here is looking for Node.js, the free program that runs server/put-online.mjs.
cd "${0:A:h}" || exit 1
[[ -t 1 ]] && printf '\e]0;Put Pulsuk online\a\e[H\e[2J\e[3J'
setopt null_glob numeric_glob_sort

# The same places as in "Start website.command", the newest version first.
places=(
  ${(f)"$(whence -ap node)"}
  ~/.local/node/*/bin/node(On)
  {/opt/homebrew,/usr/local}/{bin,opt/node*/bin}/node(On)
  ${NVM_DIR:-~/.nvm}/versions/node/*/bin/node(On)
  {~/Library/Application\ Support/fnm,~/.local/share/fnm,~/.fnm}/node-versions/*/installation/bin/node(On)
  ${VOLTA_HOME:-~/.volta}/tools/image/node/*/bin/node(On)
  ${ASDF_DATA_DIR:-~/.asdf}/installs/nodejs/*/bin/node(On)
  ~/.local/share/mise/installs/node/*/bin/node(On)
  {~/n,/opt/local}/bin/node
)
# Cloudflare's tool needs version 22.19 or newer, and npx, which fetches the tool and always lies next to Node.js.
for place in $places; do
  [[ -x $place && -x ${place:h}/npx ]] || continue
  "$place" -e 'const [a, b] = process.versions.node.split("."); process.exit(a > 22 || (a == 22 && b >= 19) ? 0 : 1)' 2>/dev/null && { node=$place; break }
  old=$("$place" --version 2>/dev/null) || old=''
done

if [[ -z $node ]]; then
  print -r -- "
  This needs a free program called Node.js${old:+. The one on this Mac is too old ($old)}.

  1. Open nodejs.org in your browser.
  2. Download the version called LTS for macOS, open the file and install it.
  3. Double-click \"Put online.command\" again.

  ต้องใช้โปรแกรมฟรีชื่อ Node.js${old:+ ตัวที่มีในเครื่องนี้เก่าเกินไป ($old)}

  1. เปิด nodejs.org ในเบราว์เซอร์
  2. ดาวน์โหลดรุ่น LTS สำหรับ macOS เปิดไฟล์แล้วติดตั้ง
  3. ดับเบิลคลิก \"Put online.command\" อีกครั้ง
"
  exit 1
fi
PATH="${node:h}:$PATH" exec "$node" server/put-online.mjs "$@"
