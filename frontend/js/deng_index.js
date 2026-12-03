/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_index.js —— 首页初始化脚本 */

(function () {
  "use strict";

  const deng_student = "邓嘉毅 24001010907";
  const deng_year_el = document.getElementById("deng_year");
  if (deng_year_el) {
    deng_year_el.textContent = new Date().getFullYear();
  }

  const deng_nav_links = document.querySelectorAll(".deng_nav__grid a.deng_card");
  console.log("[deng_index] 页面加载完成 | 作者：" + deng_student);
  console.log("[deng_index] 可访问页面数：" + deng_nav_links.length);
  deng_nav_links.forEach(function (deng_link) {
    console.log("[deng_index] 页面入口：" + deng_link.getAttribute("href"));
  });
})();
