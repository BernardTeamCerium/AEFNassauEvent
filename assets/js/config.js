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
      "media/photos/welcome-party/aef-nassau-welcome-party-01.jpg",
      "media/photos/aquaventure/aef-nassau-aquaventure-10.jpg",
      "media/photos/royal-towers/aef-nassau-royal-towers-08.jpg",
      "media/photos/evening/aef-nassau-evening-05.jpg",
      "media/photos/welcome-party/aef-nassau-welcome-party-20.jpg",
      "media/photos/aquaventure/aef-nassau-aquaventure-07.jpg",
      "media/photos/evening/aef-nassau-evening-03.jpg",
      "media/photos/royal-towers/aef-nassau-royal-towers-11.jpg",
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
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-01.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-01.jpg", title: "Royal Towers 1", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-02.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-02.jpg", title: "Royal Towers 2", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-03.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-03.jpg", title: "Royal Towers 3", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-04.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-04.jpg", title: "Royal Towers 4", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-05.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-05.jpg", title: "Royal Towers 5", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-06.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-06.jpg", title: "Royal Towers 6", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-07.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-07.jpg", title: "Royal Towers 7", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-08.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-08.jpg", title: "Royal Towers 8", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-09.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-09.jpg", title: "Royal Towers 9", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-10.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-10.jpg", title: "Royal Towers 10", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-11.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-11.jpg", title: "Royal Towers 11", category: "Royal Towers" },
      { type: "photo", src: "media/photos/royal-towers/aef-nassau-royal-towers-12.jpg", thumb: "media/photos/royal-towers/thumbs/aef-nassau-royal-towers-12.jpg", title: "Royal Towers 12", category: "Royal Towers" },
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
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-01.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-01.jpg", title: "Evening 1", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-02.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-02.jpg", title: "Evening 2", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-03.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-03.jpg", title: "Evening 3", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-04.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-04.jpg", title: "Evening 4", category: "Evening" },
      { type: "photo", src: "media/photos/evening/aef-nassau-evening-05.jpg", thumb: "media/photos/evening/thumbs/aef-nassau-evening-05.jpg", title: "Evening 5", category: "Evening" },
      // { type: "video", src: "media/videos/highlights.mp4", thumb: "media/photos/highlights.jpg", title: "Event Highlights" },
    ],
  },
};
