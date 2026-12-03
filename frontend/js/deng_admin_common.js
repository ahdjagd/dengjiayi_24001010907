/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_common.js —— 后台守卫、弹层与分页组件 */

/* 管理员守卫：未登录或非管理员时在指定容器显示提示 */
function deng_admin_guard(deng_main) {
  if (deng_get_token() && deng_get_user() && deng_get_user().role === "admin") {
    return true;
  }
  const deng_page = location.pathname.split("/").pop() + location.search;
  deng_main.innerHTML =
    '<div class="deng_guard"><div class="deng_guard__mark">权</div>' +
    '<div class="deng_guard__title">需要管理员权限</div>' +
    '<div class="deng_guard__desc">请使用管理员账号（admin / 123456）登录后访问后台。<br>' +
    "未登录访问接口会返回 401，非管理员返回 403。</div>" +
    '<a class="deng_btn deng_btn--red" href="deng_login.html?redirect=' + encodeURIComponent(deng_page) + '">管理员登录</a>' +
    '<div style="margin-top:12px;"><a class="deng_section__more" href="index.html">返回前台首页</a></div></div>';
  return false;
}

/* 底部弹层：返回 { mask, close, error, save, body } */
function deng_admin_open_sheet(deng_title, deng_body_html) {
  const deng_mask = document.createElement("div");
  deng_mask.className = "deng_sheet-mask";
  deng_mask.innerHTML =
    '<div class="deng_sheet deng_admin-modal">' +
    '<div class="deng_sheet__head"><div class="deng_sheet__title">' + deng_esc(deng_title) + "</div>" +
    '<button class="deng_sheet__close" type="button" data-close>' +
    '<svg class="deng_icon" aria-hidden="true"><use href="/images/deng_icons.svg#i-close"></use></svg></button></div>' +
    '<div class="deng_admin-modal__body">' + deng_body_html + "</div>" +
    '<div class="deng_form-error" data-error></div>' +
    '<button class="deng_btn deng_btn--red deng_btn--block" type="button" data-save>保存</button></div>';

  document.body.appendChild(deng_mask);
  const deng_obj = {
    mask: deng_mask,
    body: deng_mask.querySelector(".deng_admin-modal__body"),
    error: deng_mask.querySelector("[data-error]"),
    save: deng_mask.querySelector("[data-save]"),
    close: function () {
      deng_mask.remove();
    },
    showError: function (deng_msg) {
      deng_obj.error.textContent = deng_msg || "";
    }
  };

  deng_mask.querySelector("[data-close]").addEventListener("click", deng_obj.close);
  deng_mask.addEventListener("click", function (deng_event) {
    if (deng_event.target === deng_mask) {
      deng_obj.close();
    }
  });
  return deng_obj;
}

/* 分页条 */
function deng_admin_pager(deng_page, deng_total, deng_page_size) {
  const deng_pages = Math.max(1, Math.ceil(deng_total / deng_page_size));
  return (
    '<div class="deng_pager">' +
    '<button type="button" data-page="prev"' + (deng_page <= 1 ? " disabled" : "") + ">上一页</button>" +
    "<span>第 " + deng_page + " / " + deng_pages + " 页 · 共 " + deng_total + " 条</span>" +
    '<button type="button" data-page="next"' + (deng_page >= deng_pages ? " disabled" : "") + ">下一页</button></div>"
  );
}

/* 读取表单值 */
function deng_admin_val(deng_id) {
  const deng_el = document.getElementById(deng_id);
  return deng_el ? String(deng_el.value || "").trim() : "";
}
