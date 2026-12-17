/* =====================================================================
   SENSIDOSE — THE MUSIC LIBRARY
   =====================================================================
   This one file is the whole music library for SensiDose.
   The web page reads ONLY this file. Edit it right here on GitHub,
   commit, and the site updates itself in a minute or two.

   WHERE THE MUSIC COMES FROM (Rich's source order)
   -------------------------------------------------
   1. His Discord server "MUSIC IN THE WHOLE WORLD" — the foundation.
      Those rooms are marked DISCORD HARVEST below.
   2. His YouTube liked + watch history — pours in as data-only edits.
   3. Spotify — only where a room is still thin, tagged source:"spotify".
   A few rooms still run on VERIFIED STAPLES (hand-picked, every ID
   checked) where no harvest has landed yet — first in line to be
   replaced when the YouTube harvest pours in.

   HOW TO ADD A SONG
   -----------------
   1. Copy any song line below.
   2. Paste it under the room where you want it.
   3. Change the title, artist, and youtubeId.
      The youtubeId is the part of a YouTube link after "watch?v="
      Example: youtube.com/watch?v=HNBCVM4KbUM  →  youtubeId: "HNBCVM4KbUM"
   4. Keep the comma at the end of the line. Commit. Done.

   HOW TO REMOVE A SONG  (two ways — either works)
   -----------------------------------------------
   WAY 1 — DELETE THE LINE: find the song's line below and delete it.
   WAY 2 — BLOCKLIST IT: add the song's title OR its youtubeId to the
           BLOCKLIST at the top of this file. A blocked song NEVER
           plays, even if an import or a paste adds its line back
           later. Use this for "never play this again."

   ORDER MATTERS
   -------------
   Inside each room, songs play top to bottom like a journey:
   gentle ones first (the come-up), the biggest songs in the middle
   (the peak), soft ones at the end (the comedown). When you add a
   song, drop its line in the spot where it fits the ride.
   ===================================================================== */

// ⛔ BLOCKLIST — quick-remove. One title or YouTube ID per line.
// Anything listed here is excluded from EVERY room, no exceptions.
// (Lines starting with // are switched off — remove the // to block.)
const BLOCKLIST = [
  // "Example Song Title",
  // "dQw4w9WgXcQ",
];

// 🎵 THE LIBRARY — one song per line, grouped by room.
const LIBRARY = [

  // ---------------------------------------------------------------
  // 🌿 WEED · chill — DISCORD HARVEST
  // ---------------------------------------------------------------
  { room: "weed/chill", title: "Relax Your Mind", artist: "Gonza", youtubeId: "3ILxT4PqhD8" },
  { room: "weed/chill", title: "Moon (And It Went Like)", artist: "Kid Francescoli", youtubeId: "fdixQDPA2h0" },
  { room: "weed/chill", title: "Slip Into Something More Comfortable", artist: "Kinobe", youtubeId: "7UMLN8H9ZKM", source: "youtube" },
  { room: "weed/chill", title: "Black Rabbit (with Dub)", artist: "Prince Fatty & Shniece", youtubeId: "ncHctrAluLM" },
  { room: "weed/chill", title: "Under Mi Sensi", artist: "Barrington Levy", youtubeId: "YW1kk-J1U8M" },

  // ---------------------------------------------------------------
  // 🌿 WEED · groovin — DISCORD HARVEST
  // ---------------------------------------------------------------
  { room: "weed/groovin", title: "Howling Around My Happy Home", artist: "Daniel Norgren", youtubeId: "ist5OQ9CA4w" },
  { room: "weed/groovin", title: "Hello Echo (feat. Bestley)", artist: "Kiwi", youtubeId: "EsmkxvbdCbo" },
  { room: "weed/groovin", title: "another day (breathe edit)", artist: "DJ ÆDIDIAS", youtubeId: "lgYKQmzAXcw" },
  { room: "weed/groovin", title: "Natural Mystic (feat. Ky-Mani Marley)", artist: "Alborosie", youtubeId: "649Ji6PeLwU" },
  { room: "weed/groovin", title: "Destiny (Live at Glastonbury, 2004)", artist: "Zero 7 feat. Sia", youtubeId: "QASyTeSuD5c" },
  { room: "weed/groovin", title: "Slo Mo", artist: "Fat Freddy's Drop", youtubeId: "YekW4CZv-PE" },
  { room: "weed/groovin", title: "No One Else", artist: "Pijus", youtubeId: "srlraEO4BBY" },
  { room: "weed/groovin", title: "Moon (Revilo & Longfield Remix)", artist: "Kid Francescoli", youtubeId: "sqUOx8-LcVY" },

  // ---------------------------------------------------------------
  // 🌿 WEED · thug-life — DISCORD HARVEST (+ 2 staples as ballast)
  // ---------------------------------------------------------------
  { room: "weed/thug-life", title: "Don't Lose Faith", artist: "Planet Ragtime", youtubeId: "tw_cgnlAOCk" },
  { room: "weed/thug-life", title: "Dang! (feat. Anderson .Paak)", artist: "Mac Miller", youtubeId: "LR3GQfryp9M", source: "youtube" },
  { room: "weed/thug-life", title: "Welcome to Jamrock", artist: "Damian Marley", youtubeId: "_GZlJGERbvE" },
  { room: "weed/thug-life", title: "Insane in the Brain", artist: "Cypress Hill", youtubeId: "RijB8wnJCN0" },
  { room: "weed/thug-life", title: "Crime Square", artist: "Lord Finesse", youtubeId: "B8rN6piV7Dg" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · dance — his YouTube heavy rotation + verified staples
  // ---------------------------------------------------------------
  { room: "ecstasy/dance", title: "Lady (Hear Me Tonight)", artist: "Modjo", youtubeId: "mMfxI3r_LyA" },
  { room: "ecstasy/dance", title: "One More Time", artist: "Daft Punk", youtubeId: "FGBhQbmPwH8" },
  { room: "ecstasy/dance", title: "Strobe", artist: "deadmau5", youtubeId: "tKi9Z-f6qX4", source: "youtube" },
  { room: "ecstasy/dance", title: "Praise You", artist: "Fatboy Slim", youtubeId: "ruAi4VBoBSM" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · floored — his YouTube likes + verified staples
  // ---------------------------------------------------------------
  { room: "ecstasy/floored", title: "Argha Noah", artist: "Nightmares On Wax", youtubeId: "0HR3CgN2Nw8", source: "youtube" },
  { room: "ecstasy/floored", title: "Teardrop", artist: "Massive Attack", youtubeId: "u7K72X4eo_s" },
  { room: "ecstasy/floored", title: "Glory Box", artist: "Portishead", youtubeId: "4qQyUi4zfDs" },
  { room: "ecstasy/floored", title: "Porcelain", artist: "Moby", youtubeId: "IJWlBfo5Oj0" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · rolling-balls — DISCORD HARVEST (+ 1 staple)
  // ---------------------------------------------------------------
  { room: "ecstasy/rolling-balls", title: "Children (Dream Version)", artist: "Robert Miles", youtubeId: "CC5ca6Hsb2Q" },
  { room: "ecstasy/rolling-balls", title: "Brazilian Blowjob", artist: "Mr. Carmack", youtubeId: "SCwuwVyKMds" },
  { room: "ecstasy/rolling-balls", title: "Among The Graves", artist: "EDDIE", youtubeId: "p6XqKXOXLeA" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · matrix — DISCORD HARVEST
  // (Max Cooper — Resynthesis is Rich's heavy-rotation anthem for this
  //  room — 13+ plays in a month — and pours in the moment a verified
  //  YouTube ID for the official video is confirmed.)
  // ---------------------------------------------------------------
  { room: "shrooms/matrix", title: "Lovin U", artist: "Stwo", youtubeId: "U4dxjIEP_5o" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · shaman — his YouTube likes + verified staples
  // ---------------------------------------------------------------
  { room: "shrooms/shaman", title: "Helvegen", artist: "Wardruna", youtubeId: "n90SVmnomdM" },
  { room: "shrooms/shaman", title: "Deixa A Gira Girar", artist: "Os Tincoãs", youtubeId: "JYbSo7EE4hE", source: "youtube" },
  { room: "shrooms/shaman", title: "Norupo", artist: "Heilung", youtubeId: "64CACoHNBEI" },
  { room: "shrooms/shaman", title: "Nothing Is Something Worth Doing", artist: "Shpongle", youtubeId: "2tVs_R8-WT0" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · space — DISCORD HARVEST (+ 1 staple)
  // ---------------------------------------------------------------
  { room: "shrooms/space", title: "Warm Shower", artist: "Buildthings", youtubeId: "-wV_C40FWKs" },
  { room: "shrooms/space", title: "An Ending (Ascent)", artist: "Brian Eno", youtubeId: "OlaTeXX3uH8" },

  // ---------------------------------------------------------------
  // 👅 LSD · calm — his YouTube likes + verified staples
  // ---------------------------------------------------------------
  { room: "lsd/calm", title: "In the Waiting Line", artist: "Zero 7", youtubeId: "V1zrEGsj234" },
  { room: "lsd/calm", title: "Tenderly", artist: "Chet Baker", youtubeId: "A9w7Vwdu1RA", source: "youtube" },
  { room: "lsd/calm", title: "La Femme d'Argent", artist: "Air", youtubeId: "wLmfNFVDa_U" },
  { room: "lsd/calm", title: "Kerala", artist: "Bonobo", youtubeId: "S0Q4gqBUs7c" },

  // ---------------------------------------------------------------
  // 👅 LSD · trippy — his YouTube likes + verified staples
  // ---------------------------------------------------------------
  { room: "lsd/trippy", title: "Maria También", artist: "Khruangbin", youtubeId: "7hlGqj3ImQI", source: "youtube" },
  { room: "lsd/trippy", title: "Let It Happen", artist: "Tame Impala", youtubeId: "pFptt7Cargc" },
  { room: "lsd/trippy", title: "Riders on the Storm", artist: "The Doors", youtubeId: "7G2-FPlvY58" },

  // ---------------------------------------------------------------
  // 👅 LSD · rockstar — his YouTube likes + verified staples
  // ---------------------------------------------------------------
  { room: "lsd/rockstar", title: "All Along the Watchtower", artist: "The Jimi Hendrix Experience", youtubeId: "TLV4_xaYynY" },
  { room: "lsd/rockstar", title: "Guitar Tribute to Jimi Hendrix and Mariah Carey", artist: "Melanie Faye", youtubeId: "jH9aEI8mSJE", source: "youtube" },
  { room: "lsd/rockstar", title: "Stairway to Heaven", artist: "Led Zeppelin", youtubeId: "QkF3oxziUI4" },
  { room: "lsd/rockstar", title: "Gimme Shelter", artist: "The Rolling Stones", youtubeId: "RbmS3tQJ7Os" },
  { room: "lsd/rockstar", title: "Light My Fire", artist: "The Doors", youtubeId: "xXgCIjYjXWY" },

  // ---------------------------------------------------------------
  // 🎧 MOOD · mellow — DISCORD HARVEST (the mood's own mix)
  // ---------------------------------------------------------------
  { room: "mood/mellow", title: "Down For This", artist: "Sam Gouthro", youtubeId: "keaJIg0Cvbs" },
  { room: "mood/mellow", title: "Black Rabbit (with Dub)", artist: "Prince Fatty & Shniece", youtubeId: "ncHctrAluLM" },
  { room: "mood/mellow", title: "Be Thankful for What You Got", artist: "Orgōne", youtubeId: "HbygM0kNo_A" },

  // ---------------------------------------------------------------
  // 🎧 MOOD · downbeat — DISCORD HARVEST (the mood's own mix)
  // ---------------------------------------------------------------
  { room: "mood/downbeat", title: "Hey Little Baby", artist: "DOPE LEMON", youtubeId: "5EYk7Cp9Eow" },
  { room: "mood/downbeat", title: "Innerbloom", artist: "RÜFÜS DU SOL", youtubeId: "Tx9zMFodNtA" },
  { room: "mood/downbeat", title: "Holding Me Down", artist: "Danielle Ponder", youtubeId: "UQ0guH17esY" },

  // ---------------------------------------------------------------
  // 🎧 MOOD · energetic — DISCORD HARVEST (the mood's own mix)
  // ---------------------------------------------------------------
  { room: "mood/energetic", title: "No One Else", artist: "Pijus", youtubeId: "srlraEO4BBY" },

  // ---------------------------------------------------------------
  // 🎧 MOOD · upbeat — DISCORD HARVEST (the mood's own mix)
  // ---------------------------------------------------------------
  { room: "mood/upbeat", title: "Harvest Moon", artist: "Poolside", youtubeId: "suWbFPaVoEA" },

  // ---------------------------------------------------------------
  // ✦ negative harmony — a hidden room. You found the gem.
  // ---------------------------------------------------------------
  { room: "secret/negative-harmony", title: "Hideaway", artist: "Jacob Collier", youtubeId: "4v3zyPEy-Po" },
  { room: "secret/negative-harmony", title: "Bakumbe (feat. Sam Amidon)", artist: "Jacob Collier", youtubeId: "xuxMvvHtZ-E" },
  { room: "secret/negative-harmony", title: "Chord Chess (with Larry Goldings)", artist: "Jacob Collier", youtubeId: "YNeTB4DG5_M", source: "youtube" },
  { room: "secret/negative-harmony", title: "In the Room Where It Happens", artist: "Jacob Collier", youtubeId: "ERvd5QjupSU", source: "youtube" },
  { room: "secret/negative-harmony", title: "Moon River", artist: "Jacob Collier", youtubeId: "VPLCk-FTVvw" },
  { room: "secret/negative-harmony", title: "Tiny Desk Concert", artist: "Jacob Collier · NPR Music", youtubeId: "vPBirt1YhuM" },
  { room: "secret/negative-harmony", title: "The Audience Choir (Live at O2 Academy Brixton)", artist: "Jacob Collier", youtubeId: "3KsF309XpJo" },
  { room: "secret/negative-harmony", title: "World O World", artist: "Jacob Collier feat. The Aeolians", youtubeId: "c4ymjzdUAGE" },

];
