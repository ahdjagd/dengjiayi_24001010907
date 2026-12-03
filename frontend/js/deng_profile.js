/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_profile.js —— 个人中心：资料、统计、菜单、头像昵称编辑与退出 */

(function () {
  const deng_main = document.getElementById("deng_main");
  let deng_user = null;
  let deng_stats = null;

  function deng_menu_item(deng_icon_name, deng_label, deng_href, deng_extra) {
    return (
      '<a class="deng_menu__item" href="' + deng_href + '">' +
      deng_icon(deng_icon_name) + "<span>" + deng_label + "</span>" +
      (deng_extra || "") + deng_icon("arrow", "deng_icon--arrow") + "</a>"
    );
  }

  function deng_render() {
    const deng_role_text = deng_user.role === "admin" ? "策展人 · 管理员" : "读者";
    deng_main.innerHTML =
      '<section class="deng_profile-head deng_fade-up">' +
      '<div class="deng_profile-head__row">' +
      '<img class="deng_profile-head__avatar" src="' + deng_esc(deng_user.avatar) + '" alt="" data-title="' +
      deng_esc(deng_user.nickname) + '" onerror="deng_img_error(this)">' +
      '<div><div class="deng_profile-head__name">' + deng_esc(deng_user.nickname) + "</div>" +
      '<div class="deng_profile-head__sub">@' + deng_esc(deng_user.username) + " · " + deng_role_text + "</div></div>" +
      '<button class="deng_iconbtn" id="deng_edit_btn" type="button" aria-label="编辑资料" style="margin-left:auto;border-color:rgba(248,240,224,.28);background:rgba(248,240,224,.1);color:#f8f0e0;">' +
      '<svg class="deng_icon" aria-hidden="true"><use href="/images/deng_icons.svg#i-edit"></use></svg></button>' +
      "</div>" +
      '<div class="deng_profile-stats">' +
      '<a href="deng_favorites.html"><div class="deng_profile-stats__num">' + deng_stats.favoriteCount + "</div>" +
      '<div class="deng_profile-stats__label">收藏</div></a>' +
      '<a href="deng_history.html"><div class="deng_profile-stats__num">' + deng_stats.historyCount + "</div>" +
      '<div class="deng_profile-stats__label">足迹</div></a>' +
      '<div><div class="deng_profile-stats__num">' + deng_stats.commentCount + "</div>" +
      '<div class="deng_profile-stats__label">书评</div></div>' +
      "</div></section>" +

      '<nav class="deng_menu deng_fade-up" data-delay="1">' +
      deng_menu_item("heart", "我的收藏", "deng_favorites.html", '<span class="deng_muted" style="font-size:11px;">' + deng_stats.favoriteCount + "</span>") +
      deng_menu_item("clock", "浏览足迹", "deng_history.html", '<span class="deng_muted" style="font-size:11px;">' + deng_stats.historyCount + "</span>") +
      deng_menu_item("spark", "AI 荐书助手", "deng_ai.html") +
      (deng_user.role === "admin" ? deng_menu_item("chart", "管理后台", "deng_admin.html") : "") +
      "</nav>" +

      '<nav class="deng_menu" data-delay="2">' +
      '<button class="deng_menu__item" id="deng_edit_btn2" type="button" style="width:100%;border:none;background:transparent;text-align:left;cursor:pointer;">' +
      deng_icon("edit") + "<span>编辑昵称与头像</span>" + deng_icon("arrow", "deng_icon--arrow") + "</button>" +
      '<button class="deng_menu__item is_danger" id="deng_logout" type="button" style="width:100%;border:none;background:transparent;text-align:left;cursor:pointer;">' +
      deng_icon("logout") + "<span>退出登录</span></button>" +
      "</nav>" +

      '<div class="deng_footer"><div class="deng_footer__brand">书境 BOOKSCAPE</div>' +
      '<div class="deng_footer__meta">邓嘉毅 24001010907 · 2026</div></div>';

    document.getElementById("deng_edit_btn").addEventListener("click", deng_open_edit);
    document.getElementById("deng_edit_btn2").addEventListener("click", deng_open_edit);
    document.getElementById("deng_logout").addEventListener("click", function () {
      deng_clear_login();
      deng_toast("已退出登录");
      setTimeout(function () {
        location.href = "index.html";
      }, 500);
    });
  }

  function deng_open_edit() {
    let deng_avatar = deng_user.avatar;
    let deng_html = '<div class="deng_sheet-mask" id="deng_sheet_mask"><div class="deng_sheet">' +
      '<div class="deng_sheet__head"><div class="deng_sheet__title">编辑资料</div>' +
      '<button class="deng_sheet__close" type="button" id="deng_sheet_close">' +
      '<svg class="deng_icon" aria-hidden="true"><use href="/images/deng_icons.svg#i-close"></use></svg></button></div>' +
      '<div class="deng_field"><label class="deng_field__label" for="deng_edit_nickname">昵称</label>' +
      '<input class="deng_input" id="deng_edit_nickname" maxlength="20" value="' + deng_esc(deng_user.nickname) + '"></div>' +
      '<div class="deng_field"><label class="deng_field__label">选择头像</label><div class="deng_avatar-grid" id="deng_avatar_grid">';

    for (let deng_i = 1; deng_i <= 20; deng_i += 1) {
      const deng_path = "/images/avatars/deng_avatar_" + String(deng_i).padStart(2, "0") + ".jpg";
      deng_html += '<img src="' + deng_path + '" alt="" data-avatar="' + deng_path + '"' +
        ' class="' + (deng_path === deng_avatar ? "is_active" : "") + '" onerror="deng_img_error(this)">';
    }
    deng_html += "</div></div>" +
      '<div class="deng_form-error" id="deng_edit_error"></div>' +
      '<button class="deng_btn deng_btn--red deng_btn--block" type="button" id="deng_edit_save">保存修改</button>' +
      "</div></div>";

    const deng_wrap = document.createElement("div");
    deng_wrap.innerHTML = deng_html;
    const deng_mask = deng_wrap.firstChild;
    document.body.appendChild(deng_mask);

    function deng_close() {
      deng_mask.remove();
    }

    document.getElementById("deng_sheet_close").addEventListener("click", deng_close);
    deng_mask.addEventListener("click", function (deng_event) {
      if (deng_event.target === deng_mask) {
        deng_close();
      }
    });

    document.getElementById("deng_avatar_grid").addEventListener("click", function (deng_event) {
      const deng_img = deng_event.target.closest("[data-avatar]");
      if (!deng_img) {
        return;
      }
      deng_avatar = deng_img.getAttribute("data-avatar");
      Array.prototype.forEach.call(deng_img.parentNode.children, function (deng_node) {
        deng_node.classList.toggle("is_active", deng_node === deng_img);
      });
    });

    document.getElementById("deng_edit_save").addEventListener("click", async function () {
      const deng_nickname = document.getElementById("deng_edit_nickname").value.trim();
      const deng_error = document.getElementById("deng_edit_error");
      if (deng_nickname.length < 2 || deng_nickname.length > 20) {
        deng_error.textContent = "昵称需为 2-20 个字符";
        return;
      }
      const deng_res = await deng_request("/auth/profile", {
        method: "PUT",
        body: JSON.stringify({ nickname: deng_nickname, avatar: deng_avatar }),
        noAuthRedirect: true
      });
      if (deng_res.code !== 0 || !deng_res.data) {
        deng_error.textContent = deng_res.msg || "保存失败";
        return;
      }
      deng_user.nickname = deng_res.data.user.nickname;
      deng_user.avatar = deng_res.data.user.avatar;
      localStorage.setItem(DENG_USER_KEY, JSON.stringify(deng_user));
      deng_close();
      deng_render();
      deng_toast("资料已更新");
    });
  }

  function deng_render_guest() {
    deng_main.innerHTML =
      '<div class="deng_auth" style="padding-top:40px;">' +
      '<div class="deng_auth__seal">书</div>' +
      '<h1 class="deng_auth__title">你好，读者</h1>' +
      '<p class="deng_auth__desc">登录后收藏展品、记录浏览足迹、发表书评，并使用 AI 荐书。</p>' +
      '<div style="margin-top:26px;display:flex;gap:10px;">' +
      '<a class="deng_btn deng_btn--red" style="flex:1;" href="deng_login.html?redirect=' +
      encodeURIComponent("deng_profile.html") + '">登录</a>' +
      '<a class="deng_btn deng_btn--ghost" style="flex:1;" href="deng_register.html?redirect=' +
      encodeURIComponent("deng_profile.html") + '">注册</a></div>' +
      '<div class="deng_auth__demo">演示账号：reader01 / 123456 · admin / 123456</div>' +
      '<div class="deng_footer"><div class="deng_footer__brand">书境 BOOKSCAPE</div>' +
      '<div class="deng_footer__meta">邓嘉毅 24001010907 · 2026</div></div></div>';
  }

  async function deng_load() {
    if (!deng_get_token()) {
      deng_render_guest();
      return;
    }
    const deng_res = await deng_request("/auth/me");
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_clear_login();
      deng_render_guest();
      deng_toast(deng_res.msg || "登录状态已失效", "error");
      return;
    }
    deng_user = deng_res.data.user;
    deng_stats = deng_res.data.stats;
    localStorage.setItem(DENG_USER_KEY, JSON.stringify(deng_user));
    deng_render();
  }

  deng_mount_tabbar("user");
  deng_load();
})();
