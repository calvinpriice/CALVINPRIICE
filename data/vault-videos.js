/* =====================================================================
   VAULT VIDEOS — the list that /vault.html renders, newest first.

   Each entry needs EITHER `youtube` OR `mp4`, never both. The page picks
   the right player on its own:

   1) youtube  (PREFERRED) — paste the video's YouTube URL. Unlisted is
      fine; it just has to be playable from the site. Any form works:
        https://www.youtube.com/watch?v=XXXXXXXXXXX
        https://youtu.be/XXXXXXXXXXX
        https://www.youtube.com/shorts/XXXXXXXXXXX
      The page shows only the thumbnail + a play button and loads the
      youtube-nocookie.com player when someone taps it. Nothing from
      YouTube loads before that. `poster` is optional here — leave it
      out and the YouTube thumbnail is used.

   2) mp4 — ONLY for short clips under about 10 MB. Put the file in
      /assets/vault/ and give its path, plus a `poster` image (JPG/WebP,
      1280x720, also in /assets/vault/). The player uses preload="none"
      (zero video bytes until play is pressed) and plays inline on
      iPhone. No autoplay, not muted.
      Do NOT commit full-length videos as MP4 — they bloat the repo and
      slow every Netlify deploy. Upload those to YouTube as unlisted and
      use option 1.
      An mp4 entry looks like:
        { title: "Studio clip", mp4: "/assets/vault/studio-clip.mp4",
          poster: "/assets/vault/studio-clip.jpg", tag: "Clip" }
      Only add it once BOTH files are actually in /assets/vault/.

   Other fields (all optional): `date` (shown as given), `tag` (small
   label, e.g. "Official video", "Behind the scenes", "Clip"), and
   `note` (one or two sentences under the title).
   ===================================================================== */

window.VAULT_VIDEOS = [
  {
    title: "Downtown Love",
    youtube: "https://www.youtube.com/watch?v=pXapwlyQdrw",
    tag: "Official video",
    note: "The official video for Downtown Love."
  },
  {
    title: "Amor Galactico",
    youtube: "https://www.youtube.com/watch?v=0aK9xqqz_7Y",
    tag: "Official video",
    note: "Amor Galactico, from the album Sin Dirección."
  },
  {
    title: "Seguroski",
    youtube: "https://www.youtube.com/watch?v=U4TqKl5fVmY",
    tag: "Official video",
    note: "The official video for Seguroski."
  },
  {
    title: "Playita",
    youtube: "https://www.youtube.com/watch?v=c0kuhVKozSM",
    tag: "Official video",
    note: "The official video for Playita."
  }

];
