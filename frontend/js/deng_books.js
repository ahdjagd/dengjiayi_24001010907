/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_books.js —— 图书列表页脚本 */

(function () {
  "use strict";

  const deng_grid = document.getElementById("deng_book_grid");
  const deng_toolbar = document.getElementById("deng_book_toolbar");
  const deng_count_box = document.getElementById("deng_book_count");
  const deng_keyword_input = document.getElementById("deng_book_keyword");
  const deng_search_btn = document.getElementById("deng_book_search");
  const deng_api_link = document.getElementById("deng_book_api");
  const deng_api_endpoint = "http://localhost:9907/api/books";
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
    deng_toolbar.querySelectorAll(".deng_chip").forEach(function (deng_chip) {
      deng_chip.remove();
    });

    const deng_fragment = document.createDocumentFragment();
    deng_chips.forEach(function (deng_item) {
      const deng_btn = document.createElement("button");
      deng_btn.type = "button";
      deng_btn.className = "deng_chip" + (deng_active_category === deng_item.deng_category ? " deng_chip--active" : "");
      deng_btn.textContent = deng_item.deng_category ? deng_item.deng_category + "（" + deng_item.deng_count + "）" : "全部";
      deng_btn.addEventListener("click", function () {
        deng_active_category = deng_item.deng_category;
        deng_toolbar.querySelectorAll(".deng_chip").forEach(function (deng_other) {
          deng_other.classList.remove("deng_chip--active");
        });
        deng_btn.classList.add("deng_chip--active");
        deng_load_books();
      });
      deng_fragment.appendChild(deng_btn);
    });
    deng_toolbar.insertBefore(deng_fragment, deng_keyword_input);
  }

  function deng_render_grid(deng_list) {
    if (!deng_list.length) {
      deng_show_state("没有匹配的图书，换个关键字或分类试试", false);
      return;
    }

    deng_grid.innerHTML = deng_list.map(function (deng_book) {
      const deng_available = Number(deng_book.deng_stock) > 0;
      return (
        '<article class="deng_book_card">' +
          '<div class="deng_book_card__top">' +
            '<h2 class="deng_book_card__title">' + deng_escape(deng_book.deng_title) + "</h2>" +
            '<span class="deng_stock ' + (deng_available ? "deng_stock--ok" : "deng_stock--out") + '">' +
              (deng_available ? "可借 " + deng_escape(deng_book.deng_stock) + " 本" : "已借完") +
            "</span>" +
          "</div>" +
          '<p class="deng_book_card__author">' + deng_escape(deng_book.deng_author) + "</p>" +
          '<p class="deng_book_card__summary">' + deng_escape(deng_book.deng_summary) + "</p>" +
          '<div class="deng_book_card__meta">' +
            "<span>分类：" + deng_escape(deng_book.deng_category) + "</span>" +
            "<span>出版社：" + deng_escape(deng_book.deng_publisher) + "</span>" +
            "<span>出版年份：" + deng_escape(deng_book.deng_publish_year) + "</span>" +
            "<span>定价：￥" + deng_escape(deng_book.deng_price) + "</span>" +
            "<span>馆藏：" + deng_escape(deng_book.deng_stock) + " / " + deng_escape(deng_book.deng_total) + "</span>" +
            "<span>借阅次数：" + deng_escape(deng_book.deng_borrow_count) + "</span>" +
            "<span>位置：" + deng_escape(deng_book.deng_location) + "</span>" +
            "<span>ISBN：" + deng_escape(deng_book.deng_isbn) + "</span>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  async function deng_load_books() {
    const deng_keyword = deng_keyword_input.value.trim();
    const deng_url = "/books?page=1&pageSize=20" +
      (deng_keyword ? "&keyword=" + encodeURIComponent(deng_keyword) : "") +
      (deng_active_category ? "&category=" + encodeURIComponent(deng_active_category) : "");

    deng_count_box.textContent = "加载中…";
    deng_search_btn.disabled = true;

    try {
      const deng_json = await deng_request(deng_url);
      if (deng_json.code !== 0) {
        console.error("[book] 接口返回失败：" + deng_json.msg, deng_json.data);
        deng_count_box.textContent = "加载失败";
        deng_show_state("接口返回失败：" + deng_json.msg, true);
        return;
      }

      const deng_data = deng_json.data;
      console.log("[book] 接口地址：" + deng_api_endpoint);
      console.log("[book] 数据总数：" + deng_data.total, deng_data.list);

      deng_count_box.textContent = "共 " + deng_data.total + " 种图书";
      deng_render_chips(deng_data.categories);
      deng_render_grid(deng_data.list);
    } catch (deng_err) {
      console.error("[book] 请求异常：" + deng_err.message);
      deng_count_box.textContent = "加载失败";
      deng_show_state("请求后台接口失败，请先启动后台：" + deng_err.message, true);
    } finally {
      deng_search_btn.disabled = false;
    }
  }

  deng_search_btn.addEventListener("click", deng_load_books);
  deng_keyword_input.addEventListener("keydown", function (deng_event) {
    if (deng_event.key === "Enter") {
      deng_load_books();
    }
  });

  deng_load_books();
  console.log("[book] 图书列表页面已加载，接口：" + deng_api_endpoint);
})();
