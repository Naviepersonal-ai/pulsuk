#!/bin/zsh -f
# Starts the website on this Mac: double-click this file. The website itself is server/local.mjs.
# All that happens here is looking for Node.js, the free program that runs it.
cd "${0:A:h}" || exit 1
[[ -t 1 ]] && printf '\e]0;Pulsuk website\a\e[H\e[2J\e[3J'
setopt null_glob numeric_glob_sort

# All the places where Node.js may be, the newest version first. A double click does not know most of them by itself.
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
# It has to know "node:sqlite", which keeps the bookings. Version 22.13 and every version from 23.4 on do.
for place in $places; do
  [[ -x $place ]] || continue
  "$place" -e 'require("node:sqlite")' >/dev/null 2>&1 && { node=$place; break }
  old=$("$place" --version 2>/dev/null) || old=''
done

if [[ -z $node ]]; then
  print -r -- "
  The website needs a free program called Node.js${old:+. The one on this Mac is too old ($old)}.

  1. Open nodejs.org in your browser.
  2. Download the version called LTS for macOS, open the file and install it.
  3. Double-click \"Start website.command\" again.

  เว็บนี้ต้องใช้โปรแกรมฟรีชื่อ Node.js${old:+ ตัวที่มีในเครื่องนี้เก่าเกินไป ($old)}

  1. เปิด nodejs.org ในเบราว์เซอร์
  2. ดาวน์โหลดรุ่น LTS สำหรับ macOS เปิดไฟล์แล้วติดตั้ง
  3. ดับเบิลคลิก \"Start website.command\" อีกครั้ง
"
  exit 1
fi

trap : INT        # Ctrl+C stops the website, not this file
PULSUK_OPEN=${PULSUK_OPEN:-browser} "$node" --disable-warning=ExperimentalWarning server/local.mjs
code=$?
case $code in
  0) ;;
  129|130|143) print "\n  The website has stopped. You can close this window.\n  เว็บหยุดแล้ว ปิดหน้าต่างนี้ได้เลย\n" ;;
  *) print "\n  Something went wrong, and the website has stopped. Double-click \"Start website.command\" to try again.\n  If it happens again, show the lines above to somebody who can help.\n\n  มีบางอย่างผิดพลาด เว็บเลยหยุด ลองดับเบิลคลิก \"Start website.command\" อีกครั้ง\n  ถ้ายังเป็นอยู่ เอาข้อความข้างบนให้คนที่ช่วยได้ดู\n" ;;
esac
exit $code
