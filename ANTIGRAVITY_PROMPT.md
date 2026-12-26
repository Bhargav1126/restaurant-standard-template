# Prompt for Antigravity

Copy everything in the box, paste it into the Antigravity agent, and fill in the first two lines.

```
NEW RESTAURANT: <restaurant name>, <area>, <city>
GOOGLE MAPS LINK (if you have it): <paste or leave empty>

You are turning this folder into a website for the restaurant above. It is a plain
HTML, CSS and JavaScript site. Read STEPS.md, shop.js and shop.example.js first.

STEP 1. Find the facts. Search the web for the restaurant by name, area and city
(or open my Maps link). Find: exact name, name in the local language, phone, full
address, latitude and longitude, opening hours, Google Maps link, menu with prices.

STEP 2. Show me before you change anything. Give me a table with each fact and the
link where you found it. If two restaurants match, or sources disagree, ask me which
one. If you cannot find something, say so and leave it empty. Never guess or invent a
phone number, address, map point, price, rating or review. Wait for my OK.

STEP 3. Edit shop.js only, keeping the same field names as now. Fill name, localName,
localLang, headline (three real dish names), lead, street, place, address, phone,
phoneText, open, close, lat, lng, mapQuery, reviews, priceNote, MENU and FAVOURITES.
Every dish name must be different, and every favourite must be in the menu.
Set sample: true, orderNumber: "", endsOn: the date 7 days from today.

STEP 4. Colours. Pick the set that suits the restaurant and put it in shop.js colours:
  Biryani / Andhra : night "#130d0a", accent "#dfa944", deep "#9e2b18", paper "#f7eedc"
  Pure veg         : night "#0e1710", accent "#e3b23c", deep "#1f5c34", paper "#f3f0e2"
  Seafood          : night "#0a1418", accent "#f0a95a", deep "#0f5560", paper "#eef3f0"
  Cafe / bakery    : night "#1a1210", accent "#e8b98a", deep "#7a2e3a", paper "#fbf1e6"
Ask me if I want a different one.

STEP 5. Photos. Use only photos I put in the img folder. Never download photos or
logos from Google, Zomato or Swiggy. If I have given none, keep the sample files and
tell me that they are not this restaurant's food and must be replaced. Set each
favourite's photo to "" unless I gave a photo of that exact dish.

STEP 6. Search. In index.html set <title> to "NAME, AREA, CITY" and the meta
description to one true sentence. Keep the noindex line while sample is true.

STEP 7. Test. Open index.html, check at phone width and laptop width: menu sections,
search, Veg only, Add and Order, WhatsApp message, Call, Map, Directions. Report
anything that fails, with what you saw.

Do not change the design files unless I ask. Do not commit or push until I say so.
```

## When the restaurant says yes
Paste this:

```
The restaurant approved. In shop.js set sample: false, endsOn: "", and orderNumber:
"<91 then their 10 digit WhatsApp number>". In index.html delete the noindex line.
Use only the photos they gave me, now in img. Then show me the changes and wait.
```

Then, so people find it: add the website link to the restaurant's Google Business Profile
(the owner does this from their own Google account), and share the link in their WhatsApp
status. A new site can take days or weeks to appear in Google search.
