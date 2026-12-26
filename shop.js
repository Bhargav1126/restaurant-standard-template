// Standard reusable restaurant website template.
// Replace these demo values with the restaurant's confirmed details before going live.
window.SHOP = {
  // ---- Names and words (Demo placeholder values) ----
  name: "Spice Courtyard",
  localName: "Demo Restaurant Template", // Put local language name here (Telugu, Hindi, etc.) or "" to hide
  localLang: "en",
  headline: ["Fresh Flavours.", "Warm Plates.", "Direct Orders."],
  lead: "Preview how your restaurant's menu, photos, and WhatsApp orders will look. Tap Customize to try your own name and colours.",
  street: "Main Road",
  place: "Your Area, Your City",
  address: "Shop 12, Main Road, Your Area, Your City, State 000000",

  // ---- Phone and WhatsApp (Test & contact number provided by template owner) ----
  phone: "+917780781967",
  phoneText: "77807 81967",
  // In the standard template, test orders and integration inquiries go to this number.
  // Replace with the restaurant's own WhatsApp number ("91XXXXXXXXXX") when going live.
  orderNumber: "917780781967",

  // ---- Hours, generic map link, reviews ----
  open: "11:00",
  close: "22:30",
  lat: 17.385,
  lng: 78.4867,
  mapQuery: "Hyderabad, India",
  mapZoom: 11,
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Your+Restaurant+Location",
  reviews: "https://www.google.com/maps/search/?api=1&query=restaurants+near+me",

  // ---- Template / demo settings ----
  sample: true,              // true shows demo tags and the customizer bar
  madeBy: "Suronar",
  endsOn: "",                // "" keeps the standard template live with no expiry date

  priceNote: "Sample menu and demo prices for preview only. Replace with your restaurant's real menu and confirmed prices.",
  hero: { wide: "img/biryani-wide.webp", phone: "img/biryani-wide-800.webp", alt: "Sample dish photo: biryani in a brass pot with raita and salan" },
  colours: { night: "#14100d", accent: "#e5b04a", deep: "#a4321c", paper: "#f8f1e3" },

  // Preset palettes shown in the live "Customize" drawer
  themes: [
    { id: "spice", label: "Spice & Gold", night: "#14100d", accent: "#e5b04a", deep: "#a4321c", paper: "#f8f1e3" },
    { id: "veg", label: "Pure Veg", night: "#0e1710", accent: "#e3b23c", deep: "#1f5c34", paper: "#f3f0e2" },
    { id: "seafood", label: "Coastal", night: "#0a1418", accent: "#f0a95a", deep: "#0f5560", paper: "#eef3f0" },
    { id: "cafe", label: "Cafe & Bakery", night: "#1a1210", accent: "#e8b98a", deep: "#7a2e3a", paper: "#fbf1e6" },
  ],
};

// Demo menu items ("Dish|price" separated by ; then 1 for vegetarian, 0 for non-vegetarian).
// These are generic sample dishes and placeholder prices for pitching the template.
const rows = (text, veg) => text.split(";").map((r) => {
  const [name, price] = r.split("|");
  return { name: name.trim(), price: Number(price), veg };
});

window.MENU = [
  { id: "biryani", title: "Biryani", photo: "img/biryani-2-640.webp", items: [
    ...rows("Chicken Biryani|340;House Special Chicken Biryani|450;Gongura Chicken Biryani|410;Ulavacharu Chicken Biryani|430;Fried Chicken Biryani|360;Mughlai Chicken Biryani|400;Chicken Lollipop Biryani|400;Tandoori Chicken Biryani|410;Country Chicken Biryani|480;Mutton Biryani|470;House Special Mutton Biryani|580;Fried Mutton Biryani|490;Mughlai Mutton Biryani|530;Ulavacharu Mutton Biryani|560;Mutton Keema Biryani|560;Prawns Biryani|470;Fish Biryani|470;Egg Biryani|330", 0),
    ...rows("Veg Biryani|270;Veg Special Biryani|320;Ulavacharu Veg Biryani|340;Mushroom Biryani|310;Paneer Biryani|320;Special Paneer Biryani|350;Cashew Nut Biryani|320;Jeera Rice|270", 1),
  ] },
  { id: "starters", title: "Chicken starters", photo: "img/chilli-chicken-640.webp", items: rows("Chilli Chicken|400;Boneless Chicken Majestic|400;Boneless Chicken 65|400;Chicken 64|350;Chicken 88|390;Boneless Pepper Chicken|400;Pepper Chicken Bones|360;Boneless Lemon Chicken|420;Boneless Mirchi Chicken|430;Boneless Garlic Chicken|400;Boneless Dragon Chicken|400;Boneless Schezwan Chicken|400;Boneless Chicken Manchurian|400;Boneless White Chicken|430;Boneless Cashew Chicken Dry|430;Guntur Chicken Dry Bone|360;Boneless Guntur Chicken Dry|420;Chicken Lollipop Dry|380;Chicken Drumstick|390;Chicken Roast Bone|360;Boneless Chicken Roast|400;Chicken Fry|360;Boneless Chicken Fry|400;Roasted Country Chicken|480;Country Chicken Fry|480;House Special Chicken Dry|440;Crispy Garlic Chicken|490;Fiery Spice Chicken|490;Chicken Rangeli|490", 0) },
  { id: "vegstarters", title: "Veg starters", photo: "img/spices.webp", items: rows("Gobi 65|320;Gobi Manchurian|320;Chilli Gobi|320;Dragon Gobi|320;Chilli Mushroom|330;Mushroom 65|330;Mushroom Manchurian|330;Mushroom Roast|330;Mushroom Fry|330;Pepper Mushroom|330;Crispy Corn|330;Chilli Paneer|350;Paneer Manchurian|350;Paneer Tikka Dry|350;Baby Corn Majestic|350;Chilli Baby Corn|350;Plain Cashew Nut|360", 1) },
  { id: "tandoor", title: "Tandoor", photo: "img/tandoor-640.webp", items: rows("Tandoori Chicken|340;Chicken Tikka|410;Chicken Tangdi Kebab|390;Malai Kebab|410", 0) },
  { id: "curries", title: "Chicken curries", photo: "img/mutton-curry-640.webp", items: rows("Chicken Curry Bone|360;Boneless Chicken Masala|400;Butter Chicken|400;Mughlai Chicken|400;Boneless Guntur Chicken Curry|400;Chicken Kolhapuri Masala|400;Ginger Chicken|400;Chicken Hyderabadi|400;Chicken Chat Pat|400;Kadhai Chicken|400;Chicken Tikka Masala|430;Cashew Nut Chicken Masala|440;House Special Chicken Curry|450;Murgh Masala|480;Country Chicken Curry|480", 0) },
  { id: "mutton", title: "Mutton", photo: "img/mutton-curry-640.webp", items: rows("Mutton Curry|510;Boneless Mutton Curry|540;Boneless Guntur Mutton Curry|540;Mutton Kolhapur Curry|540;House Special Mutton Curry|560;Roasted Mutton|510;Pepper Mutton|510;Mutton Fry|510;Boneless Mutton Roast|540;Boneless Pepper Mutton|540;Boneless Mutton Fry|540", 0) },
  { id: "seafood", title: "Fish and prawns", photo: "img/biryani-640.webp", items: rows("Apollo Fish|450;Boneless Roasted Fish|450;Pepper Fish|450;Chilli Fish|450;Boneless Fish Masala|460;Prawns Roast|480;Loose Prawns|480;Pepper Prawns|480;Chilli Prawns|480;Prawns Manchurian|480;Prawns Curry|480;Prawns Kolhapuri|480", 0) },
  { id: "egg", title: "Egg", photo: "img/biryani-2-640.webp", items: rows("Boiled Egg (3 eggs)|140;Roasted Egg|190;Chilli Egg|270;Egg Manchurian|270;Egg Bhurji|270;Egg Masala|270;Egg Keema|280", 0) },
  { id: "vegcurries", title: "Veg curries", photo: "img/spices.webp", items: rows("Paneer Butter Masala|340;Palak Paneer|340;Methi Chaman|340;Cashew Paneer|360;Cashew Nut Masala|360;Mushroom Masala|320;Kadhai Mushroom|320;Plain Palak|310;Veg Kadhai|310;Veg Kolhapuri|310;Mix Veg Curry|310;Aloo Gobi Masala|290;Capsicum Masala|290;Dal Tadka|290;Dal Fry|270;Tomato Curry|260", 1) },
  { id: "breads", title: "Breads", photo: "img/naan-640.webp", items: rows("Tandoori Roti|60;Butter Roti|70;Plain Naan|70;Butter Naan|90;Garlic Naan|100;Plain Kulcha|90;Stuffed Kulcha|100", 1) },
  { id: "rice", title: "Fried rice", photo: "img/biryani-640.webp", items: [
    ...rows("Chicken Fried Rice|330;Schezwan Chicken Fried Rice|350;House Special Chicken Fried Rice|390;Egg Fried Rice|300;Schezwan Egg Fried Rice|310;Mutton Fried Rice|470;Prawns Fried Rice|400;Fish Fried Rice|400", 0),
    ...rows("Veg Fried Rice|270;Veg Schezwan Fried Rice|280;Gobi Fried Rice|290;Mushroom Fried Rice|300;Paneer Fried Rice|310;Cashew Nut Fried Rice|320", 1),
  ] },
  { id: "noodles", title: "Noodles", photo: "img/chilli-chicken-640.webp", items: [
    ...rows("Chicken Noodles|350;Schezwan Chicken Noodles|380", 0),
    ...rows("Veg Noodles|270;Schezwan Veg Noodles|290;Mushroom Noodles|310", 1),
  ] },
];

window.FAVOURITES = [
  { name: "Gongura Chicken Biryani", photo: "img/biryani-640.webp", line: "Tangy sorrel leaves layered with spiced rice." },
  { name: "House Special Chicken Biryani", photo: "img/biryani-2-640.webp", line: "Showcase your signature dish right here." },
  { name: "Chilli Chicken", photo: "img/chilli-chicken-640.webp", line: "Highlight a crowd-favourite starter." },
  { name: "Prawns Biryani", photo: "", line: "Add your own photo for this slot." },
];
