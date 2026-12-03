/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_api.js —— 接口地址与统一请求封装 */

const DENG_API_BASE =
  window.location.port === "9907" ? window.location.origin + "/api" : "http://localhost:9907/api";

/* 统一请求：返回后端 JSON，失败时抛出错误 */
async function deng_request(deng_path, deng_options) {
  const deng_url = DENG_API_BASE + deng_path;
  const deng_config = Object.assign({ headers: { "Content-Type": "application/json" } }, deng_options || {});
  console.log("[api] 请求：" + (deng_config.method || "GET") + " " + deng_url);

  const deng_res = await fetch(deng_url, deng_config);
  const deng_json = await deng_res.json();
  console.log("[api] 响应：", deng_json);
  return deng_json;
}

/* 拼接完整接口地址，用于页面展示 */
function deng_api_url(deng_path) {
  return DENG_API_BASE + deng_path;
}
