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
    if (photo) hero.classList.add("has-photo");
    if (photo) layers.push(`<div class="hero-photo" style="background-image:url('${encodeURI(photo)}')"></div>`);
    layers.push('<div class="caustics" aria-hidden="true"><span></span><span></span><span></span></div>');
    layers.push('<img class="hero-mark" src="assets/img/mark.png" alt="" aria-hidden="true">');
    hero.insertAdjacentHTML("afterbegin", layers.join(""));
  });

  /* Render a video (file / youtube / vimeo) into a .video-frame element. */
  /* Vimeo autoplay: starts (muted, per browser rules) when the video scrolls
     into view, offers "Tap for sound", and stops back at the start when done. */
  let vimeoSdk;
  const loadVimeoSdk = () => vimeoSdk || (vimeoSdk = new Promise((res, rej) => {
    if (window.Vimeo && window.Vimeo.Player) return res(window.Vimeo);
    const s = document.createElement("script");
    s.src = "https://player.vimeo.com/api/player.js";
    s.onload = () => (window.Vimeo ? res(window.Vimeo) : rej());
    s.onerror = rej;
    document.head.appendChild(s);
  }));

  function vimeoAutoplay(frame, iframe, params, id) {
    const sound = document.createElement("button");
    sound.type = "button";
    sound.className = "sound-btn";
    sound.hidden = true;
    sound.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>Tap for sound`;
    frame.appendChild(sound);

    let player = null, started = false, done = false;

    const play = (withSound) => {
      if (!player || done) return;
      started = true;
      const muted = () => player.setMuted(true).then(() => player.play()).then(() => { sound.hidden = false; });
      if (!withSound) return muted().catch(() => {});
      player.setMuted(false).then(() => player.setVolume(1)).then(() => player.play())
        .then(() => { sound.hidden = true; })
        .catch(muted).catch(() => {});
    };

    sound.addEventListener("click", () => {
      if (!player) return;
      player.setMuted(false).then(() => player.setVolume(1)).then(() => player.play()).catch(() => {});
      sound.hidden = true;
    });

    loadVimeoSdk().then((Vimeo) => {
      player = new Vimeo.Player(iframe);
      player.on("volumechange", (e) => { if (e && e.volume > 0) sound.hidden = true; });
      player.on("play", () => { done = false; });
      // Stop when finished: back to the opening frame, no loop, no end-screen suggestions.
      player.on("ended", () => {
        done = true; sound.hidden = true;
        player.unload().catch(() => player.setCurrentTime(0).then(() => player.pause())).catch(() => {});
        setTimeout(() => { done = false; }, 500);
      });
      if (frame.dataset.wantSound) { delete frame.dataset.wantSound; play(true); }
      else if (frame.dataset.inView) play(true);
    }).catch(() => {
      // SDK unavailable: fall back to the player's own muted autoplay.
      params.set("autoplay", "1"); params.set("muted", "1");
      iframe.src = `https://player.vimeo.com/video/${encodeURIComponent(id)}?${params}`;
    });

    // Autoplay once, the first time at least half of the video is on screen.
    if ("IntersectionObserver" in window) {
      const vio = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting || started) return;
        frame.dataset.inView = "1"; vio.disconnect();
        play(true); // try with sound; browsers that block it fall back to muted + "Tap for sound"
      }), { threshold: 0.5 });
      vio.observe(frame);
    }

    // If the browser forced it to start muted, turn the sound on at the visitor's first tap, click or key press anywhere.
    const unmuteOnGesture = () => {
      if (!player || done || sound.hidden) return;
      ["pointerdown", "keydown", "touchend"].forEach((t) => document.removeEventListener(t, unmuteOnGesture, true));
      player.setMuted(false).then(() => player.setVolume(1)).then(() => { sound.hidden = true; }).catch(() => {});
    };
    ["pointerdown", "keydown", "touchend"].forEach((t) => document.addEventListener(t, unmuteOnGesture, true));

    // Lets a click elsewhere (e.g. "Watch the Message") start it with sound.
    frame.playWithSound = () => { if (player) play(true); else frame.dataset.wantSound = "1"; };
  }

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
      // Accepts vimeo.com/ID, vimeo.com/ID/HASH (unlisted), player.vimeo.com/video/ID?h=HASH
      const m = String(v.src).match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i);
      const id = m ? m[1] : String(v.src);
      const hash = (m && m[2]) || (String(v.src).match(/[?&]h=([0-9a-f]+)/i) || [])[1] || "";
      const params = new URLSearchParams({ title: "0", byline: "0", portrait: "0", dnt: "1" });
      if (hash) params.set("h", hash);
      if (v.autoplay) params.set("autopause", "0");
      frame.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(id)}?${params}" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
      if (v.autoplay) vimeoAutoplay(frame, frame.querySelector("iframe"), params, id);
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
