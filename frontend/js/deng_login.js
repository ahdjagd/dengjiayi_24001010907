/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_login.js —— 登录校验、错误提示与登录后回跳 */

(function () {
  const deng_form = document.getElementById("deng_login_form");
  const deng_username = document.getElementById("deng_username");
  const deng_password = document.getElementById("deng_password");
  const deng_error = document.getElementById("deng_error");
  const deng_submit = document.getElementById("deng_submit");
  const deng_redirect = new URLSearchParams(location.search).get("redirect") || "deng_profile.html";

  /* 只允许回跳站内页面，避免开放重定向 */
  function deng_safe_redirect(deng_target) {
    return /^[A-Za-z0-9_\-]+\.html(\?.*)?$/.test(deng_target) ? deng_target : "deng_profile.html";
  }

  document.getElementById("deng_register_link").href =
    "deng_register.html?redirect=" + encodeURIComponent(deng_safe_redirect(deng_redirect));

  deng_form.addEventListener("submit", async function (deng_event) {
    deng_event.preventDefault();
    deng_error.textContent = "";

    const deng_name = deng_username.value.trim();
    const deng_pass = deng_password.value;
    if (!deng_name) {
      deng_error.textContent = "请输入用户名";
      deng_username.focus();
      return;
    }
    if (!deng_pass) {
      deng_error.textContent = "请输入密码";
      deng_password.focus();
      return;
    }

    deng_submit.disabled = true;
    deng_submit.textContent = "登录中…";
    const deng_res = await deng_request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: deng_name, password: deng_pass }),
      noAuthRedirect: true
    });
    deng_submit.disabled = false;
    deng_submit.textContent = "登录";

    if (deng_res.code !== 0 || !deng_res.data) {
      deng_error.textContent = deng_res.msg || "登录失败，请稍后重试";
      deng_toast(deng_res.msg || "登录失败", "error");
      return;
    }

    deng_set_login(deng_res.data.token, deng_res.data.user);
    deng_toast("登录成功，欢迎回来");
    setTimeout(function () {
      location.href = deng_safe_redirect(deng_redirect);
    }, 500);
  });
})();
