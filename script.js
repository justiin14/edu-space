
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let w, h, flakes = [], frame;
const count = Math.min(180, Math.floor(innerWidth * innerHeight / 8000));

function resize() {
  w = innerWidth;
  h = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 3 + 2,
    speed: Math.random() * 1.2 + 0.5,
    wind: Math.random() * 0.8 - 0.4,
    opacity: Math.random() * 0.6 + 0.3
  }));
}

function animate() {
  ctx.clearRect(0, 0, w, h);

  flakes.forEach(f => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(242, 242, 242,${f.opacity})`;
    ctx.shadowBlur = 4;
    ctx.shadowColor = "#ffffff";
    ctx.fill();

    f.y += f.speed;
    f.x += f.wind;

    if (f.y > h) {
      f.y = -5;
      f.x = Math.random() * w;
    }
    if (f.x > w) f.x = 0;
    if (f.x < 0) f.x = w;
  });

  frame = requestAnimationFrame(animate);
}

function start() {
  if (!frame) animate();
}

function stop() {
  cancelAnimationFrame(frame);
  frame = null;
}

resize();
start();

window.addEventListener("resize", resize);

document.addEventListener("visibilitychange", () => {
  document.hidden ? stop() : start();
});


const menuBtn = document.getElementById("menuBtn");


if (menuBtn) {

  menuBtn.addEventListener("click", () => {

    const nav = document.querySelector(".nav nav");

    nav.style.display =
      nav.style.display === "flex"
        ? "none"
        : "flex";

    nav.style.position = "absolute";
    nav.style.top = "76px";
    nav.style.left = "0";
    nav.style.right = "0";
    nav.style.padding = "20px";
    nav.style.background = "#fff";
    nav.style.flexDirection = "column";
    nav.style.boxShadow = "0 10px 25px #0001";
  });
}
