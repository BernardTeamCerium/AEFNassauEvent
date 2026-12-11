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

  /* Render a video (file / youtube / vimeo) into a .video-frame element. */
  window.renderVideo = function (frame, v, opts) {
    v = v || {};
    const title = opts.title || "Video";
    const idFrom = (s, re) => { const m = String(s).match(re); return m ? m[1] : s; };
    const missing = () => {
      frame.innerHTML = `<div class="video-missing"><div><img src="assets/img/mark.png" alt=""><strong>${opts.soonTitle || "Video coming soon"}</strong>${opts.soonText || ""}</div></div>`;
    };
    if (!v.src) return missing();
    if (v.type === "youtube") {
      const id = idFrom(v.src, /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1" title="${title}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else if (v.type === "vimeo") {
      const id = idFrom(v.src, /vimeo\.com\/(?:video\/)?(\d+)/);
      frame.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(id)}?title=0&byline=0&portrait=0" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      const video = document.createElement("video");
      video.controls = true; video.playsInline = true; video.preload = "metadata";
      if (v.poster) video.poster = v.poster;
      video.src = v.src;
      video.addEventListener("error", missing, { once: true });
      frame.appendChild(video);
    }
  };

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  set(".reveal", (el) => (io ? io.observe(el) : el.classList.add("in")));
})();
