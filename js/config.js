// Edit this file to update the site. Bump "v" after replacing any image or audio file (clears browser cache).
const CONFIG = {
  v: 1,
  logo: "assets/logo/logo.png",              // replace the file (same name) or change this path
  flash: ["assets/flash/flash-1.png", "assets/flash/flash-2.png", "assets/flash/flash-3.png"],
  flashTotalMs: 50,                         // all flash images together
  logoMs: 2200,                              // how long the logo shows
  volume: { min: 0.15, max: 0.6 },           // chapter 1 -> last chapter
    // Eyes: each pair is [first chapter, last chapter]; values blend between them.
  eyes: {
    images: [],            // your own eye images, e.g. ["assets/eyes/eye-1.png"]. Empty = built-in drawn eye
    gapMs: [7000, 1500],   // time between new eyes (shorter = more eyes)
    maxAtOnce: [1, 7],     // most eyes on screen together
    size: [40, 150],       // eye width in pixels
    opacity: [0.15, 0.9],  // how visible
    lifeMs: [2500, 6000]   // how long each eye stays
  },
  // To add a chapter: add a file in /chapters and one line here.
  // art: optional background image (null = built-in placeholder). audio: optional looping sound (null = silent).
  chapters: [
    { title: "Chapter 1", file: "chapters/chapter-1.html", art: null, audio: null },
    { title: "Chapter 2", file: "chapters/chapter-2.html", art: null, audio: null },
    { title: "Chapter 3", file: "chapters/chapter-3.html", art: null, audio: null }
  ]
};
