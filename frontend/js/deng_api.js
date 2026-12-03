/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_api.js —— 移动端接口封装：地址、token 注入、401 拦截与查询串拼接 */

const DENG_API_BASE =
  window.location.port === "9907" ? "/api" : "http://localhost:9907/api";

const DENG_TOKEN_KEY = "deng_token";
const DENG_USER_KEY = "deng_user";

/* ---------- 登录态 ---------- */
function deng_get_token() {
  return localStorage.getItem(DENG_TOKEN_KEY) || "";
}

function deng_get_user() {
  try {
    return JSON.parse(localStorage.getItem(DENG_USER_KEY) || "null");
  } catch (deng_err) {
    return null;
  }
}

function deng_set_login(deng_token, deng_user) {
  localStorage.setItem(DENG_TOKEN_KEY, deng_token);
  localStorage.setItem(DENG_USER_KEY, JSON.stringify(deng_user || null));
}

function deng_clear_login() {
  localStorage.removeItem(DENG_TOKEN_KEY);
  localStorage.removeItem(DENG_USER_KEY);
}

/* ---------- 查询串 ---------- */
function deng_query(deng_params) {
  const deng_search = new URLSearchParams();
  Object.keys(deng_params || {}).forEach(function (deng_key) {
    const deng_value = deng_params[deng_key];
    if (deng_value !== undefined && deng_value !== null && deng_value !== "") {
      deng_search.append(deng_key, deng_value);
    }
  });
  const deng_str = deng_search.toString();
  return deng_str ? "?" + deng_str : "";
}

/* 将后端返回的 /images/ 绝对路径转为相对路径，兼容 GitHub Pages 子目录部署 */
function deng_normalize_assets(deng_value) {
  if (typeof deng_value === "string") {
    return deng_value.indexOf("/images/") === 0 ? deng_value.slice(1) : deng_value;
  }
  if (Array.isArray(deng_value)) {
    return deng_value.map(deng_normalize_assets);
  }
  if (deng_value && typeof deng_value === "object") {
    const deng_out = {};
    Object.keys(deng_value).forEach(function (deng_key) {
      deng_out[deng_key] = deng_normalize_assets(deng_value[deng_key]);
    });
    return deng_out;
  }
  return deng_value;
}

/* ---------- 统一请求 ---------- */
async function deng_request(deng_path, deng_options) {
  const deng_opts = deng_options || {};
  const deng_headers = Object.assign({ "Content-Type": "application/json" }, deng_opts.headers || {});
  const deng_token = deng_get_token();
  if (deng_token) {
    deng_headers.Authorization = "Bearer " + deng_token;
  }

  const deng_url = DENG_API_BASE + deng_path;
  console.log("[api] 请求 " + (deng_opts.method || "GET") + " " + deng_url);

  let deng_res;
  try {
    deng_res = await fetch(deng_url, Object.assign({}, deng_opts, { headers: deng_headers }));
  } catch (deng_err) {
    console.error("[api] 网络异常", deng_err);
    return { code: -1, msg: "网络连接失败，请检查后端服务是否启动", data: null };
  }

  const deng_json = await deng_res.json().catch(function () {
    return { code: deng_res.status, msg: "响应解析失败", data: null };
  });
  console.log("[api] 响应", deng_json);
  const deng_fixed_json = deng_normalize_assets(deng_json);

  if (deng_res.status === 401 && deng_token && !deng_opts.noAuthRedirect) {
    deng_clear_login();
    if (typeof deng_toast === "function") {
      deng_toast("登录状态已失效，请重新登录", "error");
    }
    const deng_page = location.pathname.split("/").pop() + location.search;
    setTimeout(function () {
      location.href = "deng_login.html?redirect=" + encodeURIComponent(deng_page);
    }, 600);
  }
  return deng_fixed_json;
}

/* 当前页面文件名，用于登录回跳 */
function deng_current_page() {
  return location.pathname.split("/").pop() + location.search;
}
