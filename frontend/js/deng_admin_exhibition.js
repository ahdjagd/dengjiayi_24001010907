/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_exhibition.js —— 后台展览管理：搜索、分页、新增、编辑与删除 */

(function () {
  const deng_main = document.getElementById("deng_admin_main");
  if (!deng_admin_guard(deng_main)) {
    return;
  }

  const deng_list = document.getElementById("deng_list");
  const deng_pager = document.getElementById("deng_pager");
  const deng_state = { page: 1, pageSize: 8, total: 0, keyword: "", status: "" };

  function deng_item_html(deng_item) {
    return (
      '<article class="deng_admin-item">' +
      '<div class="deng_admin-item__head"><div>' +
      '<div class="deng_admin-item__title">' + deng_esc(deng_item.deng_title) + "</div>" +
      '<div class="deng_admin-item__meta">' + deng_esc(deng_item.deng_subtitle) + "</div></div>" +
      '<span class="deng_badge deng_badge--' + deng_item.deng_status + '">' + deng_status_text(deng_item.deng_status) + "</span></div>" +
      '<div class="deng_admin-item__meta">' + deng_esc(deng_item.deng_category) + " · " + deng_esc(deng_item.deng_city) + " · " +
      deng_esc(deng_item.deng_venue) + "<br>" + deng_date_range(deng_item.deng_start_date, deng_item.deng_end_date) +
      " · 票价 ￥" + Number(deng_item.deng_ticket_price).toFixed(0) + " · " + deng_item.deng_view_count + " 次浏览</div>" +
      '<div class="deng_admin-item__actions">' +
      '<button class="deng_admin-btn" type="button" data-edit="' + deng_item.deng_id + '">编辑</button>' +
      '<button class="deng_admin-btn deng_admin-btn--red" type="button" data-del="' + deng_item.deng_id + '">删除</button>' +
      '<a class="deng_admin-btn" href="deng_exhibition_detail.html?id=' + deng_item.deng_id + '">查看</a>' +
      "</div></article>"
    );
  }

  let deng_cache = [];

  async function deng_load() {
    deng_list.innerHTML = '<div class="deng_skeleton deng_skeleton-card" style="height:120px;"></div>';
    const deng_res = await deng_request(
      "/admin/exhibitions" + deng_query({
        keyword: deng_state.keyword,
        status: deng_state.status,
        page: deng_state.page,
        pageSize: deng_state.pageSize
      })
    );
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "展览列表加载失败", "error");
      deng_list.innerHTML = deng_empty("展览列表加载失败");
      deng_pager.innerHTML = "";
      return;
    }
    deng_cache = deng_res.data.list;
    deng_state.total = deng_res.data.total;
    deng_list.innerHTML = deng_cache.length
      ? deng_cache.map(deng_item_html).join("")
      : deng_empty("没有符合条件的展览");
    deng_pager.innerHTML = deng_admin_pager(deng_state.page, deng_state.total, deng_state.pageSize);
  }

  function deng_form_html(deng_item) {
    const deng = deng_item || {};
    return (
      '<div class="deng_admin-grid2">' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">展览名称 *</label><input class="deng_input" id="f_title" maxlength="100" value="' + deng_esc(deng.deng_title || "") + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">副标题 *</label><input class="deng_input" id="f_subtitle" maxlength="120" value="' + deng_esc(deng.deng_subtitle || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">分类 *</label><input class="deng_input" id="f_category" value="' + deng_esc(deng.deng_category || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">城市 *</label><input class="deng_input" id="f_city" value="' + deng_esc(deng.deng_city || "") + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">场馆 *</label><input class="deng_input" id="f_venue" value="' + deng_esc(deng.deng_venue || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">开始日期 *</label><input class="deng_input" id="f_start" type="date" value="' + (deng.deng_start_date || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">结束日期 *</label><input class="deng_input" id="f_end" type="date" value="' + (deng.deng_end_date || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">状态（留空自动推断）</label><select class="deng_input" id="f_status">' +
      '<option value="">自动推断</option>' +
      '<option value="ongoing"' + (deng.deng_status === "ongoing" ? " selected" : "") + ">正在展出</option>" +
      '<option value="upcoming"' + (deng.deng_status === "upcoming" ? " selected" : "") + ">即将开展</option>" +
      '<option value="ended"' + (deng.deng_status === "ended" ? " selected" : "") + ">已结束</option></select></div>" +
      '<div class="deng_field"><label class="deng_field__label">票价（元）</label><input class="deng_input" id="f_price" type="number" min="0" step="0.01" value="' + Number(deng.deng_ticket_price || 0) + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">主办方 *</label><input class="deng_input" id="f_organizer" value="' + deng_esc(deng.deng_organizer || "") + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">封面路径</label><input class="deng_input" id="f_cover" value="' + deng_esc(deng.deng_cover || "/images/exhibitions/deng_exhibition_01.jpg") + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">简介 *</label><textarea class="deng_input deng_textarea" id="f_summary" maxlength="300">' + deng_esc(deng.deng_summary || "") + "</textarea></div>" +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">展览详情 *</label><textarea class="deng_input deng_textarea" id="f_content" style="min-height:96px;">' + deng_esc(deng.deng_content || "") + "</textarea></div>" +
      "</div>"
    );
  }

  function deng_open_form(deng_item) {
    const deng_sheet = deng_admin_open_sheet(deng_item ? "编辑展览" : "新增展览", deng_form_html(deng_item));
    deng_sheet.save.addEventListener("click", async function () {
      const deng_payload = {
        title: deng_admin_val("f_title"),
        subtitle: deng_admin_val("f_subtitle"),
        category: deng_admin_val("f_category"),
        city: deng_admin_val("f_city"),
        venue: deng_admin_val("f_venue"),
        startDate: deng_admin_val("f_start"),
        endDate: deng_admin_val("f_end"),
        status: deng_admin_val("f_status"),
        organizer: deng_admin_val("f_organizer"),
        ticketPrice: Number(deng_admin_val("f_price")) || 0,
        cover: deng_admin_val("f_cover"),
        summary: deng_admin_val("f_summary"),
        content: deng_admin_val("f_content")
      };
      if (!deng_payload.title || !deng_payload.startDate || !deng_payload.endDate) {
        deng_sheet.showError("展览名称与起止日期为必填项");
        return;
      }
      deng_sheet.save.disabled = true;
      const deng_url = deng_item ? "/admin/exhibitions/" + deng_item.deng_id : "/admin/exhibitions";
      const deng_res = await deng_request(deng_url, {
        method: deng_item ? "PUT" : "POST",
        body: JSON.stringify(deng_payload)
      });
      deng_sheet.save.disabled = false;
      if (deng_res.code !== 0) {
        deng_sheet.showError(deng_res.msg || "保存失败");
        return;
      }
      deng_sheet.close();
      deng_toast(deng_item ? "展览已更新" : "展览已新增");
      deng_load();
    });
  }

  deng_list.addEventListener("click", async function (deng_event) {
    const deng_edit_btn = deng_event.target.closest("[data-edit]");
    const deng_del_btn = deng_event.target.closest("[data-del]");
    if (deng_edit_btn) {
      const deng_item = deng_cache.find(function (deng_node) {
        return String(deng_node.deng_id) === deng_edit_btn.getAttribute("data-edit");
      });
      if (deng_item) {
        deng_open_form(deng_item);
      }
      return;
    }
    if (deng_del_btn) {
      const deng_id = deng_del_btn.getAttribute("data-del");
      if (!window.confirm("确定删除该展览吗？其下展品会一并删除。")) {
        return;
      }
      const deng_res = await deng_request("/admin/exhibitions/" + deng_id, { method: "DELETE" });
      if (deng_res.code !== 0) {
        deng_toast(deng_res.msg || "删除失败", "error");
        return;
      }
      deng_toast("展览已删除");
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

  document.getElementById("deng_create").addEventListener("click", function () {
    deng_open_form(null);
  });

  deng_load();
})();
