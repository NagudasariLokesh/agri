/* Shared logic: language switch, header/footer, calculator, renderers */
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = store.get("rdr_lang") || "en";
const renderers = [];
const onLang = fn => renderers.push(fn);
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const nm = o => o[lang] || o.en;                       // {en,te}
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page;
document.documentElement.classList.add("js");

const PAGES = [
  ["home", "index.html"], ["services", "services.html"], ["pricing", "pricing.html"],
  ["about", "about.html"], ["faq", "faq.html"], ["contact", "contact.html"], ["book", "book.html"]
];

function buildChrome() {
  const links = PAGES.map(([id, href]) =>
    `<a href="${href}" class="${id === page ? "active" : ""} ${id === "book" ? "book" : ""}" data-i18n="nav_${id}"></a>`).join("");
  $("#site-header").outerHTML = `
    <div class="demo-bar" id="demo-bar"><span data-i18n="demo_bar"></span><button type="button" id="demo-x" aria-label="Close">×</button></div>
    <header class="site-header"><div class="wrap">
      <a class="logo" href="index.html"><span class="mark" data-ico="drone"></span><span data-co="name"></span></a>
      <button class="burger" aria-label="Menu" id="burger">☰</button>
      <nav class="menu" id="menu">${links}
        <div class="lang" role="group" aria-label="Language">
          <button data-lang="en">EN</button><button data-lang="te">తెలుగు</button>
        </div>
      </nav>
    </div></header>`;
  $("#site-footer").outerHTML = `
    <footer><div class="wrap">
      <div class="grid g3">
        <div><h4 data-co="name"></h4><p data-i18n="ft_about"></p></div>
        <div><h4 data-i18n="ft_links"></h4>${PAGES.map(([id, h]) => `<a href="${h}" data-i18n="nav_${id}"></a>`).join("")}</div>
        <div><h4 data-i18n="ft_contact"></h4>
          <a class="flink" href="tel:${COMPANY.phone.replace(/\s/g, "")}"><i data-ico="phone"></i>${COMPANY.phone}</a>
          <a class="flink" href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener"><i data-ico="whatsapp"></i>WhatsApp</a>
          <a class="flink" href="mailto:${COMPANY.email}"><i data-ico="mail"></i>${COMPANY.email}</a>
          <span class="flink"><i data-ico="pin"></i><span data-co="city"></span></span>
        </div>
      </div>
      <div class="copy"><span data-i18n="ft_copy"></span><br><span data-i18n="ft_photo"></span> <span id="credits"></span></div>
    </div></footer>
    <a class="wa-float" href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" data-ico="whatsapp"></a>
    <div class="mbar">
      <a class="m-call" href="tel:${COMPANY.phone.replace(/\s/g, "")}"><i data-ico="phone"></i><span data-i18n="btn_call"></span></a>
      <a class="m-book" href="book.html"><span data-i18n="btn_book_short"></span></a>
      <a class="m-wa" href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener"><i data-ico="whatsapp"></i><span data-i18n="btn_wa_short"></span></a>
    </div>`;
  hydrateIcons();
  $("#credits").innerHTML = PHOTOS.map(p =>
    `<a href="https://commons.wikimedia.org/wiki/File:${p.file}" target="_blank" rel="noopener">${p.by}</a> (${p.licUrl ? `<a href="${p.licUrl}" target="_blank" rel="noopener">${p.lic}</a>` : p.lic})`).join(", ") + ".";
  if (store.get("rdr_bar") === "0") $("#demo-bar").hidden = true;
  $("#demo-x").onclick = () => { $("#demo-bar").hidden = true; store.set("rdr_bar", "0"); };
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  $$("[data-lang]").forEach(b => b.onclick = () => setLang(b.dataset.lang));
}

function setLang(l) {
  lang = l; store.set("rdr_lang", l);
  applyI18n();
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.title = t("title_" + page) + " | " + nm(COMPANY.name);
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $$("[data-co]").forEach(e => e.textContent = nm(COMPANY[e.dataset.co]));
  $$("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderers.forEach(fn => fn());
  hydrateIcons();
}

/* ---------- pricing ---------- */
function estimate(cropId, acres) {
  const rate = PRICING.rates[cropId];
  acres = parseFloat(acres);
  if (!rate || !(acres > 0)) return null;
  const base = rate * acres;
  const disc = acres >= PRICING.discountMinAcres ? base * PRICING.discountPercent / 100 : 0;
  return { rate, acres, base, disc, total: base - disc };
}
function estimateHTML(r) {
  if (!r) return `<p class="hint" style="margin:0">${t("calc_empty")}</p>`;
  return `<div class="row"><span>${t("calc_base")} (${inr(r.rate)} × ${r.acres} ${t("acres")})</span><b>${inr(r.base)}</b></div>` +
    (r.disc ? `<div class="row disc"><span>${t("calc_disc")} (${PRICING.discountPercent}%)</span><b>− ${inr(r.disc)}</b></div>` : "") +
    `<div class="row total"><span>${t("calc_total")}</span><span>${inr(r.total)}</span></div>`;
}

/* every <div data-calc> gets a calculator */
function initCalcs() {
  $$("[data-calc]").forEach(box => {
    box.className = "calc" + (box.dataset.calc === "center" ? " center-box" : "");
    box.innerHTML = `
      <div class="row2">
        <div class="field"><label data-i18n="calc_crop"></label><select class="c-crop"></select></div>
        <div class="field"><label data-i18n="calc_acres"></label><input class="c-acres" type="number" min="0.5" step="0.5" value="5" inputmode="decimal"></div>
      </div>
      <div class="result"></div>
      <p class="hint" data-i18n="calc_hint"></p>
      <a class="btn btn-gold btn-sm" style="margin-top:14px" href="book.html" data-i18n="btn_book"></a>`;
    const sel = $(".c-crop", box), ac = $(".c-acres", box), out = $(".result", box);
    const upd = () => out.innerHTML = estimateHTML(estimate(sel.value, ac.value));
    const fill = () => {
      const cur = sel.value;
      sel.innerHTML = `<option value="">${t("calc_choose")}</option>` + CROPS.map(c => `<option value="${c.id}">${nm(c)}</option>`).join("");
      sel.value = cur || "paddy"; upd();
    };
    sel.onchange = upd; ac.oninput = upd;
    onLang(fill);
  });
}

/* ---------- shared renderers ---------- */
function renderList(sel, items, tpl) {
  const el = $(sel); if (!el) return;
  onLang(() => el.innerHTML = items.map(tpl).join(""));
}

document.addEventListener("DOMContentLoaded", () => {
  buildChrome();
  initCalcs();
  renderList("#services-grid", SERVICES, s => `
    <div class="card hover svc"><span class="ic">${ico(s.icon)}</span><h3>${nm(s)}</h3>
    <p>${lang === "te" ? s.descTe : s.descEn}</p>
    <ul class="clean" style="margin:12px 0 16px">${(lang === "te" ? s.benTe : s.benEn).map(b => `<li>${b}</li>`).join("")}</ul>
    <a class="btn btn-green btn-sm" href="book.html?service=${s.id}">${t("book_this")}</a></div>`);
  renderList("#crops-grid", CROPS, c => `<span>${nm(c)}</span>`);
  renderList("#reviews-grid", TESTIMONIALS, r => `
    <div class="quote"><div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
    <p>“${nm(r)}”</p><div class="who"><b>${r.name}</b> · ${lang === "te" ? r.placeTe : r.placeEn}</div></div>`);
  renderList("#rate-cards", CROPS, c => `
    <a class="rate" href="book.html?crop=${c.id}"><span class="ci">${ico("crop_" + c.id)}</span><b>${nm(c)}</b>
    <span class="p">${inr(PRICING.rates[c.id])}</span><small>${t("per_acre")}</small></a>`);
  const faqTpl = f => `<details><summary>${lang === "te" ? f.qTe : f.qEn}</summary><p>${lang === "te" ? f.aTe : f.aEn}</p></details>`;
  renderList("#faq-list", FAQS, faqTpl);
  renderList("#faq-preview", FAQS.slice(0, 3), faqTpl);
  const pills = (sel, arr, cls) => { const el = $(sel); if (el) onLang(() => el.innerHTML = arr.map(d => `<span>${lang === "te" ? d[1] : d[0]}</span>`).join("")); };
  pills("#dist-ap", DISTRICTS.ap); pills("#dist-ts", DISTRICTS.ts);
  $$("[data-tel]").forEach(a => a.href = "tel:" + COMPANY.phone.replace(/\s/g, ""));
  $$("[data-wa]").forEach(a => a.href = "https://wa.me/" + COMPANY.whatsapp);
  $$("[data-phone]").forEach(e => e.textContent = COMPANY.phone);
  $$("[data-email]").forEach(e => e.textContent = COMPANY.email);
  if (window.pageInit) window.pageInit();
  applyI18n();
  initMotion();
});

/* ---------- gentle motion: reveal on scroll + counting stats ---------- */
function initMotion() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !("IntersectionObserver" in window)) return;
  const sel = ".card,.step,.quote,.stats,.tiles figure,.rate,.specs div,table,.split>*,details,.banner,.map,.cta-band,section h2,section .sub,.eyebrow,.crop-row,.tabs";
  const els = $$(sel).filter(e => !e.closest(".hero,.page-head,.success,header,footer,.mbar"));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in"); io.unobserve(en.target);
    if (en.target.classList.contains("stats")) countUp(en.target);
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(e => {
    const sibs = [...e.parentElement.children].filter(c => c.matches(sel));
    e.style.transitionDelay = Math.min(sibs.indexOf(e), 5) * 80 + "ms";
    e.classList.add("reveal"); io.observe(e);
  });
}
function countUp(box) {
  $$("b", box).forEach(b => {
    const m = b.textContent.match(/^(\d+)(.*)$/); if (!m) return;
    const end = +m[1], suf = m[2], t0 = performance.now();
    const step = now => {
      const k = Math.min((now - t0) / 1100, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      b.textContent = v + suf; if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
