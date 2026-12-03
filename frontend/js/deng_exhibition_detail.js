/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibition_detail.js —— 展览详情与展品清单 */

(function () {
  const deng_main = document.getElementById("deng_main");
  const deng_actionbar = document.getElementById("deng_actionbar");
  const deng_id = new URLSearchParams(location.search).get("id");

  function deng_exhibit_html(deng_item) {
    return (
      '<a class="deng_mini" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">' +
      '<img class="deng_mini__thumb" src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
      '<div class="deng_mini__body">' +
      '<div class="deng_mini__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</div>" +
      '<div class="deng_mini__meta">' + deng_esc(deng_item.deng_author) + " · 展位 " + deng_esc(deng_item.deng_booth) +
      (deng_item.deng_is_featured ? " · 精选" : "") + "</div></div>" +
      deng_icon("arrow") + "</a>"
    );
  }

  function deng_render(deng_data) {
    const deng_ex = deng_data.exhibition;
    const deng_exhibits = deng_data.exhibits || [];
    document.title = deng_ex.deng_title + " · 书境 BOOKSCAPE";

    const deng_exhibit_html_all = deng_exhibits.length
      ? deng_exhibits.map(deng_exhibit_html).join("")
      : '<div class="deng_comment__empty">本场展览的展品正在布展中。</div>';

    deng_main.innerHTML =
      '<section class="deng_detail-hero">' +
      '<img src="' + deng_esc(deng_ex.deng_cover) + '" alt="' + deng_esc(deng_ex.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_ex.deng_title) + '" onerror="deng_img_error(this)">' +
      '<div class="deng_detail-hero__mask"></div>' +
      '<div class="deng_detail-hero__body">' +
      '<span class="deng_badge deng_badge--' + deng_ex.deng_status + '">' + deng_status_text(deng_ex.deng_status) + "</span>" +
      '<h1 class="deng_detail-hero__title">' + deng_esc(deng_ex.deng_title) + "</h1>" +
      '<p class="deng_detail-hero__sub">' + deng_esc(deng_ex.deng_subtitle) + "</p>" +
      "</div></section>" +

      '<section class="deng_panel deng_fade-up">' +
      '<h2 class="deng_panel__title">' + deng_icon("calendar") + "展览信息</h2>" +
      '<div class="deng_metagrid">' +
      '<div class="deng_metagrid__item">' + deng_icon("location") + "<div><b>" + deng_esc(deng_ex.deng_city) + "</b>" + deng_esc(deng_ex.deng_venue) + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("calendar") + "<div><b>展期</b>" + deng_date_range(deng_ex.deng_start_date, deng_ex.deng_end_date) + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("user") + "<div><b>主办方</b>" + deng_esc(deng_ex.deng_organizer) + "</div></div>" +
      '<div class="deng_metagrid__item">' + deng_icon("ticket") + "<div><b>票务</b>" + deng_price_text(deng_ex.deng_ticket_price) + "</div></div>" +
      "</div>" +
      '<p class="deng_panel__text">' + deng_esc(deng_ex.deng_summary) + "</p>" +
      "</section>" +

      '<section class="deng_panel">' +
      '<h2 class="deng_panel__title">' + deng_icon("book") + "展览介绍</h2>" +
      '<p class="deng_panel__text">' + deng_esc(deng_ex.deng_content) + "</p>" +
      "</section>" +

      '<section class="deng_panel" id="deng_exhibit_panel">' +
      '<h2 class="deng_panel__title">' + deng_icon("exhibition") + "展品清单 · " + deng_data.exhibitCount + " 件</h2>" +
      '<div style="margin-top:8px;">' + deng_exhibit_html_all + "</div>" +
      "</section>" +

      '<div class="deng_panel" style="padding:15px 16px;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
      '<span class="deng_muted" style="font-size:11px;">' + deng_ex.deng_view_count + " 次浏览 · " + deng_esc(deng_ex.deng_category) + "主题</span>" +
      '<a class="deng_section__more" href="deng_exhibit_list.html?exhibitionId=' + deng_ex.deng_id + '">去展品页浏览' +
      deng_icon("arrow") + "</a></div></div>" +
      '<div style="height:80px;"></div>';

    deng_actionbar.classList.remove("deng_hidden");
    document.getElementById("deng_share_btn").addEventListener("click", function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(function () {
          deng_toast("展览链接已复制");
        });
      } else {
        deng_toast("请手动复制浏览器地址");
      }
    });
  }

  async function deng_load() {
    if (!deng_id) {
      deng_main.innerHTML = deng_empty("缺少展览编号，请从列表进入");
      return;
    }
    const deng_res = await deng_request("/exhibitions/" + deng_id);
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_main.innerHTML = deng_empty(deng_res.msg || "展览不存在或已下线");
      deng_toast(deng_res.msg || "展览加载失败", "error");
      return;
    }
    deng_render(deng_res.data);
  }

  deng_load();
})();
