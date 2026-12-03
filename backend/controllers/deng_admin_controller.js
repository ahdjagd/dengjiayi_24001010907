/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_controller.js —— 后台数据看板与用户列表 */

const deng_stats_model = require("../models/deng_stats_model");
const deng_user_model = require("../models/deng_user_model");
const { deng_ok, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* GET /api/admin/stats */
const deng_stats = deng_wrap(async function (deng_req, deng_res) {
  const deng_data = await deng_stats_model.deng_dashboard();
  deng_ok(deng_res, "获取看板数据成功", deng_data);
});

/* GET /api/admin/users?keyword=&page=&pageSize= */
const deng_users = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_user_model.deng_admin_list({
    keyword: String(deng_req.query.keyword || "").trim(),
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  deng_ok(deng_res, "获取用户列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

module.exports = { deng_stats, deng_users };
