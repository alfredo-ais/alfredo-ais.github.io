const IMG = [
    "assets/background/chapter-1.jpg",
    "assets/background/chapter-2.jpg",
    "assets/background/chapter-3.jpg",
    "assets/background/chapter-4.jpg",
    "assets/background/chapter-5.jpg",
  ],
  EYE = "assets/background/eye.png",
  CASS = "assets/background/watcherv1.jpg",
  SECRET_IMG = "assets/background/secret.jpg",
  STATIC = [0, 0, 0.05, 0.2, 0.55],
  N = 5,
  DARK = [0, 0.04, 0.08, 0.14, 0.2],
  CARD = [
    ["hsl(40 40% 95%/.93)", "hsl(30 25% 14%)"],
    ["hsl(40 35% 88%/.93)", "hsl(30 25% 14%)"],
    ["hsl(30 15% 12%/.9)", "#f3ead2"],
    ["hsl(30 12% 9%/.9)", "#e9dfc4"],
    ["hsl(0 0% 6%/.9)", "#d9d2c0"],
  ],
  $ = (s) => document.querySelector(s),
  L = (r, t) => r[0] + (r[1] - r[0]) * t;
let timer;
const MUSIC = [
  "assets/audio/chapter-4 (2).mp3",
  "assets/audio/chapter-5 (2).mp3",
  "assets/audio/chapter-1.mp3",
  "assets/audio/chapter-2.mp3",
  "assets/audio/chapter-3.mp3",
  "assets/audio/save-them-creepy.mp3",
];
