// Hình của video. Hướng dẫn từng nút: KIT-3D.md
window.SCENE = {
  title: ["Vì sao một ngón", "không nhăn?"],
  look: "bath",
  start: { camera: "whole", wrinkle: 0 },
  steps: [
    { at: 0,          take: 2,   camera: "tips" },
    { at: "wrinkle",  take: 1.2, wrinkle: { all: 1, ring: 0 } },
    { at: "smooth",   take: 0.6, glow: { ring: 1 } },
    { at: "beat2.end", take: 1, camera: "whole" },
  ],
  labels: [ { from: "smooth", text: "vẫn trơn", x: 700, y: 440, color: "yellow" } ],
};
