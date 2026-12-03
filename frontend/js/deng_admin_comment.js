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
  let deng_users = [];
  let deng_exhibits = [];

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

  /* 新增评论所需的用户与展品选项 */
  async function deng_load_options() {
    const [deng_user_res, deng_exhibit_res] = await Promise.all([
      deng_request("/admin/users?page=1&pageSize=50"),
      deng_request("/exhibits?page=1&pageSize=50")
    ]);
    if (deng_user_res.code === 0 && deng_user_res.data) {
      deng_users = deng_user_res.data.list;
    }
    if (deng_exhibit_res.code === 0 && deng_exhibit_res.data) {
      deng_exhibits = deng_exhibit_res.data.list;
    }
  }

  function deng_open_form() {
    const deng_body =
      '<div class="deng_admin-grid2">' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">评论用户 *</label><select class="deng_input" id="f_user">' +
      '<option value="">请选择用户</option>' +
      deng_users.map(function (deng_item) {
        return '<option value="' + deng_item.deng_id + '">' + deng_esc(deng_item.deng_nickname) + "（@" + deng_esc(deng_item.deng_username) + "）</option>";
      }).join("") + "</select></div>" +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">评论展品 *</label><select class="deng_input" id="f_exhibit">' +
      '<option value="">请选择展品</option>' +
      deng_exhibits.map(function (deng_item) {
        return '<option value="' + deng_item.deng_id + '">《' + deng_esc(deng_item.deng_title) + "》" + deng_esc(deng_item.deng_author) + "</option>";
      }).join("") + "</select></div>" +
      '<div class="deng_field"><label class="deng_field__label">评分</label><select class="deng_input" id="f_rating">' +
      [5, 4, 3, 2, 1].map(function (deng_n) {
        return '<option value="' + deng_n + '">' + deng_n + " 星</option>";
      }).join("") + "</select></div>" +
      '<div class="deng_field"><label class="deng_field__label">审核状态</label><select class="deng_input" id="f_status">' +
      '<option value="0">待审核</option><option value="1">直接通过</option></select></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">评论内容 *（5-300 字）</label>' +
      '<textarea class="deng_input deng_textarea" id="f_content" maxlength="300"></textarea></div></div>';

    const deng_sheet = deng_admin_open_sheet("新增评论", deng_body);
    deng_sheet.save.addEventListener("click", async function () {
      const deng_payload = {
        userId: Number(deng_admin_val("f_user")),
        exhibitId: Number(deng_admin_val("f_exhibit")),
        rating: Number(deng_admin_val("f_rating")),
        status: Number(deng_admin_val("f_status")),
        content: deng_admin_val("f_content")
      };
      if (!deng_payload.userId || !deng_payload.exhibitId) {
        deng_sheet.showError("请选择评论用户与展品");
        return;
      }
      if (deng_payload.content.length < 5) {
        deng_sheet.showError("评论内容至少 5 个字符");
        return;
      }
      deng_sheet.save.disabled = true;
      const deng_res = await deng_request("/admin/comments", {
        method: "POST",
        body: JSON.stringify(deng_payload)
      });
      deng_sheet.save.disabled = false;
      if (deng_res.code !== 0) {
        deng_sheet.showError(deng_res.msg || "新增失败");
        return;
      }
      deng_sheet.close();
      deng_toast("评论已新增");
      deng_load();
    });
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

  document.getElementById("deng_create").addEventListener("click", deng_open_form);

  (async function () {
    await deng_load_options();
    deng_load();
  })();
})();
