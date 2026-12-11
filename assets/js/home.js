/* Homepage: President's message, recap video, photo & video preview. */
(function () {
  const cfg = window.SITE_CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // President
  const p = cfg.president;
  $("president-message").textContent = "“" + p.message + "”";
  $("president-name").textContent = p.name;
  $("president-title").textContent = p.title;
  renderVideo($("president-video"), p.video, {
    title: "Message from our President",
    soonText: "The President's message will appear here.",
  });
  // "Watch the Message" counts as a click, so the video can start with sound.
  document.querySelectorAll('a[href="#message"]').forEach((a) => a.addEventListener("click", () => {
    const f = $("president-video");
    if (f.playWithSound) f.playWithSound();
  }));

  // Recap
  const recap = cfg.recap || {};
  if (recap.enabled === false) $("recap").hidden = true;
  else renderVideo($("recap-video"), recap.video, {
    title: "Event recap",
    soonTitle: "Recap video coming soon",
    soonText: "Highlights from the whole trip will appear here.",
  });

  // Preview mosaic
  const all = cfg.gallery.items || [];
  const items = all.filter((i) => i.type !== "video");   // the mosaic shows photos; videos get their own link
  const videos = all.length - items.length, photos = items.length;
  if (!all.length) { $("preview").hidden = true; return; }
  $("preview-count").textContent = [photos && `${photos} photo${photos === 1 ? "" : "s"}`, videos && `${videos} video${videos === 1 ? "" : "s"}`].filter(Boolean).join(" · ");

  let picks = (cfg.gallery.featured || []).map((src) => items.find((i) => i.src === src)).filter(Boolean);
  if (!picks.length) {
    // a spread across categories
    const byCat = {};
    items.forEach((i) => (byCat[i.category || ""] ||= []).push(i));
    const lists = Object.values(byCat);
    for (let r = 0; picks.length < 8 && lists.some((l) => l[r]); r++) lists.forEach((l) => l[r] && picks.length < 8 && picks.push(l[r]));
  }
  picks = picks.slice(0, 8);
  const shown = new Set(picks);
  const more = items.length - shown.size;

  $("mosaic").innerHTML = picks.map((it, i) => {
    const isVideo = it.type === "video";
    const img = isVideo && !it.thumb
      ? `<video src="${esc(it.src)}#t=0.5" muted playsinline preload="metadata"></video>`
      : `<img src="${esc(it.thumb || it.src)}" alt="${esc(it.title || "")}" loading="lazy">`;
    const last = i === picks.length - 1 && more > 0;
    return `<a class="m-tile" href="gallery.html?open=${encodeURIComponent(it.src)}" aria-label="${esc(last ? `See all ${items.length} in the gallery` : "View " + (it.title || "photo"))}">
      ${img}${isVideo ? '<span class="play" aria-hidden="true"><i></i></span>' : ""}
      ${last ? `<span class="more"><b>+${more}</b>more</span>` : ""}
    </a>`;
  }).join("");
  // the "+N more" tile goes to the full gallery instead of one photo
  const lastTile = $("mosaic").lastElementChild;
  if (more > 0 && lastTile) lastTile.href = "gallery.html";

  // category shortcuts
  const counts = {};
  items.forEach((i) => i.category && (counts[i.category] = (counts[i.category] || 0) + 1));
  $("preview-cats").innerHTML =
    (videos ? `<a class="cat-link video-link" href="gallery.html#videos">▶&nbsp; Videos<span>${videos}</span></a>` : "") +
    Object.entries(counts).map(([c, n]) =>
      `<a class="cat-link" href="gallery.html?category=${encodeURIComponent(c)}">${esc(c)}<span>${n}</span></a>`).join("");
})();
