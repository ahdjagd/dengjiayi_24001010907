/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibit_list.js —— 展品列表：分类、搜索、精选/指定展览筛选与滚动加载 */

(function () {
  const deng_list = document.getElementById("deng_list");
  const deng_more = document.getElementById("deng_more");
  const deng_total = document.getElementById("deng_total");
  const deng_filter_text = document.getElementById("deng_filter_text");
  const deng_chips = document.getElementById("deng_category_chips");
  const deng_keyword = document.getElementById("deng_keyword");

  const deng_params = new URLSearchParams(location.search);
  const deng_state = {
    category: deng_params.get("category") || "",
    keyword: deng_params.get("keyword") || "",
    exhibitionId: deng_params.get("exhibitionId") || "",
    featured: deng_params.get("featured") || "",
    page: 1,
    pageSize: 10,
    total: 0,
    hasMore: false,
    loading: false,
    categoriesReady: false
  };

  deng_keyword.value = deng_state.keyword;

  function deng_render_chips(deng_categories) {
    if (deng_state.categoriesReady || !deng_categories) {
      return;
    }
    deng_state.categoriesReady = true;
    let deng_html = '<button class="deng_chip' + (deng_state.category ? "" : " is_active") +
      '" type="button" data-category="">全部</button>';
    deng_html += deng_categories
      .map(function (deng_item) {
        return '<button class="deng_chip' + (deng_state.category === deng_item.deng_category ? " is_active" : "") +
          '" type="button" data-category="' + deng_esc(deng_item.deng_category) + '">' +
          deng_esc(deng_item.deng_category) + "<small>" + deng_item.deng_count + "</small></button>";
      })
      .join("");
    deng_chips.innerHTML = deng_html;

    deng_chips.addEventListener("click", function (deng_event) {
      const deng_btn = deng_event.target.closest(".deng_chip");
      if (!deng_btn) {
        return;
      }
      deng_state.category = deng_btn.getAttribute("data-category");
      Array.prototype.forEach.call(deng_chips.children, function (deng_node) {
        deng_node.classList.toggle("is_active", deng_node === deng_btn);
      });
      deng_load(true);
    });
  }

  function deng_render_filter_text() {
    const deng_parts = [];
    if (deng_state.category) {
      deng_parts.push(deng_state.category);
    }
    if (deng_state.featured) {
      deng_parts.push("精选展品");
    }
    if (deng_state.exhibitionId) {
      deng_parts.push("指定展览");
    }
    if (deng_state.keyword) {
      deng_parts.push("“" + deng_state.keyword + "”");
    }
    deng_filter_text.textContent = deng_parts.join(" · ");
  }

  function deng_card_html(deng_item) {
    return (
      '<a class="deng_bookcard" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">' +
      '<div class="deng_bookcard__cover">' +
      '<img src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
      (deng_item.deng_is_featured ? '<span class="deng_bookcard__badge">精选</span>' : "") +
      "</div>" +
      '<div class="deng_bookcard__body">' +
      '<h3 class="deng_bookcard__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</h3>" +
      '<p class="deng_bookcard__author deng_clamp1">' + deng_esc(deng_item.deng_author) + "</p>" +
      '<div class="deng_bookcard__foot">' +
      '<span class="deng_bookcard__price"><small>￥</small>' + Number(deng_item.deng_price).toFixed(0) + "</span>" +
      '<span class="deng_badge deng_badge--ink">' + deng_esc(deng_item.deng_category) + "</span>" +
      "</div></div></a>"
    );
  }

  async function deng_load(deng_reset) {
    if (deng_state.loading) {
      return;
    }
    deng_state.loading = true;
    if (deng_reset) {
      deng_state.page = 1;
      deng_list.innerHTML = deng_skeleton_cards(4);
      deng_total.textContent = "正在加载…";
    }

    const deng_res = await deng_request(
      "/exhibits" + deng_query({
        category: deng_state.category,
        keyword: deng_state.keyword,
        exhibitionId: deng_state.exhibitionId,
        featured: deng_state.featured,
        page: deng_state.page,
        pageSize: deng_state.pageSize
      })
    );
    deng_state.loading = false;

    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "展品加载失败", "error");
      if (deng_reset) {
        deng_list.innerHTML = deng_empty("展品加载失败，请稍后重试");
      }
      return;
    }

    const deng_data = deng_res.data;
    deng_state.total = deng_data.total;
    deng_state.hasMore = deng_data.hasMore;
    deng_render_chips(deng_data.categories);
    deng_render_filter_text();

    const deng_html = deng_data.list.map(deng_card_html).join("");
    if (deng_reset) {
      deng_list.innerHTML = deng_html || deng_empty("没有符合条件的展品");
    } else {
      deng_list.insertAdjacentHTML("beforeend", deng_html);
    }

    deng_total.textContent = "共 " + deng_state.total + " 件展品";
    deng_more.classList.toggle("deng_hidden", !deng_state.hasMore);
  }

  let deng_timer = null;
  deng_keyword.addEventListener("input", function () {
    clearTimeout(deng_timer);
    deng_timer = setTimeout(function () {
      deng_state.keyword = deng_keyword.value.trim();
      deng_load(true);
    }, 350);
  });

  deng_more.addEventListener("click", function () {
    if (!deng_state.hasMore || deng_state.loading) {
      return;
    }
    deng_state.page += 1;
    deng_load(false);
  });

  let deng_scroll_lock = false;
  window.addEventListener("scroll", function () {
    if (deng_scroll_lock || !deng_state.hasMore || deng_state.loading) {
      return;
    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 240) {
      deng_scroll_lock = true;
      deng_state.page += 1;
      deng_load(false);
      setTimeout(function () {
        deng_scroll_lock = false;
      }, 600);
    }
  });

  /* 指定展览筛选提示可移除 */
  if (deng_state.exhibitionId) {
    const deng_bar = document.querySelector(".deng_resultbar");
    const deng_clear = document.createElement("button");
    deng_clear.type = "button";
    deng_clear.className = "deng_chip";
    deng_clear.style.marginLeft = "6px";
    deng_clear.textContent = "清除展览筛选";
    deng_clear.addEventListener("click", function () {
      deng_state.exhibitionId = "";
      deng_load(true);
      deng_clear.remove();
    });
    deng_bar.appendChild(deng_clear);
  }

  deng_mount_tabbar("book");
  deng_load(true);
})();
