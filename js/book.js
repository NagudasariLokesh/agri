/* Booking form: validation, live estimate, confirmation, WhatsApp hand-off */
window.pageInit = () => {
  const f = id => $("#" + id);
  const radio = n => $(`input[name="${n}"]:checked`).value;
  let lastBooking = null, coords = null;
  const params = new URLSearchParams(location.search);

  // min date = tomorrow
  const d = new Date(); d.setDate(d.getDate() + 1);
  const iso = x => new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  f("f-date").min = iso(d);

  // area entered in acres or guntas (40 guntas = 1 acre)
  const acresVal = () => { const v = parseFloat(f("f-acres").value); return f("f-unit").value === "guntas" ? v / 40 : v; };

  const fillSelects = () => {
    const keepD = f("f-district").value, keepC = f("f-crop").value, keepS = f("f-service").value;
    const opt = (v, l) => `<option value="${v}">${l}</option>`;
    f("f-district").innerHTML = opt("", t("bk_district_ph")) +
      `<optgroup label="${t("ap_label")}">${DISTRICTS.ap.map(x => opt(x[0], distName(x))).join("")}</optgroup>` +
      `<optgroup label="${t("ts_label")}">${DISTRICTS.ts.map(x => opt(x[0], distName(x))).join("")}</optgroup>`;
    f("f-crop").innerHTML = opt("", t("bk_crop_ph")) + CROPS.map(c => opt(c.id, nm(c))).join("");
    f("f-service").innerHTML = SERVICES.map(s => opt(s.id, nm(s))).join("");
    f("f-district").value = keepD; f("f-crop").value = keepC || params.get("crop") || "";
    f("f-service").value = keepS || params.get("service") || "pesticide";
    live(); locMsg();
  };

  const live = () => { f("live").innerHTML = estimateHTML(estimate(f("f-crop").value, acresVal())); };
  ["f-crop", "f-acres", "f-unit"].forEach(id => { f(id).addEventListener("input", live); f(id).addEventListener("change", live); });
  f("f-acres").value = params.get("acres") || "";
  onLang(fillSelects);

  // share location (optional)
  const locMsg = (fail) => {
    const m = f("loc-msg");
    m.textContent = fail ? t("bk_loc_fail") : coords ? "✓ " + t("bk_loc_ok") : t("bk_loc_hint");
    m.style.color = coords && !fail ? "var(--green)" : "";
  };
  f("loc-btn").addEventListener("click", () => {
    if (!navigator.geolocation) return locMsg(true);
    navigator.geolocation.getCurrentPosition(
      p => { coords = { lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) }; locMsg(); },
      () => locMsg(true), { enableHighAccuracy: true, timeout: 12000 });
  });
  const mapUrl = () => coords ? `https://www.google.com/maps?q=${coords.lat},${coords.lng}` : "";

  const mark = (el, ok) => { el.closest(".field").classList.toggle("bad", !ok); return ok; };
  const nameOf = (arr, key) => (arr.find(x => x[0] === key) || [key, key]);

  f("bk").addEventListener("submit", e => {
    e.preventDefault();
    ["f-phone", "f-alt"].forEach(id => f(id).value = cleanPhone(f(id).value));
    const alt = f("f-alt").value;
    const checks = [
      mark(f("f-name"), f("f-name").value.trim().length > 1),
      mark(f("f-phone"), /^[6-9]\d{9}$/.test(f("f-phone").value.trim())),
      mark(f("f-alt"), alt === "" || /^[6-9]\d{9}$/.test(alt)),
      mark(f("f-district"), !!f("f-district").value),
      mark(f("f-mandal"), f("f-mandal").value.trim().length > 1),
      mark(f("f-village"), f("f-village").value.trim().length > 1),
      mark(f("f-crop"), !!f("f-crop").value),
      mark(f("f-acres"), acresVal() >= 0.5),
      mark(f("f-date"), !!f("f-date").value && f("f-date").value >= f("f-date").min)
    ];
    if (checks.includes(false)) { const bad = $(".field.bad input, .field.bad select"); bad && bad.focus(); return; }

    const est = estimate(f("f-crop").value, acresVal());
    const id = "RDR-" + iso(new Date()).replace(/-/g, "").slice(2) + "-" + Math.floor(1000 + Math.random() * 9000);
    lastBooking = { id, est, dist: f("f-district").value, alt, map: mapUrl(),
      svc: SERVICES.find(s => s.id === f("f-service").value), crop: CROPS.find(c => c.id === f("f-crop").value),
      area: f("f-acres").value + " " + f("f-unit").value,
      name: f("f-name").value.trim(), phone: f("f-phone").value.trim(), type: radio("type"),
      mandal: f("f-mandal").value.trim(), village: f("f-village").value.trim(),
      date: f("f-date").value, slot: radio("slot"), chem: radio("chem"), notes: f("f-notes").value.trim() };
    showSuccess();
  });

  function showSuccess() {
    const b = lastBooking; if (!b) return;
    f("form-view").hidden = true; f("ok-view").hidden = false;
    f("bid").textContent = b.id;
    const loc = `${b.village}, ${b.mandal}, ${distName(nameOf(DISTRICTS.ap.concat(DISTRICTS.ts), b.dist))}`;
    const acres = +b.est.acres.toFixed(2);
    const rows = [
      ["s_name", b.name], ["s_mobile", "+91 " + b.phone]];
    if (b.alt) rows.push(["s_alt", "+91 " + b.alt]);
    rows.push(
      ["s_type", t(b.type === "group" ? "bk_group" : "bk_individual")], ["s_loc", loc]);
    if (b.map) rows.push(["s_map", `<a href="${b.map}" target="_blank" rel="noopener">${t("bk_loc_ok")}</a>`]);
    rows.push(
      ["s_service", nm(b.svc)], ["s_crop", nm(b.crop)], ["s_acres", acres],
      ["s_date", b.date.split("-").reverse().join("-")], ["s_slot", t(b.slot === "morning" ? "bk_morning" : "bk_evening")],
      ["s_chem", t(b.chem === "own" ? "bk_chem_own" : "bk_chem_help")], ["s_est", inr(b.est.total)]);
    f("summary").innerHTML = rows.map(r => `<div class="row"><span>${t(r[0])}</span><span>${r[1]}</span></div>`).join("");
    // WhatsApp text is always English so the company team can read it
    const msg = [
      `New drone booking ${b.id}`,
      `Name: ${b.name}`, `Mobile: ${b.phone}`, b.alt ? `Alternate mobile: ${b.alt}` : "", `Type: ${b.type}`,
      `Location: ${b.village}, ${b.mandal}, ${b.dist}`, b.map ? `Map: ${b.map}` : "",
      `Service: ${b.svc.en}`, `Crop: ${b.crop.en}`, `Area: ${b.area} (${acres} acres)`,
      `Date: ${b.date} (${b.slot})`, `Chemicals: ${b.chem === "own" ? "farmer has own" : "need help arranging"}`,
      `Estimate: ${inr(b.est.total)}`, b.notes ? `Notes: ${b.notes}` : ""
    ].filter(Boolean).join("\n");
    f("wa-send").href = `${WA}?text=${encodeURIComponent(msg)}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  onLang(() => { if (!f("ok-view").hidden) showSuccess(); });

  f("again").onclick = () => {
    f("bk").reset(); coords = null; $$(".field.bad").forEach(x => x.classList.remove("bad"));
    f("ok-view").hidden = true; f("form-view").hidden = false; fillSelects();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
};
