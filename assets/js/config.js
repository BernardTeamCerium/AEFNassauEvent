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
       - "vimeo":   a Vimeo link or ID                                         */
    video: {
      type: "file",
      src: "media/videos/president-thank-you.mp4",
      poster: "media/photos/sample-1.svg", // still image shown before play
    },
  },

  gallery: {
    /* Optional link to download EVERYTHING at once (Google Drive / Dropbox /
       OneDrive folder, or a .zip). Leave "" to hide the button.            */
    downloadAllUrl: "",

    /* Optional simple access code for the gallery. Leave "" for no code.
       NOTE: this only keeps casual visitors out — it is not real security.  */
    accessCode: "",

    /* Each item:
       { type: "photo" | "video", src: "...", thumb?: "...", title?: "...", category?: "..." }
       - src may be a local path (media/photos/...) or a full https:// URL.
       - For videos, "thumb" is the preview image (optional).               */
    items: [
      { type: "photo", src: "media/photos/sample-1.svg", title: "Royal Towers",     category: "Resort" },
      { type: "photo", src: "media/photos/sample-2.svg", title: "Ocean Ballroom",   category: "Gala" },
      { type: "photo", src: "media/photos/sample-3.svg", title: "Paradise Beach",   category: "Resort" },
      { type: "photo", src: "media/photos/sample-4.svg", title: "Sunset Reception", category: "Gala" },
      { type: "photo", src: "media/photos/sample-5.svg", title: "Awards Night",     category: "Awards" },
      { type: "photo", src: "media/photos/sample-6.svg", title: "Team Photo",       category: "Team" },
      // { type: "video", src: "media/videos/highlights.mp4", thumb: "media/photos/highlights.jpg", title: "Event Highlights" },
    ],
  },
};
