/* Event gallery: filters, lightbox viewer, downloads, optional access code. */
(function () {
  const cfg = window.SITE_CONFIG.gallery;
  const items = (cfg.items || []).map((it, i) => ({
    ...it,
    title: it.title || (it.type === "video" ? "Video " : "Photo ") + (i + 1),
  }));

  const $ = (id) => document.getElementById(id);
  const grid = $("grid"), filters = $("filters"), count = $("count");
  const lb = $("lightbox"), lbMedia = $("lb-media");
  let view = items, current = 0, lastFocus = null;

  const dlIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Access gate ---------- */
  const KEY = "aef-gallery-access";
  function unlock() { $("gate").hidden = true; $("gallery").hidden = false; init(); }
  if (cfg.accessCode && sessionStorage.getItem(KEY) !== "1") {
    $("gate").hidden = false;
    $("gate").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("gate-code").value.trim().toLowerCase() === String(cfg.accessCode).trim().toLowerCase()) {
        sessionStorage.setItem(KEY, "1");
        unlock();
      } else {
        $("gate-error").textContent = "That code didn't match. Please try again.";
      }
    });
  } else {
    unlock();
  }

  /* ---------- Gallery ---------- */
  function init() {
    if (cfg.downloadAllUrl) { $("download-all").href = cfg.downloadAllUrl; $("download-all").hidden = false; }

    const photos = items.filter((i) => i.type !== "video").length;
    const videos = items.length - photos;
    const cats = [...new Set(items.map((i) => i.category).filter(Boolean))];
    const opts = [["all", `All (${items.length})`]];
    if (photos && videos) opts.push(["photo", `Photos (${photos})`], ["video", `Videos (${videos})`]);
    cats.forEach((c) => opts.push(["cat:" + c, c]));

    filters.innerHTML = opts.map(([k, label], i) => `<button type="button" class="chip" data-filter="${esc(k)}" aria-pressed="${i === 0}">${esc(label)}</button>`).join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
      const f = b.dataset.filter;
      view = f === "all" ? items : f.startsWith("cat:") ? items.filter((i) => i.category === f.slice(4)) : items.filter((i) => (i.type === "video" ? "video" : "photo") === f);
      render();
    });
    render();

    // Links from the homepage: ?category=Aquaventure filters, ?open=<src> opens one item
    const q = new URLSearchParams(location.search);
    const cat = q.get("category");
    if (cat) [...filters.querySelectorAll(".chip")].find((c) => c.dataset.filter === "cat:" + cat)?.click();
    const want = q.get("open");
    if (want) { const i = view.findIndex((x) => x.src === want); if (i >= 0) open(i); }
  }

  function render() {
    count.textContent = `${view.length} item${view.length === 1 ? "" : "s"}`;
    if (!view.length) {
      grid.innerHTML = '<div class="empty">Photos and videos will appear here soon. Check back shortly!</div>';
      return;
    }
    grid.innerHTML = view.map((it, i) => {
      const isVideo = it.type === "video";
      const thumb = isVideo
        ? (it.thumb ? `<img src="${esc(it.thumb)}" alt="" loading="lazy">` : `<video src="${esc(it.src)}#t=0.5" muted playsinline preload="metadata"></video>`)
        : `<img src="${esc(it.thumb || it.src)}" alt="${esc(it.title)}" loading="lazy">`;
      return `
        <div class="tile" role="button" tabindex="0" data-i="${i}" aria-label="View ${esc(it.title)}">
          ${thumb}
          ${isVideo ? '<div class="play" aria-hidden="true"><i></i></div>' : ""}
          <div class="meta"><span>${esc(it.title)}</span>${isVideo ? '<span class="badge">Video</span>' : ""}</div>
          <button type="button" class="dl" data-dl="${i}" aria-label="Download ${esc(it.title)}">${dlIcon}</button>
        </div>`;
    }).join("");
  }

  grid.addEventListener("click", (e) => {
    const dl = e.target.closest("[data-dl]");
    if (dl) { e.stopPropagation(); download(view[+dl.dataset.dl]); return; }
    const t = e.target.closest(".tile"); if (t) open(+t.dataset.i);
  });
  grid.addEventListener("keydown", (e) => {
    const t = e.target.closest(".tile");
    if (t && e.target === t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+t.dataset.i); }
  });

  /* ---------- Lightbox ---------- */
  function open(i) {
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
    current = (i + view.length) % view.length;
    const it = view[current];
    $("lb-title").textContent = it.title;
    $("lb-counter").textContent = `${current + 1} / ${view.length}`;
    lbMedia.innerHTML = it.type === "video"
      ? `<video src="${esc(it.src)}" ${it.thumb ? `poster="${esc(it.thumb)}"` : ""} controls autoplay playsinline></video>`
      : `<img src="${esc(it.src)}" alt="${esc(it.title)}">`;
    const multi = view.length > 1;
    $("lb-prev").hidden = !multi; $("lb-next").hidden = !multi;
  }
  $("lb-close").addEventListener("click", close);
  $("lb-prev").addEventListener("click", () => show(current - 1));
  $("lb-next").addEventListener("click", () => show(current + 1));
  $("lb-download").addEventListener("click", () => download(view[current]));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lb-stage") close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });
  // Swipe on touch devices
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  /* ---------- Download ---------- */
  function filename(it) {
    const fromUrl = decodeURIComponent(String(it.src).split(/[?#]/)[0].split("/").pop() || "");
    if (/\.\w{2,5}$/.test(fromUrl)) return fromUrl;
    return (it.title || "aef-nassau").replace(/[^\w-]+/g, "-") + (it.type === "video" ? ".mp4" : ".jpg");
  }
  async function download(it) {
    const name = filename(it);
    try {
      // Fetching as a blob forces a real download, even for media on other domains that allow it.
      const res = await fetch(it.src, { mode: "cors" });
      if (!res.ok) throw new Error(res.status);
      const url = URL.createObjectURL(await res.blob());
      trigger(url, name);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (_) {
      // Fallback: let the browser handle it (opens in a new tab where the user can save it).
      trigger(it.src, name, true);
    }
  }
  function trigger(href, name, newTab) {
    const a = document.createElement("a");
    a.href = href; a.download = name;
    if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
    document.body.appendChild(a); a.click(); a.remove();
  }
})();
