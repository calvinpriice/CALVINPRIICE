/* =====================================================================
   VAULT MUSIC — the tracks that /vault.html lists in its Music section,
   newest first. Each one gets an audio player and a Download button.

   Fields:
     title   (required)  song title
     artist  (required)  who it's by, e.g. "Calvin Priice x E. White"
     credit  (optional)  small line under the artist, e.g. "prod. E. White"
     mp3     (required)  path to the file. Put audio in /assets/vault/.
                         Keep files reasonable (an MP3 at 128–192 kbps is
                         a few MB); never commit WAVs or multi-hundred-MB
                         files — they bloat the repo and slow deploys.
     date    (optional)  shown as given, e.g. "November 2026"
     note    (optional)  one or two sentences under the title

   The player uses preload="none": nothing downloads until play is
   pressed. The Download button saves the file under its own name.
   ===================================================================== */

window.VAULT_MUSIC = [
  {
    title: "Te Vas",
    artist: "Calvin Priice x E. White",
    credit: "prod. E. White",
    mp3: "/assets/vault/te-vas-calvin-priice-x-e-white.mp3"
  }
];
