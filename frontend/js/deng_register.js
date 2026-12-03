/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_register.js —— 注册校验、密码强度提示与自动登录 */

(function () {
  const deng_form = document.getElementById("deng_register_form");
  const deng_username = document.getElementById("deng_username");
  const deng_nickname = document.getElementById("deng_nickname");
  const deng_password = document.getElementById("deng_password");
  const deng_password2 = document.getElementById("deng_password2");
  const deng_error = document.getElementById("deng_error");
  const deng_submit = document.getElementById("deng_submit");
  const deng_bars = document.getElementById("deng_strength_bars").children;
  const deng_strength_text = document.getElementById("deng_strength_text");
  const deng_redirect = new URLSearchParams(location.search).get("redirect") || "deng_profile.html";

  function deng_safe_redirect(deng_target) {
    return /^[A-Za-z0-9_\-]+\.html(\?.*)?$/.test(deng_target) ? deng_target : "deng_profile.html";
  }

  document.getElementById("deng_login_link").href =
    "deng_login.html?redirect=" + encodeURIComponent(deng_safe_redirect(deng_redirect));

  function deng_password_score(deng_value) {
    let deng_score = 0;
    if (deng_value.length >= 6) {
      deng_score += 1;
    }
    if (/[A-Za-z]/.test(deng_value) && /\d/.test(deng_value)) {
      deng_score += 1;
    }
    if (deng_value.length >= 10 || /[^A-Za-z0-9]/.test(deng_value)) {
      deng_score += 1;
    }
    return Math.min(deng_score, 3);
  }

  function deng_render_strength() {
    const deng_value = deng_password.value;
    const deng_score = deng_value ? deng_password_score(deng_value) : 0;
    const deng_labels = ["未输入", "偏弱", "一般", "较强"];
    const deng_classes = ["", "is_weak", "is_mid", "is_strong"];
    Array.prototype.forEach.call(deng_bars, function (deng_bar, deng_i) {
      deng_bar.className = "deng_strength__bar" + (deng_i < deng_score ? " " + deng_classes[deng_score] : "");
    });
    deng_strength_text.textContent = deng_labels[deng_score];
  }

  deng_password.addEventListener("input", deng_render_strength);

  deng_form.addEventListener("submit", async function (deng_event) {
    deng_event.preventDefault();
    deng_error.textContent = "";

    const deng_name = deng_username.value.trim();
    const deng_nick = deng_nickname.value.trim();
    const deng_pass = deng_password.value;
    const deng_pass2 = deng_password2.value;

    if (!/^[A-Za-z0-9_]{3,20}$/.test(deng_name)) {
      deng_error.textContent = "用户名需为 3-20 位字母、数字或下划线";
      deng_username.focus();
      return;
    }
    if (deng_nick.length < 2 || deng_nick.length > 20) {
      deng_error.textContent = "昵称需为 2-20 个字符";
      deng_nickname.focus();
      return;
    }
    if (deng_pass.length < 6 || deng_pass.length > 32) {
      deng_error.textContent = "密码需为 6-32 位";
      deng_password.focus();
      return;
    }
    if (deng_pass !== deng_pass2) {
      deng_error.textContent = "两次输入的密码不一致";
      deng_password2.focus();
      return;
    }

    deng_submit.disabled = true;
    deng_submit.textContent = "注册中…";
    const deng_res = await deng_request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username: deng_name, password: deng_pass, nickname: deng_nick }),
      noAuthRedirect: true
    });
    deng_submit.disabled = false;
    deng_submit.textContent = "注册并登录";

    if (deng_res.code !== 0 || !deng_res.data) {
      deng_error.textContent = deng_res.msg || "注册失败，请稍后重试";
      deng_toast(deng_res.msg || "注册失败", "error");
      return;
    }

    deng_set_login(deng_res.data.token, deng_res.data.user);
    deng_toast("注册成功，已自动登录");
    setTimeout(function () {
      location.href = deng_safe_redirect(deng_redirect);
    }, 600);
  });
})();
