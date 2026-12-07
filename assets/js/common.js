/* Shared: branding hooks, hero water-light layer, scroll reveal. */
(function () {
  const cfg = window.SITE_CONFIG;
  const set = (sel, fn) => document.querySelectorAll(sel).forEach(fn);

  set("[data-company]", (el) => (el.textContent = cfg.company));
  set("[data-event-title]", (el) => (el.textContent = cfg.event.title));
  set("[data-event-location]", (el) => (el.textContent = cfg.event.location));
  set("[data-event-venue]", (el) => (el.textContent = cfg.event.venue));
  set("[data-event-dates]", (el) => (el.textContent = cfg.event.dates));
  set("[data-year]", (el) => (el.textContent = new Date().getFullYear()));

  // Hero background: an event photo if one is configured, plus soft moving light like sun through water.
  set("[data-hero]", (hero) => {
    const photo = cfg.event.heroImage;
    const layers = [];
    if (photo) layers.push(`<div class="hero-photo" style="background-image:url('${encodeURI(photo)}')"></div>`);
    layers.push('<div class="caustics" aria-hidden="true"><span></span><span></span><span></span></div>');
    layers.push('<img class="hero-mark" src="assets/img/mark.png" alt="" aria-hidden="true">');
    hero.insertAdjacentHTML("afterbegin", layers.join(""));
  });

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  set(".reveal", (el) => (io ? io.observe(el) : el.classList.add("in")));
})();
