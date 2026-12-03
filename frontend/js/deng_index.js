/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_index.js —— 首页数据渲染、轮播自动播放与防抖即时搜索 */

(function () {
  const deng_track = document.getElementById("deng_banner_track");
  const deng_dots = document.getElementById("deng_banner_dots");
  const deng_cat_grid = document.getElementById("deng_category_grid");
  const deng_ongoing = document.getElementById("deng_ongoing_rail");
  const deng_featured = document.getElementById("deng_featured_grid");
  const deng_input = document.getElementById("deng_search_input");
  const deng_panel = document.getElementById("deng_search_panel");
  const deng_clear = document.getElementById("deng_search_clear");

  let deng_slide_count = 0;
  let deng_slide_index = 0;
  let deng_auto_timer = null;
  let deng_search_timer = null;
  let deng_search_seq = 0;

  /* ---------- 首页数据 ---------- */
  async function deng_load_home() {
    deng_featured.innerHTML = deng_skeleton_cards(2);
    const deng_res = await deng_request("/home");
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "首页数据加载失败", "error");
      deng_ongoing.innerHTML = deng_empty("展览数据暂时不可用");
      deng_featured.innerHTML = deng_empty("展品数据暂时不可用");
      return;
    }

    const deng_data = deng_res.data;
    deng_render_stats(deng_data.stats);
    deng_render_banners(deng_data.banners || []);
    deng_render_categories(deng_data.categories || []);
    deng_render_ongoing(deng_data.ongoing || []);
    deng_render_featured(deng_data.featured || []);
  }

  function deng_render_stats(deng_stats) {
    if (!deng_stats) {
      return;
    }
    document.getElementById("deng_stat_exhibition").innerHTML = deng_stats.exhibitionTotal + "<small>场</small>";
    document.getElementById("deng_stat_exhibit").innerHTML = deng_stats.exhibitTotal + "<small>本</small>";
    document.getElementById("deng_stat_comment").innerHTML = deng_stats.commentTotal + "<small>条</small>";
  }

  /* ---------- 轮播 ---------- */
  function deng_render_banners(deng_list) {
    if (!deng_list.length) {
      deng_track.innerHTML = '<div class="deng_slide"><div class="deng_empty">暂无正在展出的展览</div></div>';
      return;
    }
    deng_track.innerHTML = deng_list
      .map(function (deng_item, deng_i) {
        return (
          '<a class="deng_slide" href="deng_exhibition_detail.html?id=' + deng_item.deng_id + '">' +
          '<img src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
          ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)"' +
          ' loading="' + (deng_i === 0 ? "eager" : "lazy") + '">' +
          '<div class="deng_slide__mask"></div>' +
          '<div class="deng_slide__body">' +
          '<span class="deng_slide__date">' + deng_icon("calendar") + " " +
          deng_date_range(deng_item.deng_start_date, deng_item.deng_end_date) + "</span>" +
          '<h2 class="deng_slide__title">' + deng_esc(deng_item.deng_title) + "</h2>" +
          '<p class="deng_slide__sub">' + deng_esc(deng_item.deng_subtitle || "") + "</p>" +
          '<div class="deng_slide__meta">' +
          "<span>" + deng_icon("location") + deng_esc(deng_item.deng_city) + " · " + deng_esc(deng_item.deng_venue) + "</span>" +
          "<span>" + deng_icon("ticket") + deng_price_text(deng_item.deng_ticket_price) + "</span>" +
          "</div></div></a>"
        );
      })
      .join("");

    deng_slide_count = deng_list.length;
    deng_slide_index = 0;
    deng_dots.innerHTML = deng_list
      .map(function (deng_item, deng_i) {
        return '<span class="deng_carousel__dot' + (deng_i === 0 ? " is_active" : "") + '"></span>';
      })
      .join("");

    deng_track.addEventListener("scroll", function () {
      if (!deng_track.clientWidth) {
        return;
      }
      const deng_now = Math.round(deng_track.scrollLeft / deng_track.clientWidth);
      if (deng_now !== deng_slide_index && deng_now >= 0 && deng_now < deng_slide_count) {
        deng_slide_index = deng_now;
        deng_update_dots();
      }
    });

    deng_track.addEventListener("touchstart", deng_stop_auto, { passive: true });
    deng_track.addEventListener("touchend", deng_start_auto, { passive: true });

    deng_start_auto();
  }

  function deng_update_dots() {
    const deng_nodes = deng_dots.children;
    for (let deng_i = 0; deng_i < deng_nodes.length; deng_i += 1) {
      deng_nodes[deng_i].className = "deng_carousel__dot" + (deng_i === deng_slide_index ? " is_active" : "");
    }
  }

  function deng_start_auto() {
    deng_stop_auto();
    if (deng_slide_count < 2) {
      return;
    }
    deng_auto_timer = setInterval(function () {
      const deng_next = (deng_slide_index + 1) % deng_slide_count;
      deng_track.scrollTo({ left: deng_next * deng_track.clientWidth, behavior: "smooth" });
    }, 4500);
  }

  function deng_stop_auto() {
    if (deng_auto_timer) {
      clearInterval(deng_auto_timer);
      deng_auto_timer = null;
    }
  }

  /* ---------- 分类 ---------- */
  function deng_render_categories(deng_list) {
    if (!deng_list.length) {
      deng_cat_grid.innerHTML = deng_empty("暂无分类");
      return;
    }
    deng_cat_grid.innerHTML = deng_list
      .slice(0, 6)
      .map(function (deng_item) {
        return (
          '<a class="deng_quick" href="deng_exhibition_list.html?category=' + encodeURIComponent(deng_item.deng_category) + '">' +
          '<span class="deng_quick__name">' + deng_esc(deng_item.deng_category) + "</span>" +
          '<span class="deng_quick__count">' + deng_item.deng_count + " 场展览</span></a>"
        );
      })
      .join("");
  }

  /* ---------- 正在展出 ---------- */
  function deng_render_ongoing(deng_list) {
    if (!deng_list.length) {
      deng_ongoing.innerHTML = deng_empty("暂无正在展出的展览");
      return;
    }
    deng_ongoing.innerHTML = deng_list
      .map(function (deng_item) {
        return (
          '<a class="deng_excard" href="deng_exhibition_detail.html?id=' + deng_item.deng_id + '">' +
          '<div class="deng_excard__media">' +
          '<img src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
          ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
          '<span class="deng_state">正在展出</span></div>' +
          '<div class="deng_excard__body">' +
          '<h3 class="deng_excard__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</h3>" +
          '<p class="deng_excard__meta">' + deng_icon("location") + deng_esc(deng_item.deng_city) + " · " +
          deng_fmt_date(deng_item.deng_start_date) + " 起</p>" +
          "</div></a>"
        );
      })
      .join("");
  }

  /* ---------- 热门展品 ---------- */
  function deng_render_featured(deng_list) {
    if (!deng_list.length) {
      deng_featured.innerHTML = deng_empty("暂无精选展品");
      return;
    }
    deng_featured.innerHTML = deng_list
      .map(function (deng_item) {
        return (
          '<a class="deng_bookcard" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">' +
          '<div class="deng_bookcard__cover">' +
          '<img src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
          ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
          '<span class="deng_bookcard__badge">精选</span></div>' +
          '<div class="deng_bookcard__body">' +
          '<h3 class="deng_bookcard__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</h3>" +
          '<p class="deng_bookcard__author deng_clamp1">' + deng_esc(deng_item.deng_author) + "</p>" +
          '<div class="deng_bookcard__foot">' +
          '<span class="deng_bookcard__price"><small>￥</small>' + Number(deng_item.deng_price).toFixed(0) + "</span>" +
          '<span class="deng_badge deng_badge--ink">' + deng_esc(deng_item.deng_category) + "</span>" +
          "</div></div></a>"
        );
      })
      .join("");
  }

  /* ---------- 即时搜索 ---------- */
  function deng_hide_panel() {
    deng_panel.classList.add("deng_hidden");
    deng_clear.classList.add("deng_hidden");
  }

  function deng_render_search(deng_keyword, deng_data) {
    if (!deng_data || (deng_data.exhibitionTotal === 0 && deng_data.exhibitTotal === 0)) {
      deng_panel.innerHTML = '<div class="deng_search__hint">没有找到与“' + deng_esc(deng_keyword) + '”相关的内容</div>';
      deng_panel.classList.remove("deng_hidden");
      return;
    }

    let deng_html = "";
    if (deng_data.exhibitions.length) {
      deng_html += '<div class="deng_search__group"><div class="deng_search__label">展览 · ' + deng_data.exhibitionTotal + "</div>";
      deng_html += deng_data.exhibitions
        .map(function (deng_item) {
          return (
            '<a class="deng_search__item" href="deng_exhibition_detail.html?id=' + deng_item.deng_id + '">' +
            '<img class="deng_search__thumb" src="' + deng_esc(deng_item.deng_cover) + '" alt="" data-title="' +
            deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)">' +
            '<span class="deng_search__name deng_clamp1">' + deng_esc(deng_item.deng_title) + "</span>" +
            deng_icon("arrow") + "</a>"
          );
        })
        .join("");
      deng_html += "</div>";
    }
    if (deng_data.exhibits.length) {
      deng_html += '<div class="deng_search__group"><div class="deng_search__label">展品 · ' + deng_data.exhibitTotal + "</div>";
      deng_html += deng_data.exhibits
        .map(function (deng_item) {
          return (
            '<a class="deng_search__item" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">' +
            '<img class="deng_search__thumb" src="' + deng_esc(deng_item.deng_cover) + '" alt="" data-title="' +
            deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)">' +
            '<span class="deng_search__name deng_clamp1">' + deng_esc(deng_item.deng_title) +
            " · " + deng_esc(deng_item.deng_author) + "</span>" + deng_icon("arrow") + "</a>"
          );
        })
        .join("");
      deng_html += "</div>";
    }
    deng_panel.innerHTML = deng_html;
    deng_panel.classList.remove("deng_hidden");
  }

  function deng_bind_search() {
    document.getElementById("deng_search_btn").addEventListener("click", function () {
      deng_input.focus();
    });

    deng_input.addEventListener("input", function () {
      const deng_keyword = deng_input.value.trim();
      deng_clear.classList.toggle("deng_hidden", !deng_keyword);
      clearTimeout(deng_search_timer);
      if (!deng_keyword) {
        deng_hide_panel();
        return;
      }
      /* 防抖 300ms */
      deng_search_timer = setTimeout(async function () {
        const deng_seq = ++deng_search_seq;
        const deng_res = await deng_request("/search?keyword=" + encodeURIComponent(deng_keyword));
        if (deng_seq !== deng_search_seq) {
          return;
        }
        if (deng_res.code !== 0) {
          deng_toast(deng_res.msg || "搜索失败", "error");
          return;
        }
        deng_render_search(deng_keyword, deng_res.data);
      }, 300);
    });

    deng_clear.addEventListener("click", function () {
      deng_input.value = "";
      deng_hide_panel();
      deng_input.focus();
    });

    document.addEventListener("click", function (deng_event) {
      if (!deng_panel.contains(deng_event.target) && !deng_input.contains(deng_event.target) &&
          !document.getElementById("deng_search_btn").contains(deng_event.target)) {
        deng_hide_panel();
      }
    });

    deng_input.addEventListener("keydown", function (deng_event) {
      if (deng_event.key === "Enter") {
        const deng_keyword = deng_input.value.trim();
        if (deng_keyword) {
          location.href = "deng_exhibit_list.html?keyword=" + encodeURIComponent(deng_keyword);
        }
      }
    });
  }

  /* ---------- 启动 ---------- */
  deng_mount_tabbar("home");
  deng_bind_search();
  deng_load_home();
})();
