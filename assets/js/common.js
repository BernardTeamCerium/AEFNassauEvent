/* Shared helpers: branding, island scenery, scroll reveal. */
(function () {
  const cfg = window.SITE_CONFIG;

  // Branding text/logo wherever data-* hooks appear.
  document.querySelectorAll("[data-company]").forEach((el) => (el.textContent = cfg.company));
  document.querySelectorAll("[data-logo]").forEach((el) => { el.src = cfg.logo; el.alt = cfg.company + " logo"; });
  document.querySelectorAll("[data-event-title]").forEach((el) => (el.textContent = cfg.event.title));
  document.querySelectorAll("[data-event-subtitle]").forEach((el) => (el.textContent = cfg.event.subtitle));
  document.querySelectorAll("[data-event-dates]").forEach((el) => (el.textContent = cfg.event.dates));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Island scenery: sun, resort towers joined by an arched bridge, palms, animated waves.
  const towers = `
    <svg class="towers" viewBox="0 0 800 300" aria-hidden="true">
      <defs>
        <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe2c2"/><stop offset="1" stop-color="#e79b86"/>
        </linearGradient>
        <linearGradient id="tw2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f6c7a8"/><stop offset="1" stop-color="#c97a72"/>
        </linearGradient>
      </defs>
      <g fill="url(#tw2)" opacity=".85">
        <rect x="110" y="150" width="90" height="150"/><rect x="600" y="150" width="90" height="150"/>
        <path d="M110 150 155 128 200 150z"/><path d="M600 150 645 128 690 150z"/>
      </g>
      <g fill="url(#tw)">
        <rect x="250" y="60" width="110" height="240"/><rect x="440" y="60" width="110" height="240"/>
        <path d="M250 60 305 22 360 60z"/><path d="M440 60 495 22 550 60z"/>
        <rect x="296" y="4" width="18" height="22"/><rect x="486" y="4" width="18" height="22"/>
        <path d="M360 110h80v58q-40-46-80 0z"/>
      </g>
      <g fill="#b7686a" opacity=".45">
        ${Array.from({ length: 9 }, (_, r) => `<rect x="265" y="${80 + r * 22}" width="80" height="6"/><rect x="455" y="${80 + r * 22}" width="80" height="6"/>`).join("")}
        ${Array.from({ length: 5 }, (_, r) => `<rect x="122" y="${168 + r * 24}" width="66" height="5"/><rect x="612" y="${168 + r * 24}" width="66" height="5"/>`).join("")}
      </g>
      <path d="M362 112q38-28 76 0" fill="none" stroke="#fff3df" stroke-width="3" opacity=".8"/>
    </svg>`;

  const palm = (side) => `
    <svg class="palm ${side}" viewBox="0 0 200 300" aria-hidden="true">
      <g fill="#07263f">
        <path d="M98 300c4-70 2-150 20-205l8 2c-14 58-14 130-14 203z"/>
        <path d="M122 92c-30-30-80-36-112-18 38-4 72 6 106 26z"/>
        <path d="M122 92c-10-40-44-70-84-74 30 16 56 42 76 78z"/>
        <path d="M122 92c18-38 52-58 90-56-34 10-62 30-84 62z"/>
        <path d="M122 92c34-12 70-4 92 22-30-12-62-12-90-14z"/>
        <path d="M122 92c-22 0-54 18-70 50 24-24 46-38 74-44z"/>
        <circle cx="120" cy="100" r="7"/><circle cx="130" cy="104" r="6"/>
      </g>
    </svg>`;

  const waves = `
    <svg class="waves" viewBox="0 24 150 28" preserveAspectRatio="none" aria-hidden="true">
      <defs><path id="wave" d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"/></defs>
      <use href="#wave" x="48" y="0" fill="rgba(63,208,212,.35)"/>
      <use href="#wave" x="48" y="3" fill="rgba(14,124,140,.55)"/>
      <use href="#wave" x="48" y="6" fill="#071a33"/>
    </svg>`;

  document.querySelectorAll("[data-scene]").forEach((hero) => {
    hero.insertAdjacentHTML("afterbegin", `<div class="sun" aria-hidden="true"></div>${towers}${palm("left")}${palm("right")}${waves}`);
  });

  // Gentle fade-in on scroll.
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
})();
