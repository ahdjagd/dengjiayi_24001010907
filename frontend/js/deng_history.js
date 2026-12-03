/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_history.js —— 浏览足迹：列表、删除单条、清空与分页 */

(function () {
  const deng_list = document.getElementById("deng_list");
  const deng_more = document.getElementById("deng_more");
  const deng_total = document.getElementById("deng_total");
  const deng_clear = document.getElementById("deng_clear");
  let deng_page_no = 1;
  let deng_has_more = false;
  let deng_total_count = 0;

  function deng_row_html(deng_item) {
    return (
      '<div class="deng_row">' +
      '<img class="deng_row__thumb" src="' + deng_esc(deng_item.deng_cover) + '" alt="' + deng_esc(deng_item.deng_title) + '"' +
      ' data-title="' + deng_esc(deng_item.deng_title) + '" onerror="deng_img_error(this)" loading="lazy">' +
      '<a class="deng_row__body" href="deng_exhibit_detail.html?id=' + deng_item.deng_exhibit_id + '">' +
      '<div class="deng_row__title deng_clamp1">' + deng_esc(deng_item.deng_title) + "</div>" +
      '<div class="deng_row__meta">' + deng_esc(deng_item.deng_author) + " · " + deng_esc(deng_item.deng_category) + "</div>" +
      '<div class="deng_row__meta">浏览于 ' + deng_fmt_date(deng_item.deng_viewed_at) + "</div>" +
      "</a>" +
      '<button class="deng_row__action" type="button" data-remove="' + deng_item.deng_exhibit_id + '" aria-label="删除足迹">' +
      '<svg class="deng_icon" aria-hidden="true"><use href="/images/deng_icons.svg#i-close"></use></svg></button>' +
      "</div>"
    );
  }

  function deng_update_total() {
    deng_total.textContent = "共 " + deng_total_count + " 条浏览记录";
  }

  async function deng_load(deng_reset) {
    if (deng_reset) {
      deng_page_no = 1;
      deng_list.innerHTML = deng_skeleton_cards(3);
    }
    const deng_res = await deng_request("/history?page=" + deng_page_no + "&pageSize=10");
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "足迹加载失败", "error");
      deng_list.innerHTML = deng_empty("足迹加载失败");
      return;
    }
    let deng_html = deng_res.data.list.map(deng_row_html).join("");
    if (deng_reset && !deng_html) {
      deng_html = deng_empty("还没有浏览记录，去看看展览吧");
    }
    if (deng_reset) {
      deng_list.innerHTML = deng_html;
    } else {
      deng_list.insertAdjacentHTML("beforeend", deng_html);
    }
    deng_total_count = deng_res.data.total;
    deng_has_more = deng_res.data.hasMore;
    deng_update_total();
    deng_more.classList.toggle("deng_hidden", !deng_has_more);
    deng_clear.classList.toggle("deng_hidden", deng_total_count === 0);
  }

  deng_list.addEventListener("click", async function (deng_event) {
    const deng_btn = deng_event.target.closest("[data-remove]");
    if (!deng_btn) {
      return;
    }
    const deng_exhibit_id = deng_btn.getAttribute("data-remove");
    const deng_res = await deng_request("/history/" + deng_exhibit_id, { method: "DELETE" });
    if (deng_res.code !== 0) {
      deng_toast(deng_res.msg || "删除失败", "error");
      return;
    }
    const deng_row = deng_btn.closest(".deng_row");
    if (deng_row) {
      deng_row.remove();
    }
    deng_total_count = Math.max(0, deng_total_count - 1);
    deng_update_total();
    deng_toast("已删除该条足迹");
    if (!deng_list.querySelector(".deng_row")) {
      deng_list.innerHTML = deng_empty("还没有浏览记录，去看看展览吧");
      deng_clear.classList.add("deng_hidden");
    }
  });

  deng_clear.addEventListener("click", async function () {
    if (!window.confirm("确定清空全部浏览足迹吗？")) {
      return;
    }
    const deng_res = await deng_request("/history", { method: "DELETE" });
    if (deng_res.code !== 0) {
      deng_toast(deng_res.msg || "清空失败", "error");
      return;
    }
    deng_total_count = 0;
    deng_update_total();
    deng_list.innerHTML = deng_empty("足迹已清空");
    deng_clear.classList.add("deng_hidden");
    deng_more.classList.add("deng_hidden");
    deng_toast("已清空浏览足迹");
  });

  deng_more.addEventListener("click", function () {
    if (!deng_has_more) {
      return;
    }
    deng_page_no += 1;
    deng_load(false);
  });

  deng_mount_tabbar("user");

  if (!deng_get_token()) {
    deng_total.textContent = "登录后查看浏览足迹";
    deng_clear.classList.add("deng_hidden");
    deng_list.innerHTML =
      '<div class="deng_empty"><div class="deng_empty__mark">迹</div>' +
      '<div class="deng_empty__text">登录后自动记录你看过的展品</div>' +
      '<div style="margin-top:14px;"><a class="deng_btn deng_btn--red" href="deng_login.html?redirect=' +
      encodeURIComponent("deng_history.html") + '">去登录</a></div></div>';
    return;
  }

  deng_load(true);
})();
