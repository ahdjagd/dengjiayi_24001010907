/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_comment.js —— 后台评论审核：筛选、通过/待审切换、删除与分页 */

(function () {
  const deng_main = document.getElementById("deng_admin_main");
  if (!deng_admin_guard(deng_main)) {
    return;
  }

  const deng_list = document.getElementById("deng_list");
  const deng_pager = document.getElementById("deng_pager");
  const deng_state = { page: 1, pageSize: 8, total: 0, keyword: "", status: "" };

  function deng_item_html(deng_item) {
    const deng_approved = Number(deng_item.deng_status) === 1;
    return (
      '<article class="deng_admin-item">' +
      '<div class="deng_admin-item__head"><div>' +
      '<div class="deng_admin-item__title">' + deng_esc(deng_item.deng_nickname) + " 评《" + deng_esc(deng_item.deng_exhibit_title) + "》</div>" +
      '<div class="deng_admin-item__meta">' + deng_fmt_date(deng_item.deng_created_at) + " · " + deng_stars(deng_item.deng_rating) + "</div></div>" +
      '<span class="deng_badge ' + (deng_approved ? "deng_badge--ongoing" : "deng_badge--upcoming") + '">' +
      (deng_approved ? "已通过" : "待审核") + "</span></div>" +
      '<p class="deng_admin-item__text">' + deng_esc(deng_item.deng_content) + "</p>" +
      '<div class="deng_admin-item__actions">' +
      (deng_approved
        ? '<button class="deng_admin-btn" type="button" data-status="0" data-id="' + deng_item.deng_id + '">设为待审</button>'
        : '<button class="deng_admin-btn deng_admin-btn--green" type="button" data-status="1" data-id="' + deng_item.deng_id + '">通过审核</button>') +
      '<button class="deng_admin-btn deng_admin-btn--red" type="button" data-del="' + deng_item.deng_id + '">删除</button>' +
      '<a class="deng_admin-btn" href="deng_exhibit_detail.html?id=' + deng_item.deng_exhibit_id + '">查看展品</a>' +
      "</div></article>"
    );
  }

  async function deng_load() {
    deng_list.innerHTML = '<div class="deng_skeleton deng_skeleton-card" style="height:110px;"></div>';
    const deng_res = await deng_request(
      "/admin/comments" + deng_query({
        keyword: deng_state.keyword,
        status: deng_state.status,
        page: deng_state.page,
        pageSize: deng_state.pageSize
      })
    );
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "评论加载失败", "error");
      deng_list.innerHTML = deng_empty("评论加载失败");
      deng_pager.innerHTML = "";
      return;
    }
    deng_state.total = deng_res.data.total;
    deng_list.innerHTML = deng_res.data.list.length
      ? deng_res.data.list.map(deng_item_html).join("")
      : deng_empty("没有符合条件的评论");
    deng_pager.innerHTML = deng_admin_pager(deng_state.page, deng_state.total, deng_state.pageSize);
  }

  deng_list.addEventListener("click", async function (deng_event) {
    const deng_status_btn = deng_event.target.closest("button[data-status]");
    const deng_del_btn = deng_event.target.closest("button[data-del]");

    if (deng_status_btn) {
      const deng_res = await deng_request("/admin/comments/" + deng_status_btn.getAttribute("data-id"), {
        method: "PUT",
        body: JSON.stringify({ status: Number(deng_status_btn.getAttribute("data-status")) })
      });
      if (deng_res.code !== 0) {
        deng_toast(deng_res.msg || "操作失败", "error");
        return;
      }
      deng_toast(deng_res.msg);
      deng_load();
      return;
    }

    if (deng_del_btn) {
      if (!window.confirm("确定删除该评论吗？")) {
        return;
      }
      const deng_res = await deng_request("/admin/comments/" + deng_del_btn.getAttribute("data-del"), {
        method: "DELETE"
      });
      if (deng_res.code !== 0) {
        deng_toast(deng_res.msg || "删除失败", "error");
        return;
      }
      deng_toast("评论已删除");
      deng_load();
    }
  });

  deng_pager.addEventListener("click", function (deng_event) {
    const deng_btn = deng_event.target.closest("button[data-page]");
    if (!deng_btn || deng_btn.disabled) {
      return;
    }
    deng_state.page += deng_btn.getAttribute("data-page") === "next" ? 1 : -1;
    deng_load();
  });

  document.getElementById("deng_search").addEventListener("click", function () {
    deng_state.keyword = document.getElementById("deng_keyword").value.trim();
    deng_state.status = document.getElementById("deng_status").value;
    deng_state.page = 1;
    deng_load();
  });

  document.getElementById("deng_keyword").addEventListener("keydown", function (deng_event) {
    if (deng_event.key === "Enter") {
      document.getElementById("deng_search").click();
    }
  });

  document.getElementById("deng_status").addEventListener("change", function () {
    document.getElementById("deng_search").click();
  });

  deng_load();
})();
