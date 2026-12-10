const CONFIG = {
  v: 20,
  logo: "assets/logo/logo.png",
  flash: ["assets/flash/flash-1.png", "assets/flash/flash-2.png", "assets/flash/flash-3.png"],
  flashTotalMs: 60,
  logoMs: 2200,
  volume: { min: 0.15, max: 0.6 },
  eyes: {
    images: ["assets/eyebackground/eyese.png"],
    gapMs: [7000, 1500],
    maxAtOnce: [1, 7],
    size: [40, 150],
    opacity: [0.15, 0.9],
    lifeMs: [1250, 3000]
  },
  secret: {
    hotspots: { 0: { x: 142, y: 362, w: 92, h: 60, fit: [680, 451] } },
    start: "room1",
    rooms: {
      room1: { img: "assets/secret/secret1.png", exits: {}, text: "A bloodied sandal." }
    }
  },
  chapters: [
    { title: "Chapter 1", file: "chapters/chapter-1.html", art: "assets/eyebackground/backhillnew.jpg", audio: "assets/audio/chapter-1.mp3" },
    { title: "Chapter 2", file: "chapters/chapter-2.html", art: "assets/eyebackground/mallmed.jpg", audio: "assets/audio/chapter-2.mp3" },
    { title: "Chapter 3", file: "chapters/chapter-3.html", art: "assets/eyebackground/creepyhouse.jpg", audio: "assets/audio/chapter-3.mp3" }
  ]
};
