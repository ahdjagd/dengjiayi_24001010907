/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_ui.js —— 图标、Toast、Tab 栏、转义、日期与图片兜底 */

/* 本地 SVG 雪碧图：读取后内联到当前文档（浏览器不支持跨文档 <use> 引用） */
(function () {
  var deng_xhr = new XMLHttpRequest();
  try {
    deng_xhr.open("GET", "images/deng_icons.svg", false);
    deng_xhr.send(null);
  } catch (deng_err) {
    console.error("图标雪碧图读取失败", deng_err);
    return;
  }
  if (!deng_xhr.responseText) return;
  var deng_box = document.createElement("div");
  deng_box.id = "deng_icons_sprite";
  deng_box.setAttribute("aria-hidden", "true");
  deng_box.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  deng_box.innerHTML = deng_xhr.responseText;
  document.body.insertBefore(deng_box, document.body.firstChild);
})();

/* 把旧的外链图标引用改写为文档内引用 */
function deng_fix_icon_refs(deng_root) {
  var deng_nodes = (deng_root || document).querySelectorAll('use[href^="images/deng_icons.svg#"]');
  for (var deng_i = 0; deng_i < deng_nodes.length; deng_i += 1) {
    var deng_href = deng_nodes[deng_i].getAttribute("href");
    deng_nodes[deng_i].setAttribute("href", "#" + deng_href.split("#")[1]);
  }
}

deng_fix_icon_refs(document);

new MutationObserver(function (deng_mutations) {
  for (var deng_m = 0; deng_m < deng_mutations.length; deng_m += 1) {
    var deng_added = deng_mutations[deng_m].addedNodes;
    for (var deng_n = 0; deng_n < deng_added.length; deng_n += 1) {
      if (deng_added[deng_n].nodeType !== 1) continue;
      if (deng_added[deng_n].tagName === "use") {
        var deng_use = deng_added[deng_n];
        var deng_h = deng_use.getAttribute("href") || "";
        if (deng_h.indexOf("images/deng_icons.svg#") === 0) {
          deng_use.setAttribute("href", "#" + deng_h.split("#")[1]);
        }
      }
      deng_fix_icon_refs(deng_added[deng_n]);
    }
  }
}).observe(document.body, { childList: true, subtree: true });

/* 本地 SVG 雪碧图图标 */
function deng_icon(deng_name, deng_extra) {
  return '<svg class="deng_icon ' + (deng_extra || "") + '" aria-hidden="true"><use href="#i-' + deng_name + '"></use></svg>';
}

/* HTML 转义 */
function deng_esc(deng_text) {
  return String(deng_text == null ? "" : deng_text).replace(/[&<>"']/g, function (deng_ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[deng_ch];
  });
}

/* Toast 提示 */
let deng_toast_timer = null;
function deng_toast(deng_msg, deng_type) {
  let deng_el = document.querySelector(".deng_toast");
  if (!deng_el) {
    deng_el = document.createElement("div");
    document.body.appendChild(deng_el);
  }
  deng_el.className = "deng_toast" + (deng_type === "error" ? " deng_toast--error" : "");
  deng_el.textContent = deng_msg;
  requestAnimationFrame(function () {
    deng_el.classList.add("is_show");
  });
  clearTimeout(deng_toast_timer);
  deng_toast_timer = setTimeout(function () {
    deng_el.classList.remove("is_show");
  }, 2400);
}

/* 图片加载失败时替换为纸质占位图 */
function deng_img_error(deng_img) {
  const deng_title = deng_img.getAttribute("data-title") || "书";
  const deng_char = deng_title.slice(0, 1);
  const deng_svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#e8dcc4"/><stop offset="1" stop-color="#cbb894"/>' +
    "</linearGradient></defs>" +
    '<rect width="300" height="400" fill="url(#g)"/>' +
    '<text x="150" y="215" font-size="84" font-family="serif" fill="#8c7b5f" text-anchor="middle" opacity="0.5">' +
    deng_char +
    "</text></svg>";
  deng_img.onerror = null;
  deng_img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(deng_svg);
}

/* 日期显示 */
function deng_fmt_date(deng_date) {
  return String(deng_date || "").slice(0, 10).replace(/-/g, ".");
}

function deng_date_range(deng_start, deng_end) {
  return deng_fmt_date(deng_start) + " — " + deng_fmt_date(deng_end);
}

/* 展览状态文案 */
function deng_status_text(deng_status) {
  const deng_map = { ongoing: "正在展出", upcoming: "即将开展", ended: "已结束" };
  return deng_map[deng_status] || deng_status;
}

/* 票价文案 */
function deng_price_text(deng_price) {
  const deng_num = Number(deng_price);
  return deng_num > 0 ? "￥" + deng_num.toFixed(0) + " 起" : "免费入场";
}

/* 评分星 */
function deng_stars(deng_rating) {
  let deng_html = '<span class="deng_stars">';
  for (let deng_i = 1; deng_i <= 5; deng_i += 1) {
    deng_html += '<svg class="deng_icon' + (deng_i > deng_rating ? " is_off" : "") + '" aria-hidden="true"><use href="#i-star"></use></svg>';
  }
  return deng_html + "</span>";
}

/* 挂载底部 Tab 栏 */
function deng_mount_tabbar(deng_active) {
  const deng_items = [
    ["home", "首页", "index.html"],
    ["exhibition", "展览", "deng_exhibition_list.html"],
    ["book", "展品", "deng_exhibit_list.html"],
    ["spark", "荐书", "deng_ai.html"],
    ["user", "我的", "deng_profile.html"]
  ];
  const deng_nav = document.createElement("nav");
  deng_nav.className = "deng_tabbar";
  deng_nav.innerHTML = deng_items
    .map(function (deng_item) {
      const deng_on = deng_item[0] === deng_active ? " is_active" : "";
      return (
        '<a class="deng_tabbar__item' + deng_on + '" href="' + deng_item[2] + '">' +
        deng_icon(deng_item[0]) +
        "<span>" + deng_item[1] + "</span></a>"
      );
    })
    .join("");
  document.body.appendChild(deng_nav);
}

/* 骨架屏：列表卡片 */
function deng_skeleton_cards(deng_count) {
  let deng_html = "";
  for (let deng_i = 0; deng_i < deng_count; deng_i += 1) {
    deng_html += '<div class="deng_skeleton deng_skeleton-card"></div>';
  }
  return deng_html;
}

/* 空状态 */
function deng_empty(deng_text) {
  return '<div class="deng_empty"><div class="deng_empty__mark">书</div><div class="deng_empty__text">' +
    deng_esc(deng_text || "暂无内容") + "</div></div>";
}

/* 前往登录，携带回跳地址 */
function deng_go_login() {
  location.href = "deng_login.html?redirect=" + encodeURIComponent(deng_current_page());
}
