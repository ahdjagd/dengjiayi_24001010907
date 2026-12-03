/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_helper.js —— 统一 JSON 响应、分页参数与异步异常包装 */

/* 成功响应：{ code: 0, msg, data } */
function deng_ok(deng_res, deng_msg, deng_data) {
  deng_res.json({
    code: 0,
    msg: deng_msg,
    data: deng_data === undefined ? null : deng_data
  });
}

/* 失败响应：code 非 0，可指定 HTTP 状态码 */
function deng_fail(deng_res, deng_msg, deng_code, deng_http_status) {
  deng_res.status(deng_http_status || 200).json({
    code: deng_code || 1,
    msg: deng_msg,
    data: null
  });
}

/* 解析分页参数，默认 page=1、pageSize=10，最大 50 */
function deng_page(deng_query) {
  var deng_p = parseInt(deng_query.page, 10);
  var deng_s = parseInt(deng_query.pageSize, 10);
  if (!deng_p || deng_p < 1) {
    deng_p = 1;
  }
  if (!deng_s || deng_s < 1) {
    deng_s = 10;
  }
  if (deng_s > 50) {
    deng_s = 50;
  }
  return { page: deng_p, pageSize: deng_s, offset: (deng_p - 1) * deng_s };
}

/* 包装 async 控制器，统一捕获异常 */
function deng_wrap(deng_fn) {
  return function (deng_req, deng_res, deng_next) {
    Promise.resolve(deng_fn(deng_req, deng_res, deng_next)).catch(function (deng_err) {
      console.error("[api error]", deng_err);
      if (!deng_res.headersSent) {
        deng_fail(deng_res, "服务器内部错误：" + deng_err.message, 500, 500);
      }
    });
  };
}

/* 组装列表分页结果 */
function deng_page_data(deng_total, deng_page_info, deng_list, deng_extra) {
  var deng_data = {
    total: deng_total,
    page: deng_page_info.page,
    pageSize: deng_page_info.pageSize,
    hasMore: deng_page_info.page * deng_page_info.pageSize < deng_total,
    list: deng_list
  };
  if (deng_extra) {
    Object.keys(deng_extra).forEach(function (deng_key) {
      deng_data[deng_key] = deng_extra[deng_key];
    });
  }
  return deng_data;
}

module.exports = { deng_ok, deng_fail, deng_page, deng_wrap, deng_page_data };
