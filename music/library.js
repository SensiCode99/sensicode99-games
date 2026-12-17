/* =====================================================================
   SENSIDOSE — THE MUSIC LIBRARY
   =====================================================================
   This one file is the whole music library for SensiDose.
   The web page reads ONLY this file. Edit it right here on GitHub,
   commit, and the site updates itself in a minute or two.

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
  // 🌿 WEED · chill — couch-locked downtempo
  // ---------------------------------------------------------------
  { room: "weed/chill", title: "Destiny", artist: "Zero 7", youtubeId: "sXk7Rof6cV4" },
  { room: "weed/chill", title: "Lebanese Blonde", artist: "Thievery Corporation", youtubeId: "cwFhrJBKjjM" },
  { room: "weed/chill", title: "Wandering Eye", artist: "Fat Freddy's Drop", youtubeId: "JtyCtksvSOg" },
  { room: "weed/chill", title: "Three Little Birds", artist: "Bob Marley & The Wailers", youtubeId: "HNBCVM4KbUM" },

  // ---------------------------------------------------------------
  // 🌿 WEED · groovin — reggae with its hips moving
  // ---------------------------------------------------------------
  { room: "weed/groovin", title: "Kingston Town", artist: "Alborosie", youtubeId: "w0c_dv0TUmU" },
  { room: "weed/groovin", title: "Could You Be Loved", artist: "Bob Marley & The Wailers", youtubeId: "1ti2YCFgCoI" },
  { room: "weed/groovin", title: "Come Around", artist: "Collie Buddz", youtubeId: "hadAFzwc8-o" },
  { room: "weed/groovin", title: "Roady", artist: "Fat Freddy's Drop", youtubeId: "pTZYlxt11jw" },

  // ---------------------------------------------------------------
  // 🌿 WEED · thug-life — smoke-heavy hip-hop & dancehall
  // ---------------------------------------------------------------
  { room: "weed/thug-life", title: "Hits from the Bong", artist: "Cypress Hill", youtubeId: "eMK4cfXj5c0" },
  { room: "weed/thug-life", title: "Welcome to Jamrock", artist: "Damian Marley", youtubeId: "_GZlJGERbvE" },
  { room: "weed/thug-life", title: "Insane in the Brain", artist: "Cypress Hill", youtubeId: "RijB8wnJCN0" },
  { room: "weed/thug-life", title: "Santeria", artist: "Sublime", youtubeId: "AEYN5w4T_aM" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · dance — hands up, the floor is yours
  // ---------------------------------------------------------------
  { room: "ecstasy/dance", title: "Lady (Hear Me Tonight)", artist: "Modjo", youtubeId: "mMfxI3r_LyA" },
  { room: "ecstasy/dance", title: "One More Time", artist: "Daft Punk", youtubeId: "FGBhQbmPwH8" },
  { room: "ecstasy/dance", title: "Insomnia", artist: "Faithless", youtubeId: "P8JEm4d6Wu4" },
  { room: "ecstasy/dance", title: "Praise You", artist: "Fatboy Slim", youtubeId: "ruAi4VBoBSM" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · floored — flat on your back, trip-hop velvet
  // ---------------------------------------------------------------
  { room: "ecstasy/floored", title: "Teardrop", artist: "Massive Attack", youtubeId: "u7K72X4eo_s" },
  { room: "ecstasy/floored", title: "Glory Box", artist: "Portishead", youtubeId: "4qQyUi4zfDs" },
  { room: "ecstasy/floored", title: "Porcelain", artist: "Moby", youtubeId: "IJWlBfo5Oj0" },
  { room: "ecstasy/floored", title: "The Sea", artist: "Morcheeba", youtubeId: "zWHXPz6qF7g" },

  // ---------------------------------------------------------------
  // 💊 ECSTASY · rolling-balls — peak-time trance euphoria
  // ---------------------------------------------------------------
  { room: "ecstasy/rolling-balls", title: "Children (Dream Version)", artist: "Robert Miles", youtubeId: "CC5ca6Hsb2Q" },
  { room: "ecstasy/rolling-balls", title: "9PM (Till I Come)", artist: "ATB", youtubeId: "5A9OIIapSko" },
  { room: "ecstasy/rolling-balls", title: "Sandstorm", artist: "Darude", youtubeId: "y6120QOlsfU" },
  { room: "ecstasy/rolling-balls", title: "Born Slippy (Nuxx)", artist: "Underworld", youtubeId: "t01E5q1Lny8" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · matrix — digital rain, Goa circuitry
  // ---------------------------------------------------------------
  { room: "shrooms/matrix", title: "LSD", artist: "Hallucinogen", youtubeId: "iIsVzSMRw8E" },
  { room: "shrooms/matrix", title: "Becoming Insane", artist: "Infected Mushroom", youtubeId: "Z6hL6fkJ1_k" },
  { room: "shrooms/matrix", title: "Divine Moments of Truth", artist: "Shpongle", youtubeId: "igy8q2nWg-o" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · shaman — drums, ritual, old gods
  // ---------------------------------------------------------------
  { room: "shrooms/shaman", title: "Helvegen", artist: "Wardruna", youtubeId: "n90SVmnomdM" },
  { room: "shrooms/shaman", title: "Norupo", artist: "Heilung", youtubeId: "64CACoHNBEI" },
  { room: "shrooms/shaman", title: "Nothing Is Something Worth Doing", artist: "Shpongle", youtubeId: "2tVs_R8-WT0" },

  // ---------------------------------------------------------------
  // 🍄 SHROOMS · space — weightless ambient transmissions
  // ---------------------------------------------------------------
  { room: "shrooms/space", title: "Little Fluffy Clouds", artist: "The Orb", youtubeId: "2Ng9Pf_p7Fw" },
  { room: "shrooms/space", title: "Dayvan Cowboy", artist: "Boards of Canada", youtubeId: "A2zKARkpDW4" },
  { room: "shrooms/space", title: "An Ending (Ascent)", artist: "Brian Eno", youtubeId: "OlaTeXX3uH8" },

  // ---------------------------------------------------------------
  // 👅 LSD · calm — slow color tides
  // ---------------------------------------------------------------
  { room: "lsd/calm", title: "In the Waiting Line", artist: "Zero 7", youtubeId: "V1zrEGsj234" },
  { room: "lsd/calm", title: "La Femme d'Argent", artist: "Air", youtubeId: "wLmfNFVDa_U" },
  { room: "lsd/calm", title: "Kerala", artist: "Bonobo", youtubeId: "S0Q4gqBUs7c" },

  // ---------------------------------------------------------------
  // 👅 LSD · trippy — the walls are breathing
  // ---------------------------------------------------------------
  { room: "lsd/trippy", title: "White Rabbit", artist: "Jefferson Airplane", youtubeId: "pnJM_jC7j_4" },
  { room: "lsd/trippy", title: "Let It Happen", artist: "Tame Impala", youtubeId: "pFptt7Cargc" },
  { room: "lsd/trippy", title: "Comfortably Numb (Live 8)", artist: "Pink Floyd", youtubeId: "P_4uEaZQ2Kg" },
  { room: "lsd/trippy", title: "Riders on the Storm", artist: "The Doors", youtubeId: "7G2-FPlvY58" },

  // ---------------------------------------------------------------
  // 👅 LSD · rockstar — stadium-sized guitar mythology
  // ---------------------------------------------------------------
  { room: "lsd/rockstar", title: "All Along the Watchtower", artist: "The Jimi Hendrix Experience", youtubeId: "TLV4_xaYynY" },
  { room: "lsd/rockstar", title: "Stairway to Heaven", artist: "Led Zeppelin", youtubeId: "QkF3oxziUI4" },
  { room: "lsd/rockstar", title: "Gimme Shelter", artist: "The Rolling Stones", youtubeId: "RbmS3tQJ7Os" },
  { room: "lsd/rockstar", title: "Light My Fire", artist: "The Doors", youtubeId: "xXgCIjYjXWY" },

];
