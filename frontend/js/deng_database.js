/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_database.js —— 数据库连接测试页脚本 */

(function () {
  "use strict";

  const deng_form = document.getElementById("deng_db_form");
  const deng_result = document.getElementById("deng_db_result");
  const deng_submit = document.getElementById("deng_db_submit");
  const deng_api_link = document.getElementById("deng_api_link");
  const deng_api_endpoint = "http://localhost:9907/api/db/test";

  deng_api_link.textContent = deng_api_endpoint;
  deng_api_link.setAttribute("href", deng_api_endpoint);

  function deng_escape(deng_text) {
    return String(deng_text == null ? "" : deng_text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function deng_show_loading() {
    deng_result.hidden = false;
    deng_result.className = "deng_result";
    deng_result.innerHTML = '<p class="deng_result__title">正在连接 MySQL，请稍候…</p>';
  }

  function deng_show_success(deng_data) {
    const deng_table_text = deng_data.tables.length
      ? deng_data.tables.map(function (deng_table) {
          return deng_table.name + "（" + deng_table.rows + " 行）";
        }).join("、")
      : "（库中暂无数据表）";

    deng_result.hidden = false;
    deng_result.className = "deng_result deng_result--ok";
    deng_result.innerHTML =
      '<p class="deng_result__title">连接成功</p>' +
      '<div class="deng_kv">' +
        '<span class="deng_kv__key">服务地址</span><span class="deng_kv__val">' + deng_escape(deng_data.host) + ":" + deng_escape(deng_data.port) + '</span>' +
        '<span class="deng_kv__key">登录用户</span><span class="deng_kv__val">' + deng_escape(deng_data.user) + '</span>' +
        '<span class="deng_kv__key">MySQL 版本</span><span class="deng_kv__val">' + deng_escape(deng_data.version) + '</span>' +
        '<span class="deng_kv__key">服务端字符集</span><span class="deng_kv__val">' + deng_escape(deng_data.charset) + '</span>' +
        '<span class="deng_kv__key">目标数据库</span><span class="deng_kv__val">' + deng_escape(deng_data.database) + (deng_data.databaseExists ? "（已存在）" : "（不存在）") + '</span>' +
        '<span class="deng_kv__key">数据表</span><span class="deng_kv__val">' + deng_escape(deng_table_text) + '</span>' +
        '<span class="deng_kv__key">接口地址</span><span class="deng_kv__val">' + deng_escape(deng_api_endpoint) + '</span>' +
      '</div>' +
      '<pre class="deng_pre">' + deng_escape(JSON.stringify(deng_data, null, 2)) + '</pre>';
  }

  function deng_show_error(deng_msg, deng_data) {
    deng_result.hidden = false;
    deng_result.className = "deng_result deng_result--err";
    deng_result.innerHTML =
      '<p class="deng_result__title">连接失败</p>' +
      '<div class="deng_kv">' +
        '<span class="deng_kv__key">错误提示</span><span class="deng_kv__val">' + deng_escape(deng_msg) + '</span>' +
        '<span class="deng_kv__key">错误码</span><span class="deng_kv__val">' + deng_escape(deng_data && deng_data.errorCode ? deng_data.errorCode : "UNKNOWN") + '</span>' +
        '<span class="deng_kv__key">接口地址</span><span class="deng_kv__val">' + deng_escape(deng_api_endpoint) + '</span>' +
      '</div>' +
      '<pre class="deng_pre">' + deng_escape(JSON.stringify(deng_data || {}, null, 2)) + '</pre>';
  }

  deng_form.addEventListener("submit", async function (deng_event) {
    deng_event.preventDefault();

    const deng_payload = {
      user: document.getElementById("deng_db_user").value.trim(),
      password: document.getElementById("deng_db_password").value,
      host: document.getElementById("deng_db_host").value.trim() || "127.0.0.1",
      port: Number(document.getElementById("deng_db_port").value) || 3306,
      database: document.getElementById("deng_db_name").value.trim() || "deng_library"
    };

    deng_show_loading();
    deng_submit.disabled = true;
    deng_submit.textContent = "连接中…";

    try {
      const deng_json = await deng_request("/db/test", {
        method: "POST",
        body: JSON.stringify(deng_payload)
      });

      if (deng_json.code === 0) {
        console.log("[database] 连接成功", deng_json.data);
        deng_show_success(deng_json.data);
      } else {
        console.error("[database] 连接失败：" + deng_json.msg, deng_json.data);
        deng_show_error(deng_json.msg, deng_json.data);
      }
    } catch (deng_err) {
      console.error("[database] 请求异常：" + deng_err.message);
      deng_show_error("请求后台接口失败，请确认已运行启动后台.bat：" + deng_err.message, null);
    } finally {
      deng_submit.disabled = false;
      deng_submit.textContent = "连接数据库";
    }
  });

  console.log("[database] 数据库连接测试页已加载，接口：" + deng_api_endpoint);
})();
