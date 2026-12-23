// Short 55: vì sao ngâm nước lâu, ngón tay nhăn?
window.SCENE = {
  title: ["Vì sao ngâm nước", "tay lại nhăn?"],
  look: "bath",
  start: { camera: "whole", wrinkle: 0.1, rise: -0.9 },
  steps: [
    // 1. Ngâm nước lâu, ngón tay bạn nhăn như tay ông cụ.
    { at: 0,            take: 1.5, ease: "soft", rise: 0 },
    { at: 0.1,          take: 2.6, camera: "tips" },
    { at: 0.15,         take: 2.2, wrinkle: 1 },
    // 2. Nhiều người nghĩ: da ngấm nước, nên phồng lên.
    { at: "beat2-0.1",  take: 1.4, camera: "whole" },
    { at: "soak",       take: 0.8, wet: 0.15 },
    { at: "beat2+1.3",  take: 0.9, ease: "bounce", swell: 1 },
    // 3. Nhưng người bị đứt dây thần kinh ở tay, ngâm mãi, chỗ đó vẫn trơn.
    { at: "beat2.end",  take: 0.6, swell: 0, wrinkle: 0, wet: 1 },
    { at: "beat3-0.2",  take: 0.7, nerve: 1, camera: { to: "whole", y: 0.7 } },
    { at: "cut",        take: 0.18, ease: "straight", cut: { ring: 1, pinky: 1 } },
    { at: "cut+0.6",    take: 1.0, wrinkle: { all: 1, ring: 0, pinky: 0 } },
    { at: "cut+0.7",    take: 1.3, camera: { to: "ringPinky", x: 1.05, y: 5.3, dist: 20 } },
    { at: "smooth+0.2", take: 0.6, nerve: { all: 0, ring: 0.35, pinky: 0.35 } },
    // 4. Vậy là chính cơ thể bạn làm nó nhăn.
    { at: "beat4-0.35", take: 1.2, camera: { to: "fromLeft", y: 1.4 }, nerve: 1, cut: 0 },
    { at: "body",       take: 0.7, wrinkle: 1 },
    // 5. Gặp nước, dây thần kinh ra lệnh. Mạch máu co lại. Thịt xẹp đi, kéo da lõm xuống thành rãnh.
    { at: "beat5-0.2",  take: 1.1, camera: { to: "tips", dist: 21.5, y: 4.9 }, wrinkle: 0 },
    { at: "vessel-1",   take: 0.7, vessels: 1, nerve: 0.0 },
    { at: "vessel-0.7", take: 1.2, camera: { to: "tips", dist: 18.5 } },
    { at: "vessel+0.2", take: 0.9, squeeze: 1 },
    { at: "shrink",     take: 0.8, swell: -0.3 },
    { at: "fold-0.3",   take: 1.1, wrinkle: 1 },
    { at: "fold+0.2",   take: 0.9, vessels: 0 },
    // 6. Để làm gì? Có lẽ là để bám. Ngón tay nhăn cầm đồ ướt đỡ tốn sức hơn.
    { at: "beat6-0.2",  take: 1.0, camera: { to: "tips", dist: 24 }, swell: 0, squeeze: 0 },
    { at: "grip-0.2",   take: 0.5, ease: "soft", press: 1 },
    { at: "grip+0.4",   take: 0.6, flow: 1 },
    { at: "force-0.5",  take: 1.4, camera: { to: "tips", dist: 18.5 } },
    // 7. Giống rãnh trên lốp xe. Bạn vừa ngâm tay, cơ thể đã thay lốp đi mưa.
    { at: "beat7",      take: 0, object: "tire", camera: "tire" },
    { at: "beat7+0.02", take: 1.9, camera: "tread" },
    { at: "swap-0.75",  take: 0, object: "hand", camera: { to: "tips", dist: 18 }, press: 0 },
    { at: "swap-0.7",   take: 1.6, camera: "whole" },
    { at: "end-0.75",   take: 0.7, wrinkle: 0.1, rise: -0.9, flow: 0 },   // nối về giây 0
  ],
  labels: [
    { from: "cut", until: "smooth-0.1", text: "đứt", x: 960, y: 1260, color: "red" },
    { from: "smooth", until: "beat4-0.3", text: "vẫn trơn", x: 760, y: 470, color: "yellow" },
    { from: "vessel", until: "shrink", text: "mạch máu co lại", y: 300, color: "red" },
    { from: "grip+0.6", until: "beat7-0.1", text: "nước chạy vào rãnh", y: 300, color: "blue" },
  ],
  end: "beat7.end+1.1",
};
