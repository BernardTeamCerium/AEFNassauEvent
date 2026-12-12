/* Event gallery: separate Videos and Photos sections, lightbox viewer, downloads, optional access code. */
(function () {
  const cfg = window.SITE_CONFIG.gallery;
  const all = (cfg.items || []).map((it, i) => ({ ...it, _autoTitle: !it.title, title: it.title || (it.type === "video" ? "Event Video" : "Photo " + (i + 1)) }));
  const videos = all.filter((i) => i.type === "video");
  const photos = all.filter((i) => i.type !== "video");

  const $ = (id) => document.getElementById(id);
  const grid = $("grid"), filters = $("filters"), count = $("count"), vgrid = $("video-grid");
  const lb = $("lightbox"), lbMedia = $("lb-media");
  let photoView = photos, list = photos, current = 0, lastFocus = null;

  const dlIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  /* Videos can be a file you host, or a YouTube / Vimeo link. */
  function embedOf(src) {
    let m = String(src).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (m) return { kind: "youtube", url: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&modestbranding=1&autoplay=1`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
    m = String(src).match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i);
    if (m) {
      // Unlisted Vimeo links carry a private hash (vimeo.com/ID/HASH); the player needs it as h=.
      const h = m[2] || (String(src).match(/[?&]h=([0-9a-f]+)/i) || [])[1];
      return { kind: "vimeo", id: m[1], hash: h || "", page: `https://vimeo.com/${m[1]}${h ? "/" + h : ""}`,
               url: `https://player.vimeo.com/video/${m[1]}?${h ? "h=" + h + "&" : ""}title=0&byline=0&portrait=0&dnt=1&autoplay=1` };
    }
    return null;
  }
  // Dropbox share links open a preview page (dl=0); dl=1 makes them download the file directly.
  function directLink(url) {
    try {
      const u = new URL(url, location.href);
      if (/(^|\.)dropbox\.com$/.test(u.hostname)) { u.searchParams.set("dl", "1"); return u.toString(); }
    } catch (_) {}
    return url;
  }
  // What the Download button points at: an explicit "download" link, else the file itself (not for YouTube/Vimeo).
  const downloadOf = (it) => it.download ? directLink(it.download) : (it.type === "video" && embedOf(it.src) ? null : it.src);

  /* ---------- Access gate ---------- */
  const KEY = "aef-gallery-access";
  function unlock() { $("gate").hidden = true; $("gallery").hidden = false; init(); }
  if (cfg.accessCode && sessionStorage.getItem(KEY) !== "1") {
    $("gate").hidden = false;
    $("gate").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("gate-code").value.trim().toLowerCase() === String(cfg.accessCode).trim().toLowerCase()) {
        sessionStorage.setItem(KEY, "1"); unlock();
      } else {
        $("gate-error").textContent = "That code didn't match. Please try again.";
      }
    });
  } else {
    unlock();
  }

  function init() {
    if (cfg.downloadAllUrl) { $("download-all").href = cfg.downloadAllUrl; $("download-all").hidden = false; }
    $("jump-videos").textContent = videos.length || "";
    $("jump-photos").textContent = photos.length || "";
    // With no videos yet, show photos first and the videos section after them.
    if (!videos.length) $("media-sections").append($("videos"));

    renderVideos();

    const cats = [...new Set(photos.map((i) => i.category).filter(Boolean))];
    const opts = [["all", `All (${photos.length})`], ...cats.map((c) => ["cat:" + c, c])];
    filters.innerHTML = opts.map(([k, label], i) => `<button type="button" class="chip" data-filter="${esc(k)}" aria-pressed="${i === 0}">${esc(label)}</button>`).join("");
    filters.hidden = cats.length < 1;
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
      const f = b.dataset.filter;
      photoView = f === "all" ? photos : photos.filter((i) => i.category === f.slice(4));
      renderPhotos();
    });
    renderPhotos();

    // Links from the homepage: ?category=Aquaventure filters photos, ?open=<src> opens one item
    const q = new URLSearchParams(location.search);
    const cat = q.get("category");
    if (cat) { [...filters.querySelectorAll(".chip")].find((c) => c.dataset.filter === "cat:" + cat)?.click(); $("photos").scrollIntoView(); }
    const want = q.get("open");
    if (want) {
      const v = videos.findIndex((x) => x.src === want), p = photoView.findIndex((x) => x.src === want);
      if (v >= 0) open(videos, v); else if (p >= 0) open(photoView, p);
    }
  }

  /* ---------- Videos ---------- */
  function renderVideos() {
    $("video-count").textContent = videos.length ? plural(videos.length, "video") : "";
    if (!videos.length) {
      vgrid.innerHTML = '<div class="empty video-empty"><img src="assets/img/mark.png" alt=""><strong>Event videos are on the way</strong>Check back soon for highlights from the trip.</div>';
      return;
    }
    vgrid.innerHTML = videos.map((it, i) => {
      const e = embedOf(it.src), thumbSrc = it.thumb || (e && e.thumb);
      const thumb = thumbSrc ? `<img src="${esc(thumbSrc)}" alt="" loading="lazy">` : (e ? "" : `<video src="${esc(it.src)}#t=1" muted playsinline preload="metadata"></video>`);
      const dl = downloadOf(it);
      return `
        <article class="v-card">
          <div class="v-thumb" role="button" tabindex="0" data-v="${i}" aria-label="Play ${esc(it.title)}">
            ${thumb}<div class="play" aria-hidden="true"><i></i></div>
            ${it.duration ? `<span class="v-dur">${esc(it.duration)}</span>` : ""}
          </div>
          <div class="v-meta">
            <div><h3>${esc(it.title)}</h3>${it.description ? `<p>${esc(it.description)}</p>` : ""}</div>
            ${dl ? `<button type="button" class="icon-btn light" data-vdl="${i}" aria-label="Download ${esc(it.title)}">${dlIcon}</button>` : ""}
          </div>
        </article>`;
    }).join("");
    videos.forEach((it, i) => fillFromVimeo(it, i));
  }

  /* Vimeo videos: pull the thumbnail, title and length from Vimeo itself, so a link is all that's needed. */
  const fmtDur = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
  function fillFromVimeo(it, i) {
    const e = embedOf(it.src);
    if (!e || e.kind !== "vimeo" || (it.thumb && !it._autoTitle && it.duration)) return;
    fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(e.page)}&width=1280`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((o) => {
        const card = vgrid.querySelector(`[data-v="${i}"]`); if (!card) return;
        if (!it.thumb && o.thumbnail_url) {
          it.thumb = o.thumbnail_url;
          card.insertAdjacentHTML("afterbegin", `<img src="${esc(o.thumbnail_url)}" alt="" loading="lazy">`);
        }
        if (it._autoTitle && o.title) {
          it.title = o.title.replace(/\.(mp4|mov|m4v)$/i, "").replace(/^aef-nassau-\d*-?/i, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim() || it.title;
          card.closest(".v-card").querySelector("h3").textContent = it.title;
          card.setAttribute("aria-label", "Play " + it.title);
        }
        if (!it.duration && o.duration) {
          it.duration = fmtDur(o.duration);
          card.insertAdjacentHTML("beforeend", `<span class="v-dur">${esc(it.duration)}</span>`);
        }
      })
      .catch(() => {});
  }
  vgrid.addEventListener("click", (e) => {
    const d = e.target.closest("[data-vdl]"); if (d) return download(videos[+d.dataset.vdl]);
    const t = e.target.closest("[data-v]"); if (t) open(videos, +t.dataset.v);
  });
  vgrid.addEventListener("keydown", (e) => {
    const t = e.target.closest("[data-v]");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(videos, +t.dataset.v); }
  });

  /* ---------- Photos ---------- */
  function renderPhotos() {
    count.textContent = plural(photoView.length, "photo");
    if (!photoView.length) { grid.innerHTML = '<div class="empty">Photos will appear here soon. Check back shortly!</div>'; return; }
    grid.innerHTML = photoView.map((it, i) => `
        <div class="tile" role="button" tabindex="0" data-i="${i}" aria-label="View ${esc(it.title)}">
          <img src="${esc(it.thumb || it.src)}" alt="${esc(it.title)}" loading="lazy">
          <div class="meta"><span>${esc(it.title)}</span></div>
          <button type="button" class="dl" data-dl="${i}" aria-label="Download ${esc(it.title)}">${dlIcon}</button>
        </div>`).join("");
  }
  grid.addEventListener("click", (e) => {
    const dl = e.target.closest("[data-dl]");
    if (dl) { e.stopPropagation(); download(photoView[+dl.dataset.dl]); return; }
    const t = e.target.closest(".tile"); if (t) open(photoView, +t.dataset.i);
  });
  grid.addEventListener("keydown", (e) => {
    const t = e.target.closest(".tile");
    if (t && e.target === t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(photoView, +t.dataset.i); }
  });

  /* ---------- Lightbox (moves within the section it was opened from) ---------- */
  function open(items, i) {
    list = items;
    lastFocus = document.activeElement;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    show(i);
    $("lb-close").focus();
  }
  function close() {
    lb.classList.remove("open");
    lbMedia.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function show(i) {
    current = (i + list.length) % list.length;
    const it = list[current];
    $("lb-title").textContent = it.title;
    $("lb-counter").textContent = `${current + 1} / ${list.length}`;
    if (it.type === "video") {
      const e = embedOf(it.src);
      lbMedia.innerHTML = e
        ? `<div class="lb-embed"><iframe src="${esc(e.url)}" title="${esc(it.title)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe></div>`
        : `<video src="${esc(it.src)}" ${it.thumb ? `poster="${esc(it.thumb)}"` : ""} controls autoplay playsinline></video>`;
    } else {
      lbMedia.innerHTML = `<img src="${esc(it.src)}" alt="${esc(it.title)}">`;
    }
    $("lb-download").hidden = !downloadOf(it);
    const multi = list.length > 1;
    $("lb-prev").hidden = !multi; $("lb-next").hidden = !multi;
  }
  $("lb-close").addEventListener("click", close);
  $("lb-prev").addEventListener("click", () => show(current - 1));
  $("lb-next").addEventListener("click", () => show(current + 1));
  $("lb-download").addEventListener("click", () => download(list[current]));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lb-stage") close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  /* ---------- Download ---------- */
  function filename(it, url) {
    const fromUrl = decodeURIComponent(String(url).split(/[?#]/)[0].split("/").pop() || "");
    if (/\.\w{2,5}$/.test(fromUrl)) return fromUrl;
    return (it.title || "aef-atlantis").replace(/[^\w-]+/g, "-") + (it.type === "video" ? ".mp4" : ".jpg");
  }
  async function download(it) {
    const url = downloadOf(it); if (!url) return;
    const name = filename(it, url);
    // Files on another site (e.g. Dropbox) download straight from there.
    if (new URL(url, location.href).origin !== location.origin) return trigger(url, name);
    try {
      const res = await fetch(url, { mode: "cors" });
      if (!res.ok) throw new Error(res.status);
      const blob = URL.createObjectURL(await res.blob());
      trigger(blob, name);
      setTimeout(() => URL.revokeObjectURL(blob), 10000);
    } catch (_) {
      trigger(url, name, true); // e.g. a Dropbox/Drive link: let the browser handle it
    }
  }
  function trigger(href, name, newTab) {
    const a = document.createElement("a");
    a.href = href; a.download = name;
    if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
    document.body.appendChild(a); a.click(); a.remove();
  }
})();
