/* Simple line icons (replace emojis so they look the same on every phone) */
const ICONS = {
  drone: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7 7.5l3 3M17 7.5l-3 3"/><rect x="9" y="10" width="6" height="4" rx="1.5"/><path d="M12 14v3M9 20l1.5-3M15 20l-1.5-3"/>',
  bug: '<path d="M9 7a3 3 0 016 0v1H9z"/><path d="M8 8h8v7a4 4 0 01-8 0z"/><path d="M4 10l4 2M20 10l-4 2M4 18l4-2M20 18l-4-2M12 11v8"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M8 14h8"/>',
  leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19l8-8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.8a3.5 3.5 0 010 6.4M18 14a6 6 0 013.5 6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  whatsapp: '<path d="M3 21l1.6-5A9 9 0 1112 21a9 9 0 01-4.4-1.2z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a5 5 0 01-2.3-2.3l.8-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  pilot: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
  cert: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.5 16.5 21 15 13.5"/>',
  headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  crop_paddy: '<path d="M12 21V8M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5zM12 15c-2-1-4-2-4-5 2 0 4 2 4 5zM12 15c2-1 4-2 4-5-2 0-4 2-4 5z"/>',
  crop_cotton: '<path d="M12 21v-5M7.5 16C4.5 16 3.5 12.5 5.5 10.5 5 8 7.5 6.5 9.5 7.5 10 5 14 5 14.5 7.5 17 6.5 19.5 8 18.5 10.5 20.5 12.5 19.5 16 16.5 16z"/>',
  crop_chilli: '<path d="M6 7c4-3 11-1 12 5 .8 4-1 8-5 9 1-4-.5-9-5-10-1.5-.3-2.5-2-2-4zM6 7L4 4"/>',
  crop_maize: '<ellipse cx="12" cy="10" rx="3.8" ry="7"/><path d="M12 3v14M8.2 7.5h7.6M8.2 12.5h7.6M7 21c0-4 2-6 5-6s5 2 5 6"/>',
  crop_groundnut: '<path d="M12 3c3 0 5 1.8 5 4 0 2.2-2 2.5-2 5s2 2.8 2 5c0 2.2-2 4-5 4s-5-1.8-5-4c0-2.2 2-2.5 2-5S7 9.2 7 7c0-2.2 2-4 5-4zM10.5 8h.1M13.5 14h.1M10.5 17h.1"/>',
  crop_redgram: '<path d="M4 15C8 7 16 5 20 7c-1 8-8 14-16 8zM8 13h.1M11 11h.1M14 10h.1"/>',
  crop_sugarcane: '<path d="M8 21L10 3M13 21l1-18M17.5 21l-1.5-14M8.8 9h2.4M8.2 15h2.6M13.4 11h2.2M13 17h2.4"/>',
  crop_turmeric: '<path d="M4.5 16c2-5 6-6.5 9-4.5 3-2 5.5 0 5.5 3.5-3 4-10 6-14.5 1zM9 11.5C9 8 11 6 13.5 5"/>',
  crop_mango: '<path d="M12 6C6.5 6 4 11 5 14.5S10.5 21 15 19.5 20 13 18 9c-1-2-3-3-6-3zM12 6c.5-2 2.5-3.5 5-4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const hydrateIcons = () => document.querySelectorAll("[data-ico]").forEach(e => { if (!e.firstChild) e.innerHTML = ico(e.dataset.ico); });
