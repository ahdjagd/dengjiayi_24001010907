/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibition_list.js —— 展览列表：状态 Tab、分类筛选、防抖搜索与滚动加载 */

(function () {
  const deng_list = document.getElementById("deng_list");
  const deng_more = document.getElementById("deng_more");
  const deng_total = document.getElementById("deng_total");
  const deng_filter_text = document.getElementById("deng_filter_text");
  const deng_tabs = document.getElementById("deng_status_tabs");
  const deng_chips = document.getElementById("deng_category_chips");
  const deng_keyword = document.getElementById("deng_keyword");

  const deng_params = new URLSearchParams(location.search);
  const deng_state = {
    status: deng_params.get("status") || "",
    category: deng_params.get("category") || "",
    keyword: deng_params.get("keyword") || "",
    page: 1,
    pageSize: 6,
    total: 0,
    hasMore: false,
    loading: false,
    categoriesReady: false
  };

  deng_keyword.value = deng_state.keyword;

  function deng_sync_tabs() {
    Array.prototype.forEach.call(deng_tabs.children, function (deng_btn) {
      deng_btn.classList.toggle("is_active", deng_btn.getAttribute("data-status") === deng_state.status);
    });
  }

  function deng_render_tabs(deng_counts) {
    if (!deng_counts) {
      return;
    }
    const deng_map = { "": "全部", ongoing: "正在展出", upcoming: "即将开展", ended: "已结束" };
    Array.prototype.forEach.call(deng_tabs.children, function (deng_btn) {
      const deng_key = deng_btn.getAttribute("data-status");
      deng_btn.textContent = deng_map[deng_key] + " " + (deng_counts[deng_key || "all"] || 0);
    });
    deng_sync_tabs();
  }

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
    if (deng_state.keyword) {
      deng_parts.push("“" + deng_state.keyword + "”");
    }
    deng_filter_text.textContent = deng_parts.join(" · ");
  }

  function deng_card_html(deng_item) {
    return (
      '<a class="deng_exrow" href="deng_exhibition_detail.html?id=' + deng_item.deng_id + '">' +
      '<div class="deng_exrow__media">' +
      '<img src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
      '<span class="deng_exrow__state">' + deng_status_text(deng_item.deng_status) + "</span></div>" +
      '<div class="deng_exrow__body">' +
      '<h3 class="deng_exrow__title deng_clamp2">' + deng_esc(deng_item.deng_title) + "</h3>" +
      '<p class="deng_exrow__sub deng_clamp1">' + deng_esc(deng_item.deng_subtitle) + "</p>" +
      '<div class="deng_exrow__meta">' +
      "<span>" + deng_icon("location") + deng_esc(deng_item.deng_city) + " · " + deng_esc(deng_item.deng_venue) + "</span>" +
      "<span>" + deng_icon("calendar") + deng_date_range(deng_item.deng_start_date, deng_item.deng_end_date) + "</span>" +
      "</div>" +
      '<div class="deng_exrow__foot">' +
      '<span class="deng_badge deng_badge--' + deng_item.deng_status + '">' + deng_status_text(deng_item.deng_status) + "</span>" +
      '<span class="deng_muted" style="font-size:10px;">' + deng_item.deng_view_count + " 次浏览</span>" +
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
      deng_list.innerHTML = deng_skeleton_cards(3);
      deng_total.textContent = "正在加载…";
    }

    const deng_res = await deng_request(
      "/exhibitions" + deng_query({
        status: deng_state.status,
        category: deng_state.category,
        keyword: deng_state.keyword,
        page: deng_state.page,
        pageSize: deng_state.pageSize
      })
    );
    deng_state.loading = false;

    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "展览加载失败", "error");
      if (deng_reset) {
        deng_list.innerHTML = deng_empty("展览加载失败，请稍后重试");
      }
      return;
    }

    const deng_data = deng_res.data;
    deng_state.total = deng_data.total;
    deng_state.hasMore = deng_data.hasMore;
    deng_render_tabs(deng_data.statusCounts);
    deng_render_chips(deng_data.categories);
    deng_render_filter_text();

    const deng_html = deng_data.list.map(deng_card_html).join("");
    if (deng_reset) {
      deng_list.innerHTML = deng_html || deng_empty("没有符合条件展览");
    } else {
      deng_list.insertAdjacentHTML("beforeend", deng_html);
    }

    deng_total.textContent = "共 " + deng_state.total + " 场展览";
    deng_more.classList.toggle("deng_hidden", !deng_state.hasMore);
  }

  /* 状态 Tab */
  deng_tabs.addEventListener("click", function (deng_event) {
    const deng_btn = deng_event.target.closest(".deng_tab");
    if (!deng_btn) {
      return;
    }
    deng_state.status = deng_btn.getAttribute("data-status");
    deng_sync_tabs();
    deng_load(true);
  });

  /* 防抖搜索 */
  let deng_timer = null;
  deng_keyword.addEventListener("input", function () {
    clearTimeout(deng_timer);
    deng_timer = setTimeout(function () {
      deng_state.keyword = deng_keyword.value.trim();
      deng_load(true);
    }, 350);
  });

  /* 加载更多 + 滚动触发 */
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

  deng_mount_tabbar("exhibition");
  deng_sync_tabs();
  deng_load(true);
})();
