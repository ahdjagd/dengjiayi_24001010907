/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_canvas.js —— 纸张微粒背景动画（低透明度、轻量、尊重减弱动效设置） */

(function () {
  const deng_canvas = document.getElementById("deng_canvas");
  if (!deng_canvas) {
    return;
  }
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    deng_canvas.style.display = "none";
    return;
  }

  const deng_ctx = deng_canvas.getContext("2d");
  let deng_w = 0;
  let deng_h = 0;
  let deng_parts = [];

  function deng_init_parts() {
    const deng_count = Math.min(54, Math.max(24, Math.round(deng_w / 8)));
    deng_parts = [];
    for (let deng_i = 0; deng_i < deng_count; deng_i += 1) {
      deng_parts.push({
        x: Math.random() * deng_w,
        y: Math.random() * deng_h,
        r: Math.random() * 1.5 + 0.5,
        vy: -(Math.random() * 0.16 + 0.04),
        vx: (Math.random() - 0.5) * 0.07,
        a: Math.random() * 0.16 + 0.05,
        c: Math.random() < 0.26 ? "176,58,46" : "122,102,72"
      });
    }
  }

  function deng_resize() {
    const deng_ratio = Math.min(window.devicePixelRatio || 1, 2);
    const deng_rect = deng_canvas.getBoundingClientRect();
    deng_w = deng_rect.width;
    deng_h = Math.max(deng_rect.height, window.innerHeight);
    deng_canvas.width = Math.round(deng_w * deng_ratio);
    deng_canvas.height = Math.round(deng_h * deng_ratio);
    deng_ctx.setTransform(deng_ratio, 0, 0, deng_ratio, 0, 0);
    deng_init_parts();
  }

  function deng_draw() {
    deng_ctx.clearRect(0, 0, deng_w, deng_h);
    for (let deng_i = 0; deng_i < deng_parts.length; deng_i += 1) {
      const deng_p = deng_parts[deng_i];
      deng_p.x += deng_p.vx;
      deng_p.y += deng_p.vy;
      if (deng_p.y < -4) {
        deng_p.y = deng_h + 4;
        deng_p.x = Math.random() * deng_w;
      }
      if (deng_p.x < -4) {
        deng_p.x = deng_w + 4;
      }
      if (deng_p.x > deng_w + 4) {
        deng_p.x = -4;
      }
      deng_ctx.beginPath();
      deng_ctx.arc(deng_p.x, deng_p.y, deng_p.r, 0, Math.PI * 2);
      deng_ctx.fillStyle = "rgba(" + deng_p.c + "," + deng_p.a + ")";
      deng_ctx.fill();
    }
    requestAnimationFrame(deng_draw);
  }

  window.addEventListener("resize", deng_resize);
  deng_resize();
  deng_draw();
})();
