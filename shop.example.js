// Copy this file over shop.js and fill in the new restaurant. Nothing else needs editing.
// Everything in CAPITALS is yours to replace. Use only what the shop has confirmed.
window.SHOP = {
  name: "RESTAURANT NAME",
  localName: "",
  localLang: "te",
  headline: ["FIRST DISH.", "SECOND DISH.", "THIRD DISH."],
  lead: "KIND OF FOOD on STREET, AREA.",
  street: "STREET",
  place: "AREA, CITY",
  address: "DOOR NUMBER, STREET, AREA, CITY, STATE PIN",
  phone: "+910000000000",
  phoneText: "00000 00000",
  orderNumber: "",                 // "91XXXXXXXXXX" only after the shop agrees
  open: "11:00",
  close: "22:30",
  lat: 0,                          // Google Maps: right click the shop, copy the two numbers
  lng: 0,
  mapQuery: "RESTAURANT NAME, AREA, CITY",
  reviews: "PASTE THE GOOGLE MAPS LINK OF THE SHOP",
  sample: true,
  madeBy: "Suronar",
  endsOn: "",                      // for example "2027-01-09" (7 days after you send it)
  priceNote: "The restaurant confirms every bill.",
  hero: { wide: "img/hero.webp", phone: "img/hero.webp", alt: "DESCRIBE THE PHOTO" },
  colours: { night: "#130d0a", accent: "#dfa944", deep: "#9e2b18", paper: "#f7eedc" },
};

// "Dish|price" separated by ; then 1 for vegetarian, 0 for not.
const rows = (text, veg) => text.split(";").map((r) => {
  const [name, price] = r.split("|");
  return { name: name.trim(), price: Number(price), veg };
});

// One block for each menu section. Add or remove blocks freely. Every dish name must be different.
window.MENU = [
  { id: "mains", title: "SECTION NAME", photo: "img/section.webp", items: [
    ...rows("DISH ONE|100;DISH TWO|150", 0),
    ...rows("VEG DISH|90", 1),
  ] },
];

// Up to four favourites. Each name must also be in the menu above. photo "" shows an empty frame.
window.FAVOURITES = [
  { name: "DISH ONE", photo: "", line: "ONE TRUE LINE ABOUT IT." },
];
