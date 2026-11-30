/* =====================================================================
   VAULT PHOTOS — the images that /vault.html shows in its Photos grid,
   newest first. Tap a photo to view it full size; the viewer has a
   Download button and previous/next arrows.

   Fields:
     src      (required)  path to the full-size image (JPG/WebP). Put new
                          photos in /assets/vault/ (the first batch reuses
                          studio photos already in /images/). Keep each
                          under ~500 KB — resize to 1600px on the long
                          edge before adding; phone originals are 2–5 MB.
     thumb    (optional)  smaller image for the grid; src is used if
                          omitted (fine when src is already ~1600px).
     alt      (required)  what's in the picture, for screen readers
     caption  (optional)  shown under the photo in the viewer
     date     (optional)  shown with the caption, e.g. "November 2026"
   ===================================================================== */

window.VAULT_PHOTOS = [
  { src: "/images/blog-studio-8.webp",  alt: "Calvin Priice in the living room studio, looking at the camera", caption: "Album sessions", date: "November 2026" },
  { src: "/images/blog-studio-9.webp",  alt: "Calvin Priice listening back at the laptop", caption: "Listening back", date: "November 2026" },
  { src: "/images/blog-studio-10.webp", alt: "Calvin Priice at the desk during a late-night session", caption: "Most of the session is this", date: "November 2026" },
  { src: "/images/blog-studio-11.webp", alt: "Calvin Priice with headphones on", caption: "Headphones on", date: "November 2026" },
  { src: "/images/blog-studio-12.webp", alt: "Calvin Priice deciding on a take, headphones on", caption: "Deciding", date: "November 2026" },
  { src: "/images/blog-studio-13.webp", alt: "Calvin Priice back at the laptop", caption: "Fix it, bounce it, listen again", date: "November 2026" }
];
