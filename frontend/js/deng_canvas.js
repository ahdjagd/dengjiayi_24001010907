/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_canvas.js —— 首页背景 canvas 动画：漂浮书页 + 连线粒子 */

(function () {
  "use strict";

  const deng_canvas = document.getElementById("deng_canvas_bg");
  if (!deng_canvas) {
    console.error("[deng_canvas] 未找到 canvas 元素 #deng_canvas_bg");
    return;
  }

  const deng_ctx = deng_canvas.getContext("2d");
  const deng_link_distance = 150;
  let deng_particles = [];
  let deng_books = [];
  let deng_width = 0;
  let deng_height = 0;
  let deng_raf_id = 0;

  function deng_rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function deng_create_particles() {
    const deng_count = Math.min(90, Math.max(28, Math.round((deng_width * deng_height) / 24000)));
    deng_particles = [];
    for (let i = 0; i < deng_count; i++) {
      deng_particles.push({
        x: Math.random() * deng_width,
        y: Math.random() * deng_height,
        vx: deng_rand(-0.18, 0.18),
        vy: deng_rand(-0.18, 0.18),
        r: deng_rand(0.7, 1.9),
        a: deng_rand(0.18, 0.6)
      });
    }
  }

  function deng_create_books() {
    const deng_count = deng_width < 720 ? 5 : 9;
    deng_books = [];
    for (let i = 0; i < deng_count; i++) {
      deng_books.push({
        x: Math.random() * deng_width,
        y: deng_rand(0, deng_height),
        w: deng_rand(16, 34),
        h: deng_rand(40, 86),
        angle: deng_rand(-0.45, 0.45),
        speed: deng_rand(0.12, 0.42),
        sway: deng_rand(0.002, 0.006),
        phase: Math.random() * Math.PI * 2,
        a: deng_rand(0.05, 0.16),
        gold: Math.random() > 0.45
      });
    }
  }

  function deng_resize() {
    const deng_dpr = Math.min(window.devicePixelRatio || 1, 2);
    deng_width = window.innerWidth;
    deng_height = window.innerHeight;
    deng_canvas.width = Math.round(deng_width * deng_dpr);
    deng_canvas.height = Math.round(deng_height * deng_dpr);
    deng_ctx.setTransform(deng_dpr, 0, 0, deng_dpr, 0, 0);
    deng_create_particles();
    deng_create_books();
  }

  function deng_draw_books(deng_time) {
    deng_books.forEach(function (deng_book) {
      deng_book.y -= deng_book.speed;
      if (deng_book.y < -120) {
        deng_book.y = deng_height + 120;
        deng_book.x = Math.random() * deng_width;
      }

      const deng_offset_x = Math.sin(deng_time * deng_book.sway + deng_book.phase) * 18;

      deng_ctx.save();
      deng_ctx.translate(deng_book.x + deng_offset_x, deng_book.y);
      deng_ctx.rotate(deng_book.angle);
      deng_ctx.globalAlpha = deng_book.a;
      deng_ctx.strokeStyle = deng_book.gold ? "#e0b87b" : "#8fb4e8";
      deng_ctx.lineWidth = 1;
      deng_ctx.strokeRect(-deng_book.w / 2, -deng_book.h / 2, deng_book.w, deng_book.h);
      deng_ctx.beginPath();
      deng_ctx.moveTo(-deng_book.w / 2 + 4, -deng_book.h / 2 + 8);
      deng_ctx.lineTo(-deng_book.w / 2 + 4, deng_book.h / 2 - 8);
      deng_ctx.stroke();
      deng_ctx.restore();
    });
    deng_ctx.globalAlpha = 1;
  }

  function deng_draw_particles() {
    for (let i = 0; i < deng_particles.length; i++) {
      const deng_p = deng_particles[i];
      deng_p.x += deng_p.vx;
      deng_p.y += deng_p.vy;

      if (deng_p.x < -20) deng_p.x = deng_width + 20;
      if (deng_p.x > deng_width + 20) deng_p.x = -20;
      if (deng_p.y < -20) deng_p.y = deng_height + 20;
      if (deng_p.y > deng_height + 20) deng_p.y = -20;

      deng_ctx.beginPath();
      deng_ctx.arc(deng_p.x, deng_p.y, deng_p.r, 0, Math.PI * 2);
      deng_ctx.fillStyle = "rgba(224, 184, 123, " + deng_p.a + ")";
      deng_ctx.fill();

      for (let j = i + 1; j < deng_particles.length; j++) {
        const deng_q = deng_particles[j];
        const deng_dx = deng_p.x - deng_q.x;
        const deng_dy = deng_p.y - deng_q.y;
        const deng_dist = Math.sqrt(deng_dx * deng_dx + deng_dy * deng_dy);
        if (deng_dist < deng_link_distance) {
          deng_ctx.beginPath();
          deng_ctx.moveTo(deng_p.x, deng_p.y);
          deng_ctx.lineTo(deng_q.x, deng_q.y);
          deng_ctx.strokeStyle = "rgba(143, 180, 232, " + (0.16 * (1 - deng_dist / deng_link_distance)) + ")";
          deng_ctx.lineWidth = 0.7;
          deng_ctx.stroke();
        }
      }
    }
  }

  function deng_loop(deng_time) {
    deng_ctx.clearRect(0, 0, deng_width, deng_height);
    deng_draw_books(deng_time);
    deng_draw_particles();
    deng_raf_id = window.requestAnimationFrame(deng_loop);
  }

  function deng_resize_debounce() {
    window.clearTimeout(deng_resize_debounce.deng_timer);
    deng_resize_debounce.deng_timer = window.setTimeout(deng_resize, 180);
  }

  window.addEventListener("resize", deng_resize_debounce);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      window.cancelAnimationFrame(deng_raf_id);
    } else {
      deng_raf_id = window.requestAnimationFrame(deng_loop);
    }
  });

  deng_resize();
  deng_raf_id = window.requestAnimationFrame(deng_loop);
  console.log("[deng_canvas] 背景动画已启动，粒子数：" + deng_particles.length);
})();
