/* ==========================================================================
   SITE CONFIGURATION — edit this file to customize the event pages.
   ========================================================================== */
window.SITE_CONFIG = {
  company: "Allied Elite Financial",

  event: {
    title: "Nassau 2026",
    venue: "Atlantis Paradise Island",
    location: "Nassau, Bahamas",
    dates: "December 2026",
    /* Optional: a wide photo from the trip (e.g. the resort or the beach) to use
       behind the headline, like "media/photos/hero.jpg". Leave "" for the
       brand-color water background.                                          */
    heroImage: "",
  },

  president: {
    name: "Company President",          // e.g. "Jane Doe"
    title: "President, Allied Elite Financial",
    message:
      "Thank you for joining us in paradise. Your dedication made this year " +
      "extraordinary, and celebrating it together in Nassau was an honor.",

    /* The thank-you video. Pick ONE type:
       - "file":    an MP4 you host, e.g. "media/videos/president-thank-you.mp4"
       - "youtube": a YouTube link or ID (unlisted works well)
       - "vimeo":   a Vimeo link or ID (unlisted links keep their /hash part)
       autoplay: true (Vimeo) starts it muted when it scrolls into view, shows
       a "Tap for sound" button, and stops back at the start when it ends.    */
    video: {
      type: "vimeo",
      src: "https://vimeo.com/1254669731/7b92459df8",
      autoplay: true, // starts muted when scrolled into view, stops at the end
    },
  },

  /* Event recap / highlight video, shown after the President's message.
     Same video options as above. Leave src "" to show a "coming soon" card,
     or set enabled: false to hide the section entirely.                     */
  recap: {
    enabled: true,
    video: {
      type: "file",
      src: "",
      poster: "",
    },
  },

  gallery: {
    /* Optional link to download EVERYTHING at once (Google Drive / Dropbox /
       OneDrive folder, or a .zip). Leave "" to hide the button.            */
    downloadAllUrl: "",

    /* Optional simple access code for the gallery. Leave "" for no code.
       NOTE: this only keeps casual visitors out — it is not real security.  */
    accessCode: "",

    /* Photos/videos shown in the preview on the homepage (by src). Leave the
       list empty to pick a few automatically from each category.            */
    featured: [
      "media/photos/welcome-party/aef-nassau-welcome-party-84.jpg",
      "media/photos/aquaventure/aef-nassau-aquaventure-09.jpg",
      "media/photos/royal-towers/aef-nassau-royal-towers-02.jpg",
      "media/photos/evening/aef-nassau-evening-07.jpg",
      "media/photos/welcome-party/aef-nassau-welcome-party-23.jpg",
      "media/photos/aquaventure/aef-nassau-aquaventure-14.jpg",
      "media/photos/evening/aef-nassau-evening-01.jpg",
      "media/photos/welcome-party/aef-nassau-welcome-party-86.jpg",
    ],

    /* Each item appears in the Photos or the Videos section by its type.
       Photo: { type: "photo", src: "...", thumb?: "...", title?: "...", category?: "..." }
       Video: { type: "video", src: "...", thumb?: "...", title?: "...", duration?: "2:45",
                description?: "...", download?: "..." }
       - A video's src can be an MP4 you host, or a YouTube / Vimeo link.
       - "download" is the link for the Download button. Paste the Dropbox share
         link for the video file as-is; the site makes it download directly.
         Without it, YouTube/Vimeo videos show no Download button.
       Example:
       { type: "video", src: "https://vimeo.com/123456789", thumb: "media/photos/....jpg",
         title: "Nassau 2026 Highlights", duration: "2:48",
         download: "https://www.dropbox.com/scl/fi/.../highlights.mp4?rlkey=...&dl=0" } */
    items: [
      // { type: "video", src: "media/videos/highlights.mp4", thumb: "media/photos/highlights.jpg", title: "Event Highlights" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-01.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-01.jpg", title: "Welcome Party 1", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-02.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-02.jpg", title: "Welcome Party 2", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-03.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-03.jpg", title: "Welcome Party 3", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-04.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-04.jpg", title: "Welcome Party 4", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-05.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-05.jpg", title: "Welcome Party 5", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-06.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-06.jpg", title: "Welcome Party 6", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-07.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-07.jpg", title: "Welcome Party 7", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-08.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-08.jpg", title: "Welcome Party 8", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-09.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-09.jpg", title: "Welcome Party 9", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-10.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-10.jpg", title: "Welcome Party 10", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-11.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-11.jpg", title: "Welcome Party 11", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-12.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-12.jpg", title: "Welcome Party 12", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-13.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-13.jpg", title: "Welcome Party 13", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-14.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-14.jpg", title: "Welcome Party 14", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-15.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-15.jpg", title: "Welcome Party 15", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-16.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-16.jpg", title: "Welcome Party 16", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-17.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-17.jpg", title: "Welcome Party 17", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-18.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-18.jpg", title: "Welcome Party 18", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-19.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-19.jpg", title: "Welcome Party 19", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-20.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-20.jpg", title: "Welcome Party 20", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-21.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-21.jpg", title: "Welcome Party 21", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-22.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-22.jpg", title: "Welcome Party 22", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-23.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-23.jpg", title: "Welcome Party 23", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-24.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-24.jpg", title: "Welcome Party 24", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-25.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-25.jpg", title: "Welcome Party 25", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-26.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-26.jpg", title: "Welcome Party 26", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-27.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-27.jpg", title: "Welcome Party 27", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-28.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-28.jpg", title: "Welcome Party 28", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-29.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-29.jpg", title: "Welcome Party 29", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-30.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-30.jpg", title: "Welcome Party 30", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-31.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-31.jpg", title: "Welcome Party 31", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-32.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-32.jpg", title: "Welcome Party 32", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-33.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-33.jpg", title: "Welcome Party 33", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-34.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-34.jpg", title: "Welcome Party 34", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-35.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-35.jpg", title: "Welcome Party 35", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-36.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-36.jpg", title: "Welcome Party 36", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-37.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-37.jpg", title: "Welcome Party 37", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-38.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-38.jpg", title: "Welcome Party 38", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-39.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-39.jpg", title: "Welcome Party 39", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-40.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-40.jpg", title: "Welcome Party 40", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-41.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-41.jpg", title: "Welcome Party 41", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-42.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-42.jpg", title: "Welcome Party 42", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-43.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-43.jpg", title: "Welcome Party 43", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-44.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-44.jpg", title: "Welcome Party 44", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-45.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-45.jpg", title: "Welcome Party 45", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-46.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-46.jpg", title: "Welcome Party 46", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-47.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-47.jpg", title: "Welcome Party 47", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-48.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-48.jpg", title: "Welcome Party 48", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-49.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-49.jpg", title: "Welcome Party 49", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-50.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-50.jpg", title: "Welcome Party 50", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-51.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-51.jpg", title: "Welcome Party 51", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-52.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-52.jpg", title: "Welcome Party 52", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-53.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-53.jpg", title: "Welcome Party 53", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-54.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-54.jpg", title: "Welcome Party 54", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-55.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-55.jpg", title: "Welcome Party 55", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-56.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-56.jpg", title: "Welcome Party 56", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-57.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-57.jpg", title: "Welcome Party 57", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-58.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-58.jpg", title: "Welcome Party 58", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-59.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-59.jpg", title: "Welcome Party 59", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-60.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-60.jpg", title: "Welcome Party 60", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-61.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-61.jpg", title: "Welcome Party 61", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-62.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-62.jpg", title: "Welcome Party 62", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-63.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-63.jpg", title: "Welcome Party 63", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-64.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-64.jpg", title: "Welcome Party 64", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-65.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-65.jpg", title: "Welcome Party 65", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-66.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-66.jpg", title: "Welcome Party 66", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-67.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-67.jpg", title: "Welcome Party 67", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-68.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-68.jpg", title: "Welcome Party 68", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-69.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-69.jpg", title: "Welcome Party 69", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-70.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-70.jpg", title: "Welcome Party 70", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-71.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-71.jpg", title: "Welcome Party 71", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-72.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-72.jpg", title: "Welcome Party 72", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-73.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-73.jpg", title: "Welcome Party 73", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-74.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-74.jpg", title: "Welcome Party 74", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-75.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-75.jpg", title: "Welcome Party 75", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-76.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-76.jpg", title: "Welcome Party 76", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-77.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-77.jpg", title: "Welcome Party 77", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-78.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-78.jpg", title: "Welcome Party 78", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-79.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-79.jpg", title: "Welcome Party 79", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-80.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-80.jpg", title: "Welcome Party 80", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-81.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-81.jpg", title: "Welcome Party 81", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-82.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-82.jpg", title: "Welcome Party 82", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-83.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-83.jpg", title: "Welcome Party 83", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-84.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-84.jpg", title: "Welcome Party 84", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-85.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-85.jpg", title: "Welcome Party 85", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-86.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-86.jpg", title: "Welcome Party 86", category: "Welcome Party" },
      { type: "photo", src: "media/photos/welcome-party/aef-nassau-welcome-party-87.jpg", thumb: "media/photos/welcome-party/thumbs/aef-nassau-welcome-party-87.jpg", title: "Welcome Party 87", category: "Welcome Party" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-01.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-01.jpg", title: "Royal Towers 1", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-02.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-02.jpg", title: "Royal Towers 2", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-03.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-03.jpg", title: "Royal Towers 3", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-04.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-04.jpg", title: "Royal Towers 4", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-05.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-05.jpg", title: "Royal Towers 5", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-06.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-06.jpg", title: "Royal Towers 6", category: "Royal Towers" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-01.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-01.jpg", title: "Aquaventure 1", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-02.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-02.jpg", title: "Aquaventure 2", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-03.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-03.jpg", title: "Aquaventure 3", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-04.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-04.jpg", title: "Aquaventure 4", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-05.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-05.jpg", title: "Aquaventure 5", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-06.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-06.jpg", title: "Aquaventure 6", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-07.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-07.jpg", title: "Aquaventure 7", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-08.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-08.jpg", title: "Aquaventure 8", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-09.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-09.jpg", title: "Aquaventure 9", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-10.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-10.jpg", title: "Aquaventure 10", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-11.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-11.jpg", title: "Aquaventure 11", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-12.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-12.jpg", title: "Aquaventure 12", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-13.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-13.jpg", title: "Aquaventure 13", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-14.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-14.jpg", title: "Aquaventure 14", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-15.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-15.jpg", title: "Aquaventure 15", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-16.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-16.jpg", title: "Aquaventure 16", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-17.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-17.jpg", title: "Aquaventure 17", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-18.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-18.jpg", title: "Aquaventure 18", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-19.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-19.jpg", title: "Aquaventure 19", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-20.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-20.jpg", title: "Aquaventure 20", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-21.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-21.jpg", title: "Aquaventure 21", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-22.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-22.jpg", title: "Aquaventure 22", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-23.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-23.jpg", title: "Aquaventure 23", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-24.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-24.jpg", title: "Aquaventure 24", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-25.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-25.jpg", title: "Aquaventure 25", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-26.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-26.jpg", title: "Aquaventure 26", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-27.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-27.jpg", title: "Aquaventure 27", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-28.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-28.jpg", title: "Aquaventure 28", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-29.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-29.jpg", title: "Aquaventure 29", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-30.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-30.jpg", title: "Aquaventure 30", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-31.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-31.jpg", title: "Aquaventure 31", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-32.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-32.jpg", title: "Aquaventure 32", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-33.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-33.jpg", title: "Aquaventure 33", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-34.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-34.jpg", title: "Aquaventure 34", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-35.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-35.jpg", title: "Aquaventure 35", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-36.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-36.jpg", title: "Aquaventure 36", category: "Aquaventure" },
      { type: "photo", src: "media/photos/aquaventure/aef-nassau-aquaventure-37.jpg", thumb: "media/photos/aquaventure/thumbs/aef-nassau-aquaventure-37.jpg", title: "Aquaventure 37", category: "Aquaventure" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-01.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-01.jpg", title: "Evening 1", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-02.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-02.jpg", title: "Evening 2", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-03.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-03.jpg", title: "Evening 3", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-04.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-04.jpg", title: "Evening 4", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-05.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-05.jpg", title: "Evening 5", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-06.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-06.jpg", title: "Evening 6", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-07.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-07.jpg", title: "Evening 7", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-08.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-08.jpg", title: "Evening 8", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-09.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-09.jpg", title: "Evening 9", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-10.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-10.jpg", title: "Evening 10", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-11.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-11.jpg", title: "Evening 11", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-12.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-12.jpg", title: "Evening 12", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-13.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-13.jpg", title: "Evening 13", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-14.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-14.jpg", title: "Evening 14", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-15.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-15.jpg", title: "Evening 15", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-16.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-16.jpg", title: "Evening 16", category: "Evening" },
    ],
  },
};
