/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_gallery.js —— 图文列表页脚本 */

(function () {
  "use strict";

  const deng_grid = document.getElementById("deng_gallery_grid");
  const deng_toolbar = document.getElementById("deng_gallery_toolbar");
  const deng_count_box = document.getElementById("deng_gallery_count");
  const deng_api_link = document.getElementById("deng_gallery_api");
  const deng_api_endpoint = "http://localhost:9907/api/gallery";
  let deng_active_category = "";

  deng_api_link.textContent = deng_api_endpoint;
  deng_api_link.setAttribute("href", deng_api_endpoint);

  function deng_escape(deng_text) {
    return String(deng_text == null ? "" : deng_text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function deng_show_state(deng_text, deng_is_error) {
    deng_grid.innerHTML = '<div class="deng_state' + (deng_is_error ? " deng_state--err" : "") + '">' + deng_escape(deng_text) + "</div>";
  }

  function deng_render_chips(deng_categories) {
    const deng_chips = [{ deng_category: "", deng_count: null }].concat(deng_categories);
    const deng_existing = deng_toolbar.querySelectorAll(".deng_chip");
    deng_existing.forEach(function (deng_chip) {
      deng_chip.remove();
    });

    const deng_fragment = document.createDocumentFragment();
    deng_chips.forEach(function (deng_item) {
      const deng_btn = document.createElement("button");
      const deng_is_active = deng_active_category === deng_item.deng_category;
      deng_btn.type = "button";
      deng_btn.className = "deng_chip" + (deng_is_active ? " deng_chip--active" : "");
      deng_btn.textContent = deng_item.deng_category ? deng_item.deng_category + "（" + deng_item.deng_count + "）" : "全部";
      deng_btn.addEventListener("click", function () {
        deng_active_category = deng_item.deng_category;
        deng_toolbar.querySelectorAll(".deng_chip").forEach(function (deng_other) {
          deng_other.classList.remove("deng_chip--active");
        });
        deng_btn.classList.add("deng_chip--active");
        deng_load_gallery();
      });
      deng_fragment.appendChild(deng_btn);
    });
    deng_toolbar.insertBefore(deng_fragment, deng_count_box);
  }

  function deng_render_grid(deng_list) {
    if (!deng_list.length) {
      deng_show_state("该分类下暂无图文", false);
      return;
    }

    deng_grid.innerHTML = deng_list.map(function (deng_item) {
      return (
        '<article class="deng_gallery_card">' +
          '<img class="deng_gallery_card__img" src="' + deng_escape(deng_item.deng_image) + '" alt="' + deng_escape(deng_item.deng_title) + '" loading="lazy">' +
          '<div class="deng_gallery_card__body">' +
            '<h2 class="deng_gallery_card__title">' + deng_escape(deng_item.deng_title) + "</h2>" +
            '<p class="deng_gallery_card__desc">' + deng_escape(deng_item.deng_desc) + "</p>" +
            '<div class="deng_gallery_card__meta">' +
              "<span>" + deng_escape(deng_item.deng_category) + "</span>" +
              "<span>" + deng_escape(deng_item.deng_author) + "</span>" +
              "<span>点赞 " + deng_escape(deng_item.deng_like_count) + "</span>" +
              "<span>浏览 " + deng_escape(deng_item.deng_view_count) + "</span>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  async function deng_load_gallery() {
    const deng_url = "/gallery?page=1&pageSize=20" +
      (deng_active_category ? "&category=" + encodeURIComponent(deng_active_category) : "");

    deng_count_box.textContent = "加载中…";

    try {
      const deng_json = await deng_request(deng_url);
      if (deng_json.code !== 0) {
        console.error("[gallery] 接口返回失败：" + deng_json.msg, deng_json.data);
        deng_count_box.textContent = "加载失败";
        deng_show_state("接口返回失败：" + deng_json.msg, true);
        return;
      }

      const deng_data = deng_json.data;
      console.log("[gallery] 接口地址：" + deng_api_endpoint);
      console.log("[gallery] 数据总数：" + deng_data.total, deng_data.list);

      deng_count_box.textContent = "共 " + deng_data.total + " 条图文";
      deng_render_chips(deng_data.categories);
      deng_render_grid(deng_data.list);
    } catch (deng_err) {
      console.error("[gallery] 请求异常：" + deng_err.message);
      deng_count_box.textContent = "加载失败";
      deng_show_state("请求后台接口失败，请先运行 启动后台.bat：" + deng_err.message, true);
    }
  }

  deng_load_gallery();
  console.log("[gallery] 图文列表页面已加载，接口：" + deng_api_endpoint);
})();
