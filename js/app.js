/* Shared logic: language switch, header/footer, calculator, renderers */
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = ["en", "te"].includes(urlLang) ? urlLang : store.get("rdr_lang") || "en";
if (lang === urlLang) store.set("rdr_lang", lang);
const renderers = [];
const onLang = fn => renderers.push(fn);
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const nm = o => o[lang] || o.en;                       // {en,te}
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const distName = d => d[lang === "te" ? 1 : 0];        // [en, te]
const TEL = "tel:" + COMPANY.phone.replace(/\s/g, "");
const WA = "https://wa.me/" + COMPANY.whatsapp;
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
          <a class="flink" href="${TEL}"><i data-ico="phone"></i><span data-i18n="btn_call"></span></a>
          <a class="flink" href="${WA}" target="_blank" rel="noopener"><i data-ico="whatsapp"></i>WhatsApp</a>
          <span class="flink"><i data-ico="pin"></i><span data-co="city"></span></span>
        </div>
      </div>
      <div class="copy"><span data-i18n="ft_copy"></span><br><span data-i18n="ft_photo"></span> <span id="credits"></span></div>
    </div></footer>
    <a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp" data-ico="whatsapp"></a>
    <div class="mbar">
      <a class="m-call" href="${TEL}"><i data-ico="phone"></i><span data-i18n="btn_call"></span></a>
      <a class="m-book" href="book.html"><span data-i18n="btn_book_short"></span></a>
      <a class="m-wa" href="${WA}" target="_blank" rel="noopener"><i data-ico="whatsapp"></i><span data-i18n="btn_wa_short"></span></a>
    </div>`;
  hydrateIcons();
  $("#credits").innerHTML = PHOTOS.map(p =>
    `<a href="https://commons.wikimedia.org/wiki/File:${p.file}" target="_blank" rel="noopener">${p.by}</a> (${p.licUrl ? `<a href="${p.licUrl}" target="_blank" rel="noopener">${p.lic}</a>` : p.lic})`).join(", ") + ".";
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  $$("[data-lang]").forEach(b => b.onclick = () => setLang(b.dataset.lang));
}

function setLang(l) {
  lang = l; store.set("rdr_lang", l);
  const u = new URL(location.href);
  if (l === "te") u.searchParams.set("lang", l); else u.searchParams.delete("lang");
  history.replaceState(null, "", u);
  applyI18n();
}

function applyI18n() {
  document.documentElement.lang = lang;
  const canon = $('link[rel="canonical"]');
  if (canon) canon.href = canon.href.split("?")[0] + (lang === "te" ? "?lang=te" : "");
  document.title = t("title_" + page) + " | " + nm(COMPANY.name);
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-co]").forEach(e => e.textContent = nm(COMPANY[e.dataset.co]));
  $$("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderers.forEach(fn => fn());
  hydrateIcons();
}

/* accepts +91 98765 43210, 098765-43210 etc. and returns the 10 digits */
const cleanPhone = v => {
  const d = v.replace(/[\s()+-]/g, "");
  return /^(91|0)[6-9]\d{9}$/.test(d) ? d.slice(-10) : d;
};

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
  $$("[data-calc]").forEach((box, i) => {
    box.className = "calc";
    box.innerHTML = `
      <div class="row2">
        <div class="field"><label for="c-crop-${i}" data-i18n="calc_crop"></label><select id="c-crop-${i}" class="c-crop"></select></div>
        <div class="field"><label for="c-acres-${i}" data-i18n="calc_acres"></label><input id="c-acres-${i}" class="c-acres" type="number" min="0.5" step="0.5" value="5" inputmode="decimal"></div>
      </div>
      <div class="result"></div>
      <p class="hint" data-i18n="calc_hint"></p>
      <a class="btn btn-gold btn-sm c-book" style="margin-top:14px" href="book.html" data-i18n="btn_book"></a>`;
    const sel = $(".c-crop", box), ac = $(".c-acres", box), out = $(".result", box);
    const upd = () => {
      out.innerHTML = estimateHTML(estimate(sel.value, ac.value));
      $(".c-book", box).href = "book.html?" + new URLSearchParams({ crop: sel.value, acres: ac.value });
    };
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
    <p>${nm(s.desc)}</p>
    <ul class="clean" style="margin:12px 0 16px">${nm(s.ben).map(b => `<li>${b}</li>`).join("")}</ul>
    <a class="btn btn-green btn-sm" href="book.html?service=${s.id}">${t("book_this")}</a></div>`);
  renderList("#crops-grid", CROPS, c => `<span>${nm(c)}</span>`);
  renderList("#rate-cards", CROPS, c => `
    <a class="rate" href="book.html?crop=${c.id}"><span class="ci">${ico("crop_" + c.id)}</span><b>${nm(c)}</b>
    <span class="p">${inr(PRICING.rates[c.id])}</span><small>${t("per_acre")}</small></a>`);
  const faqTpl = f => `<details><summary>${nm(f.q)}</summary><p>${nm(f.a)}</p></details>`;
  renderList("#faq-list", FAQS, faqTpl);
  renderList("#faq-preview", FAQS.slice(0, 3), faqTpl);
  const pill = d => `<span>${distName(d)}</span>`;
  renderList("#dist-ap", DISTRICTS.ap, pill);
  renderList("#dist-ts", DISTRICTS.ts, pill);
  $$("[data-tel]").forEach(a => a.href = TEL);
  $$("[data-wa]").forEach(a => a.href = WA);
  if (window.pageInit) window.pageInit();
  applyI18n();
  initMotion();
});

/* ---------- gentle motion: reveal on scroll + counting stats ---------- */
function initMotion() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !("IntersectionObserver" in window)) return;
  const sel = ".card,.step,.stats,.tiles figure,.rate,.specs div,table,.split>*,details,.banner,.map,.cta-band,section h2,section .sub,.eyebrow,.crop-row,.tabs";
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
