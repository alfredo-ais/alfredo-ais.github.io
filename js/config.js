// Edit this file to update the site. Raise "v" after replacing any image or audio file (clears browser cache).
const CONFIG = {
  v: 10,
  logo: "assets/logo/logo.png",
  flash: ["assets/flash/flash-1.png", "assets/flash/flash-2.png", "assets/flash/flash-3.png"],
  flashTotalMs: 60,
  logoMs: 2200,
  volume: { min: 0.15, max: 0.6 },
  // Eyes: each pair is [first chapter, last chapter]; values blend between them.
  eyes: {
    images: [],            // your own eye images, e.g. ["assets/eyes/eye-1.png"]. Empty = built-in drawn eye
    gapMs: [7000, 1500],
    maxAtOnce: [1, 7],
    size: [40, 150],
    opacity: [0.15, 0.9],
    lifeMs: [2500, 6000]
  },
  // To add a chapter: add a file in /chapters and one line here.
  chapters: [
    { title: "Chapter 1", file: "chapters/chapter-1.html", art: null, audio: null },
    { title: "Chapter 2", file: "chapters/chapter-2.html", art: null, audio: null },
    { title: "Chapter 3", file: "chapters/chapter-3.html", art: null, audio: null }
  ]
};
