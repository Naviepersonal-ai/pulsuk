# Pulsuk / พูลสุข website

A website in Thai and English, with a page for booking a massage, for วิสาหกิจชุมชนหัตถศาสตร์เพื่อสุขภาพ, a community group in Bang Nam Phueng, Samut Prakan. The group sews herbal grain compresses by hand and gives massage. Its brand is พูลสุข (Pulsuk).

## Open it

Double-click `Start website.command`.

A small window called Terminal opens first. Then the start page opens in your browser. There you can open the website, book a time, and find the code for the group's list. Keep the Terminal window open as long as you want to use the website. To stop the website, close that window.

- **Your Mac may ask two questions the first time.** May Terminal use the files on your Desktop? May "node" accept connections? Say yes to both. Node is the program that runs the website. Without the first yes the website can't start, and without the second yes a phone can't open it.
- **Node.js** is a free program, and the website needs version 22.13 or newer. If it is missing, the Terminal window tells you how to get it.
- **The bookings are saved in the folder `data`.** They are still there after you stop the website or switch off your Mac. The folder has people's names and phone numbers in it, so never send it to anybody and never upload it.
- **Your Mac stays awake while the website is running**, and that uses the battery. So stop the website when you are done. If you close the lid, the website sleeps too. It goes on when you open the lid.
- **If your Mac says it can't open the file** because it came from the internet, open System Settings, then Privacy & Security, scroll down and press Open Anyway.

You can still double-click `index.html` to look at the website, but booking only works after you have started it.

On a computer that is not a Mac, install Node.js, open a terminal in this folder and type `node server/local.mjs`. Then open `http://localhost:4280/start` in the browser.

To open one language directly, add `?lang=th` or `?lang=en` to the address.

Printing the first page (Cmd+P or Ctrl+P) gives a plain leaflet in the language on screen, without the animations. On the booking page the finished booking is printed.

## Try it with your phone

1. Connect your phone to the same Wi-Fi as your Mac.
2. Double-click `Start website.command` on the Mac. The start page shows a big square code.
3. Open the camera on your phone, point it at the code and tap the link. When your phone has opened the website, the start page says so.
4. Open "Book a time" on the phone and on the Mac. Book a time on one of them. On the other one that time is taken a moment later, without a reload.

**If the phone can't open it**, check these things:

- Is the phone on the same Wi-Fi? It must not use mobile data or a VPN.
- Are you at school, in a hotel or in a café? Wi-Fi there often keeps devices from finding each other. Turn on the hotspot on your phone and connect your Mac to it. The start page then shows a new code by itself.
- Did you say no when your Mac asked about "node"? Open System Settings, then Network, then Firewall, then Options, and allow incoming connections for node.
- Is the Mac awake, and is the Terminal window still open?

This works for phones near you. Phones in other places can only open the website when it is online.

Everybody on the same Wi-Fi can open the website and see which times are taken, but not by whom. The names and numbers are only in the group's list, and that needs the code. Only your Mac can see the start page with the code.

**Use a Wi-Fi you trust.** Between a phone and your Mac nothing is encrypted. Somebody on the same Wi-Fi who knows how can read along, also the names and the code. So this is fine for trying it out, but put the website online before real guests book. There everything is encrypted.

## Bookings

On the page "Book a time" a visitor chooses a massage, a day and a time, and leaves a name and a phone number or LINE ID. On the first visit a short walkthrough explains the page. "Skip" ends it, and the button "How it works" starts it again.

**Somebody has to read the list.** The website sends no messages to anybody. The group opens `list.html` on a phone, types in its six-digit code and sees who is coming, with the phone numbers. New bookings appear there by themselves. On the same page the group can cancel a booking, and close a day or a few hours under "We’re away".

**Bookings by phone have to go in too.** Put them in on the booking page. Otherwise the website gives the same time to somebody else. A booking needs two hours’ notice, so if a caller comes sooner than that, close that time under "We’re away".

**Where the bookings are kept.** In the folder `data/` on the computer that runs the website, in the file `bookings.db`. They are still there after the website or the computer has been switched off. The folder holds names and phone numbers: do not send it to anybody and do not put it online. Git leaves it out, but if your Desktop is synced with iCloud, it is copied there too. For a safety copy, stop the website and copy the folder `data/`. Names and numbers are deleted by themselves 30 days after the visit, but only while the website runs. If it is off on that day, they go the next time you start it. When you no longer use the website on this computer, for example because it is online now, delete the folder `data/` yourself.

**Always start the website from the same folder.** A copy of the whole folder keeps its own bookings from then on, and the two do not know of each other.

**The code for the list** is on the start page, and in the file `data/list-code.txt`. For a new code, stop the website, delete that file and start the website again. Then everybody has to type in the new one.

**When two people want the same time**, the first one gets it. The other one sees a pop-up. It says how long the other booking takes, and it offers the best free time that is long enough for their own massage. One press takes it. The website compares all the free times and chooses the one that is the least trouble:

- A later time on the same day comes first, as soon as possible after the one they wanted.
- An earlier time is only offered when the next later one is much further away.
- If they would have to wait about four hours or more, it offers about the same time on the next day with room.
- If somebody takes that time too while they are still reading, the pop-up moves on to the next one.

**The rules** are at the top of `js/times.js`. After a change, start the website again.

| Rule | Now |
| --- | --- |
| `prices` | 60 minutes for 300 baht, 30 minutes for 150 baht, for each person |
| `kinds` | Compress, tok sen, foot and body massage |
| `people` | At most 2 people in one booking |
| `atOnce` | 1 booking at a time |
| `step` | A massage can begin every 30 minutes |
| `pause` | 0 minutes free after each booking |
| `notice` | A booking has to come in at least 120 minutes before |
| `ahead` | The calendar goes 60 days ahead |
| `keep` | Names and numbers are deleted 30 days after the visit |

If you change `keep`, change the sentence about it in `book.html` too.

If you add a massage to `kinds`, write its name in four more places: the choices in `book.html`, `KINDS` in `js/book.js`, `KINDS` in `js/list.js`, and `WORDS` in `server/bookings.mjs`.

If you change `people` or the minutes in `prices`, change the choices in `book.html` too. For more than two people, also change "More than two?" in `book.html`, "For a massage for one or two" in `index.html`, and the first step in `js/book-tour.js`.

## Before you put it online

The page shows a real group's name, logo, photos and prices. Ask them first. Their phone number is 084 009 2266, and their Messenger is m.me/herbcompress.

Please ask them to say yes to:

- the website itself, their name and their logo
- **online bookings**: somebody of the group has to look at the list every day, because the website sends no messages
- every photo (all of them come from the group's own Facebook page, only the certificate is from their Google Maps listing)
- the contacts in the yellow section, above all the e-mail and the TikTok link

And please ask them to check these facts. The sources did not agree, were old, or said nothing:

| Question | What the page says now |
| --- | --- |
| Opening hours | Weekdays 9:00 to 17:00 at the house, weekends and public holidays 8:00 to 16:00 at the market. These are the hours on their Facebook page. Their post of 24 March 2022 says 16:00 for weekdays, and Google says 8:00 to 16:00 every day. |
| Online bookings | "Book a time" is new. The group asks people to book ahead by phone ([post of 30 October 2025](https://www.facebook.com/herbcompress/posts/1447611270705689)), but nobody has asked them yet if they want it on a website. Who looks at the list, and what do they do when a booking comes in by phone? It has to go into the list too. |
| How many people at once | One booking at a time, for one or two people. How many people can they really massage at the same time, at the house and at the stall? (`atOnce` and `people` in `js/times.js`) |
| How early, how far ahead | At least 2 hours before, and up to 60 days ahead. A massage can begin every 30 minutes, also right after another one. Do they need a break in between? (`notice`, `ahead`, `step` and `pause`) |
| Which massages | Compress, tok sen, foot and body massage, all at the house and at the stall, all for the same price. Their price signs of August 2024 and September 2026 give one price by time and name no kinds. A sign at a fair in December 2025 names only neck and shoulders, for the same price. On 31 October 2025 they gave a customer the same price for compress and tok sen (in the comments under the post above). Is it right for foot and body massage too? |
| Days at a fair | "Some days we’re away at a fair, so please call before you come." The page only reads the clock, so its green dot says "Usually at the house until 17:00". Does somebody keep the house and the stall open on those days? |
| Public holidays | All of them count as market days, also 31 December, 1 January and the days off that are given when a holiday falls on a weekend. 3 May 2027 does not count, because only banks and private companies get it. Two days were not decided yet on 29 December 2026: Tuesday 20 July 2027 (the cabinet may give it because Asahna Bucha is on a Sunday, as it did in 2020) and the Royal Ploughing Ceremony day in May (government offices only). Until they are written into `MOVING` in `js/times.js`, the page counts them as days at the house. Is the stall really open on all of these days? |
| E-mail and LINE | `Spulsuk@gmail.com` is on their leaflet and their card, but not on their newer pages. LINE @cmg5213i is on their newest leaflet and link page. From outside we cannot see if anybody reads them, so please send one test message to each. |
| TikTok | The page links to @tewsuaysud, because the group names it itself. Some clips there are personal or advertise other brands. Is the link all right? |
| Online shop | Left out. A Facebook photo of January 2021 names a shop on Shopee, `pulsukherbalgraincompress`. We could not see if it is still open. |
| Stall number at the market | Left out. A sign of August 2024 says ก58, a leaflet of September 2025 says ก68. |
| Massage prices | 300 baht for 60 minutes, 150 baht for 30 minutes, from their price sign of September 2026 |
| Prices of products | Left out. The page says to ask on Messenger. |
| "Make your own" | "Please call first and ask us about the day and the price." On which days is it, how long does it take, and what does it cost? |
| How a compress is made | White cotton on the coloured cloth, the grain on top, both gathered up, the cloth at the top rolled into the handle, then the cover and the cord. This follows their own banner and photos from 2017 to 2022. A visitor’s video of May 2026 shows finished compresses with the cord, but not how they are made. Is it still done like this? |
| Cloth | Only "white cotton", "coloured cloth" and "checked cloth" are named. Their posts and price cards also mention ผ้าขาวม้า and a cloth dyed with nipa palm leaves, and a student study put online in January 2021 names ผ้าดิบลายสอง. |
| Warming the compress | 1 minute in an 800-watt microwave, as in a post of April 2021, their video of July 2024 and their sign of October 2024. The same sign gives 2 minutes for the neck pillow. But the description on their Facebook page says 2 minutes and names no product (read on 29 December 2026), and two posts of 2022 say 2 minutes for the compress. Which is right? |
| People with allergies | "Allergic to beans, grains or herbs? Ask us first." An older box also lists the fruit สัตบรรณ, the box of September 2025 does not. Which compresses have it inside? |
| Compresses in seven day colours | "We have made compresses in all seven, each with its own scent. Ask us which ones are ready now." Their newest video about them is from July 2024. The small pictures are drawn after that video. |
| Elephant cloth | Taken out. Version 2 showed it as an eye mask, but the only source was one photo of April 2019, and no post says what it is. What is it called, and do they still make it? |
| Which products the community standard covers | "Our grain compress packs" |
| English name of the group | "Health Handicraft Community Enterprise", as on their 2025 leaflet. The Tourism Authority writes "Massage for Health Community Enterprise". |
| Nickname in English | Tew, as on her own Facebook page. Their leaflet writes P'Tiw. |
| Parking and wheelchairs | The page asks people to call about both. Where can a car stop, and can a wheelchair get into the house? |
| One of the 13 Google reviews | The review of 14 October 2021 is from an account with the chair's own name. Google counts it, so the page does too, but it is not one of the texts shown. |

## The copy on GitHub Pages

GitHub Pages shows the website to everybody, but it only shows files. It can't keep bookings. So the booking page says there that booking online isn't working, and gives the phone number and Messenger instead. The group's list doesn't open there either. For bookings that work everywhere, follow "Put it online" below.

After a change, commit it on the branch `github` and type `git push origin github:main`. GitHub shows the new version a minute or two later. Never upload the folder `data/`.

## Put it online

Then everybody can open the website, and every phone sees the same bookings. It costs nothing. Ask the group first (see above).

You need two things:

- **Node.js**, version 22.19 or newer, free from [nodejs.org](https://nodejs.org). If `Start website.command` works, you probably have it.
- **A free account at [Cloudflare](https://dash.cloudflare.com/sign-up)**, the company that shows the pages and keeps the bookings. Its [privacy policy](https://www.cloudflare.com/privacypolicy/) says that its services are not meant for people under 18. So ask a parent, a teacher or somebody of the group to open the account with their own e-mail and to sit next to you the first time. Do not enter a bank card. Without one, nothing can cost money.

Then:

1. Open the account first, and click the link in the e-mail from Cloudflare.
2. Double-click `Put online.command`. It tells you what will happen and asks if the group has said yes. (On Windows, open a terminal in this folder and type `node server/put-online.mjs`.)
3. Your browser opens Cloudflare. Log in and allow what it asks. You have two minutes for this. If it was too slow, double-click again.
4. If the window asks for a `workers.dev` subdomain, type a short name. It becomes the middle of the address, `pulsuk.NAME.workers.dev`, and everybody can read it. So do not take your own name.
5. At the end you see the address of the website, the address of the list for the group, and the code that opens the list. A new address needs a few minutes before it works.
6. Try it on a phone: book a time, find it in the list, and cancel it again. Press every button in the yellow contact section once, and scan the LINE code.

Good to know:

| Question | Answer |
| --- | --- |
| Who sees the bookings? | Everybody sees which times are taken. Names and phone numbers are only in the list, behind the code. The website sends no messages, so somebody of the group has to open the list every day. If nobody can do that, do not put the website online yet. |
| How do I change something later? | Change it on your computer, look at it, and double-click `Put online.command` again. All bookings and the code stay. Visitors see the new version the next time they open the page. |
| How do I change the code? | Write six new digits into `data/list-code.txt`, double-click `Put online.command` again, and tell the group. |
| What does it cost? | Nothing. The free plan is enough for more than a thousand visits of the booking page a day, even when the calendar is full. If there are too many, the page cannot reach the bookings until 7:00 the next morning. There is no bill. |
| Where are the bookings? | At Cloudflare, in one small database that belongs to the account. They are not the same as the bookings on your computer: `Start website.command` keeps its own in `data/`. Names and phone numbers are deleted 30 days after the visit. Until then an American company keeps them, so tell the group that too. |
| How do I save a copy? | Open the list, press "Print on paper", choose "Every day with bookings" and press "Print". Then choose "Save as PDF" in the print window. Keep it as carefully as the list itself. |
| How do I take it offline? | Log in at [dash.cloudflare.com](https://dash.cloudflare.com), open Workers & Pages, then `pulsuk`, Settings, Domains & Routes, and switch off `workers.dev`. The bookings stay, and `Put online.command` brings the website back. "Delete" at the end of the settings removes the website and all bookings for good. |
| Has this been tried? | On one computer, in Cloudflare’s own test program: yes. With a real account: not yet. So do step 6 before you tell anybody the address. |
| Can I do this on a school computer? | Better not. The computer stays logged in to the Cloudflare account. To log out, open Terminal, drag `Put online.command` into its window, type a space and `logout`, and press Enter. |

## Change something

Make a copy of the whole folder first, as a safety copy. Then open the file in a code editor such as VS Code (it is free), change the text, save, and reload the page. Do not use TextEdit, Pages or Word: they save the page without its scripts and its design.

Once the page is online, double-click `Put online.command` again after every change. Until then only the copy on your computer is new.

| To change | Go to |
| --- | --- |
| Any text | `index.html`, `book.html` for the booking page, `list.html` for the group's list, `server/start.html` for the start page, and `404.html` for an address that does not exist. Every text is there twice, side by side: `class="th"` is Thai, `class="en"` is English. Change both. The descriptions of the pictures, for people who cannot see them, are in `alt` and `data-alt-th` (the same Thai text twice) and in `data-alt-en`. The names of buttons for screen readers are in `data-label-th` and `data-label-en`. |
| Title and description of the page | The first lines of `index.html`: `data-title-th`, `data-title-en`, `data-about-th` and `data-about-en`. Just below them, change the Thai text in `<title>`, `description`, `og:title` and `og:description` too. |
| A sentence that changes by itself | The words for the day colours are in `js/days.js`, the message that visitors write is in `js/visit.js`, and the sentences about days, times and bookings are in `js/book.js`, `js/book-taken.js` (the pop-up) and `js/book-tour.js` (the walkthrough). Nearly all words of the group's list are in `js/list.js`, some of the start page in `js/start.js`, and those of the calendar entry in `server/bookings.mjs` (`WORDS`) |
| The rules for booking | `RULES` at the top of `js/times.js`: prices, how many bookings at once, how early, how far ahead. See “Bookings” above. |
| Opening hours | Four places: `HOURS` in `js/times.js` (half past nine is `9.5`), the visit section and the footer in `index.html`, and `openingHoursSpecification` near the top of `index.html` |
| Public holidays | `js/times.js`. `HOLIDAYS` has the ones with a fixed date. `MOVING` has the dates for 2027 that change every year: the Buddhist holidays, and the days off given when a holiday falls on a weekend. Write in the new ones every year. |
| Phone number | Search the whole folder for `084 009 2266`, `+66840092266`, `0840092266` and `+66 84 009 2266`. It is in `index.html`, `book.html`, `js/book.js`, `js/book-taken.js`, `server/bookings.mjs` (the calendar entry), `server/put-online.mjs` and `pulsuk.vcf`. The big number in the contact section is stitched from the text by itself. |
| Other contacts | Search `index.html`, `book.html` and `pulsuk.vcf` for the old one: `m.me/herbcompress` (Messenger), `facebook.com/herbcompress` and `100063703774481` (the two Facebook pages), `tewsuaysud` (TikTok) or `Spulsuk@gmail.com`. Messenger is in `index.html` 12 times: in the menu, the six product pop-ups, the visit and contact sections and the footer. In `book.html` it is there twice. `pulsuk.vcf` is the card that people save on their phone. A code editor opens it too. |
| LINE account | Search `index.html` and `pulsuk.vcf` for `cmg5213i`. The code to scan is a drawing and still holds the old account after that: take everything from `<figure class="contact-code"` to `</figure>` out of the contact section until you have a new one. |
| Massage prices | Section `massage` in `index.html` (change the month under the prices too), and `prices` in `js/times.js` for the booking page. |
| Google rating | Section `reviews` in `index.html`: the number, the total, one `<i data-grain="…">` for each review, the count in words on the same line (`10 รีวิว`, `10 reviews`), and the date under the reviews. Every bean on the page is one real review. |
| Photos | Put the new picture in `img/` with the same name, the same file type and the same proportions. Thirteen pictures are there twice, for example `tew.webp` and `tew-640.webp`. The number is the width in pixels, for smaller screens (`certificate-phone.webp` is a narrower cut for phones). Replace both. The six large photos in the massage section need one more step: find the name of the photo in `index.html`, and write the width of the new file in pixels after `--pixels:` on the same line (if there are two files, the width of the larger one). The page never shows the photo larger than this number allows, so that it stays sharp. The two small pictures under "Make your own" need no number. |
| Colours | The list at the top of `css/base.css`. Four sections have their own colours at the top of their part: the five steps in `css/stage.css` (`--sheet-0` to `--sheet-5`), the walls of the massage section in `css/hands.css` (`--wall`), the folded cloths in `css/awards.css` (`--dye`), and the yellow cotton of the contact section in `css/contact.css` (`--cotton`). The cloth patterns are small pictures whose names start with `cloth-`. |
| A Thai word that is split at the end of a line | Add it to `THAI` in `js/app.js` |

## What is in the folder

| Folder | Contents |
| --- | --- |
| `Start website.command` | Starts the website on this Mac |
| `Put online.command` | Puts the website on the internet, and brings it up to date later |
| `index.html` | The first page: all its text and the order of the sections |
| `book.html`, `list.html`, `404.html` | The booking page, the group’s list, and the page for an address that does not exist |
| `css/`, `js/` | One file for each section. `stage` is the opening and "How it's made", and `hands` is the massage. For the whole page there are `base`, `chrome` (header, menu, language switch) and `print` in `css/`, and `app` and `switch` in `js/`. The booking page has `book`, `book-taken` (the pop-up), `book-tour` (the walkthrough) and `book-sew` (the stitched name). `js/bookings.js` talks to the server, `js/times.js` holds the opening hours and all rules, `js/cross.js` moves from page to page, `list` is the group’s list and `start` the start page. |
| `server/` | The program behind the bookings. `bookings.mjs` decides who gets which time. `local.mjs` runs it on your computer, `online.mjs` at Cloudflare. `start.mjs`, `start.html` and `qr.mjs` are the start page with its code. `put-online.mjs`, `wrangler.jsonc`, `_headers` and `_redirects` belong to `Put online.command`. |
| `data/` | Appears by itself: the bookings on this computer and the code for the list. Never give it to anybody. |
| `img/`, `fonts/` | Pictures and the two typefaces |
| `js/vendor/` | Animation libraries by other people |
| `pulsuk.vcf` | The contact card behind "Save to your contacts" |
| `source/` | The readable code behind the 3D compress (`compress.js`), the painted skies (`painting.js`) and the cloth pictures (`cloth.html` with `loom.js`: open it in a browser, and it draws them again, all but `cloth-print.webp`, the group’s emblem on the walls of the massage section). For the first two, the page itself uses the packed versions in `js/`. To change one, edit it here and pack it again with esbuild: `esbuild source/painting.js --bundle --minify --format=iife --global-name=Painting --outfile=js/painting.js`. The compress works the same way with the name `Compress` and also needs `three` from npm. |

People who have "reduce motion" switched on in their device settings get a calm version with still pictures. Without JavaScript, the page can still be read from top to bottom, but only in Thai and without the details that open when you click a product.

## Where the facts come from

Everything was read in December 2026.

| Fact | Source |
| --- | --- |
| Phone, Messenger, LINE, TikTok, e-mail, address | The group's own [Facebook page](https://www.facebook.com/herbcompress), its [second Facebook page](https://www.facebook.com/profile.php?id=100063703774481), its printed leaflet and card, and [the link page](https://linktr.ee/pulsuk) behind the code on its table |
| Opening hours | The list on the Facebook page, read on 29 December 2026 |
| Booking ahead | The group's [post of 30 October 2025](https://www.facebook.com/herbcompress/posts/1447611270705689) asks people to book their massage ahead by phone, so that they do not have to wait |
| How a compress is made | The group's banner of [6 April 2017](https://www.facebook.com/photo/?fbid=743979582435645) and photos of [September 2020](https://www.facebook.com/photo/?fbid=3639965216037070), [April 2022](https://www.facebook.com/photo/?fbid=5433001956733378) and [December 2022](https://www.facebook.com/photo/?fbid=582614697205355). Finished compresses can also be seen in a visitor’s [video of 2 May 2026](https://www.facebook.com/reel/921910327482818). |
| Compresses in seven colours | The group's [video of 23 July 2024](https://www.facebook.com/reel/406419868535679) |
| The two boxes | Photos of 9 September 2025: [tall box](https://www.facebook.com/photo/?fbid=1395250102608473), [gift box](https://www.facebook.com/photo/?fbid=1395250029275147) |
| The six grains, the scents, warming up, washing | The group's own labels, 2025 leaflet and Facebook posts, its [sign of 7 October 2024](https://www.facebook.com/photo/?fbid=1080719450728171) (1 minute for the compress, 2 for the neck pillow), OTOP Today, and [Thai PBS, 17 April 2025](https://www.youtube.com/watch?v=VhrXfoc1qJk&t=1694s) ("about a year") |
| Rating of 4.7 from 13 reviews, and the review texts | [Google Maps listing](https://www.google.com/maps?cid=17563103731870661513), read on 28 December 2026 |
| Five stars in 2019 and 2022 | [Community Development Department](https://cep.cdd.go.th/th/content/page/index/id/1344) |
| First prize, OTOP KBO Contest 2014 | The department's official OTOP book, and the trophy |
| Community product standard 1351/2563, valid until 23 April 2030 | [Thai Industrial Standards Institute](https://tcps.tisi.go.th/public/certificatelist.aspx?standard=2246&standardno=1351%2f2563) |
| Top ten OTOP products of the province | [Samut Prakan agriculture office](https://www.opsmoac.go.th/samutprakan-dwl-files-482991791812) |
| Culture certificate of 2023 (CPOT) | The certificate itself, and the province's [official list](https://samutprakan.gdcatalog.go.th/dataset/cutural-product-of-thailand-cpot), where it is number 4 for 2566 |
| Plaque of 2016 | Read from a photo of the plaque. No official list was found. |
| Registered as a group in October 2005 | Community enterprise registry, number 3-11-04-10/1-0003 |
| How the group began, and Tew's years in a hospital | The group's own leaflet and interviews |
| Walking and driving distances | Google Maps |

The page makes no health claims on purpose. Thai rules on health claims are strict, and the group is not a clinic. Please keep it that way when you add text.

## Credits

- Photos: the group's own Facebook page, and the certificate from its Google Maps listing. They belong to the group. They were cropped, and their light and colours were corrected. One line of small print on the balm label was painted over in our copy, because it makes a health claim, and old phone numbers on a sign in the photo "Make your own" were taken out.
- Map: drawn from [OpenStreetMap](https://www.openstreetmap.org/copyright) data, © OpenStreetMap contributors, ODbL. The credit on the map has to stay.
- Typefaces: Fahkwang by Cadson Demak and IBM Plex Sans Thai Looped by IBM, both under the SIL Open Font License 1.1.
- Animation: [GSAP](https://gsap.com) 3.15.1 (free under the GSAP standard licence), [Lenis](https://github.com/darkroomengineering/lenis) 1.3.32 (MIT), [three.js](https://threejs.org) (MIT). The licence texts of Lenis and three.js are in `js/vendor/`, those of the typefaces are in `fonts/`, and the one of GSAP is at [gsap.com/standard-license](https://gsap.com/standard-license).
- The compress, the painted skies, the map and the stitched number are drawn by code made for this page.
- The calm, gallery-like layout was inspired by the website of the painter Emily Jeffords. Nothing was copied from it.
