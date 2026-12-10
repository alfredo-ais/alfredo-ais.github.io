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
    sayMs: 2600,
    phrase: "SAVE ME",
    hotspots: {
      0: { x: 142, y: 362, w: 92, h: 60, fit: [680, 451], say: ["A bloodied sandal."] },
       1: { x: 214, y: 12, w: 82, h: 40, fit: [512, 512], pos: [.5, .05], say: ["A vent."] },
      2: { x: 600, y: 300, w: 100, h: 130, fit: [736, 552], say: ["Secret three."] }
    },
    start: "room1",
    rooms: {
      room1: { img: "assets/secret/room1.png", exits: { right: "room2" } },
      room2: { img: "assets/secret/room2.png", exits: { left: "room1", down: "room3" } },
      room3: { img: "assets/secret/room3.png", exits: { up: "room2" }, text: "" }
    }
  },
  chapters: [
    { title: "Chapter 1", file: "chapters/chapter-1.html", art: "assets/eyebackground/backhillnew.jpg", audio: "assets/audio/chapter-1.mp3" },
    { title: "Chapter 2", file: "chapters/chapter-2.html", art: "assets/eyebackground/hallway.jpg", pos: "50% 5%", dark: 0.1, audio: "assets/audio/chapter-2.mp3" },
    { title: "Chapter 3", file: "chapters/chapter-3.html", art: "assets/eyebackground/house.jpg", dark: 0.15, audio: "assets/audio/chapter-3.mp3" }
  ]
};
