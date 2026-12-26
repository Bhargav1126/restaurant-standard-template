# Restaurant website: steps for Bhargav

This folder is a complete website. It needs no installing, no build and no server.
`shop.js` holds one restaurant's details. The other files stay the same for every restaurant.

## Put the standard template online
1. Create a new public repository on GitHub (for example `restaurant-standard-template`).
2. Upload everything inside this folder, including the `img` folder.
3. Click **Commit changes**.
4. Enable GitHub Pages: **Settings**, **Pages**, **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
5. Wait 2 to 5 minutes, then open `https://YOURNAME.github.io/restaurant-standard-template/`
6. If an old page still shows, refresh with Ctrl+F5.

## Make a site for another restaurant, with Antigravity
1. Create a new public repository on GitHub, for example `spice-house`.
2. In Antigravity, clone that repository to your computer.
3. Unzip this zip again and copy everything inside into the repository folder.
4. Put the restaurant's photos in `img` (only photos they gave or you took with their permission).
5. Open the folder in Antigravity and open the agent chat.
6. Open `ANTIGRAVITY_PROMPT.md`, copy the box, paste it in the chat, and fill in the name, area and city.
7. Read the facts it shows you. Check the phone number and map point yourself, then say OK.
8. Double-click `index.html` and try every button.
9. Tell Antigravity "commit and push", or use its Source Control panel. Sign in to GitHub yourself if asked.
10. On GitHub: **Settings**, **Pages**, **Deploy from a branch**, `main`, `/ (root)`, **Save**.
11. Your link is https://YOURNAME.github.io/spice-house/

Without Antigravity: copy `shop.example.js` over `shop.js` and fill it in by hand in Notepad.

## Check before you send a link to a shop
- Menu, prices, hours, phone and address are confirmed or clearly from their public listing.
- Photos are the shop's own, or ours. Never copy photos from Google, Zomato or Swiggy.
- No invented reviews, ratings or claims.
- `sample: true` and an `endsOn` date (7 days).
- Every button tried on a phone.

## When the shop says yes
1. Set `orderNumber` to their WhatsApp number, `sample: false`, `endsOn: ""`.
2. In `index.html`, delete the line with `noindex` so Google can find the site.
3. Replace all photos with theirs.
4. Their domain is bought in THEIR name, with their email and phone. They pay.

## Good to know
- The end date is checked in the visitor's browser. To really remove a sample, turn Pages off.
- Orders are a typed WhatsApp message. No money is taken on the site.
- For salons, gyms, clinics or shops, ask first: they need a different layout.
