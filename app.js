(() => {
  const { SHOP, MENU, FAVOURITES } = window;
  const $ = (id) => document.getElementById(id);
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids.filter(Boolean));
    return node;
  };

  // Optional expiry check (unused when endsOn is "")
  if (SHOP.endsOn && Date.now() > Date.parse(SHOP.endsOn + "T23:59:59+05:30")) {
    $("site").remove();
    $("ended").hidden = false;
    return;
  }

  // Live preview state (lets pitching clients try their own name, place, tagline, and colours)
  const state = {
    name: SHOP.name,
    place: SHOP.place,
    lead: SHOP.lead,
    themeId: SHOP.themes?.[0]?.id || "spice",
  };

  const wa = (text) => `https://wa.me/${SHOP.orderNumber}?text=${encodeURIComponent(text)}`;
  const clock = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`; };
  const vars = { night: "--night", accent: "--brass", deep: "--chilli", paper: "--rice" };

  const applyTheme = (colours) => {
    for (const [key, value] of Object.entries(colours || {})) {
      if (vars[key]) document.documentElement.style.setProperty(vars[key], value);
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && colours.night) metaTheme.content = colours.night;
  };

  const updateLinks = () => {
    const contactMsg = `Hello! I'm trying the ${state.name} standard restaurant template and would like to contact you to integrate our own WhatsApp number, menu, and photos.`;
    const partyMsg = `Hello! I'm testing the restaurant website template (${state.name}) and want to ask about setting up a website and WhatsApp ordering for my restaurant.`;
    const links = {
      call: "tel:" + SHOP.phone,
      directions: SHOP.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${SHOP.lat},${SHOP.lng}`,
      reviews: SHOP.reviews,
      whatsapp: wa(contactMsg),
    };
    for (const [key, href] of Object.entries(links)) {
      document.querySelectorAll(`[data-${key}]`).forEach((a) => {
        a.href = href;
        if (key !== "call") { a.target = "_blank"; a.rel = "noopener"; }
      });
    }
    $("party").href = wa(partyMsg);
    if ($("customWhatsapp")) {
      $("customWhatsapp").href = wa(`Hello! I customized the demo as "${state.name}" (${state.place}) using the "${state.themeId}" theme. Please help me integrate our own WhatsApp number and go live.`);
    }
  };

  const applyText = () => {
    const words = { ...SHOP, name: state.name, place: state.place, lead: state.lead, hours: `${clock(SHOP.open)} to ${clock(SHOP.close)}` };
    document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = words[n.dataset.t] ?? ""; });
    document.title = `${state.name} — Restaurant Website Template`;
    const about = document.querySelector('meta[name="description"]');
    if (about) about.content = `${state.name}, ${state.place}. ${state.lead}`;
    updateLinks();
    if ($("order").open) writeMessage();
  };

  // Fill initial page from shop.js
  document.querySelector(".brand span").lang = SHOP.localLang || "en";
  $("headline").replaceChildren(...SHOP.headline.flatMap((line, i) => (i ? [el("br"), line] : [line])));
  $("heroImg").src = SHOP.hero.wide;
  $("heroImg").alt = SHOP.hero.alt;
  $("heroPhone").srcset = SHOP.hero.phone;
  $("map").src = `https://maps.google.com/maps?q=${encodeURIComponent(SHOP.mapQuery || SHOP.lat + "," + SHOP.lng)}&z=${SHOP.mapZoom || 12}&output=embed`;
  applyTheme(SHOP.colours);
  document.body.classList.toggle("is-sample", SHOP.sample);
  $("ribbon").hidden = !SHOP.sample;
  $("ribbon").textContent = `Standard restaurant template by ${SHOP.madeBy} — tap Customize to try your name & colours.`;
  document.querySelectorAll("[data-sample]").forEach((n) => { n.hidden = !SHOP.sample; });
  applyText();

  if (!SHOP.sample) {
    document.head.append(el("script", { type: "application/ld+json", textContent: JSON.stringify({
      "@context": "https://schema.org", "@type": "Restaurant", name: SHOP.name, telephone: SHOP.phone,
      address: SHOP.address, geo: { "@type": "GeoCoordinates", latitude: SHOP.lat, longitude: SHOP.lng },
      openingHours: `Mo-Su ${SHOP.open}-${SHOP.close}`, hasMap: SHOP.reviews,
    }) }));
  }

  // Open or closed, by India time
  const mins = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const showStatus = () => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
    const now = mins(parts), open = mins(SHOP.open), close = mins(SHOP.close);
    const stateInfo = now < open || now >= close ? ["shut", `Closed now. Opens ${clock(SHOP.open)}`] : now >= close - 45 ? ["soon", `Closing soon, ${clock(SHOP.close)}`] : ["open", `Open now, till ${clock(SHOP.close)}`];
    $("status").dataset.state = stateInfo[0];
    $("status").querySelector("span").textContent = stateInfo[1];
  };
  showStatus();
  setInterval(showStatus, 60000);

  // Order cart
  const all = new Map(MENU.flatMap((c) => c.items).map((i) => [i.name, i]));
  const cart = new Map();
  const count = () => [...cart.values()].reduce((a, b) => a + b, 0);
  const total = () => [...cart].reduce((a, [name, q]) => a + all.get(name).price * q, 0);

  let toastTimer;
  const toast = (text) => {
    $("toast").textContent = text;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 1600);
  };

  const change = (name, by) => {
    const next = Math.min(20, (cart.get(name) || 0) + by);
    if (next <= 0) cart.delete(name); else cart.set(name, next);
    if (by > 0) toast(`Added ${name}`);
    refresh();
  };

  const control = (name) => {
    const box = el("span", { className: "qty" });
    box.dataset.dish = name;
    return box;
  };
  const paint = (box) => {
    const name = box.dataset.dish, q = cart.get(name) || 0;
    const had = box.contains(document.activeElement) ? document.activeElement.dataset.act : null;
    const button = (text, label, by, act) => {
      const b = el("button", { type: "button", textContent: text, onclick: () => change(name, by) });
      b.setAttribute("aria-label", label);
      b.dataset.act = act;
      return b;
    };
    box.replaceChildren(...(q
      ? [button("−", `One less ${name}`, -1, "less"), el("b", { textContent: q }), button("+", `One more ${name}`, 1, "more")]
      : [button("Add", `Add ${name}`, 1, "more")]));
    box.classList.toggle("has", q > 0);
    if (had) (box.querySelector(`[data-act="${had}"]`) || box.querySelector("button")).focus();
  };

  const refresh = () => {
    document.querySelectorAll(".qty").forEach(paint);
    const n = count();
    $("trayLabel").textContent = n ? "Order" : "Menu";
    $("trayTotal").textContent = n ? rupees(total()) : "";
    $("trayCount").textContent = n;
    $("trayCount").hidden = n === 0;
    $("trayBtn").classList.toggle("full", n > 0);
    $("trayBtn").setAttribute("aria-label", n ? `View order, ${n} ${n === 1 ? "item" : "items"}, ${rupees(total())}` : "Go to the menu");
    if ($("order").open) drawOrder();
  };

  const drawOrder = () => {
    if (!cart.size) { $("order").close(); return; }
    const focused = document.activeElement?.closest?.("#lines .qty")?.dataset.dish;
    $("lines").replaceChildren(...[...cart].map(([name, q]) => {
      const box = control(name);
      const li = el("li", {}, el("span", { textContent: name }), box, el("b", { textContent: rupees(all.get(name).price * q) }));
      paint(box);
      return li;
    }));
    if (focused) $("lines").querySelector(`.qty[data-dish="${CSS.escape(focused)}"] button:last-child`)?.focus();
    $("sum").textContent = rupees(total());
    writeMessage();
  };

  const writeMessage = () => {
    const mode = document.querySelector("input[name=mode]:checked").value;
    const customerName = $("name").value.trim();
    const lines = [...cart].map(([dish, q]) => `${q} × ${dish}  ${rupees(all.get(dish).price * q)}`);
    const message = SHOP.sample
      ? [
          `[TEST MESSAGE — Standard Restaurant Template]`,
          `${mode} demo order for: ${state.name}`,
          customerName && `Name: ${customerName}`,
          "",
          ...lines,
          "",
          `Estimate: ${rupees(total())}`,
          "",
          `This is a test message sent to ${SHOP.phoneText}. Contact us to integrate your restaurant's own WhatsApp number and menu!`,
        ]
      : [`${mode} order for ${state.name}`, customerName && `Name: ${customerName}`, "", ...lines, "", `Estimate: ${rupees(total())}`];
    $("send").href = wa(message.filter((l) => l !== false && l !== undefined).join("\n"));
    $("sendNote").textContent = SHOP.sample
      ? `Demo test: WhatsApp opens with this sample order addressed to ${SHOP.phoneText}. Contact us to connect your restaurant's own WhatsApp number.`
      : "WhatsApp opens with your order typed. Press send there.";
  };

  $("trayBtn").onclick = () => {
    if (!cart.size) { $("menu").scrollIntoView(); return; }
    $("order").showModal();
    drawOrder();
  };
  $("dishCount").textContent = `${all.size} demo dishes, editable prices`;
  $("close").onclick = () => $("order").close();
  $("order").addEventListener("click", (e) => { if (e.target === $("order")) $("order").close(); });
  $("name").oninput = writeMessage;
  document.querySelectorAll("input[name=mode]").forEach((r) => { r.onchange = writeMessage; });

  // Live Customizer Drawer (for pitching restaurants)
  const openCustomizer = () => {
    $("optName").value = state.name;
    $("optPlace").value = state.place;
    $("optLead").value = state.lead;
    $("customizer").showModal();
  };

  if ($("customizer") && SHOP.themes) {
    ["customBtn", "heroCustomBtn", "galleryCustomBtn"].forEach((id) => {
      const btn = $(id);
      if (btn) btn.onclick = openCustomizer;
    });
    $("closeCustom").onclick = () => $("customizer").close();
    $("customizer").addEventListener("click", (e) => { if (e.target === $("customizer")) $("customizer").close(); });

    const renderSwatches = () => {
      $("swatches").replaceChildren(...SHOP.themes.map((t) => {
        const b = el("button", {
          type: "button",
          className: "swatch",
          onclick: () => {
            state.themeId = t.id;
            applyTheme(t);
            updateLinks();
            renderSwatches();
            toast(`Theme: ${t.label}`);
          },
        },
        el("span", { className: "dots" },
          el("i", { style: `background:${t.night}` }),
          el("i", { style: `background:${t.deep}` }),
          el("i", { style: `background:${t.accent}` }),
          el("i", { style: `background:${t.paper}` }),
        ),
        el("b", { textContent: t.label }));
        b.setAttribute("aria-pressed", String(state.themeId === t.id));
        return b;
      }));
    };
    renderSwatches();

    $("optName").oninput = () => { state.name = $("optName").value.trim() || SHOP.name; applyText(); };
    $("optPlace").oninput = () => { state.place = $("optPlace").value.trim() || SHOP.place; applyText(); };
    $("optLead").oninput = () => { state.lead = $("optLead").value.trim() || SHOP.lead; applyText(); };

    $("resetDemo").onclick = () => {
      state.name = SHOP.name;
      state.place = SHOP.place;
      state.lead = SHOP.lead;
      state.themeId = SHOP.themes[0].id;
      $("optName").value = state.name;
      $("optPlace").value = state.place;
      $("optLead").value = state.lead;
      applyTheme(SHOP.colours);
      renderSwatches();
      applyText();
      toast("Demo reset");
    };
  }

  // Favourites
  $("rail").replaceChildren(...FAVOURITES.map((f) => {
    const dish = all.get(f.name);
    const art = f.photo
      ? el("img", { src: f.photo, alt: "", loading: "lazy" })
      : el("span", { className: "nophoto", textContent: "Your photo here" });
    return el("li", {}, el("div", { className: "arch" }, art),
      el("h3", { textContent: f.name }), el("p", { textContent: f.line }),
      el("div", { className: "buy" }, el("b", { textContent: rupees(dish.price) }), control(f.name)));
  }));

  // Menu
  let current = MENU[0].id, vegOnly = false;
  const draw = () => {
    const q = $("search").value.trim().toLowerCase();
    const source = q ? MENU : MENU.filter((c) => c.id === current);
    const found = source.flatMap((c) => c.items).filter((i) => (!vegOnly || i.veg) && i.name.toLowerCase().includes(q));
    $("list").replaceChildren(...(found.length
      ? found.map((i) => {
          const mark = el("i", { className: "mark " + (i.veg ? "veg" : "non") });
          mark.setAttribute("role", "img");
          mark.setAttribute("aria-label", i.veg ? "Vegetarian" : "Non-vegetarian");
          return el("li", {}, mark, el("span", { className: "dish", textContent: i.name }), el("b", { textContent: rupees(i.price) }), control(i.name));
        })
      : [el("li", { className: "empty", textContent: vegOnly ? "No vegetarian dish here. Try another section, or turn Veg only off." : "No dish by that name. Try a shorter word." })]));
    $("list").querySelectorAll(".qty").forEach(paint);
    const cat = MENU.find((c) => c.id === current);
    $("catPhoto").src = cat.photo;
    $("board").classList.toggle("searching", Boolean(q));
    [...$("chips").children].forEach((b) => b.setAttribute("aria-selected", String(!q && b.dataset.id === current)));
  };

  $("chips").replaceChildren(...MENU.map((c) => {
    const b = el("button", { type: "button", textContent: c.title, onclick: () => { current = c.id; $("search").value = ""; draw(); b.scrollIntoView({ inline: "center", block: "nearest" }); } });
    b.setAttribute("role", "tab");
    b.dataset.id = c.id;
    return b;
  }));
  $("search").oninput = draw;
  $("veg").onclick = () => { vegOnly = !vegOnly; $("veg").setAttribute("aria-pressed", String(vegOnly)); draw(); };

  $("copy").onclick = async () => {
    const address = `${state.name}, ${SHOP.address}`;
    try { await navigator.clipboard.writeText(address); toast("Sample address copied"); }
    catch { toast("Press and hold the address to copy it"); }
  };

  draw();
  refresh();
})();
