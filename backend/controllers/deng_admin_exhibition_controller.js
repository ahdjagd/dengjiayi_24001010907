/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_exhibition_controller.js —— 后台展览增删改查 */

const deng_exhibition_model = require("../models/deng_exhibition_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* 根据起止日期推断状态 */
function deng_status_by_date(deng_start, deng_end) {
  const deng_today = new Date().toISOString().slice(0, 10);
  if (deng_start > deng_today) {
    return "upcoming";
  }
  if (deng_end < deng_today) {
    return "ended";
  }
  return "ongoing";
}

/* 校验并整理请求体 */
function deng_normalize(deng_body) {
  const deng_status_list = ["upcoming", "ongoing", "ended"];
  const deng_data = {
    title: String(deng_body.title || "").trim(),
    subtitle: String(deng_body.subtitle || "").trim(),
    cover: String(deng_body.cover || "").trim() || "/images/exhibitions/deng_exhibition_01.jpg",
    category: String(deng_body.category || "").trim(),
    city: String(deng_body.city || "").trim(),
    venue: String(deng_body.venue || "").trim(),
    startDate: String(deng_body.startDate || "").trim(),
    endDate: String(deng_body.endDate || "").trim(),
    organizer: String(deng_body.organizer || "").trim(),
    ticketPrice: Number(deng_body.ticketPrice) || 0,
    summary: String(deng_body.summary || "").trim(),
    content: String(deng_body.content || "").trim()
  };
  deng_data.status = deng_status_list.indexOf(deng_body.status) > -1
    ? deng_body.status
    : deng_status_by_date(deng_data.startDate, deng_data.endDate);

  if (!deng_data.title || !deng_data.subtitle || !deng_data.category || !deng_data.city ||
      !deng_data.venue || !deng_data.startDate || !deng_data.endDate || !deng_data.organizer ||
      !deng_data.summary || !deng_data.content) {
    return { deng_error: "展览名称、副标题、分类、城市、场馆、起止日期、主办方、简介与详情均为必填" };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deng_data.startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(deng_data.endDate)) {
    return { deng_error: "日期格式需为 YYYY-MM-DD" };
  }
  if (deng_data.endDate < deng_data.startDate) {
    return { deng_error: "结束日期不能早于开始日期" };
  }
  if (deng_data.ticketPrice < 0) {
    return { deng_error: "票价不能为负数" };
  }
  return { deng_data: deng_data };
}

/* GET /api/admin/exhibitions */
const deng_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_exhibition_model.deng_admin_list({
    status: deng_req.query.status,
    category: deng_req.query.category,
    keyword: String(deng_req.query.keyword || "").trim(),
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  deng_ok(deng_res, "获取展览管理列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

/* POST /api/admin/exhibitions */
const deng_create = deng_wrap(async function (deng_req, deng_res) {
  const deng_norm = deng_normalize(deng_req.body || {});
  if (deng_norm.deng_error) {
    return deng_fail(deng_res, deng_norm.deng_error, 400);
  }
  const deng_exhibition = await deng_exhibition_model.deng_create(deng_norm.deng_data);
  deng_ok(deng_res, "新增展览成功", { exhibition: deng_exhibition });
});

/* PUT /api/admin/exhibitions/:id */
const deng_update = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_exists = await deng_exhibition_model.deng_find_by_id(deng_id);
  if (!deng_exists) {
    return deng_fail(deng_res, "展览不存在", 404, 404);
  }
  const deng_norm = deng_normalize(deng_req.body || {});
  if (deng_norm.deng_error) {
    return deng_fail(deng_res, deng_norm.deng_error, 400);
  }
  const deng_exhibition = await deng_exhibition_model.deng_update(deng_id, deng_norm.deng_data);
  deng_ok(deng_res, "修改展览成功", { exhibition: deng_exhibition });
});

/* DELETE /api/admin/exhibitions/:id —— 级联删除其展品 */
const deng_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_removed = await deng_exhibition_model.deng_remove(deng_id);
  if (!deng_removed) {
    return deng_fail(deng_res, "展览不存在", 404, 404);
  }
  deng_ok(deng_res, "删除展览成功（关联展品已级联删除）", { id: deng_id });
});

module.exports = { deng_list, deng_create, deng_update, deng_remove };
