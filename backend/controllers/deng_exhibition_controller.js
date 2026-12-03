/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibition_controller.js —— 展览列表与详情 */

const deng_exhibition_model = require("../models/deng_exhibition_model");
const deng_exhibit_model = require("../models/deng_exhibit_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* GET /api/exhibitions?status=&category=&city=&keyword=&page=&pageSize= */
const deng_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_exhibition_model.deng_list({
    status: deng_req.query.status,
    category: deng_req.query.category,
    city: deng_req.query.city,
    keyword: String(deng_req.query.keyword || "").trim(),
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  const deng_counts = await deng_exhibition_model.deng_status_counts();
  const deng_categories = await deng_exhibition_model.deng_categories();

  deng_ok(deng_res, "获取展览列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list, {
    statusCounts: deng_counts,
    categories: deng_categories
  }));
});

/* GET /api/exhibitions/:id —— 详情 + 展品清单 */
const deng_detail = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  if (!deng_id) {
    return deng_fail(deng_res, "展览编号不合法", 400);
  }
  const deng_exhibition = await deng_exhibition_model.deng_find_by_id(deng_id);
  if (!deng_exhibition) {
    return deng_fail(deng_res, "未找到编号为 " + deng_id + " 的展览", 404, 404);
  }
  const deng_exhibits = await deng_exhibit_model.deng_list_by_exhibition(deng_id);
  await deng_exhibition_model.deng_increase_view(deng_id);

  deng_ok(deng_res, "获取展览详情成功", {
    exhibition: deng_exhibition,
    exhibits: deng_exhibits,
    exhibitCount: deng_exhibits.length
  });
});

module.exports = { deng_list, deng_detail };
