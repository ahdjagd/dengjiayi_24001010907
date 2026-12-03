/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibit_detail.js —— 展品详情：收藏、足迹、评论提交与相关推荐 */

(function () {
  const deng_main = document.getElementById("deng_main");
  const deng_actionbar = document.getElementById("deng_actionbar");
  const deng_fav_btn = document.getElementById("deng_fav_btn");
  const deng_write_btn = document.getElementById("deng_write_btn");
  const deng_id = new URLSearchParams(location.search).get("id");

  let deng_exhibit = null;
  let deng_favorited = false;
  let deng_rating = 5;
  let deng_comment_page = 1;
  let deng_comment_has_more = false;

  /* 评论条目 */
  function deng_comment_html(deng_item) {
    return (
      '<div class="deng_comment">' +
      '<img class="deng_comment__avatar" src="' + deng_esc(deng_item.deng_avatar) + '" alt=""' +
      ' data-title="' + deng_esc(deng_item.deng_nickname) + '" onerror="deng_img_error(this)" loading="lazy">' +
      '<div class="deng_comment__body">' +
      '<div class="deng_comment__head"><span class="deng_comment__name">' + deng_esc(deng_item.deng_nickname) +
      "</span><span class=\"deng_comment__time\">" + deng_fmt_date(deng_item.deng_created_at) + "</span></div>" +
      '<div style="margin-top:2px;">' + deng_stars(deng_item.deng_rating) + "</div>" +
      '<p class="deng_comment__text">' + deng_esc(deng_item.deng_content) + "</p>" +
      "</div></div>"
    );
  }

  /* 相关推荐条目 */
  function deng_related_html(deng_item) {
    return (
      '<a class="deng_mini" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">' +
      '<img class="deng_mini__thumb" src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
      '<div class="deng_mini__body"><div class="deng_mini__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</div>" +
      '<div class="deng_mini__meta">' + deng_esc(deng_item.deng_author) + " · " + deng_esc(deng_item.deng_category) + "</div></div>" +
      deng_icon("arrow") + "</a>"
    );
  }

  function deng_render(deng_data) {
    deng_exhibit = deng_data.exhibit;
    deng_favorited = !!deng_data.favorited;
    document.title = deng_exhibit.deng_title + " · 书境 BOOKSCAPE";

    const deng_ex = deng_exhibit;
    const deng_comments = deng_data.comments || [];
    const deng_related = deng_data.related || [];
    const deng_total = (deng_data.commentSummary && deng_data.commentSummary.total) || 0;
    const deng_avg = (deng_data.commentSummary && deng_data.commentSummary.avgRating) || 0;

    deng_main.innerHTML =
      '<section class="deng_book-hero">' +
      '<div class="deng_book-hero__cover">' +
      '<img src="' + deng_esc(deng_ex.deng_cover) + '" alt="' + deng_esc(deng_ex.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_ex.deng_title) + '" onerror="deng_img_error(this)"></div>' +
      '<h1 class="deng_book-hero__title">' + deng_esc(deng_ex.deng_title) + "</h1>" +
      '<p class="deng_book-hero__author">' + deng_esc(deng_ex.deng_author) + " 著</p>" +
      '<div class="deng_book-hero__tags">' +
      (deng_ex.deng_is_featured ? '<span class="deng_badge">编辑精选</span>' : "") +
      '<span class="deng_badge">' + deng_esc(deng_ex.deng_category) + "</span>" +
      '<span class="deng_badge">展位 ' + deng_esc(deng_ex.deng_booth) + "</span>" +
      "</div></section>" +

      '<section class="deng_panel deng_fade-up">' +
      '<h2 class="deng_panel__title">' + deng_icon("book") + "基本信息</h2>" +
      '<div class="deng_metagrid">' +
      '<div class="deng_metagrid__item">' + deng_icon("user") + "<div><b>作者</b>" + deng_esc(deng_ex.deng_author) + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("book") + "<div><b>出版社</b>" + deng_esc(deng_ex.deng_publisher) + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("calendar") + "<div><b>出版年份</b>" + deng_ex.deng_publish_year + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("book") + "<div><b>ISBN</b>" + deng_esc(deng_ex.deng_isbn) + "</div></div>" +
      "</div>" +
      '<div class="deng_pricebar"><span class="deng_pricebar__num">￥' + Number(deng_ex.deng_price).toFixed(2) +
      '</span><span class="deng_pricebar__label">现场定价</span></div>' +
      "</section>" +

      '<section class="deng_panel">' +
      '<h2 class="deng_panel__title">' + deng_icon("exhibition") + "所属展览</h2>" +
      '<a class="deng_mini" href="deng_exhibition_detail.html?id=' + deng_ex.deng_exhibition_id + '">' +
      '<div class="deng_mini__body"><div class="deng_mini__title">' + deng_esc(deng_ex.deng_exhibition_title || "未关联展览") + "</div>" +
      '<div class="deng_mini__meta">' + deng_esc(deng_ex.deng_city || "") + " · " +
      deng_date_range(deng_ex.deng_exhibition_start, deng_ex.deng_exhibition_end) + " · " +
      deng_status_text(deng_ex.deng_exhibition_status) + "</div></div>" + deng_icon("arrow") + "</a></section>" +

      '<section class="deng_panel">' +
      '<h2 class="deng_panel__title">' + deng_icon("book") + "内容简介</h2>" +
      '<p class="deng_panel__text">' + deng_esc(deng_ex.deng_summary) + "</p>" +
      '<p class="deng_panel__text" style="color:var(--deng_ink_3);">' + deng_esc(deng_ex.deng_detail) + "</p>" +
      "</section>" +

      '<section class="deng_panel" id="deng_comment_panel">' +
      '<h2 class="deng_panel__title">' + deng_icon("comment") + "读者书评 · " + deng_total + " 条</h2>" +
      '<div style="display:flex;align-items:center;gap:8px;margin-top:6px;">' +
      deng_stars(Math.round(deng_avg)) +
      '<span class="deng_muted" style="font-size:11px;">平均 ' + deng_avg + " 分</span></div>" +
      '<div id="deng_comment_list" style="margin-top:4px;">' +
      (deng_comments.length ? deng_comments.map(deng_comment_html).join("") :
        '<div class="deng_comment__empty">还没有书评，来写下第一条吧。</div>') +
      "</div>" +
      '<div class="deng_loadmore" style="padding:8px 0 0;"><button class="deng_btn deng_btn--sm deng_hidden" id="deng_comment_more" type="button">查看更多书评</button></div>' +
      '<form class="deng_comment-form" id="deng_comment_form">' +
      '<div class="deng_comment-form__head"><span>发表你的书评</span><span id="deng_rating_text">' + deng_rating + " 星</span></div>" +
      '<div class="deng_rating-pick" id="deng_rating_pick">' +
      [1, 2, 3, 4, 5].map(function (deng_n) {
        return '<button type="button" class="' + (deng_n <= deng_rating ? "is_active" : "") + '" data-rating="' + deng_n + '">' +
          '<svg class="deng_icon" aria-hidden="true"><use href="/images/deng_icons.svg#i-star"></use></svg></button>';
      }).join("") +
      "</div>" +
      '<textarea class="deng_input deng_textarea" id="deng_comment_text" maxlength="300" placeholder="写下你在展位上的阅读感受（5-300 字）"></textarea>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">' +
      '<span class="deng_muted" style="font-size:10px;" id="deng_comment_count">0 / 300</span>' +
      '<button class="deng_btn deng_btn--red deng_btn--sm" type="submit" id="deng_comment_submit">提交书评</button></div>' +
      "</form></section>" +

      (deng_related.length ?
        '<section class="deng_panel"><h2 class="deng_panel__title">' + deng_icon("spark") + "相关展品</h2>" +
        '<div style="margin-top:6px;">' + deng_related.map(deng_related_html).join("") + "</div></section>" : "") +
      '<div style="height:80px;"></div>';

    deng_actionbar.classList.remove("deng_hidden");
    deng_sync_fav();
    deng_bind_actions(deng_total);

    /* 登录用户记录足迹 */
    if (deng_get_token()) {
      deng_request("/history", {
        method: "POST",
        body: JSON.stringify({ exhibitId: Number(deng_id) }),
        noAuthRedirect: true
      }).catch(function () {});
    }
  }

  function deng_sync_fav() {
    deng_fav_btn.classList.toggle("is_active", deng_favorited);
    deng_fav_btn.setAttribute("aria-label", deng_favorited ? "取消收藏" : "收藏");
  }

  async function deng_toggle_fav() {
    if (!deng_get_token()) {
      deng_toast("登录后即可收藏展品", "error");
      setTimeout(deng_go_login, 700);
      return;
    }
    const deng_method = deng_favorited ? "DELETE" : "POST";
    const deng_path = deng_favorited ? "/favorites/" + deng_id : "/favorites";
    const deng_res = await deng_request(deng_path, {
      method: deng_method,
      body: deng_favorited ? undefined : JSON.stringify({ exhibitId: Number(deng_id) }),
      noAuthRedirect: true
    });
    if (deng_res.code !== 0) {
      deng_toast(deng_res.msg || "操作失败", "error");
      return;
    }
    deng_favorited = !deng_favorited;
    deng_sync_fav();
    deng_toast(deng_favorited ? "已加入收藏" : "已取消收藏");
  }

  function deng_bind_actions(deng_total) {
    deng_fav_btn.addEventListener("click", deng_toggle_fav);
    deng_write_btn.addEventListener("click", function () {
      const deng_form = document.getElementById("deng_comment_form");
      if (deng_form) {
        deng_form.scrollIntoView({ behavior: "smooth", block: "center" });
        const deng_text = document.getElementById("deng_comment_text");
        if (deng_text) {
          deng_text.focus();
        }
      }
    });

    const deng_pick = document.getElementById("deng_rating_pick");
    deng_pick.addEventListener("click", function (deng_event) {
      const deng_btn = deng_event.target.closest("button[data-rating]");
      if (!deng_btn) {
        return;
      }
      deng_rating = Number(deng_btn.getAttribute("data-rating"));
      Array.prototype.forEach.call(deng_pick.children, function (deng_node) {
        deng_node.classList.toggle("is_active", Number(deng_node.getAttribute("data-rating")) <= deng_rating);
      });
      document.getElementById("deng_rating_text").textContent = deng_rating + " 星";
    });

    const deng_text = document.getElementById("deng_comment_text");
    const deng_count = document.getElementById("deng_comment_count");
    const deng_submit = document.getElementById("deng_comment_submit");
    deng_text.addEventListener("input", function () {
      deng_count.textContent = deng_text.value.length + " / 300";
    });

    document.getElementById("deng_comment_form").addEventListener("submit", async function (deng_event) {
      deng_event.preventDefault();
      if (!deng_get_token()) {
        deng_toast("请先登录再发表书评", "error");
        setTimeout(deng_go_login, 700);
        return;
      }
      const deng_content = deng_text.value.trim();
      if (deng_content.length < 5 || deng_content.length > 300) {
        deng_toast("书评内容需为 5-300 个字符", "error");
        return;
      }
      deng_submit.disabled = true;
      const deng_res = await deng_request("/exhibits/" + deng_id + "/comments", {
        method: "POST",
        body: JSON.stringify({ content: deng_content, rating: deng_rating }),
        noAuthRedirect: true
      });
      deng_submit.disabled = false;
      if (deng_res.code !== 0) {
        deng_toast(deng_res.msg || "提交失败", "error");
        return;
      }
      deng_toast("书评已提交，审核通过后展示");
      deng_text.value = "";
      deng_count.textContent = "0 / 300";
    });

    /* 查看更多评论 */
    const deng_more = document.getElementById("deng_comment_more");
    deng_comment_has_more = deng_total > 10;
    deng_more.classList.toggle("deng_hidden", !deng_comment_has_more);
    deng_more.addEventListener("click", async function () {
      deng_comment_page += 1;
      const deng_res = await deng_request("/exhibits/" + deng_id + "/comments?page=" + deng_comment_page + "&pageSize=10");
      if (deng_res.code !== 0 || !deng_res.data) {
        deng_toast(deng_res.msg || "加载失败", "error");
        return;
      }
      document.getElementById("deng_comment_list").insertAdjacentHTML(
        "beforeend",
        deng_res.data.list.map(deng_comment_html).join("")
      );
      deng_comment_has_more = deng_res.data.hasMore;
      deng_more.classList.toggle("deng_hidden", !deng_comment_has_more);
    });
  }

  async function deng_load() {
    if (!deng_id) {
      deng_main.innerHTML = deng_empty("缺少展品编号，请从列表进入");
      return;
    }
    const deng_res = await deng_request("/exhibits/" + deng_id);
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_main.innerHTML = deng_empty(deng_res.msg || "展品不存在或已下线");
      deng_toast(deng_res.msg || "展品加载失败", "error");
      return;
    }
    deng_render(deng_res.data);
  }

  deng_load();
})();
