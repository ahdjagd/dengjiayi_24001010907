/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_exhibit.js —— 后台展品管理：搜索、分页、新增、编辑与删除 */

(function () {
  const deng_main = document.getElementById("deng_admin_main");
  if (!deng_admin_guard(deng_main)) {
    return;
  }

  const deng_list = document.getElementById("deng_list");
  const deng_pager = document.getElementById("deng_pager");
  const deng_state = { page: 1, pageSize: 8, total: 0, keyword: "", exhibitionId: "" };
  let deng_cache = [];
  let deng_exhibitions = [];

  function deng_item_html(deng_item) {
    return (
      '<article class="deng_admin-item">' +
      '<div class="deng_admin-item__head"><div>' +
      '<div class="deng_admin-item__title">' + deng_esc(deng_item.deng_title) + "</div>" +
      '<div class="deng_admin-item__meta">' + deng_esc(deng_item.deng_author) + " · " + deng_esc(deng_item.deng_publisher) +
      " · " + deng_item.deng_publish_year + "</div></div>" +
      '<span class="deng_badge deng_badge--ink">' + deng_esc(deng_item.deng_category) + "</span></div>" +
      '<div class="deng_admin-item__meta">所属展览：' + deng_esc(deng_item.deng_exhibition_title || "无") +
      " · 展位 " + deng_esc(deng_item.deng_booth) + " · 定价 ￥" + Number(deng_item.deng_price).toFixed(2) +
      "<br>ISBN：" + deng_esc(deng_item.deng_isbn) + " · " + deng_item.deng_view_count + " 次浏览" +
      (deng_item.deng_is_featured ? " · <b>精选</b>" : "") + "</div>" +
      '<div class="deng_admin-item__actions">' +
      '<button class="deng_admin-btn" type="button" data-edit="' + deng_item.deng_id + '">编辑</button>' +
      '<button class="deng_admin-btn deng_admin-btn--red" type="button" data-del="' + deng_item.deng_id + '">删除</button>' +
      '<a class="deng_admin-btn" href="deng_exhibit_detail.html?id=' + deng_item.deng_id + '">查看</a>' +
      "</div></article>"
    );
  }

  async function deng_load_exhibitions() {
    const deng_res = await deng_request("/exhibitions?page=1&pageSize=50");
    if (deng_res.code === 0 && deng_res.data) {
      deng_exhibitions = deng_res.data.list;
      const deng_select = document.getElementById("deng_exhibition");
      deng_select.innerHTML = '<option value="">全部展览</option>' +
        deng_exhibitions.map(function (deng_item) {
          return '<option value="' + deng_item.deng_id + '">' + deng_esc(deng_item.deng_title) + "</option>";
        }).join("");
    }
  }

  async function deng_load() {
    deng_list.innerHTML = '<div class="deng_skeleton deng_skeleton-card" style="height:120px;"></div>';
    const deng_res = await deng_request(
      "/admin/exhibits" + deng_query({
        keyword: deng_state.keyword,
        exhibitionId: deng_state.exhibitionId,
        page: deng_state.page,
        pageSize: deng_state.pageSize
      })
    );
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "展品列表加载失败", "error");
      deng_list.innerHTML = deng_empty("展品列表加载失败");
      deng_pager.innerHTML = "";
      return;
    }
    deng_cache = deng_res.data.list;
    deng_state.total = deng_res.data.total;
    deng_list.innerHTML = deng_cache.length
      ? deng_cache.map(deng_item_html).join("")
      : deng_empty("没有符合条件的展品");
    deng_pager.innerHTML = deng_admin_pager(deng_state.page, deng_state.total, deng_state.pageSize);
  }

  function deng_options(deng_selected) {
    return deng_exhibitions.map(function (deng_item) {
      return '<option value="' + deng_item.deng_id + '"' +
        (String(deng_item.deng_id) === String(deng_selected) ? " selected" : "") + ">" +
        deng_esc(deng_item.deng_title) + "</option>";
    }).join("");
  }

  function deng_form_html(deng_item) {
    const deng = deng_item || {};
    return (
      '<div class="deng_admin-grid2">' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">所属展览 *</label><select class="deng_input" id="f_exhibition">' +
      '<option value="">请选择展览</option>' + deng_options(deng.deng_exhibition_id) + "</select></div>" +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">书名 *</label><input class="deng_input" id="f_title" maxlength="100" value="' + deng_esc(deng.deng_title || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">作者 *</label><input class="deng_input" id="f_author" value="' + deng_esc(deng.deng_author || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">出版社 *</label><input class="deng_input" id="f_publisher" value="' + deng_esc(deng.deng_publisher || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">出版年份 *</label><input class="deng_input" id="f_year" type="number" min="1000" max="2100" value="' + (deng.deng_publish_year || 2024) + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">分类 *</label><input class="deng_input" id="f_category" value="' + deng_esc(deng.deng_category || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">ISBN *</label><input class="deng_input" id="f_isbn" value="' + deng_esc(deng.deng_isbn || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">展位 *</label><input class="deng_input" id="f_booth" value="' + deng_esc(deng.deng_booth || "") + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">定价（元）</label><input class="deng_input" id="f_price" type="number" min="0" step="0.01" value="' + Number(deng.deng_price || 0) + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">是否精选</label><select class="deng_input" id="f_featured">' +
      '<option value="0"' + (deng.deng_is_featured ? "" : " selected") + ">普通展品</option>" +
      '<option value="1"' + (deng.deng_is_featured ? " selected" : "") + ">精选展品</option></select></div>" +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">封面路径</label><input class="deng_input" id="f_cover" value="' + deng_esc(deng.deng_cover || "/images/exhibits/deng_exhibit_01.jpg") + '"></div>' +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">简介 *</label><textarea class="deng_input deng_textarea" id="f_summary" maxlength="300">' + deng_esc(deng.deng_summary || "") + "</textarea></div>" +
      '<div class="deng_field deng_field--full"><label class="deng_field__label">详细介绍 *</label><textarea class="deng_input deng_textarea" id="f_detail" style="min-height:96px;">' + deng_esc(deng.deng_detail || "") + "</textarea></div>" +
      "</div>"
    );
  }

  function deng_open_form(deng_item) {
    const deng_sheet = deng_admin_open_sheet(deng_item ? "编辑展品" : "新增展品", deng_form_html(deng_item));
    deng_sheet.save.addEventListener("click", async function () {
      const deng_payload = {
        exhibitionId: Number(deng_admin_val("f_exhibition")),
        title: deng_admin_val("f_title"),
        author: deng_admin_val("f_author"),
        publisher: deng_admin_val("f_publisher"),
        publishYear: Number(deng_admin_val("f_year")),
        category: deng_admin_val("f_category"),
        isbn: deng_admin_val("f_isbn"),
        booth: deng_admin_val("f_booth"),
        price: Number(deng_admin_val("f_price")) || 0,
        isFeatured: Number(deng_admin_val("f_featured")),
        cover: deng_admin_val("f_cover"),
        summary: deng_admin_val("f_summary"),
        detail: deng_admin_val("f_detail")
      };
      if (!deng_payload.exhibitionId || !deng_payload.title || !deng_payload.isbn) {
        deng_sheet.showError("所属展览、书名与 ISBN 为必填项");
        return;
      }
      deng_sheet.save.disabled = true;
      const deng_url = deng_item ? "/admin/exhibits/" + deng_item.deng_id : "/admin/exhibits";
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
      deng_toast(deng_item ? "展品已更新" : "展品已新增");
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
      if (!window.confirm("确定删除该展品吗？相关收藏、足迹与评论也会删除。")) {
        return;
      }
      const deng_res = await deng_request("/admin/exhibits/" + deng_id, { method: "DELETE" });
      if (deng_res.code !== 0) {
        deng_toast(deng_res.msg || "删除失败", "error");
        return;
      }
      deng_toast("展品已删除");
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
    deng_state.exhibitionId = document.getElementById("deng_exhibition").value;
    deng_state.page = 1;
    deng_load();
  });

  document.getElementById("deng_keyword").addEventListener("keydown", function (deng_event) {
    if (deng_event.key === "Enter") {
      document.getElementById("deng_search").click();
    }
  });

  document.getElementById("deng_exhibition").addEventListener("change", function () {
    document.getElementById("deng_search").click();
  });

  document.getElementById("deng_create").addEventListener("click", function () {
    deng_open_form(null);
  });

  (async function () {
    await deng_load_exhibitions();
    deng_load();
  })();
})();
